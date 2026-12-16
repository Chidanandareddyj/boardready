/**
 * Rate-limit stub (v1).
 *
 * In-memory, per server instance: it resets on redeploy/restart and does
 * not coordinate across Amplify instances. That is enough to stop casual
 * abuse of the LLM key during judging; a shared store (DynamoDB/Upstash)
 * is the production upgrade. Cached demo packs are never rate-limited
 * into a dead end — the API falls back to the demo generator instead of
 * erroring when the limit is hit (see app/api/generate/route.ts).
 */
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

export function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const limit = Number(process.env.RATE_LIMIT_PER_HOUR ?? "10") || 10;
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= limit) {
    hits.set(ip, recent);
    return { allowed: false, remaining: 0 };
  }
  recent.push(now);
  hits.set(ip, recent);
  return { allowed: true, remaining: limit - recent.length };
}
