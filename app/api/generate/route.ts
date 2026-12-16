import { NextResponse } from "next/server";
import { generateRequestSchema } from "@/lib/schema";
import { demoPack } from "@/lib/demo";
import { llmConfigured, llmPack } from "@/lib/llm";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

/**
 * POST /api/generate
 * Body: { topic, classLevel (6-10), subject, language ("en" | "hi") }
 *
 * Order of defence so judging never hits a dead app:
 *   1. LLM configured + within rate limit  -> real generation
 *   2. LLM error / invalid output          -> demo pack, source labelled
 *   3. Rate limit hit                      -> demo pack, source labelled
 *   4. No LLM key                          -> demo pack
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = generateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please give a topic, class (6-10), subject and language." },
      { status: 400 },
    );
  }
  const req = parsed.data;

  if (!llmConfigured()) {
    return NextResponse.json({ pack: demoPack(req), mode: "demo" });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const { allowed } = checkRateLimit(ip);
  if (!allowed) {
    return NextResponse.json({
      pack: demoPack(req, "demo-fallback"),
      mode: "demo-fallback",
      note: "Hourly generation limit reached — showing a demo pack instead.",
    });
  }

  try {
    const pack = await llmPack(req);
    return NextResponse.json({ pack, mode: "llm" });
  } catch (err) {
    console.error("LLM generation failed, serving demo pack:", err);
    return NextResponse.json({
      pack: demoPack(req, "demo-fallback"),
      mode: "demo-fallback",
      note: "Live generation hiccup — showing a demo pack instead.",
    });
  }
}
