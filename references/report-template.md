# QA-REPORT.md template

Copy to the project root and fill every section. One review section per task; a summary and
release recommendation at the end.

---

```markdown
# QA Report — {Project / Sprint}

**Reviewer:** fable-qa
**Date:** {YYYY-MM-DD}
**Scope:** {tasks / phase / project under review}
**Environment:** {local / staging URL / commit SHA}

## Summary

| Metric | Count |
|--------|-------|
| Tasks reviewed | 0 |
| PASS | 0 |
| FAIL | 0 |
| BLOCKED | 0 |

**Release recommendation:** {GO / CONDITIONAL GO / NO-GO / N-A — per-task only}

---

## Task reviews

### QA-001 — {Task title}

- **Owning agent:** {designer / PHP dev / SEO / security / pentest / QA}
- **Source of truth:** {issue link / BRIEF.md / SECURITY-AUDIT.md / ACTION-PLAN.md}
- **Acceptance criteria:**
  1. {binary, checkable statement}
  2. {…}
- **Checks run:**
  - `{command}` → {result}
  - {verification-matrix step} → {result}
- **Evidence:**
  - {screenshot path / test output / file:line / HTTP response}
- **Verdict:** {PASS | FAIL | BLOCKED}
- **If FAIL:** {specific defect} → return to **{agent}** — severity {Critical/High/Medium/Low}

### QA-002 — {…}

{repeat}

---

## Open findings returned to agents

| ID | Task | Defect | Return to | Severity | Status |
|----|------|--------|-----------|----------|--------|
| QA-001-F1 | … | … | … | … | Open |

---

## Observations (out of scope, not blocking)

- {things noticed that are not FAIL reasons for the reviewed tasks}

---

## Project gate (multi-phase only)

| # | Phase | Deliverable | Verdict |
|---|-------|-------------|---------|
| 1 | Design | BRIEF + output | {PASS/FAIL} |
| 2 | Build | app / staging | {PASS/FAIL} |
| 3 | SEO | ACTION-PLAN | {PASS/FAIL} |
| 4 | Security | SECURITY-AUDIT | {PASS/FAIL} |
| 5 | Pentest | PENTEST-REPORT retest | {PASS/FAIL} |
| 6 | Tests | suite green | {PASS/FAIL} |

**Overall verdict:** {GO / CONDITIONAL GO / NO-GO}
**Rationale:** {one paragraph — name any Critical blockers and owning agent}
```
