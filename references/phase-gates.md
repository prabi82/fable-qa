# Project gate — production sign-off (Phase 5)

For multi-phase projects (e.g. a website through design → build → SEO → security → pentest →
tests), fable-qa issues the final **production GO / NO-GO**. Every phase deliverable must PASS
its own review (Phases 1–4) before the gate is evaluated.

## Gate checklist

Verify each phase deliverable has an independent PASS in QA-REPORT.md:

| # | Phase | Owning skill | Gate condition |
|---|-------|--------------|----------------|
| 1 | Design approved | fable-redesign | User approved the chosen option; output matches approved design at all breakpoints |
| 2 | Build | dev / fable-filament | App runs on target host; pages render error-free; forms validate + escape output |
| 3 | SEO | claude-seo | All Critical/High ACTION-PLAN items present in code; schema valid |
| 4 | Security audit | fable-securityaudit | Verdict GO or CONDITIONAL GO; **no open Critical** |
| 5 | Penetration test | fable-pentest | Retest checklist PASS; no open Critical; High mitigated or scheduled |
| 6 | Tests | QA / dev | Test suite green; critical modules covered |

## Verdict rubric

| Verdict | Condition |
|---------|-----------|
| **GO** | All six gates PASS; no open Critical anywhere; High findings mitigated or accepted with a dated plan |
| **CONDITIONAL GO** | No open Critical; ≤ documented High findings with mitigations in place and a fix date; user accepts the residual risk in writing |
| **NO-GO** | Any open Critical (security or pentest); or a phase deliverable FAIL/BLOCKED; or tests failing |

**Any open Critical is an automatic NO-GO** regardless of the other gates.

## What the gate report contains

1. The per-phase PASS/FAIL/BLOCKED summary table.
2. A list of every open finding by severity, with owning agent and status.
3. The overall verdict with a one-paragraph rationale.
4. If NO-GO / CONDITIONAL: the exact blocking items and which agent must act.

## Rules

- QA does not fix blockers — it returns them to the owning agent and re-gates after their fix.
- QA does not upload to production. It authorizes; deployment is the developer's task per the
  project's deploy doc (e.g. `README-DEPLOY.md`).
- Re-verify after any post-gate change; a change invalidates the prior GO.
- Preserve independence: QA cannot GO a project where it authored any of the fixes.
