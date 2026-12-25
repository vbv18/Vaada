# Vaada: Architecture

How Vaada turns a sales recording and a policy PDF into evidence-backed results. Requirements are in [PRD.md](./PRD.md).

**Status:** design, updated 25 December 2026 to use Prisma with PostgreSQL and Firebase Authentication. API details come from Sarvam's docs and the published `sarvamai` 1.1.25 types. Nothing has been run against the live API yet; items marked **[test]** must be proven on day one.

## 1. Principles

1. **Models point, code quotes.** A model returns IDs of transcript lines and policy paragraphs. The app looks up the words, the time and the position itself, so a quote or highlight can't be invented.
2. **Code decides.** Prism returns probabilities. A small, tested function turns them into a result.
3. **Doubt has a home.** Any failure or low confidence becomes "ask in writing", never "doesn't match".
4. **Pay once.** Every API result is saved. Restarting or changing the screen costs nothing.

## 2. Overview

```mermaid
flowchart LR
    subgraph Browser
        UI[Next.js pages<br/>upload, results, evidence view]
        FBC[Firebase web SDK<br/>Google sign-in]
    end
    subgraph Server["One Node.js server"]
        API[Route handlers]
        RUN[Pipeline runner]
        DEC[decideVerdict<br/>plain code]
        AUTH[Session check<br/>Firebase Admin]
        FILES[(Recordings and PDFs<br/>on a mounted volume)]
    end
    DB[(PostgreSQL on Neon<br/>through Prisma)]
    FB[Firebase Authentication]
    subgraph Sarvam
        STT[Saaras v4 batch]
        DOC[Document AI Parse]
        LLM[Sarvam 105B]
        PRI[Sarvam Prism]
        TTS[Bulbul v4 Flash]
        DIC[Dictate]
    end
    UI <--> API --> RUN
    FBC <--> FB
    API --> AUTH --> FB
    API & RUN <--> FILES
    API <--> DB
    RUN <--> DB
    RUN --> STT & DOC & LLM & PRI & TTS & DIC
    RUN --> DEC
```

| Choice | Why | Given up |
|---|---|---|
| One Next.js app, TypeScript | One person, five days, one deploy | Separate scaling of web and worker |
| Vercel, deployed by GitHub Actions | Quick to set up, and enough for the landing page and sign-in | Uploads and long jobs as designed below don't fit it; see "Hosting" |
| PostgreSQL on Neon, through Prisma ORM 7 | Typed queries and tracked migrations; results survive a redeploy | A network call per query, and an outside service that holds transcripts and policy text |
| Recordings and PDFs as files on a mounted volume | Too large for the database, and range requests are simple | More than one server |
| Firebase Authentication, Google sign-in only | No passwords to store, and each case gets an owner | A sign-in step before live checks |
| No vector database | A 60-page policy should fit in 105B's 128K-token context **[test]** | Very long documents |
| No agent framework | The steps never change order | Nothing we need |

### Hosting

The app deploys to Vercel. `.github/workflows/ci.yml` runs formatting, lint, type checks and a build on every pull request and push. A push to `main` that passes is then deployed to production, but only once the repository variable `VERCEL_DEPLOY` is set to `true`. It is off for now.

**Not settled:** the rest of this document assumes one long-running server with a mounted volume. Vercel Functions have no lasting disk, limit how large a request can be, and stop after a time limit. Before building uploads or the pipeline, choose one:

1. Stay on Vercel. The browser uploads straight to private object storage, and each pipeline step runs as its own short job.
2. Keep the pages on Vercel and run the pipeline on a long-running host such as Railway.
3. Move everything to a long-running host.

## 3. Pipeline

```mermaid
flowchart TD
    A[Recording] --> A1[1. Transcribe<br/>Saaras batch]
    M[Spoken recollection] --> M1[1b. Dictate]
    A1 --> P[3. List promises<br/>105B]
    M1 --> P
    B[Policy PDF] --> B1[2. Read policy<br/>Document AI Parse]
    B1 --> C[4. Find candidate clauses<br/>105B]
    P --> C
    C --> D[5. Score<br/>Prism]
    D --> E[6. Decide<br/>plain code]
    E --> F[7. Summary, questions, letter<br/>105B, Bulbul, templates]
```

Steps 1 and 2 run in parallel. Each step saves its output before the next begins, so a restart resumes from the last finished step.

