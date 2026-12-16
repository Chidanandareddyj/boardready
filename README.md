# BoardReady

**One topic in. A ready-to-teach lesson pack out.**

A teacher types a topic and class (6–10), picks a subject and language
(English / Hindi), and BoardReady generates a complete lesson pack:

- **5–7 chalkboard-style board slides** — what to write and say, with board notes
- **A printable A4 worksheet** — Remember / Understand / Apply-and-think sections
- **A 5-question quiz with answer key** and explanations
- Learning objectives, key terms, and homework

Every section is **editable as plain text before printing**. Packs can be
copied as text, printed (worksheet + quiz + teacher answer key), or shared
with a read-only link. No sign-up, free to use, works on a phone.

Built for teachers like my mother, who teaches Social Studies and prepares
tomorrow's lesson, worksheet and quiz by hand every evening. BoardReady
does the first draft of that evening work.

Entry to the **AWS Amplify Your Ideas Competition**, category `#social-good`.

## Screenshots

| Landing (desktop) | Landing (mobile, 390px) | Shared pack (mobile) |
| --- | --- | --- |
| ![Landing desktop](screenshots/home-1280.png) | ![Landing mobile](screenshots/home-390.png) | ![Shared pack](screenshots/share-mobile-390.png) |

Print output (worksheet + quiz + answer key, A4): [screenshots/print-worksheet-quiz.pdf](screenshots/print-worksheet-quiz.pdf)

## How it works

```
Teacher form ──► POST /api/generate ──► LLM configured?
                                        ├─ yes ─► structured JSON ─► zod schema
                                        │          validation (+1 retry) ─► pack
                                        └─ no / error / rate-limited
                                                   ─► deterministic demo
                                                      generator ─► pack
Pack ──► edit as text ──► print (A4 stylesheet) / copy / share link
Share link: pack compressed into the URL itself — no database, no account
```

- **Next.js (App Router) + TypeScript**, hosted on **AWS Amplify** (Basic/free tier).
- **LLM, server-side only**: one call per pack to any OpenAI-compatible
  chat-completions endpoint, structured JSON output, strict zod schema
  validation with one self-correcting retry (`lib/llm.ts`, `lib/schema.ts`).
- **Never a dead app**: with no API key, on LLM failure, or past the rate
  limit, generation falls back to a deterministic demo generator
  (`lib/demo.ts`) — two hand-authored cached packs (French Revolution,
  Photosynthesis) plus subject-aware templates in English and Hindi.
  Demo packs are labelled in the UI.
- **Share links without storage (v1)**: the pack is compressed into the
  URL (`lib/share.ts`). Trade-offs: links are long (~3k characters),
  anyone with the link can read the pack, and a shared pack can't be
  revoked. A database-backed short ID is the v2 upgrade; the schema
  doesn't change.
- **Rate-limit stub**: in-memory, per instance, `RATE_LIMIT_PER_HOUR`
  (default 10/IP/hour). Hitting it serves a demo pack, never an error.
  A shared store (DynamoDB/Upstash) is the production upgrade.
- **Print-first**: `@media print` renders only the worksheet, quiz and
  teacher answer key as A4 pages with writing lines (`app/globals.css`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 — works with no API key (demo mode)
```

To enable real LLM generation, copy `.env.example` to `.env.local` and set:

| Variable | Meaning |
| --- | --- |
| `LLM_API_KEY` | Server-side key for an OpenAI-compatible endpoint. Never commit it. |
| `LLM_BASE_URL` | e.g. `https://api.openai.com/v1`, OpenRouter, Groq |
| `LLM_MODEL` | Cheapest capable model, e.g. `gpt-4o-mini` |
| `RATE_LIMIT_PER_HOUR` | Generations per IP per hour (default 10) |

```bash
npm run build      # production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Running cost

- **Hosting**: AWS Amplify Basic — $0 (allowances pause when exhausted,
  never billed). The cached/demo path keeps the app useful even then.
- **LLM**: one call per pack, roughly 1.5–2.5k tokens. On a mini-class
  model that is well under ₹1 per lesson pack (estimate; depends on
  provider/model). Demo mode costs ₹0.
- **Storage**: ₹0 in v1 — share links carry the pack in the URL.

## Roadmap (v2)

Accounts and pack history · database-backed short share links · more
languages (Telugu, Tamil, Marathi…) · chapter-wise curriculum packs ·
school admin sharing.

## Licence

MIT — see [LICENSE](LICENSE).
