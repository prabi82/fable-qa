# fable-qa

Agent skill bundle for **independent quality-assurance review** — verifying completed work
against its own acceptance criteria before sign-off, running the test suite, reproducing
deliverables, and confirming reported fixes actually landed. Delivers `QA-REPORT.md` with a
PASS / FAIL / BLOCKED verdict per task and a production GO / NO-GO for multi-phase projects.

Seventh member of the fable family — the **verification layer** over every other skill:

| Skill | Question | Output |
|-------|----------|--------|
| [fable-redesign](https://github.com/prabi82/fable-redesign) | Marketing websites | Prototype + BRIEF.md |
| [fable-dashboard](https://github.com/prabi82/fable-dashboard) | Admin dashboards | Login + dashboard |
| [fable-mobile](https://github.com/prabi82/fable-mobile) | Mobile UX/UI | App screens |
| [fable-filament](https://github.com/prabi82/fable-filament) | Prototype → Laravel CMS | Filament portal |
| [fable-securityaudit](https://github.com/prabi82/fable-securityaudit) | Built securely? | SECURITY-AUDIT.md |
| [fable-pentest](https://github.com/prabi82/fable-pentest) | Can it be broken? | PENTEST-REPORT.md |
| **fable-qa** | Is the completed work actually done? | QA-REPORT.md + GO/NO-GO |

## What it does

- **Verify-only** — reproduces and tests delivered work; never builds or fixes
- **Acceptance-criteria driven** — verifies against what the task promised, never invented criteria
- **Evidence-required** — no PASS without a screenshot, test output, HTTP response, or file:line
- **Cross-skill** — borrows each fable skill's verification lens (design breakpoints, audit
  re-check, pentest retest, SEO action items, graph coverage)
- **Independent gate** — returns defects to the owning agent; cannot sign off its own edits
- **Project GO/NO-GO** — final production gate; any open Critical is an automatic NO-GO

## How verification maps to the owning skill

| Completed by | fable-qa verifies with | Evidence |
|--------------|------------------------|----------|
| fable-redesign / fable-filament | Browser check @375/768/1440 + BRIEF↔output parity + admin CRUD | Screenshots |
| claude-seo | Critical/High ACTION-PLAN items present in code + drift compare | file:line, JSON-LD |
| fable-securityaudit | Re-check reported Critical/High fixes actually landed | file:line, HTTP |
| fable-pentest | Run each finding's Retest criteria | request/response |
| graphify | Map coverage; flag untested critical modules | coverage list |
| general code | Reproduce + run unit/integration tests | test output |

## Repository structure

```
fable-qa/
├── SKILL.md                          # Lean QA review router — start here
├── findings-template.json            # Machine-readable verdicts
├── scripts/
│   └── verify.mjs                    # Phase 0 discovery: stack, tests, deliverables
└── references/
    ├── acceptance-criteria.md        # Phase 1 — source-of-truth + checkable criteria
    ├── test-execution.md             # Phase 2 — detect + run test suites
    ├── verification-matrix.md        # Phase 3 — per-skill verification steps
    ├── phase-gates.md                # Phase 5 — production GO/NO-GO gate
    ├── report-template.md            # Phase 4 — QA-REPORT.md format
    └── prompts.md                    # Cursor / Paperclip invocation templates
```

## Install

### Cursor

```bash
git clone https://github.com/prabi82/fable-qa.git
# Copy SKILL.md + references/ + scripts/ into your agent skills library
```

### Paperclip AI

1. Add this repo to your company skill library
2. Attach `fable-qa` to a **QA Engineer** agent
3. Also attach the verification-lens skills: `fable-securityaudit`, `fable-pentest`, `seo`
   (claude-seo), `graphify`
4. Route completed tasks here for sign-off — see `references/prompts.md`

## Quick start

```
Use fable-qa to review {task} completed by {agent}.

Phase 0 verify.mjs → Phase 1 acceptance criteria → Phase 2 run tests →
Phase 3 verify per verification-matrix → Phase 4 QA-REPORT.md with PASS/FAIL + evidence.

Verify only. Return any FAIL to the owning agent. Do not fix defects.
```

### Discovery (Phase 0)

```bash
node scripts/verify.mjs /path/to/project
node scripts/verify.mjs /path/to/project --json
```

Reports detected stack, test tooling, a suggested test command, and which upstream
deliverables (BRIEF.md, SECURITY-AUDIT.md, PENTEST-REPORT.md, ACTION-PLAN.md, GRAPH_REPORT.md)
are present.

## Deliverables

| File | When |
|------|------|
| `QA-REPORT.md` | Every review — per-task verdicts + summary + release recommendation |
| `QA-FINDINGS.json` | When structured output requested |
| Returned-defect tasks | One per FAIL, routed to the owning agent |

## Verdict rubric (project gate)

| Verdict | Criteria |
|---------|----------|
| **GO** | All phase gates PASS; no open Critical; High mitigated or accepted |
| **CONDITIONAL GO** | No open Critical; documented High with mitigations + fix date; risk accepted in writing |
| **NO-GO** | Any open Critical; or a phase FAIL/BLOCKED; or failing tests |

## Deliberately not included

- No build, design, or remediation tooling — fable-qa verifies, it does not implement
- No auto-fix — defects return to the owning agent to preserve reviewer independence

## License

Use freely within your agent workflows.
