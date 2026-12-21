# The MCP server

Emil's record as an MCP server, so an AI assistant can connect to it and read the record itself:
**https://api.emil-hermansson.com/mcp** (Streamable HTTP, no sign-in, read-only).

It holds only the public pages in `knowledge/`, put into the Worker when it is deployed, and it runs on Cloudflare Workers.

| File | What it does |
|---|---|
| `src/knowledge.ts` | The pages as data: `listTopics`, `getTopic`, `searchKnowledge` (keyword search over sections). No MCP or Workers code. |
| `src/mcp.ts` | The MCP server: a resource per page, three tools, five prompts (the visits of the site), and its instructions. |
| `src/app.ts` | HTTP: `/mcp` (stateless, one POST per message, JSON answers), `/`, CORS. |
| `src/pages.ts`, `src/index.ts` | The Worker's entry: the pages and the site's address from `site/site.json`. |
| `test/mcp.test.ts` | An MCP client from the SDK talks to the app over HTTP, as a connector would. |
| `wrangler.jsonc` | Cloudflare's settings: name, address, Markdown as text. |

## Try it

```bash
cd worker && npm ci
npm test              # the whole path, in Node
npm run dev           # the Worker on http://localhost:8787/mcp, in Cloudflare's runtime
npm run inspect       # the MCP Inspector in the browser: Streamable HTTP, http://localhost:8787/mcp, Connect
```

## Connect an AI

- Claude (claude.ai or the desktop app): Settings › Connectors › Add custom connector, address `https://api.emil-hermansson.com/mcp`.
- Claude Code: `claude mcp add --transport http ask-emil https://api.emil-hermansson.com/mcp`
- ChatGPT: in developer mode, add a connector with the same address and no authentication.
- Any client that takes a JSON config: `{"mcpServers": {"ask-emil": {"type": "http", "url": "https://api.emil-hermansson.com/mcp"}}}`

## Deploy

`.github/workflows/worker.yml` tests and deploys on every push to `main` of the public repository that changes the Worker or the pages.
It needs the repository secrets `CLOUDFLARE_API_TOKEN` (template "Edit Cloudflare Workers") and `CLOUDFLARE_ACCOUNT_ID`.
