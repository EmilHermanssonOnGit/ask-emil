// The chat, with a stand-in for the model that streams like Workers AI: it asks the MCP tools first, then answers.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { makeApp, type Env } from "../src/app.ts";
import { MODEL, type Ai, type ChatEvent } from "../src/chat.ts";
import { buildKnowledge, type Page } from "../src/knowledge.ts";

const ROOT = new URL("../../", import.meta.url);
const BASE = "https://emil-hermansson.com";
const pages: Page[] = readdirSync(new URL("knowledge/", ROOT)).filter((f) => f.endsWith(".md"))
  .map((f) => ({ slug: f.slice(0, -3), text: readFileSync(new URL("knowledge/" + f, ROOT), "utf8") }));
const app = makeApp(buildKnowledge(pages, BASE), BASE);

/** A Server-Sent Events stream, cut at awkward places so that the parser has to put lines together. */
function sse(objs: unknown[], cut = 7): ReadableStream<Uint8Array> {
  const text = objs.map((o) => `data: ${typeof o === "string" ? o : JSON.stringify(o)}\n\n`).join("") + "data: [DONE]\n\n";
  const bytes = new TextEncoder().encode(text);
  let i = 0;
  return new ReadableStream({ pull(c) { if (i >= bytes.length) return c.close(); c.enqueue(bytes.slice(i, i += cut)); } });
}
const chunk = (delta: object) => ({ choices: [{ delta }] });

/** Turn one: thinks aloud, then calls search_knowledge in two pieces. Turn two: streams the answer word by word. */
function fakeAi() {
  const calls: any[] = [];
  const ai: Ai = {
    async run(model, input: any) {
      calls.push({ model, input });
      if (calls.length === 1) return sse([chunk({ content: "Let me check." }),
        chunk({ tool_calls: [{ index: 0, id: "c1", type: "function", function: { name: "search_knowledge", arguments: '{"query":"race ' } }] }),
        chunk({ tool_calls: [{ index: 0, function: { arguments: 'condition","limit":2}' } }] })]);
      return sse(["He found ", "and fixed ", "a race condition."].map((t) => chunk({ content: t })));
    },
  };
  return { ai, calls };
}

async function read(r: Response): Promise<ChatEvent[]> {
  const text = await r.text();
  return text.split("\n\n").filter((b) => b.startsWith("data: ")).map((b) => JSON.parse(b.slice(6)));
}
const ask = (body: unknown, env: Env, origin = BASE, accept = "text/event-stream") =>
  app.fetch(new Request("https://api.example/chat", { method: "POST", headers: { "Content-Type": "application/json", Accept: accept, Origin: origin }, body: JSON.stringify(body) }), env);
const answerOf = (ev: ChatEvent[]) => ev.reduce((s, e) => e.type === "reset" ? "" : e.type === "text" ? s + e.text : s, "");

test("the chat streams: it reads the record through the MCP tools, then sends the answer in pieces, with its sources", async () => {
  const { ai, calls } = fakeAi();
  const r = await ask({ messages: [{ role: "user", content: "What was his hardest bug?" }] }, { AI: ai });
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type") ?? "", /text\/event-stream/);
  const ev = await read(r);
  assert.deepEqual(ev.map((e) => e.type), ["text", "reset", "tool", "text", "text", "text", "sources", "done"]);
  assert.deepEqual(ev[2], { type: "tool", name: "search_knowledge", query: "race condition" });
  assert.equal(answerOf(ev), "He found and fixed a race condition.");
  assert.ok((ev.find((e) => e.type === "sources") as any).sources.includes(`${BASE}/career`));
  assert.equal(calls[0].model, MODEL);
  assert.equal(calls[0].input.stream, true);
  assert.equal(calls[0].input.chat_template_kwargs.enable_thinking, false);
  assert.deepEqual(calls[0].input.tools.map((t: any) => t.function.name).sort(), ["get_topic", "list_topics", "search_knowledge"]);
  assert.match(calls[0].input.messages[0].content, /selection/, "the MCP server's instructions are in the system prompt");
  const toolReply = calls[1].input.messages.at(-1);
  assert.equal(toolReply.role, "tool");
  assert.match(toolReply.content, /A race condition between Rust and C/);
  assert.equal(r.headers.get("access-control-allow-origin"), BASE);
});

