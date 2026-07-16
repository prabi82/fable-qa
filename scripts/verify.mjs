#!/usr/bin/env node
/**
 * fable-qa baseline verification runner — dependency-free.
 *
 * Detects a project's test tooling and deliverables so the QA agent starts from
 * evidence, not assumptions. Does NOT fix anything. Reports what exists, what
 * can be run, and which expected deliverables are missing.
 *
 * Usage:
 *   node scripts/verify.mjs [project-root]
 *   node scripts/verify.mjs [project-root] --json
 *
 * Exit code is always 0 (this is a discovery aid, not a gate).
 */

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, basename } from "node:path";

const args = process.argv.slice(2);
const jsonOnly = args.includes("--json");
const root = (args.find((a) => !a.startsWith("--")) || process.cwd()).replace(/\\/g, "/");

const SKIP_DIRS = new Set([
  "node_modules", ".git", ".next", "dist", "build", "vendor", "coverage",
  ".turbo", ".cache", "__pycache__", "target", "bin", "obj", ".venv", "qa-evidence",
]);
const MAX_DEPTH = 6;

function walk(dir, depth, acc) {
  if (depth > MAX_DEPTH) return;
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of entries) {
    const full = join(dir, name);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      acc.dirs.push(full);
      walk(full, depth + 1, acc);
    } else {
      acc.files.push(full);
    }
  }
}

const acc = { files: [], dirs: [] };
if (!existsSync(root)) {
  console.error(`Path not found: ${root}`);
  process.exit(0);
}
walk(root, 0, acc);

const rel = (p) => relative(root, p).replace(/\\/g, "/");
const has = (pred) => acc.files.some(pred);
const readSafe = (p) => {
  try {
    if (statSync(p).size > 512 * 1024) return "";
    return readFileSync(p, "utf8");
  } catch {
    return "";
  }
};

// --- Detect stack + test tooling ------------------------------------------
const manifests = acc.files.filter((f) =>
  /(?:^|\/)(package\.json|composer\.json|requirements\.txt|pyproject\.toml|go\.mod|pom\.xml|Gemfile|phpunit\.xml(\.dist)?|pytest\.ini|jest\.config\.[jt]s|vitest\.config\.[jt]s)$/.test(
    rel(f)
  )
);

const detect = {
  node: has((f) => rel(f).endsWith("package.json")),
  php: has((f) => rel(f).endsWith("composer.json")) || has((f) => f.endsWith(".php")),
  python:
    has((f) => rel(f).endsWith("requirements.txt")) ||
    has((f) => rel(f).endsWith("pyproject.toml")) ||
    has((f) => f.endsWith(".py")),
  phpunit: has((f) => /phpunit\.xml(\.dist)?$/.test(rel(f))),
  jest: has((f) => /jest\.config\./.test(rel(f))),
  vitest: has((f) => /vitest\.config\./.test(rel(f))),
  pytest:
    has((f) => /pytest\.ini$/.test(rel(f))) ||
    has((f) => rel(f).startsWith("tests/") && basename(f).startsWith("test_")),
};

// Test files present
const testFiles = acc.files.filter((f) => {
  const r = rel(f).toLowerCase();
  return (
    /(^|\/)tests?\//.test(r) ||
    /\.test\.[jt]sx?$/.test(r) ||
    /\.spec\.[jt]sx?$/.test(r) ||
    /test.*\.php$/i.test(r) ||
    /(^|\/)test_.*\.py$/.test(r)
  );
});

// Suggested test command
let testCommand = null;
const pkgPath = acc.files.find((f) => rel(f) === "package.json");
if (pkgPath) {
  const pkg = (() => {
    try {
      return JSON.parse(readSafe(pkgPath));
    } catch {
      return {};
    }
  })();
  if (pkg.scripts && pkg.scripts.test) testCommand = "npm test";
}
if (!testCommand && detect.phpunit) testCommand = "vendor/bin/phpunit";
if (!testCommand && detect.pytest) testCommand = "pytest";
if (!testCommand && detect.vitest) testCommand = "npx vitest run";
if (!testCommand && detect.jest) testCommand = "npx jest";

// --- Deliverables from upstream fable agents ------------------------------
const expectedDeliverables = [
  { file: "BRIEF.md", from: "fable-redesign / design", why: "design acceptance criteria" },
  { file: "SECURITY-AUDIT.md", from: "fable-securityaudit", why: "audit verdict to verify" },
  { file: "PENTEST-REPORT.md", from: "fable-pentest", why: "retest checklist to run" },
  { file: "FULL-AUDIT-REPORT.md", from: "claude-seo", why: "SEO findings" },
  { file: "ACTION-PLAN.md", from: "claude-seo", why: "SEO fixes to verify landed" },
  { file: "GRAPH_REPORT.md", from: "graphify", why: "coverage / architecture map" },
];
const deliverables = expectedDeliverables.map((d) => {
  const found = acc.files.find((f) => basename(f).toLowerCase() === d.file.toLowerCase());
  return { ...d, present: Boolean(found), path: found ? rel(found) : null };
});

// --- Risk flags a reviewer should always check ----------------------------
const flags = [];
if (testFiles.length === 0) flags.push("No test files found — coverage cannot be evidenced by tests.");
if (detect.php && !detect.phpunit) flags.push("PHP project without phpunit config — no unit test harness.");
if (!testCommand) flags.push("No runnable test command detected — verify manually.");
if (deliverables.every((d) => !d.present))
  flags.push("No upstream deliverable reports found — confirm you are in the right project folder.");

const report = {
  tool: "fable-qa/verify.mjs",
  root,
  scannedFiles: acc.files.length,
  stack: Object.entries(detect)
    .filter(([, v]) => v)
    .map(([k]) => k),
  manifests: manifests.map(rel),
  testFiles: testFiles.map(rel),
  testFileCount: testFiles.length,
  suggestedTestCommand: testCommand,
  deliverables,
  flags,
};

if (jsonOnly) {
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}

// Human-readable summary
const line = (s = "") => console.log(s);
line("fable-qa — verification discovery");
line("=".repeat(40));
line(`Root:            ${root}`);
line(`Files scanned:   ${report.scannedFiles}`);
line(`Stack detected:  ${report.stack.join(", ") || "unknown"}`);
line(`Test files:      ${report.testFileCount}`);
line(`Test command:    ${report.suggestedTestCommand || "none detected"}`);
line();
line("Upstream deliverables:");
for (const d of deliverables) {
  line(`  [${d.present ? "x" : " "}] ${d.file.padEnd(22)} ${d.present ? d.path : "(missing — " + d.from + ")"}`);
}
if (flags.length) {
  line();
  line("Flags:");
  for (const f of flags) line(`  ! ${f}`);
}
line();
line("Next: derive acceptance criteria (references/acceptance-criteria.md),");
line("run the test command, then verify per references/verification-matrix.md.");
