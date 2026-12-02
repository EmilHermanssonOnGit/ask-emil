# Career

> Written with AI from Emil's own material. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson).

The record is a selection: his main work and the stories behind it, not every tool, task or responsibility he has had. Something that isn't mentioned is neither confirmed nor ruled out, and Emil can answer it.

## Co-founder and CEO, Cluring Studios

2026 to present

Technologies: Claude Code and MCP servers; the agents write Python, GDScript, GLSL and Blender scripts for the Godot engine.

Emil co-founded Cluring Studios, an indie game company, with a friend, and is its CEO. It is being registered as a Swedish limited company (AB). They work out their AI workflows together, and Emil brings the engineering experience.

He is making a first-person exploration and puzzle game, still in development. He designs the world, the story, the puzzles, the style, the music and how the physics should feel. AI agents do the rest: code, tests, tools, 3D models, reviews and documentation. The codebase is about 200,000 lines of Python, GDScript and shaders, written by the agents. He also builds the setup they work in, together with them: skills, workflows, checks, permissions and a memory of what has been decided, and he finds and connects the MCP servers that let them use live tools.

The next plan is to use AI for market analysis, content and finding publishers.

### A game studio made of AI agents

Emil decides how the agents work. He defined three levels of review, required the agents to question his ideas, approved which decisions are his and which are theirs and when an agent must stop, and ordered a cut in what they spend on tokens. The agents load skills and rules when a task needs them, and remember his corrections together with the reason. Through MCP servers they work directly in the game editor, the running game and Blender. The setup started as a kit that he has reused across several prototypes and two game engines.

For bigger tasks one agent builds and another one reviews, hand-offs between agents can be checked against a schema, and agents working in parallel take turns on the game engine through a lock. Nothing is pushed or published without asking him, and force-push and hard reset are blocked in the settings. Agents forget things, drift off task and say they are done too early, and most of the rules, memory and checks exist because of that. The world, rendering, sound, tools, tests and trailers all come out of this setup, under his direction.

### Evaluating what the agents make

Much of a game is hard to test automatically, above all how it looks. Emil directed an evaluation layer for the agents' work. He plays the result and says what has to be right, and agents turn that into fixed camera views, independent AI critics, scripts that catch regressions, tests of motion and performance, and automated tests.

When he has to repeat a complaint it becomes a written rule, with a script behind it where possible. Most of those rules are now checked by a script that the agents run before they deliver. Some reviewing agents are not told what the work is meant to be, because a reviewer who knows the intent tends to see it, and for the biggest tasks the review is repeated with an independent critic. Early on, a metric showed no problem while the problem was plain to see on screen, so now nothing counts as done until it works for someone playing.

### Assets, sound and video by script

Emil directed AI-built production pipelines for the game: generators for the world and most 3D models, sound processing with an audio classifier, GPU-driven rendering, a local tool for tuning the running game, and trailers and development videos made by script. Because most models come from generator programs, they can be run again when he changes his mind.

Everything that is third-party or made by AI is logged with its source and licence. Plants popped into view and frames spiked until the design changed. Emil reported what he saw in play and set what done meant; the agents moved the ground cover, about 3 million plants, from the CPU to the GPU, and when he later reported lag they traced it to its cause and switched the graphics backend.

## Senior Software Engineer, Klarna

Aug 2026 to present · full-time, on-site · Stockholm

Technologies: Java/Spring Boot, TypeScript/React, Node/Express, Python, LangChain/LangSmith, Kafka, PostgreSQL, AWS, Docker, Kubernetes.

Klarna is a Swedish payments company. The role is in financial crime: AI tooling that checks whether merchants market Klarna's credit products in line with UK and US regulations.

The work spans the whole stack of an event-driven microservice system with a backend-for-frontend layer and contract-first APIs: Java Spring Boot services, Node/Express, React interfaces and LLM-based pipelines.

His approach is to start from how the compliance analysts work, and to build tools they can trust. He works AI-first: with tools such as Claude Code he develops workflows, agents, MCPs and skills to go from idea to a tested feature quickly, and checks the output. He also looks beyond the backlog for where the product should go next, and led a collaboration between teams to build a compliance agent on a browser-automation platform. His manager describes work that spans different departments and calls for structure and coordination skills, which he has, and says that he works independently, plans, follows up and delivers within set deadlines.

### An AI browser agent

Emil started and led a collaboration between teams to build an LLM browser agent that went through merchant websites, looked for financial promotions, flagged issues and recorded screenshots as audit evidence. He implemented the agent with LangChain, wrote its rules in Python and contributed to the browser infrastructure it runs on.

The model collects the evidence and ordinary code makes the judgement, so the outcome can be explained. Every run is traced, and recorded runs can be replayed as tests. It is a working prototype at MVP stage, and he presented it.

### Case management for compliance work

A TypeScript application in production, with Emil as one of the maintainers. He designed the review flow, where analysts agree or disagree with each AI verdict, so that they can follow it and challenge it; reviews are versioned and published as Kafka events. He built case routing to several review teams with role-based access control, and made case decisions auditable. The review flow, case routing and auditable case decisions shipped to production.

