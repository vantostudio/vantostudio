import Anthropic from "@anthropic-ai/sdk";
import { askLimits, askSystemPrompt } from "@/data/assistant";

/**
 * The model behind "Ask Vanto". Answers are a few sentences, so the cost per
 * conversation is driven by this choice far more than by anything else here.
 */
const MODEL = process.env.ASK_VANTO_MODEL ?? "claude-opus-5-5";

// Reads ANTHROPIC_API_KEY. Built lazily so a missing key is a clean 503
// rather than a crash at import time.
let client: Anthropic | undefined;

/**
 * A soft per-address brake. Memory is per server instance, so this slows a
 * single visitor hammering the demo; it is not a substitute for a spend limit
 * on the API key itself.
 */
const WINDOW_MS = 10 * 60 * 1000;
const WINDOW_REQUESTS = 24;
const recent = new Map<string, number[]>();

function allowed(address: string) {
  const now = Date.now();
  const hits = (recent.get(address) ?? []).filter((time) => now - time < WINDOW_MS);
  if (hits.length >= WINDOW_REQUESTS) {
    recent.set(address, hits);
    return false;
  }
  hits.push(now);
  recent.set(address, hits);
  // Keep the map from growing without bound on a long-lived instance.
  if (recent.size > 2000) recent.delete(recent.keys().next().value as string);
  return true;
}

/** Plain text turns only, strictly alternating and ending on the visitor. */
function parseMessages(value: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  if (!value || typeof value !== "object") return null;
  const input = (value as { messages?: unknown }).messages;
  if (!Array.isArray(input) || input.length === 0 || input.length > askLimits.turns * 2 - 1) return null;

  const messages: Anthropic.Beta.BetaMessageParam[] = [];
  for (const [index, item] of input.entries()) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    const expected = index % 2 === 0 ? "user" : "assistant";
    if (role !== expected || typeof content !== "string") return null;
    const text = content.trim();
    // Replies are capped far above anything the assistant writes, so a
    // forged "assistant" turn cannot be used to smuggle in a long prompt.
    if (!text || text.length > (role === "user" ? askLimits.message : 2000)) return null;
    messages.push({ role: expected, content: text });
  }
  return messages.length % 2 === 1 ? messages : null;
}

export async function POST(request: Request) {
  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) {
    return Response.json({ error: "That message could not be read." }, { status: 400 });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "The assistant is not configured." }, { status: 503 });
  }
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowed(address)) {
    return Response.json({ error: "Too many messages. Try again in a few minutes." }, { status: 429 });
  }

  client ??= new Anthropic();
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 2000,
    // Short conversational answers: the lowest effort is the right fit.
    output_config: { effort: "low" },
    // If the model declines a message, let the API retry it on its default
    // substitute instead of returning nothing.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: askSystemPrompt, cache_control: { type: "ephemeral" } }],
    messages,
  });

  // Surface a failure that happens before the first token as a status code,
  // so the panel can tell "offline" from "busy" instead of showing nothing.
  const events = stream[Symbol.asyncIterator]();
  let first: IteratorResult<Anthropic.Beta.BetaRawMessageStreamEvent>;
  try {
    first = await events.next();
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return Response.json({ error: "The assistant is busy. Try again shortly." }, { status: 429 });
    }
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      return Response.json({ error: "The assistant is not configured." }, { status: 503 });
    }
    return Response.json({ error: "The assistant could not answer." }, { status: 502 });
  }

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for (let next = first; !next.done; next = await events.next()) {
          const event = next.value;
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (error) {
        // Mid-answer failure: end the stream in error so the panel discards
        // the partial reply rather than presenting it as complete.
        controller.error(error);
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
