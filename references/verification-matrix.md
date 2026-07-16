# Verification matrix (Phase 3)

Pick the row for the skill that produced the work. Run its steps, capture the listed evidence,
and record PASS / FAIL / BLOCKED. You are borrowing each skill's own verification lens — you do
not need to re-derive its methodology.

---

## fable-redesign / fable-filament — design & CMS

**Source of truth:** `BRIEF.md` (goals, sections, breakpoints, brand).

Steps:
1. Open the delivered site/prototype (or staging URL for Filament).
2. Verify at **375 / 768 / 1440** widths: labeled navigation, no overflow, readable hierarchy.
3. Confirm every section promised in BRIEF.md exists and matches the approved design.
4. Check images load (no broken/placeholder), fonts render, brand palette matches.
5. Filament only: log into admin, exercise CRUD on each editable resource, confirm the public
   page reflects DB changes and still looks like the prototype.
6. Confirm forms submit and validate; no console errors on load.

**Evidence:** screenshots at each breakpoint; BRIEF.md item → output mapping; admin CRUD result.

---

## claude-seo — SEO delivery

**Source of truth:** `ACTION-PLAN.md` (Critical/High items) and `FULL-AUDIT-REPORT.md`.

Steps:
1. For each **Critical/High** action item, confirm it is present in the shipped code:
   titles, meta descriptions, canonical tags, `robots.txt`, `sitemap.xml`, structured data
   (JSON-LD), heading hierarchy, image alt text.
2. Validate schema output (JSON-LD parses; required properties present for the type).
3. If a baseline exists, run `/seo drift compare <url>` and confirm no regression.
4. Confirm INP (not FID) is referenced; no deprecated schema (HowTo) recommended/implemented.

**Evidence:** file:line per implemented item; JSON-LD snippet; drift diff.

---

## fable-securityaudit — audit re-verification

**Source of truth:** `SECURITY-AUDIT.md` findings + GO/NO-GO verdict.

Steps:
1. For each reported **Critical/High** finding, open the cited location and confirm the fix is
   actually present (not just marked resolved).
2. Re-run the relevant class check from the finding (e.g. access control on the endpoint,
   parameterized query at the sink, security header now set).
3. Confirm no fix introduced a regression elsewhere (spot-check adjacent code).
4. Re-evaluate the verdict rubric: any open Critical → verdict cannot be GO.

**Evidence:** file:line of the fix; HTTP response showing the control now enforced.

> QA re-verification is confirmatory, not a fresh audit. Do not expand into a full re-audit —
> route new suspicions back to fable-securityaudit as a separate task.

---

## fable-pentest — retest checklist

**Source of truth:** `PENTEST-REPORT.md` — each finding's **Retest criteria**.

Steps:
1. For each open finding, run **only** its documented Retest criteria.
2. Mark PASS (exploit no longer works) or FAIL (still reproducible), with the request/response.
3. Stay within the original safe-PoC scope — no new exploitation, no new attack surface.
4. Confirm the report's overall risk rating still matches the retest results.

**Evidence:** retest request/response per finding; PASS/FAIL against the report's criteria.

> Authorization from the original engagement still applies. If the retest needs testing beyond
> the original scope, stop and route to fable-pentest.

---

## graphify — coverage & architecture

**Source of truth:** `GRAPH_REPORT.md` (god nodes, communities).

Steps:
1. Confirm the graph is current (rebuilt after the work: `graphify . --update`).
2. Identify god nodes / critical modules; confirm each has corresponding tests or explicit
   sign-off that it is intentionally untested.
3. Use `graphify query "what is untested?"`-style scoped queries to surface gaps.

**Evidence:** list of critical modules with/without test coverage.

---

## General code (no specific skill)

Steps:
1. Read the acceptance criteria (Phase 1) and reproduce the feature manually.
2. Run the test suite (Phase 2); confirm changed paths are covered.
3. Check inputs at boundaries (empty, invalid, oversized) behave as specified.
4. Confirm no secrets, debug flags, or stack traces are exposed in output.

**Evidence:** reproduction steps + result; test output; file:line for boundary handling.
