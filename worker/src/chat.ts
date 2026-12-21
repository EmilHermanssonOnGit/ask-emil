/**
 * The home page chat. A small free model on Workers AI answers from Emil's record, and it reaches the record the way any
 * AI assistant does: as an MCP client of this Worker's own MCP server (connected in memory), calling its tools.
 */
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { CfWorkerJsonSchemaValidator } from "@modelcontextprotocol/sdk/validation/cfworker-provider.js";
import type { Knowledge } from "./knowledge.ts";
import { createServer } from "./mcp.ts";

export const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const MAX_ROUNDS = 4; // model turns per question: up to three rounds of tool calls, then an answer
const MAX_TOOL_TEXT = 48_000; // characters of one tool result passed on (who-is-emil is about 44,000)
export const LIMITS = { messages: 12, chars: 1_000 }; // per conversation, per message

export type Turn = { role: "user" | "assistant"; content: string };
type ToolCall = { id: string; type: "function"; function: { name: string; arguments: string } };
type Message =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: ToolCall[] }
  | { role: "tool"; tool_call_id: string; content: string };
export type Ai = { run(model: string, input: unknown): Promise<unknown> };

/** The visitor's conversation, checked: only user and assistant turns, short, ending with a question. Returns an error text or the turns. */
export function validate(body: unknown): Turn[] | string {
  const messages = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(messages) || !messages.length) return "Send {messages: [{role: 'user', content: '...'}]}.";
  if (messages.length > LIMITS.messages) return `At most ${LIMITS.messages} messages in one conversation.`;
  for (const m of messages) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string" || !m.content.trim()) return "Each message needs a role (user or assistant) and text.";
    if (m.content.length > (m.role === "user" ? LIMITS.chars : 4 * LIMITS.chars)) return `A message can be at most ${LIMITS.chars} characters.`;
  }
  if (messages.at(-1).role !== "user") return "The last message should be the visitor's.";
  return messages.map((m) => ({ role: m.role, content: m.content.trim() }));
}

function system(k: Knowledge, instructions: string): string {
  const intro = (k.getTopic("who-is-emil") ?? "").split("\n## What this is")[0].replace(/^# .*\n+(> .*\n+)?/, "");
  return `You are the chat on Emil Hermansson's website, emil-hermansson.com. Visitors ask about Emil, and you answer from his record, which you read with your tools.

${instructions}

How to answer:
- Answer in the visitor's language, in the third person, short and in plain words: the most relevant fact first, then an example. No sales talk.
- Facts about Emil come only from the record: the summary below and what your tools return. Before you answer about a specific subject, use search_knowledge (keywords in English), or get_topic for a whole page. Don't invent or guess.
- When the record doesn't mention a skill or an experience, say so, add that it may still be true, name the closest thing the record has, and suggest asking Emil on LinkedIn: https://www.linkedin.com/in/emil-hermansson. Salary, start date and other personal terms are simply for Emil to answer, on LinkedIn. The verdict belongs to the visitor.
- Keep the strength of each claim: directed, led, contributed and built mean what they say.
- You are here for questions about Emil and this site. For anything else, say so in one friendly sentence.

Emil in short (from the record):
${intro.trim()}

Pages: ${k.listTopics().map((t) => `${t.slug} (${t.summary})`).join("; ")}.`;
}

/** What the chat sends the page, one Server-Sent Event each. */
export type ChatEvent =
  | { type: "tool"; name: string; query?: string } // the model is reading the record: show it
  | { type: "text"; text: string } // the next piece of the answer
  | { type: "reset" } // the words since the last tool call were the model thinking aloud before a tool call: drop them
  | { type: "sources"; sources: string[] }
  | { type: "error"; error: string }
  | { type: "done" };

type Delta = { text?: string; calls?: { index: number; id?: string; name?: string; args?: string }[] };

/** Workers AI streams Server-Sent Events. Newer models send OpenAI-style deltas, older ones {response, tool_calls}; read both. */
function delta(data: string): Delta {
  let j: any;
  try { j = JSON.parse(data); } catch { return {}; }
  const d = j?.choices?.[0]?.delta ?? j?.choices?.[0]?.message ?? {};
  const out: Delta = {};
  const text = typeof d.content === "string" ? d.content : typeof j?.response === "string" ? j.response : undefined;
  if (text) out.text = text;
  const calls = d.tool_calls ?? j?.tool_calls;
  if (Array.isArray(calls) && calls.length) {
    out.calls = calls.map((c: any, i: number) => ({
      index: typeof c.index === "number" ? c.index : i,
      id: c.id,
      name: c.function?.name ?? c.name,
      args: typeof (c.function?.arguments ?? c.arguments) === "string" ? (c.function?.arguments ?? c.arguments) : c.arguments ? JSON.stringify(c.arguments) : undefined,
    }));
  }
  return out;
}

async function* events(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i: number;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (line.startsWith("data:")) {
        const data = line.slice(5).trim();
        if (data && data !== "[DONE]") yield data;
      }
    }
  }
  const last = buf.trim();
  if (last.startsWith("data:") && last.slice(5).trim() !== "[DONE]") yield last.slice(5).trim();
}