### Step 1: Transcribe
- Batch API, because the REST API stops at 30 seconds and has no speaker labels.
- `saaras:v4`, `mode: "codemix"`, `withDiarization: true`, `numSpeakers: 2`, plus `keyterms` such as "surrender value" and "maturity".
- Each entry in `diarized_transcript.entries` becomes an **utterance**: `u1`, `u2`, and so on, with text, start, end and speaker.
- Treat `speaker_id` as an opaque label. 105B guesses which speaker is the seller, and the user confirms.

**1b, no recording:** Dictate cleans up the user's account. Clips are limited to 30 seconds, so longer accounts use a Dictate job. These utterances get `source: "recollection"` and no playable time.

### Step 2: Read the policy
- Parse accepts 20 pages per request. `pdf-lib` cuts longer files into 20-page chunks, sent in parallel.
- `language: "en-IN"` and `digital_text: true`, which reads a digital PDF's own text and falls back to OCR for poor pages.
- `getResults()` returns blocks with `block_id`, `text`, `layout_tag` and `bbox_norm` (positions from 0 to 1).
- **Chunk trap:** page numbers and block IDs restart in every chunk. Add the page offset and rebuild IDs as `p{page}-b{n}` straight away.
- If a chunk fails, or a job ends `partially_completed`, record the missing pages and tell the user. A missing page must not look like a missing clause.

### Step 3: List promises
105B receives the numbered utterances and returns JSON:

```json
{ "promises": [ {
  "utterance_ids": ["u14", "u15"],
  "claim_en": "The policy guarantees a 12% annual return.",
  "category": "returns",
  "is_specific": true
} ] }
```

- Categories: `returns`, `lock_in`, `premium_term`, `surrender`, `cover`, `tax`, `other`.
- `claim_en` is in English because Prism clears 90% confidence on about 68.5% of English answers, against 38.4% in Indian languages.
- Vague talk ("very good plan") gets `is_specific: false` and goes straight to "ask in writing".
- The app checks the JSON with Zod and rejects any utterance ID that doesn't exist.

### Step 4: Find candidate clauses
105B receives all promises and all policy blocks, and returns up to three `block_ids` per promise. It is told to prefer clauses that *limit* the promise.
- Unknown block IDs are dropped.
- If nothing is found, retry once for that promise alone. Still nothing means "ask in writing".

### Step 5: Score with Prism
One request per promise, with one `choice` question per candidate clause. Prism counts the shared state only once per request.

```json
{
  "model": "sarvam-prism",
  "state": {
    "promise": "The policy guarantees a 12% annual return.",
    "clauses": { "p7-b3": "Returns are illustrative and not guaranteed..." }
  },
  "questions": {
    "p7-b3": {
      "type": "choice",
      "instructions": "How does clause p7-b3 relate to the promise?",
      "criteria": {
        "supports": "The clause confirms the promise",
        "contradicts": "The clause states something that cannot be true if the promise is true",
        "unrelated": "The clause neither confirms nor denies the promise"
      }
    }
  }
}
```

Use `probabilities`, not `confidence`. Prism's published calibration figures refer to the probability.

### Step 6: Decide
`decideVerdict()` is a pure function: no network, no model, fully unit-tested.

```ts
type ClauseScore = { blockId: string; supports: number; contradicts: number; unrelated: number };
type Verdict =
  | { result: "matches" | "doesnt_match"; blockId: string }
  | { result: "ask_in_writing"; reason: "vague" | "no_clause" | "low_confidence" | "conflicting" };

function decideVerdict(isSpecific: boolean, scores: ClauseScore[]): Verdict;
```

The verdict type can't hold a "doesn't match" without a `blockId`, so the PRD's "no evidence, no verdict" rule is enforced by the compiler. The thresholds are open decision 1 in the PRD.

### Step 7: Explain
- **Summary:** 105B writes it from the saved results only, and Bulbul speaks it. Limit: 2,500 characters per REST request.
- **Questions:** one per "ask in writing" result.
- **Letter:** a fixed template filled in by code, including all date logic.

## 4. Data

