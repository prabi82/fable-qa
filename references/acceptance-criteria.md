# Establishing acceptance criteria (Phase 1)

You verify against what the task **promised** — never against criteria you invent. Before
reviewing anything, pin down the source of truth.

## Source-of-truth precedence

Look in this order and use the first that applies:

1. **The issue / task description.** Explicit acceptance criteria, "Definition of Done",
   checklists, or required deliverables listed in the ticket.
2. **The deliverable's own report.** Each fable skill writes its own contract:
   - `BRIEF.md` — design goals, required sections, breakpoints (fable-redesign / fable-filament)
   - `SECURITY-AUDIT.md` — findings + GO/NO-GO verdict (fable-securityaudit)
   - `PENTEST-REPORT.md` — findings + per-finding **Retest criteria** (fable-pentest)
   - `ACTION-PLAN.md` — prioritized SEO items (claude-seo)
   - `GRAPH_REPORT.md` — modules/communities expected to be covered (graphify)
3. **The owning skill's operating rules.** What "done" means for that skill (e.g. fable-redesign
   requires labeled nav at all breakpoints; fable-securityaudit forbids GO with open Critical).

## Turning prose into checkable criteria

Rewrite every requirement as a **binary, testable statement** with an evidence type:

| Vague requirement | Checkable criterion | Evidence |
|-------------------|---------------------|----------|
| "Site looks good on mobile" | Nav is labeled and usable at 375px width | Screenshot @375 |
| "Contact form works" | Submitting valid data returns success; invalid input is rejected server-side | HTTP response + code file:line |
| "Fixed the SQL injection" | Parameterized query at the reported sink; probe no longer errors | file:line + request/response |
| "SEO improved" | ACTION-PLAN Critical items (title, meta, schema, sitemap) present in output | file:line per item |
| "Tests added" | Test suite runs and covers the changed modules | Test output + coverage note |

If a requirement cannot be made binary, it is not verifiable — flag it and request clarification.

## When criteria are missing

- **No criteria anywhere** → mark the task **BLOCKED**, request acceptance criteria from the
  task owner or CEO. Do not guess and do not PASS.
- **Partial criteria** → verify what exists, list the gaps explicitly in the report, and mark
  the uncovered scope BLOCKED rather than PASS.

## Scope discipline

- Verify **only** what this task claimed. Adjacent problems you notice go in a separate
  "Observations" section — they are not FAIL reasons for this task unless they violate its
  own criteria.
- Do not expand scope into a re-design or re-audit. That is the owning skill's job.
