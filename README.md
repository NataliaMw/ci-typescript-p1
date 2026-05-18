# IS2 - W15 - Continuous Integration (Parallel P1)

**Domain:** Markdown -> PDF resume builder. Paste markdown, press render, download a styled PDF.
**Stack:** TypeScript, Node, Express, Vue 3, Vite, Puppeteer, Vitest, Stryker, Playwright, ESLint.
**Time budget:** 90 minutes in lab.

---

## What you are doing

You inherited a working app. The CI pipeline on the previous maintainer's last push went red across **three stages**. Your job: get the pipeline back to green **without changing pipeline semantics** (no skipping stages, no `continue-on-error`, no commenting out tests).

You will:

1. Clone the repo, install dependencies, run the app locally to understand it.
2. Read `.github/workflows/ci.yml`. Identify the four stages: `lint`, `unit`, `mutation`, `e2e`.
3. Reproduce each failure locally. Fix it. Commit with a meaningful message. Push.
4. Repeat until all four stages are green.

You will be graded on:

- Each stage going green on its own commit (atomic fixes).
- Commit messages that describe the **root cause**, not "fix ci".
- No anti-cheat triggers (see below).

---

## Local commands

```bash
npm install
npm run dev        # vite + express together
npm run lint       # eslint
npm run test       # vitest unit tests
npm run mutate     # stryker mutation tests
npm run e2e        # playwright end-to-end
```

You need **Node 20+** and a recent Chromium (Puppeteer/Playwright will install one).

---

## Anti-cheat (read this)

This workshop trains your diagnostic muscle, not your AI-prompting muscle. The following will void your grade:

- Pasting the entire repo into an LLM and asking "fix my CI". We will detect formulaic commit messages and identical fix patterns across the cohort.
- Adding `continue-on-error: true`, `if: false`, removing stages, or commenting out failing tests. The workflow file has a guard that fails the build if these strings appear.
- Force-pushing to hide history. A pre-commit hook logs your local history; force-push erases evidence and triggers a manual review.
- Disabling the pre-commit hook.

You may use docs, Stack Overflow, your notes, and your classmates' **voices** (not their screens). If you find yourself copy-pasting an LLM answer you do not understand, stop. The exam in week 16 is closed-book; if you cannot explain your fix here, you cannot pass there.

---

## Hints (use sparingly)

- The `lint` stage fails first. Read the eslint output. The rule it complains about is the one to trust; the code is what needs to change (or does it?).
- The `unit` stage has two independent problems. Fix one, push, watch it fail again differently. That is the signal.
- The `mutation` stage failure is half config, half GitHub Actions deprecation. The error message in the Actions log is unusually clear.
- The `e2e` stage is honest: if the previous three are green, this one passes.

Good luck. Read errors top-to-bottom. Trust the stack trace.

-- N.