```mermaid
erDiagram
    CASE ||--o{ STEP : "tracks"
    CASE ||--o{ UTTERANCE : has
    CASE ||--o{ BLOCK : has
    CASE ||--o{ PROMISE : has
    PROMISE ||--o{ CLAUSE_SCORE : "scored against"
    BLOCK ||--o{ CLAUSE_SCORE : "scored in"
    CASE { text id PK
           text owner_uid "Firebase user ID"
           text mode "recording or recollection"
           date received_on
           timestamptz expires_at }
    STEP { text name
           text status
           text sarvam_job_id
           text error }
    UTTERANCE { text id
                text speaker
                real start_s
                real end_s
                text text }
    BLOCK { text id
            int page
            text text
            real_array bbox_norm }
    PROMISE { text id
              text claim_en
              text category
              boolean is_specific
              text_array utterance_ids
              text result
              text result_block_id
              text result_reason }
    CLAUSE_SCORE { real supports
                   real contradicts
                   real unrelated }
```

- PostgreSQL, managed by Prisma. The schema is `prisma/schema.prisma`, and every change goes through a migration.
- IDs such as `u1` and `p7-b3` are unique only inside a case, so those tables use `(case_id, id)` as the primary key.
- Name the Prisma model for `PROMISE` `SalesPromise`. A model called `Promise` would clash with JavaScript's own `Promise`.
- Deleting a case cascades to all its rows. Its files are deleted in the same operation, and the hourly job removes any left behind.
- There is no user table. Firebase holds the account, and the database stores only `owner_uid`.
- The sample case is read from `fixtures/sample/`, not from the database.

**Connections:** the app uses `DATABASE_URL`, Neon's pooled address. Prisma's command line uses `DIRECT_URL`, the direct address, because migrations need it. The app shares one `PrismaClient`, created with the `@prisma/adapter-pg` driver adapter.

Saving `sarvam_job_id` as soon as a job is created means a restart picks up polling instead of paying again. Parse also accepts an `Idempotency-Key` header, so a retried submission returns the original job.

**API cache:** key = hash of model, parameters and input. Development runs reuse it.

## 5. App routes

| Route | Purpose |
|---|---|
| `POST /api/session` | Exchange a Firebase ID token for a session cookie |
| `DELETE /api/session` | Sign out |
| `POST /api/cases` | Create a case from uploads; returns its ID |
| `GET /api/cases/:id` | Status of each step, and results so far (polled every 3 seconds) |
| `PATCH /api/cases/:id/seller` | Confirm which speaker is the salesperson |
| `GET /api/cases/:id/audio` | Recording, with range requests so clips can seek |
| `GET /api/cases/:id/policy` | Policy PDF |
| `POST /api/cases/:id/summary` | Create or return the spoken summary |
| `DELETE /api/cases/:id` | Delete files and rows |

Case IDs are long and random, but an ID alone opens nothing. Every `/api/cases` route and case page needs a valid session, and returns 404 unless `owner_uid` matches the signed-in user. The sample has its own public page.

**Sign-in:**

1. The browser signs in with Google through the Firebase web SDK and gets an ID token.
2. It posts the token to `/api/session`. The server checks the request's origin, verifies the token with Firebase Admin, and requires a sign-in from the last 5 minutes.
3. The server sets a Firebase session cookie: `HttpOnly`, `SameSite=Lax`, `Secure` in production, valid for 5 days.
4. The browser signs out of the Firebase web SDK, so the cookie is the only session.
5. Pages and route handlers verify the cookie with Firebase Admin, close to the data they read.

**Evidence view:** PDF.js draws the page. The highlight is a box placed with `bbox_norm` multiplied by the drawn page size, so it stays right at any zoom **[test]**. The audio player seeks to `start_s` and stops at `end_s`.

## 6. Folder layout

```
src/app/              pages and route handlers
src/components/       shared components
src/pipeline/         one file per step, plus the runner
src/pipeline/decide.ts    decideVerdict and its tests
src/sarvam/           the only code that calls Sarvam: client, retries, cache
prisma/               schema.prisma and migrations
prisma.config.ts      settings for Prisma's command line
src/db/               the shared Prisma client and all queries
src/generated/prisma/ generated client, ignored by git
src/lib/firebase/admin.ts  Firebase Admin, server only
src/lib/firebase/client.ts Firebase web SDK, browser only
src/lib/session.ts         reads and verifies the session cookie
src/letter/           date rules and template
fixtures/sample/      sample recording, policy and saved results
eval/                 30 labelled pairs and the scoring command
```

## 7. When things fail

