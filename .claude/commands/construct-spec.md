---
description: Produce a production-ready module spec at docs/<module>/spec.md by dispatching the flow-spec-author subagent.
argument-hint: <module> [extra context]
allowed-tools: Task, Read, Grep, Glob, Bash
disable-model-invocation: true
model: inherit
---

## Phase 2 of the feature workflow — Construct spec

Target: **$ARGUMENTS**

1. Confirm the module slug from the argument. Check whether `docs/<module>/brainstorm.md` exists (from `/brainstorm`) and whether a `docs/<module>/spec.md` already exists (this may be a revision).
2. **Dispatch the `flow-spec-author` subagent** (Task tool, `subagent_type: flow-spec-author`) with a prompt that includes:
   - the module slug and any extra context from the arguments,
   - the path to the brainstorm brief if present,
   - an instruction to read `CLAUDE.md` + `docs/system-design.md` + a sibling spec first, and to write `docs/<module>/spec.md`.
3. When it returns, read its summary. If it surfaced **Open questions that need a human decision**, present them to the user (use `AskUserQuestion` if helpful) and, once answered, re-dispatch the subagent to fold the answers in. Do not leave `TBD`/open questions unresolved in a spec marked "Ready for Implementation".
4. Do not write the spec yourself — the subagent owns the file.

### Finish
Report the spec path, a short summary, any decisions still needed, and that the next step is `/develop <module>`.

---
### Advanced doc structure (this repo)
Also require `flow-spec-author` to: write `spec.md` **with frontmatter**; **mirror `contracts/openapi.yaml`** (source of truth — surface any gap as an Open Question); add/refresh the module row in `docs/INDEX.md`; flag `docs/service-card.md` if endpoints/data change. See `CLAUDE.md`.
