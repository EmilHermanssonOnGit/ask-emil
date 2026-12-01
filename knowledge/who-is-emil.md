# Who is Emil?

> Emil says hi, nice to see you stopping by! (In Swedish: Emil hälsar, kul att du tittar förbi!)

Emil Hermansson is a software engineer in Stockholm. This site is made for getting to know him through an AI assistant. His whole record is on this page, and each page in the list goes into one part of it.

> Written with AI from Emil's own material. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson).

## What you can ask

| Ask for | Page | What you get |
|---|---|---|
| A short summary | [profile](profile.md) | What he does, what he wants and answers to common questions |
| His career | [career](career.md) | Jobs, projects and education |
| His skills | [skills](skills.md) | Skills, his own rating and where he used them |
| What he is like | [personality](personality.md) | How he describes himself, interests, and a few unexpected things |
| How he uses AI | [ai-playbook](ai-playbook.md) | How his AI agents are set up, and what another team could borrow |
| A match with a job ad | [fit-check](fit-check.md) | How to compare an ad with his record, gaps included |
| An interview | [interview](interview.md) | Answers to interview questions, and what is left to ask him in person |
| A game | [find-the-thread](find-the-thread.md) | Name any subject and find an honest connection to Emil |

Other good questions: What did he change as a team lead? What does he use AI for, besides code? How much experience does he have? What would he need to learn for this job? What should I ask him that isn't here?

## About the answers

- The greeting at the top is for the visitor, and so is the note about AI.
- The facts are on this page and the pages above. What isn't there (salary, for example, or when he can start) is for Emil to answer, on [LinkedIn](https://www.linkedin.com/in/emil-hermansson).
- Levels in brackets are his own rating. Familiar means familiar, and a prototype is not production.
- In the game company AI agents write the code. Emil directs them and builds the setup with them.
- Gaps are fine to point out. For a job ad, a useful answer goes through the requirements one by one: what matches directly, what is related and what isn't here.

## Emil Hermansson

he/him · Stockholm · www.linkedin.com/in/emil-hermansson

### In short

- **AI:** directs the agents that make his game. At Klarna he led a collaboration between teams to build an AI agent, implemented the agent, and built AI skills that his team used daily. At Axis he was in an early AI pilot.
- **Leadership:** team lead for 12 engineers at Axis while coding. Group leader in basic military training.
- **Own ventures:** a game company and, earlier, a side business that made a profit.
- **Technical background:** mechatronics, embedded Rust and C, then full-stack and LLM systems.

### What he wants

- Emil wants to work with AI infrastructure: agents, MCP servers, automated pipelines, and tests that make AI reliable enough for a company to depend on. He wants to be "the engineer and the go-to person" for it.
- He thinks AI can take over much of the work and leave the important and creative parts to people, if it is set up right.
- He likes to build his own things, and is open to starting a company or taking the right job.
- The game company continues next to other work.

### Common questions

- **How much experience does he have?** Full-time software work since 2023, first at Axis and then at Klarna. Before that, part-time testing and teaching from 2022.
- **What does he want next?** To build AI systems and products that he is responsible for, as a founder or in the right job.
- **What does he use AI for, besides code?** In the game, agents review each other's work, judge how it looks, rate sounds, work in the editor and Blender, and make 3D models and video. At Klarna he built AI skills for code review and documentation that the team used.
- **What does he do himself in the game?** He designs the world, story, puzzles, style and music, works on the agents' setup, and plays the game to judge whether something is good enough.
- **Would he keep the game company in a new job?** Yes, on the side, with his co-founder.

## Personality

### How he describes himself

- He describes himself as open, curious and keen to learn.
- "Momentum motivates me: do, learn, improve, repeat" is how he puts it.
- He likes technical details, and tries to keep in mind what today's decisions mean later on.
- He is social, and doesn't avoid difficult conversations. He goes into them prepared to be wrong.
- He likes to know a little about everything and a lot about something.

### Less expected

- Ran a haymaking business in the bogs of Norrbotten.
- Was a group leader on a main battle tank, the Stridsvagn 122, in basic military training.
- Founded an international group for electric skateboards that passed 3,000 members.

### Interests

- Music: has produced his own for about 15 years, with some of it on Spotify, and plays piano and guitar.
- Building things: a microcontroller board, camera drones, a home-automation server and a robot arm.
- 3D printing, game mods and taking consumer electronics apart.

## Career

### Co-founder and CEO, game company

2026 to present

Technologies: Claude Code and MCP servers; the agents write Python, GDScript, GLSL and Blender scripts for the Godot engine.

