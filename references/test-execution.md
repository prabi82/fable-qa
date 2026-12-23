# Running the test suite (Phase 2)

Run the project's own tests and record results verbatim. **Never edit code to make a test
pass** — a failing test on delivered work is a finding for the owning agent.

## Detect the harness

`node scripts/verify.mjs <root>` reports the detected stack and a suggested test command.
Confirm before running:

| Stack | Config signal | Command |
|-------|---------------|---------|
| Node (npm script) | `package.json` → `scripts.test` | `npm test` |
| Jest | `jest.config.*` | `npx jest` |
| Vitest | `vitest.config.*` | `npx vitest run` |
| Playwright | `playwright.config.*` / `@playwright/test` | `npm run test:e2e` or `npx playwright test` |
| Cypress | `cypress.config.*` / `cypress` dep | `npm run test:e2e` or `npx cypress run` |
| Node test runner | `node:test` imports / `node --test` script | `node --test` (or project's `npm test`) |
| PHP / PHPUnit | `phpunit.xml` / `phpunit.xml.dist` | `vendor/bin/phpunit` |
| PHP (no Composer) | `phpunit.phar` present | `php phpunit.phar` |
| Python / pytest | `pytest.ini` / `pyproject.toml` / `tests/test_*.py` | `pytest` |
| Go | `go.mod` + `_test.go` | `go test ./...` |

When `verify.mjs` lists **Also run** commands, execute each distinct harness (unit vs E2E) and
record every run in the report. A green unit suite does not excuse a red or skipped E2E suite when
the task's criteria cover browser behavior.

## Browser E2E and accessibility

- Run the project's Playwright or Cypress suite when acceptance criteria include UI flows,
  regression protection, or explicit E2E requirements.
- Playwright **removed** `Page#accessibility` in v1.57 — do not expect or author tests that call
  it. For automated accessibility checks, run the project's **`@axe-core/playwright`** (or
  equivalent) suite when criteria mention WCAG/a11y; automated axe scans do not replace manual
  keyboard or screen-reader verification.
- When criteria cite **WCAG 2.2 AA** (or EN 301 549), confirm the axe run tags include the
  cumulative set `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, and **`wcag22aa`** — not
  `wcag22aa` alone (that tag only enables the `target-size` rule). Most other WCAG 2.2 AA
  success criteria still need manual checks (focus obscured, drag alternatives, cognitive).
  Scan interactive states too (open menus/dialogs, surfaced validation errors) — not only the
  initial page load.
- If E2E or a11y tests fail immediately after a **dependency bump** (not a code change), check
  `package-lock.json` / `pnpm-lock.yaml` for newer **axe-core 4.14+** (`label-content-name-mismatch`
  enabled by default), **Playwright 1.65+** (accessible-name / aria-snapshot output changes;
  **1.66+** adds `[required]` in aria snapshots and waits on async `waitForFunction` predicates), or
  **Cypress 16.6+** (a configured `testTimeout` fails slow hooks/tests with a named limit instead of
  hanging). Fail the deliverable only when the product violates criteria; otherwise record harness
  drift and return to the owning agent to refresh expectations. Playwright:
  https://playwright.dev/docs/release-notes — Cypress:
  https://docs.cypress.io/app/references/changelog — axe rules:
  https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
- **Cypress 16.7+** — `cypress run` supports native parallel execution (`--workers <n>`) and CI
  sharding (`--shard <i/n>`) without Cypress Cloud. `setupNodeEvents` receives
  `config.workerIndex`; spawned workers also get `CYPRESS_WORKER_INDEX`. When E2E fails only
  under `--workers` or `--shard` runs, check for shared-state / database-isolation harness issues
  keyed on `workerIndex` before FAILing the product. Changelog:
  https://docs.cypress.io/app/references/changelog#16-7-0

## Record results as evidence

Capture the tail of the run verbatim — counts, failures, and errors:

```
Tests: 42 passed, 2 failed, 44 total
FAILED tests/ContactFormTest.php::testRejectsEmptyEmail
```

Put this in the QA-REPORT.md **Checks run** and **Evidence** fields. Numbers, not adjectives.

## Coverage as a finding, not a pass

- Code changed but **no tests exist** for it → finding: *missing coverage* (Medium). Not a PASS
  for a task whose criteria included tests.
- Tests exist but **skip** the changed paths → note the gap; PASS only the parts actually covered.
- Use graphify (if a graph exists) to confirm the changed modules/functions appear in a test's
  call path: `graphify path "ChangedModule" "SomeTest"` or inspect `GRAPH_REPORT.md`.

## Security-regression tests (when relevant)

For work that fixed a security/pentest finding, prefer a test that **encodes the fix**:

- XSS: output-escaping test on the previously vulnerable field
- SQLi: parameterized-query test / probe returns no DB error
- Access control: unauthorized role receives 403/redirect, not the resource
- CSRF: state-changing request without a valid token is rejected

If such a test is absent, the fix is unverified by automation — reproduce it manually and say so.
- When criteria or `SECURITY-AUDIT.md` require the **December 2026 Next.js** security release,
  confirm `next` is **≥16.5.2** or **≥15.5.31** in the lockfile. Next.js 14.x has no patch — treat
  as an open finding until the app upgrades to a supported major. Evidence: lockfile entry or
  `npm ls next`.

## Environment problems → BLOCKED, not PASS

If dependencies won't install, the DB isn't seeded, or the staging app won't boot, mark the
affected tasks **BLOCKED** with the exact error. Never infer a PASS from an environment you
could not run.
