// The whole path a connector takes: an MCP client from the SDK talks over HTTP to the app, as it would on Cloudflare.
// Run with: npm test (Node 22.18 or later runs TypeScript directly).
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { makeApp } from "../src/app.ts";
import { buildKnowledge, type Page } from "../src/knowledge.ts";

const ROOT = new URL("../../", import.meta.url);
const BASE = "https://emil-hermansson.com";
const files = readdirSync(new URL("knowledge/", ROOT)).filter((f) => f.endsWith(".md"));
const pages: Page[] = files.map((f) => ({ slug: f.slice(0, -3), text: readFileSync(new URL("knowledge/" + f, ROOT), "utf8") }));
const knowledge = buildKnowledge(pages, BASE);
const app = makeApp(knowledge, BASE);

async function connect() {
  const client = new Client({ name: "test", version: "1.0.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL("https://api.example/mcp"), {
    fetch: (url, init) => app.fetch(new Request(url, init)),
  }));
  return client;
}

test("the Worker holds exactly the public pages in knowledge/, and nothing from elsewhere", () => {
  const src = readFileSync(new URL("../src/pages.ts", import.meta.url), "utf8");
  const imports = [...src.matchAll(/from "([^"]+\.md)"/g)].map((m) => m[1]);
  assert.deepEqual(imports.map((p) => p.replace("../../knowledge/", "")).sort(), files.sort());
  assert.ok(imports.every((p) => p.startsWith("../../knowledge/") && !p.includes("private")));
});

test("connects and describes itself", async () => {
  const client = await connect();
  assert.equal(client.getServerVersion()?.name, "ask-emil");
  assert.match(client.getInstructions() ?? "", /selection/);
});

test("resources: one per page, readable", async () => {
  const client = await connect();
  const { resources } = await client.listResources();
  assert.equal(resources.length, files.length);
  const career = await client.readResource({ uri: `${BASE}/career.md` });
  const page = career.contents[0];
  assert.ok("text" in page);
  assert.match(page.text, /^# Career/);
});

test("list_topics gives every page a title and a summary", async () => {
  const client = await connect();
  const r = await client.callTool({ name: "list_topics", arguments: {} });
  const topics = (r.structuredContent as { topics: { slug: string; summary: string }[] }).topics;
  assert.equal(topics.length, files.length);
  for (const t of topics) assert.ok(t.summary.length > 20, t.slug);
});

test("get_topic returns the page with full addresses, and refuses an unknown page", async () => {
  const client = await connect();
  const r = await client.callTool({ name: "get_topic", arguments: { slug: "fit-check" } });
  const text = (r.content as { text: string }[])[0].text;
  assert.match(text, /\]\(https:\/\/emil-hermansson\.com\/career\)/);
  const bad = await client.callTool({ name: "get_topic", arguments: { slug: "private" } });
  assert.equal(bad.isError, true);
});

test("search_knowledge finds the right sections and names their source", async () => {
  const client = await connect();
  const r = await client.callTool({ name: "search_knowledge", arguments: { query: "race condition rust", limit: 3 } });
  const results = (r.structuredContent as { results: { slug: string; section: string; text: string }[] }).results;
  assert.ok(results.length > 0);
  assert.match(results[0].section, /race condition/i);
  assert.ok(results.every((x) => !x.text.includes("Written with AI from Emil's own material")), "the repeated note is left out");
  const none = await client.callTool({ name: "search_knowledge", arguments: { query: "xyzzyplugh" } });
  assert.match((none.content as { text: string }[])[0].text, /does not mention/);
});

test("search finds a fact once: the copy of the pages inside who-is-emil is not searched twice", () => {
  const hits = knowledge.searchKnowledge("browser agent", 10);
  const sections = hits.map((h) => h.section.replace(/^.*› /, ""));
  assert.equal(new Set(sections).size, sections.length);
});

test("prompts: the visits, each with the whole record attached", async () => {
  const client = await connect();
  const { prompts } = await client.listPrompts();
  assert.deepEqual(prompts.map((p) => p.name).sort(), ["find_the_thread", "fit_check", "interview_emil", "meet_emil", "use_the_playbook"]);
  const p = await client.getPrompt({ name: "fit_check", arguments: { job_ad: "Senior Rust engineer" } });
  assert.match(JSON.stringify(p.messages[0]), /Senior Rust engineer/);
  assert.equal(p.messages[1].content.type, "resource");
});

test("HTTP: CORS, a stateless GET is refused, the front page answers", async () => {
  const pre = await app.fetch(new Request("https://api.example/mcp", { method: "OPTIONS" }));
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get("access-control-allow-origin"), "*");
  assert.equal((await app.fetch(new Request("https://api.example/mcp"))).status, 405);
  assert.match(await (await app.fetch(new Request("https://api.example/"))).text(), /api\.example\/mcp/);
  assert.equal((await app.fetch(new Request("https://api.example/x"))).status, 404);
});
