## SQLite Blog

Builds on [MVC Pattern Challenge](../../mvc-pattern/mvc-pattern-challenge/README.md).

> **Status: unfinished.** The database connection, table and seed are done, but the blog pages still read `data/posts.json`. Next: add a `slug` column and switch `getPosts`/`getPost` (and their controllers) to the database.

### Scripts

- `pnpm dev` — run with `tsx watch` and restart when a source file changes.
- `pnpm start` — run app directly with `tsx`.
- `pnpm typecheck` — run TypeScript checks (`tsc --noEmit`).
- `pnpm db:seed` — fill the `blog_entries` table from `db/blog.db.sql`.
