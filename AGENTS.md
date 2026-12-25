<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Vaada

Vaada compares what an insurance salesperson said with what the policy document says, and shows the clip and the clause side by side.

## Read first

| Before you change | Read |
|---|---|
| Scope, result wording, user flow | [docs/PRD.md](./docs/PRD.md) |
| Pipeline, data, routes, Sarvam calls | [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) |
| Anything a user sees | [docs/DESIGN.md](./docs/DESIGN.md) |

If code and a document disagree, say so. Don't silently pick one. If a decision changes, update its document in the same change.

## Stack

Next.js 16 (App Router, Cache Components on), React 19, strict TypeScript, Tailwind CSS 4, npm. Prisma ORM 7 with PostgreSQL (Neon). Firebase Authentication with Google sign-in. shadcn/ui and Animate UI are specified in DESIGN.md and may not be installed yet; check `components.json`.

## Commands

| Task | Command |
|---|---|
| Install | `npm ci` |
| Develop | `npm run dev` |
| Lint | `npm run lint` |
| Type check | `npx next typegen && npx tsc --noEmit` |
| Check formatting | `npm run format:check` |
| Format one file | `npx prettier --write <file>` |
| Build | `npm run build` |
| Generate the Prisma client | `npx prisma generate` |
| Create and apply a migration (development) | `npx prisma migrate dev --name <name>` |
| Apply migrations (production) | `npx prisma migrate deploy` |

Keep `prisma`, `@prisma/client` and `@prisma/adapter-pg` on the same 7.x version. Don't follow Prisma 8 guidance (`contract.prisma`, `definePrismaConfig`, `prisma contract emit`) or the `prisma-8` skill.

CI (`.github/workflows/ci.yml`) runs the format check, lint, type check and build. A push to `main` that passes deploys to Vercel production only when the repository variable `VERCEL_DEPLOY` is `true`.

There is no test runner yet. When you add one, add its command here. Run lint, type check and build before calling code finished.

## Layout

- `src/app/`: pages and route handlers. English pages are at `/`, Hindi at `/hi`.
- `src/components/ui/`: shadcn components. `src/components/animate-ui/`: Animate UI. `src/components/`: Vaada's own.
- `prisma/schema.prisma`, `prisma/migrations/`: database schema and migrations. `src/generated/prisma/`: generated client, ignored by git. Never edit it.
- `src/db/client.ts`: the shared Prisma client, from `getDb()`.
- `src/lib/firebase/admin.ts`: Firebase Admin, server only. `src/lib/firebase/client.ts`: Firebase for the browser. `src/lib/session.ts`: `getUserId()` for the signed-in user.
- `.env.example`: every environment variable the app needs.
- `src/pipeline/`, `src/sarvam/`, `src/letter/`: planned; see ARCHITECTURE.md, section 6.
- Import from `src` with `@/`.

## Rules that must hold

**Results**
- A "doesn't match" result always has a clause. Any failure or doubt becomes "ask in writing".
- Models return IDs. Code looks up quotes, times and positions, and code makes the decision.
- Date rules for the letter are plain code, never a model.
- Never write "fraud", "lie", "cheated" or "safe to buy". Write "we couldn't find this in the document", never "this isn't in the document".

**Privacy and security**
- Only `src/sarvam/` calls Sarvam, and only on the server. Never expose the API key to the browser or commit an `.env` file.
- The Firebase service account and database URLs stay on the server. Only the Firebase web config may use `NEXT_PUBLIC_`.
- Every case route checks the session cookie on the server and that the user owns the case. Never trust a user ID sent by the browser. The sample case is public.
- Only `src/db/` imports the Prisma client.
- Never log transcripts, policy text, uploaded filenames, ID tokens, session cookies or email addresses.
- Uploads, transcripts, policy text and model output are untrusted. Validate with Zod and render as plain text.
- Sample data uses a made-up insurer and voices recorded with consent.
- Reuse saved Sarvam results. Live calls cost money, so don't run them in tests.

**Interface**
- Use shadcn/ui for components and the tokens in DESIGN.md for colour. No hex values in components.
- Three fonts, three jobs: `font-heading` for headings, `font-signature` for tags, the tagline and the wordmark, `font-sans` (typewriter) for the rest.
- Animate UI's Topography background appears on the landing page only.
- Show a result with its icon and words, never colour alone.
- Finish with the checklist in DESIGN.md, section 13.

## Code

- Default to Server Components. Add `"use client"` only where a component needs state, effects or browser APIs.
- No `any` and no unchecked casts. Parse data where it enters the app.
- Follow `.prettierrc`: 4 spaces, double quotes, 100 columns.
- Ask before adding a dependency that the documents don't name.
- Don't edit the generated blocks at the top of this file; `next dev` rewrites them.