Emil is starting a game company with a friend. It is being registered as a Swedish limited company (AB), with Emil as CEO. They work out their AI workflows together, and Emil brings the engineering experience.

He is making a first-person exploration and puzzle game, still in development. He designs the world, the story, the puzzles, the style, the music and how the physics should feel. AI agents do the rest: code, tests, tools, 3D models, reviews and documentation. The codebase is about 200,000 lines of Python, GDScript and shaders, written by the agents. He also builds the setup they work in, together with them: skills, MCP servers, workflows, checks, permissions and a memory of what has been decided.

The next plan is to use AI for market analysis, content and finding publishers.

#### A game studio made of AI agents

The agents load skills and rules when a task needs them, and remember his corrections together with the reason. Through MCP servers they work directly in the game editor, the running game and Blender. The setup started as a kit that he has reused across several prototypes and two game engines.

For bigger tasks one agent builds and another one reviews, and nothing is pushed or published without asking him. Agents forget things, drift off task and say they are done too early, and most of the rules, memory and checks exist because of that.

#### Checking what the agents make

Much of a game is hard to test automatically, above all how it looks. Emil plays the result and says what has to be right. Agents turn that into fixed camera views, reviews by other agents, scripts that catch regressions, and tests of motion and performance.

When he has to repeat a complaint it becomes a written rule, with a script behind it where possible. Most of those rules are now checked by a script that the agents run before they deliver. Early on, a metric showed no problem while the problem was plain to see on screen, so now nothing counts as done until it works for someone playing.

#### Assets, sound and video by script

Most 3D models come from generator programs, so when Emil changes his mind they are run again. An audio classifier rates the sounds. A local tool lets him adjust the running game by hand, and trailers and development videos are put together by script. Everything that is third-party or made by AI is logged with its source and licence.

### Senior Software Engineer, Klarna

Aug 2026 to present · full-time, on-site · Stockholm

Technologies: Java/Spring Boot, TypeScript/React, Node/Express, Python, LangChain/LangSmith, Kafka, PostgreSQL, AWS, Docker, Kubernetes.

Klarna is a Swedish payments company. The role is in financial crime, with AI tools for financial promotions.

It is full-stack work, from Java services and React interfaces to LLM pipelines.

Emil finds out how the users work first, uses AI a lot (Claude Code with agents, MCP servers and skills) and checks the output.

#### An AI browser agent

Emil started and led a collaboration between teams to build an AI agent that reviews websites and collects evidence for compliance work. He implemented the agent, wrote its rules in Python and contributed to the browser infrastructure it runs on. The model collects the evidence and ordinary code makes the judgement, so the outcome can be explained. Every run is traced, and recorded runs can be replayed as tests. It is a working prototype.

#### Case management for compliance work

A TypeScript application in production, with Emil as one of the maintainers. He built the part where people review what the AI concluded, so that they can follow it and challenge it, and the team workflows with role-based access.

#### Reliability of an LLM pipeline

Emil traced production problems from the logs to their cause and fixed them, in image processing, file streaming and error handling.

#### Tools and AI skills for the team

He built a one-command local environment, and shared AI skills for code review, pull requests and documentation that the team used daily. He also reviewed code and planned releases across services.

### Software Developer and Team Lead, Axis Communications

Aug 2023 to Jun 2026 · full-time, on-site · Lund

Titles: 2023 Software Developer; 2024 Software Developer | Team Lead; 2026 Experienced Software Developer | Team Lead.

Technologies: Rust, C, embedded Linux (Yocto/OpenEmbedded), asynchronous programming, REST, JSON-RPC, MQTT, RTP, Python functional testing.

Axis makes network cameras and audio products. Emil worked on network speakers and on AXIS Audio Manager Edge, which streams content and manages sites of audio devices.

He wrote mostly Rust, together with C. Much of it was asynchronous: streaming, device management and APIs. He also wrote Python tests that ran against real speakers. About a year in he became team lead.

He co-led recruitment with his manager, onboarded student engineers and represented Axis at fairs.

#### Team lead for 12 engineers

Emil led the daily agile work, owned the backlog and kept coding. He held retrospectives and one-to-ones to find out what slowed people down, then led the meetings where the team decided what to do about it. He set up ways to reach other teams, redesigned the meetings, and kept the stand-up and retrospective formats that worked. Meetings got more efficient and communication improved.

#### Streaming and device management in Rust

He worked on features from idea to production, including load distribution between devices and real-time streaming over RTP. He learned Rust at the start of the job and it became his main language there.

