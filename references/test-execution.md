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
| PHP / PHPUnit | `phpunit.xml` / `phpunit.xml.dist` | `vendor/bin/phpunit` |
| PHP (no Composer) | `phpunit.phar` present | `php phpunit.phar` |
| Python / pytest | `pytest.ini` / `pyproject.toml` / `tests/test_*.py` | `pytest` |
| Go | `go.mod` + `_test.go` | `go test ./...` |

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

## Environment problems → BLOCKED, not PASS

If dependencies won't install, the DB isn't seeded, or the staging app won't boot, mark the
affected tasks **BLOCKED** with the exact error. Never infer a PASS from an environment you
could not run.
