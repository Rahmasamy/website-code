---
description: Run the full feature workflow end-to-end (brainstorm → spec → develop → tests → manual-qa → review → fix-loop → docs), asking for a run mode first. Orchestrates the other workflow commands and subagents.
argument-hint: <module-or-feature>
allowed-tools: Task, Read, Write, Edit, Grep, Glob, Bash, AskUserQuestion
disable-model-invocation: true
model: inherit
---

## Feature workflow — End to end

Target: **$ARGUMENTS**

You are the **orchestrator** for the complete workflow. You run each phase in order by doing what the corresponding command does (dispatching the same subagents), keeping the module's `docs/<module>/` artifacts updated throughout. Determine the module slug from the argument first.

### Step 0 — Ask for the run mode (always, before starting)
Use `AskUserQuestion` to ask how to run:
- **Checkpoint (recommended)** — pause for approval after the **spec** is written and after **each review round** before fixing; run the other phases automatically.
- **Autonomous** — run every phase end-to-end with no pauses; only stop for a hard blocker or an unresolved spec Open Question that changes scope.
- **Per-phase** — pause for approval after every phase.

Respect the chosen mode for all pauses below.

### Phases (in order)
1. **Brainstorm** — establish context and, if the feature is new/unclear, run the brainstorm interaction and write `docs/<module>/brainstorm.md`. If the user already has a clear brief or spec, you may note it and move on.
2. **Construct spec** — dispatch `flow-spec-author` → `docs/<module>/spec.md`. If it returns Open Questions needing a human decision, ask them regardless of mode (scope-affecting). **[Checkpoint pause here]**
3. **Develop** — dispatch `flow-developer` (build-from-spec): convert spec → `docs/<module>/tasks.md`, then implement in CLAUDE.md §17 order, flipping task statuses. Ensure `npm run typecheck` passes.
4. **Write tests** — dispatch `flow-test-author`: unit (mock collaborators) + integration (real DB/Redis/services, no repo/service mocks). Run `npm test` until green.
5. **Manual QA** — dispatch `flow-qa-runner`: CURL every endpoint, record `docs/<module>/manual-qa.md`. If the server is not running, pause and tell the user how to start it (do not launch long-running processes unprompted).
6. **Review + fix loop** — repeat until clean:
   a. dispatch `flow-code-reviewer`. **[Checkpoint pause: show findings before fixing.]**
   b. if it reports remaining findings → dispatch `flow-developer` in `--fix-review` mode to resolve them, then go back to (a).
   c. if it deleted the review file / reported no issues → the module is clean; exit the loop.
   Guard against infinite loops: if the same finding survives **3** fix rounds, stop and escalate to the user.
7. **Update docs** — dispatch `flow-docs-updater` to reconcile spec as-built notes, tasks, and system-design.

### Rules
- Between phases, verify the previous phase actually succeeded (files written, typecheck/tests green) before proceeding — evidence before moving on.
- Keep `docs/<module>/tasks.md` truthful throughout; it is the running record.
- Never skip the testing policy or security rules to make a phase pass.

### Finish
Summarize the whole run: what was built, test results, review outcome (clean / escalated), docs updated, and any decisions still owed by the user.

---
### Advanced doc structure (this repo)
Between phases, enforce a **doc-hygiene gate** alongside typecheck/tests: touched docs have valid frontmatter + fresh `last_verified`, `docs/INDEX.md` has a row per doc, `docs/service-card.md` matches built endpoints/data, and `spec.md` does not contradict `contracts/openapi.yaml` (contract wins). Blockers, same as a failing test. See `CLAUDE.md`.
