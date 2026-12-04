---
description: Review a module against its spec and CLAUDE.md by dispatching the flow-code-reviewer subagent. Creates a review file with findings, or on re-review verifies resolved findings and deletes the file when the module is clean.
argument-hint: <module>
allowed-tools: Task, Read, Grep, Glob, Bash
disable-model-invocation: true
model: inherit
---

## Phase 6 of the feature workflow — Code review

Target: **$ARGUMENTS**

This command is a self-closing loop: it creates findings the first time, and on later runs it verifies fixes and **deletes the review file once every finding is addressed**.

1. Confirm the module slug. List `docs/<module>/reviews/` to see whether an open review already exists (that determines first-review vs re-review mode — the subagent decides, but note it for the user).
2. **Dispatch the `flow-code-reviewer` subagent** (Task tool, `subagent_type: flow-code-reviewer`) with a prompt that includes:
   - the module slug,
   - instructions to read `docs/<module>/spec.md` + `CLAUDE.md` + the module code first,
   - the lifecycle rules: **first review** → write `docs/<module>/reviews/review-<YYYYMMDD-HHMM>.md` with findings by severity as `- [ ] OPEN — …` (each with `file:line`, a concrete failure scenario, a fix, and the test gap); report clean with NO file if there are zero real issues. **Re-review** → verify each `- [x] RESOLVED` finding is truly fixed in code (re-open it if not), evaluate `DISPUTED` items, scan for new issues, and **delete the review file if and only if every finding is verified resolved and nothing new was found**.
   - report confirmed findings only (read the code path; drop anything you cannot construct a failure case for).
3. Do not review or edit code yourself — the subagent owns the review files and never touches app code.

### Finish
Report the mode, findings by severity, and the outcome:
- **Findings remain** → tell the user to run `/develop <module> --fix-review`, then `/review-code <module>` again to close them out.
- **File deleted / no issues** → the module is clean; next step is `/update-docs <module>`.

---
### Advanced doc structure (this repo) — extra review dimensions
`flow-code-reviewer` also files findings for **contract drift** (code/`spec.md` vs `contracts/openapi.yaml`) and **doc hygiene** (missing/stale frontmatter `last_verified`, a doc absent from `docs/INDEX.md`, or a `service-card.md` that no longer matches endpoints/data). `docs`-severity findings live in the same review file; delete it only when code **and** docs are verified clean. See `CLAUDE.md`.
