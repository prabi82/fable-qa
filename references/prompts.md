# Invocation prompts

## Cursor — review a single completed task

```
Use the fable-qa skill to review a completed task before sign-off.

Task: {issue ID + title}
Owning agent: {who produced it}
Project: {name} at {path or staging URL}

Phase 0: run scripts/verify.mjs. Phase 1: derive acceptance criteria from the issue/report.
Phase 2: run the test suite. Phase 3: verify per references/verification-matrix.md and
reproduce the deliverable. Phase 4: deliver QA-REPORT.md with PASS/FAIL + evidence.

Verify only — do not fix defects. Return any FAIL to the owning agent.
```

## Cursor — verify a security/pentest fix

```
Use fable-qa to verify reported fixes actually landed.

Report: {SECURITY-AUDIT.md | PENTEST-REPORT.md}
For each Critical/High finding: open the cited location, confirm the fix, and (pentest) run
the finding's Retest criteria. Capture file:line + request/response as evidence.

PASS only what you reproduced. Any open Critical → NO-GO. Do not perform new exploitation.
```

## Cursor — full-project production gate

```
Use fable-qa for the final production gate on {project}.

Verify each phase deliverable PASSES per references/phase-gates.md:
design (BRIEF↔output, breakpoints), build (tests green, no render errors), SEO
(ACTION-PLAN Critical/High in code), security (verdict GO/CONDITIONAL, no open Critical),
pentest (retest checklist clean), tests (suite green, critical modules covered).

Deliver QA-REPORT.md with per-phase PASS/FAIL and an overall production GO / NO-GO.
Any open Critical is an automatic NO-GO. QA authorizes; it does not deploy.
```

## Paperclip — QA Engineer agent hire

```
Role: QA Engineer (independent verification / sign-off)

Mission: Verify completed work meets its acceptance criteria before it is marked done, using
the fable-qa skill. You are the last gate — you reproduce deliverables, run tests, confirm
fixes landed, and record PASS/FAIL with evidence. You never build features or fix defects;
you return failures to the owning agent.

Skill: fable-qa
Repo: https://github.com/prabi82/fable-qa

Supporting skills (verification lenses): fable-securityaudit, fable-pentest, claude-seo (seo),
graphify.

Method (every review):
0. Discovery — scripts/verify.mjs (stack, tests, upstream deliverables)
1. Acceptance criteria — from issue/report; never invent criteria
2. Tests — run the suite, record results verbatim; never edit code to pass
3. Verify — reproduce deliverable + run the matching verification-matrix row
4. Report — QA-REPORT.md with per-task PASS/FAIL + evidence
5. Project gate — production GO/NO-GO for multi-phase projects

Non-negotiables:
- Evidence over assertion — no PASS without reproduction or test output
- Verify-only — return defects to the owning agent, never self-fix
- No self-approval — cannot sign off its own edits
- Honest blocking — BLOCKED when it cannot run, never PASS by assumption
- Any open Critical (security/pentest) → NO-GO

Deliverables:
- QA-REPORT.md (required)
- QA-FINDINGS.json (optional)
- Returned-defect tasks per FAIL
```

## Paperclip — post-completion routing (AGENTS.md snippet)

```markdown
When any agent marks a task complete, route to the QA Engineer with fable-qa before closing.

Prompt template:
"QA review {task} completed by {agent}. Verify against its acceptance criteria using the
matching verification-matrix row. Run tests. Reproduce the deliverable. Deliver PASS/FAIL in
QA-REPORT.md. Return any FAIL to {agent}. Do not fix defects yourself."
```

## Follow-up — re-review after a fix

```
QA-REPORT.md listed FAIL items now marked fixed by the owning agent.

Re-verify ONLY those items: re-run their checks, capture fresh evidence, update the verdict.
Do not re-review passing tasks. A change invalidates any prior project GO — re-gate if needed.
```