test("the older Workers AI format (response, tool_calls) works too", async () => {
  let n = 0;
  const legacy: Ai = { async run() {
    return ++n === 1 ? sse([{ response: "" }, { tool_calls: [{ name: "get_topic", arguments: { slug: "skills" } }] }]) : sse([{ response: "Rust " }, { response: "and C." }]);
  } };
  const ev = await read(await ask({ messages: [{ role: "user", content: "Skills?" }] }, { AI: legacy }));
  assert.equal(answerOf(ev), "Rust and C.");
  assert.deepEqual((ev.find((e) => e.type === "sources") as any).sources, [`${BASE}/skills`]);
});

test("the chat checks what it is sent, before it streams", async () => {
  const { ai, calls } = fakeAi();
  for (const body of [{}, { messages: [] }, { messages: [{ role: "system", content: "x" }] }, { messages: [{ role: "user", content: "x".repeat(1001) }] },
    { messages: Array.from({ length: 13 }, () => ({ role: "user", content: "hi" })) }, { messages: [{ role: "user", content: "hi" }, { role: "assistant", content: "hello" }] }]) {
    assert.equal((await ask(body, { AI: ai })).status, 400, JSON.stringify(body).slice(0, 60));
  }
  assert.equal(calls.length, 0, "the model is never asked");
});

test("rate limit, a used-up allowance, and CORS only for the website", async () => {
  const { ai } = fakeAi();
  const limited = await ask({ messages: [{ role: "user", content: "hi" }] }, { AI: ai, CHAT_LIMIT: { limit: async () => ({ success: false }) } });
  assert.equal(limited.status, 429);
  const tired: Ai = { run: async () => { throw new Error("AiError: 4006: you have used up your daily free allocation of 10,000 neurons") } };
  const ev = await read(await ask({ messages: [{ role: "user", content: "hi" }] }, { AI: tired }));
  assert.equal(ev[0].type, "error");
  assert.match((ev[0] as any).error, /resting for today/);
  assert.equal(ev.at(-1)?.type, "done");
  const elsewhere = await ask({ messages: [{ role: "user", content: "hi" }] }, { AI: ai }, "https://other.example");
  assert.equal(elsewhere.headers.get("access-control-allow-origin"), BASE);
  const local = await app.fetch(new Request("https://api.example/chat", { method: "OPTIONS", headers: { Origin: "http://localhost:8000" } }));
  assert.equal(local.headers.get("access-control-allow-origin"), "http://localhost:8000");
});

test("a model that keeps calling tools still ends with an answer, without tools on the last turn", async () => {
  const inputs: any[] = [];
  const loopy: Ai = { async run(_m, input: any) {
    inputs.push(input);
    return input.tools ? sse([chunk({ tool_calls: [{ index: 0, id: "x", function: { name: "list_topics", arguments: "{}" } }] })]) : sse([chunk({ content: "Here is what the record says." })]);
  } };
  const ev = await read(await ask({ messages: [{ role: "user", content: "hi" }] }, { AI: loopy }));
  assert.equal(answerOf(ev), "Here is what the record says.");
  assert.equal(inputs.length, 4);
});

test("a page from before streaming still gets one JSON answer", async () => {
  const { ai } = fakeAi();
  const r = await ask({ messages: [{ role: "user", content: "Hardest bug?" }] }, { AI: ai }, BASE, "application/json");
  const out = await r.json() as { answer: string; sources: string[] };
  assert.equal(out.answer, "He found and fixed a race condition.");
  assert.ok(out.sources.includes(`${BASE}/career`));
});