| Failure | Behaviour |
|---|---|
| `429` | Wait for `Retry-After`, then retry |
| `502`, `503` | Retry with growing delays, up to 4 times |
| `402`, out of credits | Stop, show "live checks are paused", keep the sample working |
| Other `4xx` | Don't retry. Save the error and mark the step failed |
| Model returns bad JSON | Retry once with the validation error, then fail the step |
| Prism fails for one promise | That promise becomes "ask in writing" |
| Database unreachable | Retry briefly, then show the step as failed. The sample keeps working, since it needs no database |
| Session missing or expired | Return 401 and ask the user to sign in. Running steps continue |
| Firebase unreachable | Live checks can't be opened. The sample keeps working |
| Job still running after 10 minutes | Mark as timed out, offer a retry |

Poll speech jobs no faster than every 5 seconds: pay-as-you-go allows 20 batch requests a minute. That also limits us to roughly one live recording at a time, so live cases are queued.

105B reasons by default, and those tokens count toward `max_tokens`. Set the limit explicitly and leave room; the entry plan allows 4,096. If promises plus clauses don't fit, split step 4 by category.

## 8. Security and privacy

- The Sarvam key, Firebase service account and database URLs stay on the server. `.env` is ignored by git.
- The Firebase web config, including its API key, is public by design. It identifies the project and grants no access to cases.
- Check the session and the case owner on the server for every read, change and delete. Hiding a button is not a check.
- Only Firebase Authentication is used. Firestore, Realtime Database and Cloud Storage stay off.
- **Uploads are untrusted.** Check the real file type, size (25 MB) and page count (60). Never use the original filename as a path.
- **Text inside a policy or pitch could contain instructions to the model.** 105B has no tools, can only return known IDs and short text, and its output is displayed as plain text, never as HTML. Parse returns tables as HTML, so strip or sanitise those too.
- Live uploads need sign-in and an access code and have a daily spending cap.
- An hourly job deletes cases older than 24 hours. Neon's restore history can hold deleted rows for longer; see PRD open decision 4. Logs hold IDs and timings, never transcripts or policy text.

## 9. Testing

| Level | What |
|---|---|
| Unit | `decideVerdict`, chunk page offsets, date rules at 29, 30 and 31 days |
| Access | No session gets 401; another user's case gets 404, on every case route |
| Contract | Saved Sarvam responses parsed by our schemas |
| Accuracy | `eval/`: 30 hand-labelled promise and clause pairs, 10 of each result, labelled **before** running the model |
| End to end | The sample case, from saved results |

Accuracy output is a 3×3 table of labelled against predicted, plus the count of false "doesn't match" results. Build a separate small set for tuning thresholds, so the 30 pairs stay a fair test.

## 10. Cost of one check

5-minute recording, 20-page policy, pay-as-you-go prices before GST:

| Item | Calculation | Cost |
|---|---|---|
| Transcription with speakers | 5 min × ₹0.59 | ₹2.95 |
| Parse | 20 pages × ₹0.50 | ₹10.00 |
| 105B | about 60K tokens in, 8K out (estimate) | about ₹0.80 |
| Prism | about 15K tokens (estimate) | about ₹0.06 |
| Bulbul | 1,000 characters | ₹2.00 |
| **Total** | | **about ₹16** |

₹100 of free credit covers about six full checks.

## 11. Prove on day one

The first five are about Sarvam, the last two about setup.

1. Speaker labels and times are usable on a phone-quality Hinglish recording.
2. `bbox_norm` lines up with the PDF.js page, including with `digital_text: true`.
3. 105B returns valid JSON with `response_format`, using real IDs only.
4. A 60-page policy fits in one 105B request.
5. How long batch transcription and Parse take. The docs say only "minutes" for batch.
6. A migration runs against Neon, and the app reads a row back through Prisma.
7. Google sign-in works on the deployed address, which must be listed under Firebase's authorized domains.

## Sources

[Batch speech to text](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/batch-api) · [Parse response](https://docs.sarvam.ai/doc-ai/parse/response-format) · [Parse options](https://docs.sarvam.ai/doc-ai/parse/configuration) · [Prism](https://docs.sarvam.ai/api/token-factory/models/sarvam-prism) · [Decisions API](https://docs.sarvam.ai/api/token-factory/decisions-api) · [Sarvam 105B](https://docs.sarvam.ai/api/token-factory/models/sarvam-105b) · [Pricing](https://docs.sarvam.ai/api/getting-started/pricing) · [Rate limits](https://docs.sarvam.ai/api/getting-started/rate-limits) · [Prisma 7 with PostgreSQL](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/postgresql) · [Firebase session cookies](https://firebase.google.com/docs/auth/admin/manage-cookies)
