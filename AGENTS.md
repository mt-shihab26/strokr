# Agent notes

## Rules

- Use Bun for everything: `bun`, `bunx`, `bun add`. Never use npm, npx, yarn or pnpm.
- Never use Python to edit or generate files. Use Bash (sed, heredocs) or the Edit/Write tools.
- Don't add comments to code. Only write one when the user asks for it.

## Database

The app is not deployed yet. Until then, `drizzle/` stays in `.gitignore` and schema changes are applied with `bun run db:push`.

When deploying for the first time:

1. Remove `drizzle` from `.gitignore`.
2. Run `bun run db:generate` to create the initial migration from the current schema.
3. Commit the `drizzle/` folder.
4. On the server, use `bun run db:migrate` instead of `db:push`.

The local database was created with `db:push`, so the first migration will try to create tables that already exist. Either reset the local database at that point or mark the first migration as applied.
