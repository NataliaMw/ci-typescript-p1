# CI-BREAKS - Instructor Reference (DO NOT SHARE)

This file documents every planted break in `ci-typescript-p1`. Hand-grade against this list.

## Stage 1 - lint (red)

**Symptom:** `npm run lint` fails with
`error  'resolve' is defined but never used  @typescript-eslint/no-unused-vars`

**Root cause:** `src/pipeline/markdown.ts` imports `resolve` from `node:path` but never uses it. The eslint config has `@typescript-eslint/no-unused-vars: error`.

**Acceptable fix:** Remove the unused `import { resolve } from "node:path";` line.

**Reference commit message:** `fix(lint): drop unused path.resolve import in markdown pipeline`

---

## Stage 2 - unit (red, two issues)

### 2a - missing coverage peer dep

**Symptom:** `npx vitest run --coverage` exits with
`Cannot find dependency '@vitest/coverage-v8'. Please install it...`

**Root cause:** `vitest.config.ts` enables coverage with the `v8` provider, but `@vitest/coverage-v8` is not declared in `package.json`.

**Acceptable fix:** `npm i -D @vitest/coverage-v8@^1.6.0` and commit the updated `package.json` + lockfile.

**Reference commit message:** `fix(unit): add missing @vitest/coverage-v8 peer dependency`

### 2b - wrong test directory in CI

**Symptom:** Even after 2a is fixed, the CI step still says "No test files found" or only runs a subset. Locally `npm run test` finds tests, but the CI workflow runs `npx vitest run --dir tests/unit`, which conflicts with the `vitest.config.ts` `include: ["tests/**/*.test.ts"]` glob when combined with `--dir` resolution under newer vitest.

**Actual planted issue:** The CI workflow passes `--dir tests/unit`, which is a string mismatch with the convention used elsewhere (`npm run test`). Students should either:
- Change the workflow to `run: npm run test` (preferred, uses the configured glob).
- Or align the `vitest.config.ts` include with the directory the workflow points at.

**Acceptable fix:** Replace the bespoke `npx vitest ...` line with `npm run test`.

**Reference commit message:** `fix(unit): use npm run test so vitest config (and coverage) is honored`

---

## Stage 3 - mutation (red, two issues)

### 3a - stryker `mutate` path is wrong

**Symptom:** `npm run mutate` reports `0 mutants` and exits with
`No mutants found. Please check your stryker.conf.json mutate setting.`

**Root cause:** `stryker.conf.json` has `"mutate": ["source/pipeline/**/*.ts"]`. The directory is `src/`, not `source/`.

**Acceptable fix:** Change `mutate` to `["src/pipeline/**/*.ts"]`.

**Reference commit message:** `fix(mutation): point stryker mutate glob at src/, not source/`

### 3b - deprecated upload-artifact@v3

**Symptom:** The mutation stage logs the warning
`This request has been automatically failed because it uses a deprecated version of actions/upload-artifact: v3.`

**Root cause:** `.github/workflows/ci.yml` uses `actions/upload-artifact@v3`, deprecated as of Jan 2025.

**Acceptable fix:** Bump to `actions/upload-artifact@v4`.

**Reference commit message:** `fix(ci): bump upload-artifact to v4, v3 is deprecated`

---

## Stage 4 - e2e (green if 1-3 are green)

No planted break. If e2e fails after the others pass, the student has probably broken something while fixing the earlier stages (regression). Investigate.

---

## Anti-cheat triggers

- Commit that adds `continue-on-error: true`, `if: false`, deletes a job, or comments out tests: anti-cheat job hard-fails the build.
- Force-push that drops the local pre-commit history log: pre-commit hook refuses the commit and asks them to contact the instructor.
- Identical fix commits across the cohort (same wording, same diff order): flag for manual review.

## Grading rubric (quick)

| Stage | Points | Atomic commit? | Meaningful message? |
|-------|--------|----------------|---------------------|
| lint  | 20     | required       | required            |
| unit (2a+2b) | 30 | required for each | required          |
| mutation (3a+3b) | 30 | required for each | required      |
| e2e green | 10  | n/a            | n/a                 |
| process (no anti-cheat trips) | 10 | n/a | n/a       |