### Reliability of an LLM pipeline

Emil made the production AI pipeline that checks merchants' web pages more reliable, with streamed screenshots, image processing on AWS Lambda, crawler diagnostics, clearer errors and debugging probes for LLM API calls. Working from logs and evaluation data, he traced production problems in the pipeline to their root cause and fixed them. The pipeline handles more kinds of images and files, and its errors say which step failed.

### Tools and AI skills for the team

He built a one-command local environment that starts the database and services, resets migrations and seeds test data, and shared AI skills for code review, pull requests and documentation that the team used daily. He also wrote a script that checks whether a change is live in production, reviewed teammates' code, and planned the rollout order of changes across services.

## Software Developer and Team Lead, Axis Communications

Aug 2023 to Jun 2026 · full-time, on-site · Lund

Titles: 2023 Software Developer; 2024 Software Developer | Team Lead; 2026 Experienced Software Developer | Team Lead.

Technologies: Rust, C, embedded Linux (Yocto/OpenEmbedded), asynchronous programming, REST, JSON-RPC, MQTT, RTP, Python functional testing.

Axis makes network cameras and audio products. Emil worked on network speakers and on AXIS Audio Manager Edge, which streams content and manages sites of audio devices.

He was a firmware and backend developer: his work covered designing, maintaining and debugging firmware for network speakers on embedded Linux (Yocto/OpenEmbedded) and building backend logic for network audio devices, mostly in Rust, together with C. Much of it was asynchronous: streaming, device management and APIs. He also wrote Python tests that ran against real speakers. About a year in he became team lead for the 12 engineers, and he was its team lead for almost two years, to the end of his time at Axis.

He co-led recruitment with his manager, onboarded student engineers and represented Axis at fairs.

### Team lead for 12 engineers

Emil was the team's scrum master and led its daily agile work. He owned the backlog for the entire system the 12 engineers worked on, supported feature planning, tracked the team's progress and kept coding. He held retrospectives and one-to-ones to find out what slowed the team down and what got in people's way, then led the meetings where the team decided what to do about it.

He kept up communication with the frontend, mobile-app, UX, cloud and quality-assurance teams. He set up channels to reach other teams, redesigned the meetings, and kept the stand-up and retrospective formats that worked. Meetings got more efficient and communication improved.

### Streaming and device management in Rust

The software runs on devices in customers' networks around the world, with high requirements on security and reliability. He worked on features from idea to production, including load distribution between devices and real-time streaming over RTP. Rust was his main language there.

### Customer stories for the team

Emil wanted the team to see what its work meant for customers. He contacted sales engineers around the world and brought back stories about what the team had built. It helped the team's motivation and its decisions.

### An early AI pilot in production work

Emil was in an early pilot of AI tools for production work and built shipped features with them. He drove improvements in how the tools were used: prompts, context limits, avoiding code bloat, security and technical debt.

## Founder, Kinquis

2022 to 2024 · Lund and Norrbotten

A side business in mire haymaking (myrslåtter), which keeps bogs open and protects biodiversity and cultural heritage.

Emil ran it next to his studies and his job at Axis: leasing land, applying for environmental support, field work and accounting. It made a profit and is no longer active.

## Student employee, Axis Communications

2022 to 2023 · part-time · Lund

Part-time work at Axis during his master's studies. He also did his master's thesis there, before he joined full-time.

He designed and ran tests of EMC (electromagnetic compatibility), signal integrity and software features.

### Master's thesis: detecting fog in cameras

Fog inside an outdoor camera blocks the view, and heating the camera uses a lot of power. "Investigating Sensor-based Condensation Detection in Network Cameras using Psychrometry" was written in a pair, with the work split equally. They compared four ways to detect fog, picked hygrometry, and tested a prototype in a climate chamber. The prototype compares the dew point with the temperature of the glass.

It can detect fog, but the conclusion was that it needs a better algorithm to be reliable.

## Teaching Assistant, Faculty of Engineering (LTH), Lund University

2022 · part-time, hybrid · Lund

Supervised students and examined lab assignments in a Java programming course.

## M.Sc. Mechanical Engineering (Mechatronics), Lund University

2018 to 2023 · Lund

Specialisation in mechatronics, 300 ECTS credits. Faculty of Engineering (LTH), Lund University.

A five-year engineering master's (300 ECTS credits); mechatronics joins mechanics with electronics and software. His thesis was submitted to LTH's department of Industrial Electrical Engineering and Automation. During his studies he also supervised and examined labs in a Java programming course, worked at Axis and founded Kinquis.

## Basic military training (GMU), Swedish Armed Forces

2017

Group leader on the Stridsvagn 122, the main battle tank. Swedish Armed Forces, Södra skånska regementet (P 7).

## Upper-secondary school, S:t Petri

2014 to 2017

Natural sciences. S:t Petri.
