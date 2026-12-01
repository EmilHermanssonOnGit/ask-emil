<p align="center"><img src="assets/hello.svg" width="820" alt="A terminal conversation. Who is Emil? An engineer who built a game studio out of AI agents. Also Rust and a tank. So he just uses AI to write code? That is the easy part. Ask me about the rest. Emil says hi, nice to see you stopping by!"></p>

# Emil Hermansson

This is a CV you can ask questions. Open it in an AI assistant and ask about Emil's work, how he leads a team, or how his experience matches a job you have in mind.

> **Good to know:** this was put together with AI, as carefully as possible. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson). He says hi, nice to see you stopping by!

## In short

- **Senior software engineer at Klarna**, Stockholm. Full-stack and LLM systems.
- **Team lead for 12 engineers at Axis** before that, while writing Rust and C for embedded Linux.
- **Co-founder of a game company** (being registered) where AI agents do the production. They have written about 200,000 lines of code, and they also make the 3D models, test the game and review each other. Emil directs them and builds the setup they work in.
- **M.Sc. in mechanical engineering (mechatronics)**, Lund University.

```mermaid
flowchart LR
    A("M.Sc., mechatronics<br/>Lund, 2018 to 2023") --> B("Axis, 2023 to 2026<br/>Rust and C, team lead for 12")
    B --> C("Klarna, since 2026<br/>full-stack and LLM systems")
    A -. "alongside" .- E("Kinquis, 2022 to 2024<br/>his own side business")
    C -. "alongside" .- D("Game company, since 2026<br/>a studio of AI agents")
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
| **Evidence collector** | At Klarna, in a prototype: the model collects evidence and ordinary code makes the judgement. |

## How to use it

| You have | Do this |
|---|---|
| **Claude Code, Codex, Cursor, Copilot, Gemini CLI** | `git clone https://github.com/EmilHermanssonOnGit/ask-emil`, open it and say *"Meet Emil"*. |
| **ChatGPT, Claude or Gemini in the browser** | Download [`EMIL.md`](EMIL.md), upload it and write: *"Follow the instructions in this file, then tell me who Emil is."* |
| **No AI** | Read [the profile](knowledge/profile.md) or [the career](knowledge/career.md). |

## Things to try

These are commands in Claude Code. Elsewhere, ask for the same thing in your own words.

| Command | What happens |
|---|---|
| `/meet-emil` | A one-minute introduction, adapted to who you are. |
| `/interview-emil` | You ask, a stand-in answers. At the end you get a list of things to ask the real Emil. |
| `/fit-check` | Paste a job ad and see what matches and what doesn't. |
| `/use-the-playbook` | Describe your team's AI problems and get advice based on how Emil works. |
| `/find-the-thread` | Name any subject. The AI tries to connect it to Emil in two steps without cheating. |

> **Beekeeping** → bees need open land with flowers → Emil's haymaking business kept bogs open for biodiversity. *Rating: a stretch.*

Some questions to start with:

- *"What does Emil use AI for, besides writing code?"*
- *"What did he change as a team lead?"*
- *"What would he need to learn for this job?"*
- *"What should I ask him that isn't in here?"*

## Files

| File | What is in it |
|---|---|
| [`knowledge/profile.md`](knowledge/profile.md) | Summary, what he wants, interests, common questions |
| [`knowledge/career.md`](knowledge/career.md) | Jobs, projects and education |
| [`knowledge/skills.md`](knowledge/skills.md) | Skills and where he used them |
| [`knowledge/ai-playbook.md`](knowledge/ai-playbook.md) | How he works with AI |
| [`EMIL.md`](EMIL.md) | Everything in one file |
| [`AGENTS.md`](AGENTS.md) | The rules for the AI |

## How it was made

Emil supplied the facts and decided what goes in. AI agents wrote the text and checked what they could against his documents, public records and project files. The rest is his own account. A script builds the files and stops if a check fails.

<sub>Made for getting to know Emil. Borrow the playbook if you like, but please don't use the personal information for anything else.</sub>
