# Vaada: Architecture

How Vaada turns a sales recording and a policy PDF into evidence-backed results. Requirements are in [PRD.md](./PRD.md).

**Status:** design, 24 December 2026. API details come from Sarvam's docs and the published `sarvamai` 1.1.25 types. Nothing has been run against the live API yet; items marked **[test]** must be proven on day one.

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
    end
    subgraph Server["One Node.js server"]
        API[Route handlers]
        RUN[Pipeline runner]
        DEC[decideVerdict<br/>plain code]
        DB[(SQLite + files<br/>on a mounted volume)]
    end
    subgraph Sarvam
        STT[Saaras v4 batch]
        DOC[Document AI Parse]
        LLM[Sarvam 105B]
        PRI[Sarvam Prism]
        TTS[Bulbul v4 Flash]
        DIC[Dictate]
    end
    UI <--> API --> RUN
    API <--> DB
    RUN <--> DB
    RUN --> STT & DOC & LLM & PRI & TTS & DIC
    RUN --> DEC
```

| Choice | Why | Given up |
|---|---|---|
| One Next.js app, TypeScript | One person, five days, one deploy | Separate scaling of web and worker |
| A long-running Node host (such as Railway), not serverless | Recordings and PDFs are large, and jobs run for minutes | Automatic scaling |
| SQLite and local files | No extra service to set up | More than one server |
| No vector database | A 60-page policy should fit in 105B's 128K-token context **[test]** | Very long documents |
| No agent framework | The steps never change order | Nothing we need |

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
           text mode "recording or recollection"
           text received_on
           text expires_at }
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
            text bbox_norm }
    PROMISE { text id
              text claim_en
              text category
              text utterance_ids
              text result }
    CLAUSE_SCORE { real supports
                   real contradicts
                   real unrelated }
```

Saving `sarvam_job_id` as soon as a job is created means a restart picks up polling instead of paying again. Parse also accepts an `Idempotency-Key` header, so a retried submission returns the original job.

**API cache:** key = hash of model, parameters and input. Development runs reuse it.

## 5. App routes

| Route | Purpose |
|---|---|
| `POST /api/cases` | Create a case from uploads; returns its ID |
| `GET /api/cases/:id` | Status of each step, and results so far (polled every 3 seconds) |
| `PATCH /api/cases/:id/seller` | Confirm which speaker is the salesperson |
| `GET /api/cases/:id/audio` | Recording, with range requests so clips can seek |
| `GET /api/cases/:id/policy` | Policy PDF |
| `POST /api/cases/:id/summary` | Create or return the spoken summary |
| `DELETE /api/cases/:id` | Delete files and rows |

Case IDs are long and random, and act as the only key to a case, since there are no accounts.

**Evidence view:** PDF.js draws the page. The highlight is a box placed with `bbox_norm` multiplied by the drawn page size, so it stays right at any zoom **[test]**. The audio player seeks to `start_s` and stops at `end_s`.

## 6. Folder layout

```
app/                  pages and route handlers
src/pipeline/         one file per step, plus the runner
src/pipeline/decide.ts    decideVerdict and its tests
src/sarvam/           the only code that calls Sarvam: client, retries, cache
src/db/               schema and queries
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
| Job still running after 10 minutes | Mark as timed out, offer a retry |

Poll speech jobs no faster than every 5 seconds: pay-as-you-go allows 20 batch requests a minute. That also limits us to roughly one live recording at a time, so live cases are queued.

105B reasons by default, and those tokens count toward `max_tokens`. Set the limit explicitly and leave room; the entry plan allows 4,096. If promises plus clauses don't fit, split step 4 by category.

## 8. Security and privacy

- The API key stays on the server. `.env` is ignored by git.
- **Uploads are untrusted.** Check the real file type, size (25 MB) and page count (60). Never use the original filename as a path.
- **Text inside a policy or pitch could contain instructions to the model.** 105B has no tools, can only return known IDs and short text, and its output is displayed as plain text, never as HTML. Parse returns tables as HTML, so strip or sanitise those too.
- Live uploads need an access code and have a daily spending cap.
- An hourly job deletes cases older than 24 hours. Logs hold IDs and timings, never transcripts or policy text.

## 9. Testing

| Level | What |
|---|---|
| Unit | `decideVerdict`, chunk page offsets, date rules at 29, 30 and 31 days |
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

1. Speaker labels and times are usable on a phone-quality Hinglish recording.
2. `bbox_norm` lines up with the PDF.js page, including with `digital_text: true`.
3. 105B returns valid JSON with `response_format`, using real IDs only.
4. A 60-page policy fits in one 105B request.
5. How long batch transcription and Parse take. The docs say only "minutes" for batch.

## Sources

[Batch speech to text](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/batch-api) · [Parse response](https://docs.sarvam.ai/doc-ai/parse/response-format) · [Parse options](https://docs.sarvam.ai/doc-ai/parse/configuration) · [Prism](https://docs.sarvam.ai/api/token-factory/models/sarvam-prism) · [Decisions API](https://docs.sarvam.ai/api/token-factory/decisions-api) · [Sarvam 105B](https://docs.sarvam.ai/api/token-factory/models/sarvam-105b) · [Pricing](https://docs.sarvam.ai/api/getting-started/pricing) · [Rate limits](https://docs.sarvam.ai/api/getting-started/rate-limits)
