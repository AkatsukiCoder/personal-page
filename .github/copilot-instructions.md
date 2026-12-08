# Development guidelines for agents

- Keep changes focused and follow existing project patterns.
- Update the relevant test cases for every code change. Add focused tests when existing cases do not cover the changed behavior.
- Before considering a task complete, run the full test suite with `pnpm test` and the TypeScript check with `pnpm typecheck`; both must pass.
- If either check fails, fix the underlying issues and rerun both checks. Do not mark the task complete until both pass; if blocked, report the failure clearly.