/**
 * Answers the conversation as a stream of events. Every model turn is streamed: words go to the visitor as they come,
 * and tool calls (assembled from their pieces) run against the MCP server before the next turn.
 */
export async function answer(k: Knowledge, base: string, ai: Ai, turns: Turn[], emit: (e: ChatEvent) => Promise<void>): Promise<void> {
  // Connect to the MCP server as a client, in memory: the same server, tools and instructions that external AI clients get.
  // The default schema checker writes code at run time, which Workers forbid; this one does not (the server uses it too).
  const server = createServer(k, base);
  const client = new Client({ name: "ask-emil-chat", version: "1.0.0" }, { jsonSchemaValidator: new CfWorkerJsonSchemaValidator() });
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  await client.connect(clientSide);
  try {
    const { tools } = await client.listTools();
    const offered = tools.map((t) => ({ type: "function" as const, function: { name: t.name, description: t.description, parameters: t.inputSchema } }));
    const messages: Message[] = [{ role: "system", content: system(k, client.getInstructions() ?? "") }, ...turns];
    const sources = new Set<string>();

    for (let round = 1; round <= MAX_ROUNDS; round++) {
      const last = round === MAX_ROUNDS;
      const stream = (await ai.run(MODEL, {
        messages, max_tokens: 800, temperature: 0.3, stream: true, chat_template_kwargs: { enable_thinking: false },
        ...(last ? {} : { tools: offered, tool_choice: "auto" }),
      })) as ReadableStream<Uint8Array>;
      let text = "";
      const parts = new Map<number, { id?: string; name: string; args: string }>();
      for await (const data of events(stream)) {
        const d = delta(data);
        if (d.text) { text += d.text; await emit({ type: "text", text: d.text }); }
        for (const c of last ? [] : (d.calls ?? [])) {
          const p = parts.get(c.index) ?? { name: "", args: "" };
          if (c.id) p.id = c.id;
          if (c.name) p.name = c.name;
          if (c.args) p.args += c.args;
          parts.set(c.index, p);
        }
      }
      const calls: ToolCall[] = [...parts.values()].filter((p) => p.name)
        .map((p, i) => ({ id: p.id ?? `call_${round}_${i}`, type: "function", function: { name: p.name, arguments: p.args || "{}" } }));
      if (!calls.length) {
        if (!text.trim()) await emit({ type: "text", text: "Sorry, I couldn't put an answer together. Try asking in another way." });
        break;
      }
      if (text) await emit({ type: "reset" });
      messages.push({ role: "assistant", content: text || null, tool_calls: calls });
      for (const call of calls) {
        let result: string;
        try {
          const args = JSON.parse(call.function.arguments || "{}");
          await emit({ type: "tool", name: call.function.name, query: typeof args.query === "string" ? args.query : typeof args.slug === "string" ? args.slug : undefined });
          const r = await client.callTool({ name: call.function.name, arguments: args });
          result = (r.content as { type: string; text?: string }[]).map((c) => c.text ?? "").join("\n");
          if (call.function.name === "get_topic" && !r.isError) sources.add(`${base}/${args.slug}`);
          for (const hit of (r.structuredContent as { results?: { url: string }[] } | undefined)?.results ?? []) sources.add(hit.url);
        } catch (e) {
          result = `The tool failed: ${(e as Error).message}`;
        }
        messages.push({ role: "tool", tool_call_id: call.id, content: result.slice(0, MAX_TOOL_TEXT) });
      }
    }
    if (sources.size) await emit({ type: "sources", sources: [...sources] });
  } finally {
    await client.close();
  }
}
