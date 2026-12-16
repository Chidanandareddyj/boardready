# BoardReady — progress log

## 2026-12-16 — MVP v1 built locally

Approved by Chidananda on 16 Dec 2026 ("Approve BoardReady — start
building"). Fresh repo, fresh code; nothing copied from ByteLearn.
Local only: no GitHub repo, no deploy, no AWS/Builder account actions —
those need his account steps (see "Next steps needing Chidananda").

Built:
- Next.js App Router + TypeScript, chalk-and-slate design (Caveat chalk
  headings, wood-framed board, ruled-paper worksheet), fully responsive.
- Generate flow: topic + class 6–10 + subject + English/Hindi →
  5–7 board slides, printable A4 worksheet, 5-question quiz + answer
  key, objectives, key terms, homework. Progress states while generating.
- Every section editable as plain text before printing; edits flow into
  print, copy-as-text, and the share link.
- Print stylesheet: worksheet + quiz + teacher answer key as A4 pages
  with name/class/date lines and writing lines.
- Landing page with a live example pack (Class 8 French Revolution,
  hand-authored) — no sign-up to try.
- Shareable read-only link per pack: pack compressed into the URL
  (lz-string), no database. Limitation documented in README/lib/share.ts.
- LLM path: server-side `/api/generate`, OpenAI-compatible endpoint via
  `LLM_API_KEY` / `LLM_BASE_URL` / `LLM_MODEL`, structured JSON, zod
  schema validation + one retry. `.env.example` only; no secrets.
- No-key fallback: deterministic demo generator (2 cached hand-authored
  packs + subject-aware English/Hindi templates), labelled "demo pack"
  in the UI. Also the fallback on LLM error and rate-limit.
- Rate-limit stub: in-memory, 10/IP/hour default, serves demo pack
  instead of erroring.
- README (architecture, screenshots, running cost), MIT licence,
  amplify.yml build spec.

Verified (16 Dec 2026, local prod build on :3100):
- `npm install` OK; `npm run typecheck` clean; `npm run lint` clean;
  `npm run build` passes (routes: `/`, `/api/generate`, `/pack/[data]`).
- API smoke: English + Hindi generation with no API key return complete
  packs; invalid body returns 400.
- Browser smoke (Playwright + Chromium): generate flow end-to-end,
  worksheet/quiz/answer-key tabs, edit mode, copy share link
  (~3,061 chars) → share page HTTP 200 with correct pack, print area
  rendered to A4 PDF (screenshots/print-worksheet-quiz.pdf).
- Responsive overflow: 0 horizontal overflow at 360 / 390 / 430 / 768 /
  1280px (scrollWidth == clientWidth at every width). Screenshots in
  screenshots/.

Known gaps:
- Real LLM path untested end-to-end (no key provided yet) — code path is
  exercised only up to the demo fallback. Test with his chosen key.
- Generic demo packs are template-structured around the topic, not
  topic-expert content; only the 2 cached packs are hand-authored.
  Hindi demo mode is template Hindi; full Hindi quality needs the LLM.
- Share links are long and irrevocable (by design in v1, documented).
- Rate limit is per-instance in-memory (documented stub).
- No accounts/history (v2, per plan).

Next steps needing Chidananda:
1. AWS Builder ID + profile + Join the hackathon (~10 min, his account).
2. Approve creating the public GitHub repo (MIT) and pushing this code.
3. Choose an LLM provider/key (cheapest capable model) and set it in
   Amplify env vars — never in chat or in the repo.
4. AWS account + Amplify deploy; install the AWS Agent Toolkit Amplify
   skill and keep proof (screenshots/terminal log) for submission.
5. Then: demo video (<3 min), 500+ word Builder Center article,
   publish project before 15 Jan 2027 11:59pm PT.