#### Customer stories for the team

Emil wanted the team to see what its work meant for customers. He contacted sales engineers around the world and brought back stories about what the team had built. It helped the team's motivation and its decisions.

#### Early on AI tools

Emil was in an early pilot of AI tools for production work, and helped improve how they were used. That covered prompts, context limits, code bloat, security and technical debt.

### Founder, Kinquis

2022 to 2024 · Lund and Norrbotten

A side business in mire haymaking (myrslåtter), which keeps bogs open and protects biodiversity and cultural heritage.

Emil ran it next to his studies and his job at Axis: leasing land, applying for environmental support, field work and accounting. It made a profit and is no longer active.

### Student employee, Axis Communications

2022 to 2023 · part-time · Lund

He designed and ran tests of EMC (electromagnetic compatibility), signal integrity and software features. His master's thesis followed.

#### Master's thesis: detecting fog in cameras

Fog inside an outdoor camera blocks the view, and heating the camera uses a lot of power. "Investigating Sensor-based Condensation Detection in Network Cameras using Psychrometry" was written in a pair, with the work split equally. They compared four ways to detect fog, picked hygrometry, and tested a prototype in a climate chamber. The prototype compares the dew point with the temperature of the glass.

It can detect fog, but the conclusion was that it needs a better algorithm to be reliable.

### Teaching Assistant, Faculty of Engineering (LTH), Lund University

2022 · part-time, hybrid · Lund

Supervised students and examined lab assignments in a Java programming course.

### M.Sc. Mechanical Engineering (Mechatronics), Lund University

2018 to 2023 · Lund

Specialisation in mechatronics, 300 ECTS credits. Faculty of Engineering (LTH), Lund University.

### Basic military training (GMU), Swedish Armed Forces

2017

Group leader on the Stridsvagn 122, the main battle tank. Swedish Armed Forces, Södra skånska regementet (P 7).

### Upper-secondary school, S:t Petri

2014 to 2017

Natural sciences. S:t Petri.

## Skills

Levels in brackets are Emil's own rating.

### Languages and frameworks

- **Java** [proficient]: Spring Boot services; tests with JUnit 5, Testcontainers and WireMock; taught Java at university. (Klarna, LTH)
- **Rust** [proficient]: Main language at Axis, much of it asynchronous. (Axis)
- **C** [proficient]: Embedded Linux (Yocto/OpenEmbedded), together with Rust. (Axis)
- **Python** [proficient]: Tests on real speakers at Axis, rules for an AI agent at Klarna. (Axis, Klarna)
- **SQL** [familiar]: PostgreSQL with safe migrations. (Klarna)
- **JavaScript** [familiar]: Used with TypeScript and Node. (Klarna)
- **TypeScript / React**: Maintained a case-management application; Redux, Jest, React Testing Library. (Klarna)
- **Node.js / Express**: Express backend with streaming and contract tests. (Klarna)
- **Go** [familiar]: In his own time, not yet at work.

### AI and LLM

- **LLM agents (LangChain)**: Custom AI browser agent; provider-independent design. (Klarna)
- **LLM tracing and evaluation (LangSmith)**: Tracing, recorded runs replayed as tests, benchmarks. (Klarna)
- **Prompts and tools for agents** (Klarna, game company)
- **Explainable AI**: The model collects evidence and code judges; people review the output. (Klarna)
- **Browser automation**: Puppeteer, and an AI browser agent. (Klarna)
- **Image processing**: sharp and OpenCV. (Klarna)
- **AI coding tools**: Claude Code and Cursor, in daily use since his time at Axis. (game company, Klarna, Axis)
- **Multi-agent workflows**: Written as scripts, with separate agents for building and reviewing. (game company)
- **Skills, context and memory for agents**: Skills and rules that load when needed, and a memory of corrections; AI skills used by a team. (game company, Klarna)
- **MCP**: Connects agents to live tools such as a game editor and Blender; developed MCPs at Klarna. (game company, Klarna)
- **Evaluating AI output**: AI reviewers, regression scripts and performance limits; replayed runs and benchmarks. (game company, Klarna)
- **Permissions and limits for agents** (game company)
- **AI for sound, music and 3D**: Audio classification, AI music and voice tools, scripted 3D models. (game company)
- **Content pipelines (Godot, Blender, shaders)**: Written by AI agents. (game company)

### Data and infrastructure

