import { lessonPackSchema, type GenerateRequest, type LessonPack } from "./schema";

/**
 * Real LLM generation (server-side only).
 *
 * Activates when LLM_API_KEY is set; works with any OpenAI-compatible
 * chat-completions endpoint (OpenAI, OpenRouter, Groq, ...) via
 * LLM_BASE_URL + LLM_MODEL. One call per lesson pack, structured JSON,
 * validated against the same zod schema the demo generator satisfies,
 * with one retry that feeds the validation error back to the model.
 * Any failure throws — the API route catches and falls back to the demo
 * generator so the app never dead-ends during judging.
 */

export function llmConfigured(): boolean {
  return Boolean(process.env.LLM_API_KEY);
}

function systemPrompt(): string {
  return [
    "You are BoardReady, a lesson-pack generator for school teachers in India (Classes 6-10, CBSE-style curriculum).",
    "Given a topic, class, subject and language, produce ONE complete lesson pack as JSON only — no markdown fences, no commentary.",
    "Write at the reading level of the class. Use Indian examples (markets, monsoon, trains, festivals, village and city life) where natural.",
    "Board slides are what the teacher writes/shows on the chalkboard: short lines, not paragraphs.",
    "The worksheet must be printable and answerable in a notebook. The quiz is 5 MCQs with exactly 4 options each, one correct answer, and a one-line explanation.",
    "If language is 'hi', write ALL content in Hindi (Devanagari), keeping proper nouns as needed.",
    "JSON shape:",
    JSON.stringify({
      title: "string",
      objectives: ["2-4 strings"],
      keyTerms: [{ term: "string", meaning: "string" }],
      slides: [{ title: "string", bullets: ["2-5 short strings"], boardNote: "optional string" }],
      worksheet: {
        instructions: "string",
        sections: [{ heading: "string", questions: ["2-6 strings"] }],
      },
      quiz: [
        { question: "string", options: ["4 strings"], answerIndex: 0, explanation: "string" },
      ],
      homework: "string",
    }),
    "Exactly 5-7 slides, 3-6 keyTerms, 3-4 worksheet sections, exactly 5 quiz questions.",
  ].join("\n");
}

async function callModel(messages: Array<{ role: string; content: string }>): Promise<string> {
  const base = (process.env.LLM_BASE_URL ?? "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.LLM_MODEL ?? "gpt-4o-mini";
  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.LLM_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.6,
      response_format: { type: "json_object" },
    }),
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) {
    throw new Error(`LLM endpoint returned ${res.status}`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("LLM returned no content");
  return content;
}

export async function llmPack(req: GenerateRequest): Promise<LessonPack> {
  const userPrompt =
    `Topic: ${req.topic}\nClass: ${req.classLevel}\nSubject: ${req.subject}\n` +
    `Language: ${req.language === "hi" ? "Hindi" : "English"}\nGenerate the lesson pack JSON now.`;

  let lastError = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    const messages = [
      { role: "system", content: systemPrompt() },
      { role: "user", content: userPrompt },
      ...(attempt > 0
        ? [
            {
              role: "user",
              content: `Your previous JSON failed validation: ${lastError}. Return corrected JSON only.`,
            },
          ]
        : []),
    ];
    const raw = await callModel(messages);
    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      lastError = "response was not valid JSON";
      continue;
    }
    const candidate = {
      ...(json as Record<string, unknown>),
      topic: req.topic,
      classLevel: req.classLevel,
      subject: req.subject,
      language: req.language,
      source: "llm" as const,
      generatedAt: new Date().toISOString(),
    };
    const parsed = lessonPackSchema.safeParse(candidate);
    if (parsed.success) return parsed.data;
    lastError = parsed.error.issues
      .slice(0, 5)
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
  }
  throw new Error(`LLM output failed schema validation: ${lastError}`);
}
