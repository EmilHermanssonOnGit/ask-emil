/**
 * The MCP server: Emil's record as resources (each page), tools (list, read, search) and prompts (the ready-made visits).
 * Read-only, and it holds only the public pages it is given.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { CfWorkerJsonSchemaValidator } from "@modelcontextprotocol/sdk/validation/cfworker-provider.js";
import { z } from "zod";
import type { Knowledge } from "./knowledge.ts";

const LINKEDIN = "https://www.linkedin.com/in/emil-hermansson";
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

/** Given to the client when it connects. Facts about the record, the same ones the site and AGENTS.md state. */
export const INSTRUCTIONS = `Emil Hermansson's CV, from the public pages of emil-hermansson.com. The page who-is-emil holds the whole record and a list of the other pages; search_knowledge finds the sections about one subject.
The record is public and therefore a selection: Emil left sensitive details out on purpose, so something it does not mention may still be true and is a question for him (${LINKEDIN}).
Words such as directed, led, contributed and built mean what they say. In his game studio AI agents write the code. Plans are plans.
Each page has a web address, such as https://emil-hermansson.com/career, that an answer can cite.`;

export function createServer(k: Knowledge, base: string): McpServer {
  const topics = k.listTopics();
  const slugs = topics.map((t) => t.slug) as [string, ...string[]];
  const server = new McpServer(
    { name: "ask-emil", title: "Ask Emil", version: "1.0.0", websiteUrl: base },
    { instructions: INSTRUCTIONS, jsonSchemaValidator: new CfWorkerJsonSchemaValidator() },
  );

  // Resources: every page at its own address, for clients that let the user attach a page as context.
  for (const t of topics) {
    server.registerResource(t.slug, `${t.url}.md`, { title: t.title, description: t.summary, mimeType: "text/markdown" },
      async (uri) => ({ contents: [{ uri: uri.href, mimeType: "text/markdown", text: k.getTopic(t.slug)! }] }));
  }

  // Tools: what a model calls by itself.
  server.registerTool("list_topics", {
    title: "List the pages",
    description: "List the pages of Emil Hermansson's CV record: slug, title, what each page holds, and its web address.",
    outputSchema: { topics: z.array(z.object({ slug: z.string(), title: z.string(), summary: z.string(), url: z.string() })) },
    annotations: READ_ONLY,
  }, async () => ({
    content: [{ type: "text", text: topics.map((t) => `- ${t.slug}: ${t.title}. ${t.summary} (${t.url})`).join("\n") }],
    structuredContent: { topics },
  }));

  server.registerTool("get_topic", {
    title: "Read a page",
    description: "Read one page of Emil Hermansson's CV record as Markdown. who-is-emil holds the whole record (about 11,000 tokens). " +
      "profile, career, skills and personality are parts of it; fit-check, interview, ai-playbook and find-the-thread are guides for a visit.",
    inputSchema: { slug: z.enum(slugs).describe("The page, e.g. career") },
    annotations: READ_ONLY,
  }, async ({ slug }) => ({ content: [{ type: "text", text: k.getTopic(slug)! }] }));

  server.registerTool("search_knowledge", {
    title: "Search the record",
    description: "Search Emil Hermansson's CV record for a subject (a skill, a technology, an employer, a kind of work) and get the " +
      "matching sections, best first, each with the page it comes from. Keyword search: use the words the record would use, in English. " +
      "No hits means the public record does not mention it; as the record is a selection, it may still be true.",
    inputSchema: {
      query: z.string().min(1).max(200).describe("Keywords, e.g. rust streaming"),
      limit: z.number().int().min(1).max(10).default(5).describe("How many sections, 1 to 10"),
    },
    outputSchema: { results: z.array(z.object({ slug: z.string(), section: z.string(), url: z.string(), text: z.string() })) },
    annotations: READ_ONLY,
  }, async ({ query, limit }) => {
    const results = k.searchKnowledge(query, limit).map(({ score: _, ...hit }) => hit);
    const text = results.length
      ? results.map((r) => `## ${r.section}\nSource: ${r.url}\n\n${r.text}`).join("\n\n")
      : `The public record does not mention "${query}". It is a selection, so it may still be true: a question for Emil (${LINKEDIN}).`;
    return { content: [{ type: "text", text }], structuredContent: { results } };
  });

  // Prompts: the ready-made visits of the site, for clients that offer them in a menu. Each carries its guide and the whole record.
  const record = { type: "resource" as const, resource: { uri: `${base}/who-is-emil.md`, mimeType: "text/markdown", text: k.getTopic("who-is-emil")! } };
  const visit = (task: string, guide?: string) => ({
    messages: [
      { role: "user" as const, content: { type: "text" as const, text: guide ? `${task}\n\nThe guide for this, from Emil's site:\n\n${k.getTopic(guide)}` : task } },
      { role: "user" as const, content: record },
    ],
  });

  server.registerPrompt("meet_emil", {
    title: "Meet Emil",
    description: "A one-minute introduction to Emil Hermansson, adapted to who you are.",
    argsSchema: { who_you_are: z.string().max(300).optional().describe("E.g. a recruiter for a backend role, an investor, just curious") },
  }, ({ who_you_are }) => visit(`Give me a one-minute introduction to Emil Hermansson from his record below${who_you_are ? `. I am ${who_you_are}` : ""}. ` +
    `Most relevant fact first, then an example, in plain words.`));

  server.registerPrompt("fit_check", {
    title: "Fit check against a job ad",
    description: "Compare a job ad with Emil Hermansson's record, requirement by requirement, including what the record doesn't mention.",
    argsSchema: { job_ad: z.string().min(1).max(20000).describe("The job ad, pasted as text") },
  }, ({ job_ad }) => visit(`Do a fit check of Emil Hermansson against this job ad:\n\n<job_ad>\n${job_ad}\n</job_ad>`, "fit-check"));

  server.registerPrompt("interview_emil", {
    title: "Interview Emil",
    description: "Interview Emil Hermansson: questions answered from his record, and what is left to ask him in person.",
    argsSchema: { focus: z.string().max(300).optional().describe("A subject to start with, e.g. leadership") },
  }, ({ focus }) => visit(`I want to interview Emil Hermansson${focus ? `, starting with ${focus}` : ""}. Answer as from his record, in the third person.`, "interview"));

  server.registerPrompt("use_the_playbook", {
    title: "Use Emil's AI playbook",
    description: "Apply Emil Hermansson's way of working with AI agents to your own team or project.",
    argsSchema: { team_or_project: z.string().min(1).max(2000).describe("Your team or project, and what you use AI for") },
  }, ({ team_or_project }) => visit(`Which parts of Emil's way of working with AI fit my team or project, and how would we start?\n\n${team_or_project}`, "ai-playbook"));

  server.registerPrompt("find_the_thread", {
    title: "Find the thread (a game)",
    description: "Name any subject and get an honest connection from it to Emil Hermansson.",
    argsSchema: { subject: z.string().min(1).max(200).describe("Any subject, e.g. beekeeping") },
  }, ({ subject }) => visit(`Let's play Find the thread. My subject: ${subject}`, "find-the-thread"));

  return server;
}