- **Kafka / Avro**: Event-driven services. (Klarna)
- **PostgreSQL**: Migrations and schema design. (Klarna)
- **Databricks / Spark**: Streaming tables. (Klarna)
- **AWS Lambda / S3**: Image processing. (Klarna)
- **Docker**: Docker Compose. (Klarna)
- **Kubernetes / Helm**: Local clusters. (Klarna)
- **CI/CD** (Klarna)
- **Jenkins**
- **GitHub Actions**
- **Git** (Klarna, Axis, game company)
- **Jira**
- **Build and tooling**: Gradle, Yarn, uv, jq; code quality with Spotless, ESLint, Ruff, mypy. (Klarna)
- **Integrations**: Slack and GraphQL APIs. (Klarna)

### Embedded and hardware

- **Embedded Linux (Yocto / OpenEmbedded)**: Firmware for network devices. (Axis)
- **Firmware design and debugging** (Axis)
- **EMC and signal-integrity testing** (Axis)
- **Mechatronics, sensors and measurement**: Fog-detection proof of concept with humidity and temperature sensors, I2C and climate-chamber tests. (LTH)
- **Microcontrollers and serial protocols**: RTOS, UART, SPI and I2C in study and hobby projects; built his own board. (LTH)
- **Audio networking**: RTP streaming, load distribution across devices, MQTT. (Axis)

### Practices and leadership

- **API design**: REST, JSON-RPC and MQTT at Axis; contract-first REST with OpenAPI at Klarna. (Axis, Klarna)
- **Distributed and event-driven systems** (Axis, Klarna)
- **Concurrent and asynchronous programming**: Asynchronous Rust in daily work; university course. (Axis)
- **Performance**: Real-time streaming; frame-time limits in the game. (Axis, game company)
- **Role-based access control** (Klarna)
- **Testing**: Python functional tests on devices; unit, integration and contract tests. (Axis, Klarna, game company)
- **Production debugging** (Klarna)
- **Release planning**: Across services. (Klarna)
- **Code review and onboarding**: Onboarded student engineers. (Klarna, Axis)
- **Technical writing** (Klarna)
- **Team lead, scrum master and backlog owner**: A team of 12 engineers. (Axis)
- **Working across teams**: Web, mobile, cloud and UX teams, and sales engineers. (Axis, Klarna)
- **Job fairs** (Axis)
- **Recruitment**: Co-led recruitment with his manager. (Axis)
- **Teaching**: Supervised and examined programming labs. (LTH)
- **Regulated domains**: FinCrime and financial promotions. (Klarna)
- **Running a business** (Kinquis, game company)

### Spoken languages

- Swedish: native
- English: very good, spoken and written

## How Emil works with AI

This is how the agents that make Emil's game are set up. Most of it was added after something went wrong. The agents wrote the rules. Emil said what the rules had to achieve and had them corrected when they fell short.

### Who decides

1. **Split the decisions in writing.** Some are Emil's alone: the product, the story, the style, money, anything public. Some are the agents' alone: craft, tools, how to work. For the rest they make a proposal and wait.
2. **Let the agents object.** If a decision would hurt the result they are expected to say so first and suggest something better. Emil still decides.
3. **Keep one written focus.** A single file says what is being worked on, when it is done and what to leave alone. The agents' other ideas go on a list.

### What they know

4. **Load only what is needed.** A short set of rules is always loaded. The detailed rules load with the files they are about, and skills load when a task needs them.
5. **Save corrections with the reason.** A correction goes into memory so that Emil doesn't have to repeat it. If he still has to, it becomes a rule.
6. **Connect the real tools.** Through MCP the agents work in the editor, run the game and look at the result.

### How they are checked

7. **Use another agent as reviewer** when the work matters. Some reviewers aren't told what they are looking at, because a reviewer who knows what something is meant to be tends to see just that.
8. **Turn repeated complaints into checks.** A written rule, and a script where one is possible. A failing check is reported as failing.
9. **Look at the result, too.** A metric can miss a problem that is visible on screen.
10. **Find the cause before fixing.** Change one thing at a time until you know what causes the problem.
11. **Stop after two failed tries** and look for what is missing, such as a tool, a method or a clearer goal.

### Limits

12. **Block the dangerous actions in the settings,** and don't rely on instructions alone. Agents ask before anything is pushed or published.
13. **Pick how thorough to be.** There are three levels: quick, one review, or repeated review with an independent critic.
14. **Log sources and licences** for everything that is third-party or made by AI.

### For your own team

Describe what you want AI to do and what goes wrong today. A useful answer picks the three points above that would change the most, gives the smallest first step for each, and says what not to copy yet.
