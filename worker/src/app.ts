/**
 * The HTTP side: which address does what.
 * /mcp is the MCP server (Streamable HTTP, stateless), /chat the home page chat, / says what this is.
 */
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { answer, validate, type Ai, type ChatEvent } from "./chat.ts";
import type { Knowledge } from "./knowledge.ts";
import { createServer } from "./mcp.ts";

/** What Cloudflare gives the Worker (wrangler.jsonc): the AI models and a rate limiter. */
export type Env = { AI?: Ai; CHAT_LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> } };

// The MCP server is open to any website or AI client: it is read-only and serves only public pages.
const OPEN = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Protocol-Version, Mcp-Session-Id, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Protocol-Version, Mcp-Session-Id",
  "Access-Control-Max-Age": "86400",
};
const BUSY = "The chat is resting for today: it runs on a free daily allowance, and that is used up. Copy the prompt on this page and ask your own AI instead, or try again tomorrow.";

function headers(r: Response, h: Record<string, string>): Response {
  const out = new Response(r.body, r);
  for (const [k, v] of Object.entries(h)) out.headers.set(k, v);
  return out;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });
}

export function makeApp(k: Knowledge, base: string) {
  // The chat only answers the website itself (and a local copy of it while it is being worked on).
  const chatCors = (origin: string | null): Record<string, string> => ({
    "Access-Control-Allow-Origin": origin && (origin === base || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) ? origin : base,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  });

  async function chat(request: Request, env: Env): Promise<Response> {
    if (!env.AI) return json({ error: "The chat is not set up here." }, 503);
    if (env.CHAT_LIMIT) {
      const { success } = await env.CHAT_LIMIT.limit({ key: request.headers.get("cf-connecting-ip") ?? "unknown" });
      if (!success) return json({ error: "That was a lot of questions in a short time. Wait a minute and ask again." }, 429);
    }
    let body: unknown;
    try { body = await request.json(); } catch { return json({ error: "Send JSON." }, 400); }
    const turns = validate(body);
    if (typeof turns === "string") return json({ error: turns }, 400);
    const ai = env.AI;

    // Without Accept: text/event-stream (pages cached from before the chat streamed) the answer comes as one JSON object.
    if (!(request.headers.get("Accept") ?? "").includes("text/event-stream")) {
      let text = "", sources: string[] = [], error = "";
      try {
        await answer(k, base, ai, turns, async (e) => {
          if (e.type === "text") text += e.text;
          if (e.type === "reset") text = "";
          if (e.type === "sources") sources = e.sources;
        });
      } catch (e) {
        const m = String((e as Error)?.message ?? e);
        console.error("chat failed:", m.slice(0, 300));
        error = /4006|allocation|quota|neurons/i.test(m) ? BUSY : "Something went wrong. Try again in a moment.";
      }
      return error ? json({ error }, error === BUSY ? 503 : 502) : json({ answer: text.trim(), sources });
    }

    // The answer is streamed as Server-Sent Events while it is written; errors after this point arrive as an event.
    const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
    const writer = writable.getWriter();
    const enc = new TextEncoder();
    let open = true;
    const emit = async (e: ChatEvent) => {
      if (!open) throw new Error("the visitor left");
      try { await writer.write(enc.encode(`data: ${JSON.stringify(e)}\n\n`)); } catch { open = false; throw new Error("the visitor left"); }
    };
    (async () => {
      try {
        await answer(k, base, ai, turns, emit);
      } catch (e) {
        const text = String((e as Error)?.message ?? e);
        if (open) {
          console.error("chat failed:", text.slice(0, 300)); // the error only, never the conversation
          await emit({ type: "error", error: /4006|allocation|quota|neurons/i.test(text) ? BUSY : "Something went wrong. Try again in a moment." }).catch(() => {});
        }
      }
      if (open) await emit({ type: "done" }).catch(() => {});
      await writer.close().catch(() => {});
    })();
    return new Response(readable, { headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform" } });
  }

  return {
    async fetch(request: Request, env: Env = {}): Promise<Response> {
      const { pathname } = new URL(request.url);

      if (pathname === "/chat") {
        const cors = chatCors(request.headers.get("Origin"));
        if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
        if (request.method !== "POST") return headers(json({ error: "Use POST." }, 405), cors);
        return headers(await chat(request, env), cors);
      }

      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: OPEN });

      if (pathname === "/mcp") {
        // Stateless: no sessions, so nothing to open with GET or close with DELETE. Each POST is answered on its own.
        if (request.method !== "POST") return headers(new Response("Method not allowed: this MCP server is stateless, use POST.\n", { status: 405, headers: { Allow: "POST, OPTIONS" } }), OPEN);
        const server = createServer(k, base);
        const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true, maxRequestBodySize: 64 * 1024 });
        await server.connect(transport);
        return headers(await transport.handleRequest(request), OPEN);
      }

      if (pathname === "/" && request.method === "GET") {
        const url = new URL("/mcp", request.url);
        if (url.hostname !== "localhost" && url.hostname !== "127.0.0.1") url.protocol = "https:";
        return headers(new Response(`Ask Emil: Emil Hermansson's CV, for AI assistants.\n\nMCP server (Streamable HTTP, no sign-in): ${url.href}\nThe website: ${base}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } }), OPEN);
      }
      return headers(new Response("Not found. The MCP server is at /mcp.\n", { status: 404 }), OPEN);
    },
  };
}
