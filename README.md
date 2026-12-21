<p align="center"><img src="assets/hello.svg" width="820" alt="A terminal conversation. Who is Emil? An engineer who built a game studio out of AI agents. Also Rust and a tank. So he just uses AI to write code? That is the easy part. Ask me about the rest. Emil says hi, nice to see you stopping by!"></p>

# Emil Hermansson

This is a CV you can ask questions. Open it in an AI assistant and ask about Emil's work, how he leads a team, or how his experience matches a job you have in mind.

> **Good to know:** this was put together with AI, as carefully as possible. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson). It is public, so Emil has left some things out on purpose: if something isn't mentioned, it may still be true, and he can answer it. He says hi, nice to see you stopping by!

## In short

- **Senior software engineer at Klarna**, Stockholm. Full-stack and LLM systems.
- **Team lead for 12 engineers at Axis** before that, while writing Rust and C for embedded Linux.
- **Co-founder and CEO of Cluring Studios**, a small indie game studio (being registered as an AB) built as code: AI agents work as a full game team under his architecture, rules and quality gates, making a first-person 3D game in Godot. They also make the 3D models, test the game and review each other. Emil directs them and builds the setup they work in.
- **M.Sc. in mechanical engineering (mechatronics)**, Lund University.

```mermaid
flowchart LR
    A("M.Sc., mechatronics<br/>Lund, 2018 to 2023") --> B("Axis, 2023 to 2026<br/>Rust and C, team lead for 12")
    B --> C("Klarna, since 2026<br/>full-stack and LLM systems")
    A -. "alongside" .- E("Kinquis, 2022 to 2024<br/>his own side business")
    C -. "alongside" .- D("Cluring Studios, since 2026<br/>a studio of AI agents")
```

## What he uses AI for, besides code

| Job | What the AI does |
|---|---|
| **Critic** | Judges how the game looks from fixed camera views. Some of the critics aren't told what they are looking at. |
| **Sound engineer** | Rates the game's sounds with an audio classifier. |
| **3D artist** | Writes programs that generate the models, so a model can be made again when Emil changes his mind. |
| **Operator** | Works in the game editor, the running game and Blender through MCP servers (connections that let an AI use other programs). |
| **Film crew** | Puts together trailers and development videos by script. |
| **Archivist** | Remembers decisions and corrections, and logs the source and licence of everything third-party or made by AI. |
| **Evidence collector** | At Klarna, in a prototype: the model decides where to look on a website, and the compliance checks run as code. |

## How to use it

Copy this into Claude, ChatGPT or Gemini:

```
Visit the webpage https://emil-hermansson.com/who-is-emil, tell me in short about Emil and what this is 🎉
```

If the AI says it can't open the page (Gemini sometimes refuses new pages), give it this address instead: https://raw.githubusercontent.com/EmilHermanssonOnGit/ask-emil/main/knowledge/who-is-emil.md

Or connect your AI to Emil's MCP server, so it can search the record itself: `https://api.emil-hermansson.com/mcp` (no sign-in). In Claude: Settings › Connectors › Add custom connector. In Claude Code: `claude mcp add --transport http ask-emil https://api.emil-hermansson.com/mcp`. How it is built: [worker/](worker/README.md).

Then ask whatever you like. The [website](https://emil-hermansson.com/) does the same thing with a button, has a chat of its own, and you can also just read: [career](knowledge/career.md), [skills](knowledge/skills.md), [personality](knowledge/personality.md).

> **Beekeeping** → bees need open land with flowers → Emil's side business mowed bogland the traditional way to keep it open for biodiversity. *That's [find the thread](knowledge/find-the-thread.md): name any subject and see if there is a connection.*

## Pages

Every file in `knowledge/` is also a page on the website.

| File | Page | What is in it |
|---|---|---|
| [`who-is-emil.md`](knowledge/who-is-emil.md) | [/who-is-emil](https://emil-hermansson.com/who-is-emil) | Everything, with a list of what you can ask |
| [`profile.md`](knowledge/profile.md) | [/profile](https://emil-hermansson.com/profile) | Summary, what he wants, common questions |
| [`career.md`](knowledge/career.md) | [/career](https://emil-hermansson.com/career) | Jobs, projects and education |
| [`skills.md`](knowledge/skills.md) | [/skills](https://emil-hermansson.com/skills) | Skills and where he used them |
| [`personality.md`](knowledge/personality.md) | [/personality](https://emil-hermansson.com/personality) | What he is like |
| [`ai-playbook.md`](knowledge/ai-playbook.md) | [/ai-playbook](https://emil-hermansson.com/ai-playbook) | How he works with AI |
| [`fit-check.md`](knowledge/fit-check.md) | [/fit-check](https://emil-hermansson.com/fit-check) | Match him with a job ad |
| [`interview.md`](knowledge/interview.md) | [/interview](https://emil-hermansson.com/interview) | Interview questions and answers |
| [`find-the-thread.md`](knowledge/find-the-thread.md) | [/find-the-thread](https://emil-hermansson.com/find-the-thread) | A game |

## For engineers

Clone it and open it in Claude Code, Codex, Cursor, Copilot or Gemini CLI. The agent files are set up, and in Claude Code these are commands: `/meet-emil`, `/interview-emil`, `/fit-check`, `/use-the-playbook`, `/find-the-thread`.

```
git clone https://github.com/EmilHermanssonOnGit/ask-emil
```

## How it was made

Emil supplied the facts and decided what goes in. AI agents wrote the text and checked what they could against his documents, public records and project files. The rest is his own account. A script builds the files and stops if a check fails.

<sub>Made for getting to know Emil. Borrow the playbook if you like, but please don't use the personal information for anything else.</sub>
