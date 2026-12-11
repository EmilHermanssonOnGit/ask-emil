# Career

> Written with AI from Emil's own material. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson).

Emil has left some things out on purpose. This is a public page, and parts of his work are sensitive or belong to his employers, so it holds a selection: his main work and the stories behind it, in general terms where needed. Many tools, tasks and responsibilities are not listed. When something isn't mentioned, the page doesn't say he lacks it: he may well have done it, and Emil can answer it.

## Co-founder and CEO, Cluring Studios

2026 to present

Technologies: Claude Code and MCP servers; the agents write Python, GDScript, GLSL and Blender scripts for the Godot engine, and earlier worked in Unreal Engine; Azure DevOps.

Emil co-founded Cluring Studios, an indie game company, with a friend, and is its CEO. It is being registered as a Swedish limited company (AB). The games stay unnamed, and their details are kept back until they are announced. They work out their AI workflows together, and Emil brings the engineering experience. His co-founder handles more of the administration. Emil brings the experience of getting reliable results from AI on large systems (respecting licences and legal terms, avoiding low-quality AI output, keeping token use down, setting up MCP servers) and shares it with his co-founder.

He is making a first-person exploration and puzzle game, still in development. He designs the world, the story, the puzzles, the style, the music and how the physics should feel. AI agents do the rest: code, tests, tools, 3D models, reviews and documentation. The codebase is about 200,000 lines of Python, GDScript and shaders, written by the agents. He also builds the setup they work in, together with them: skills, workflows, checks, permissions and a memory of what has been decided, and he finds and connects the MCP servers that let them use live tools.

The company is working towards a Steam page and a publisher, and plans to use AI for market analysis, content and finding publishers.

### A game studio made of AI agents

Emil decides how the agents work. He defined three levels of review, required the agents to question his ideas, approved which decisions are his and which are theirs and when an agent must stop, and ordered a cut in what they spend on tokens. The agents load skills and rules when a task needs them, and remember his corrections together with the reason. Through MCP servers they work directly in the game editor, the running game and Blender. The setup started as a kit that he has reused across several prototypes and two game engines, Godot and Unreal Engine. He has set up many MCP servers and automated how the agents find and connect the ones a task needs, and he approves their decisions as the accountable lead.

For bigger tasks one agent builds and another one reviews, hand-offs between agents can be checked against a schema, and agents working in parallel take turns on the game engine through a lock. Nothing is pushed or published without asking him, and force-push and hard reset are blocked in the settings. Agents forget things, drift off task and say they are done too early, and most of the rules, memory and checks exist because of that. They also take a prompt too literally and keep following it for too long, so he added steps that rewrite a prompt to find the intent behind it. He teaches the agents what they can and cannot see compared with a person, so that in playtesting they check what they can and leave the rest to him. He builds the agents to improve themselves: they keep files of common complaints and problems, and of what worked and why, so that the setup corrects itself over time. The world, rendering, sound, tools, tests and trailers all come out of this setup, under his direction. Much of the setup is not specific to games and can be reused in other large software projects.

### Evaluating what the agents make

Much of a game is hard to test automatically, above all how it looks. Emil directed an evaluation layer for the agents' work. He plays the result and says what has to be right, and agents turn that into fixed camera views, independent AI critics, scripts that catch regressions, tests of motion and performance, and automated tests.

When he has to repeat a complaint it becomes a written rule, with a script behind it where possible. Most of those rules are now checked by a script that the agents run before they deliver. Some reviewing agents are not told what the work is meant to be, because a reviewer who knows the intent tends to see it, and for the biggest tasks the review is repeated with an independent critic. Early on, a metric showed no problem while the problem was plain to see on screen, so now nothing counts as done until it works for someone playing. Language models judge sound poorly, so he directed two tools: one where the agent judges a sound from its spectrogram, and a sound helper that follows the running game, lists the 50 most recent sounds and lets him swap them, add notes, and like or dislike them. He flags bad sounds during a ten-minute playthrough and the agents find replacements, which saves hours and leaves him in charge of what is final.

### Assets, sound and video by script

Emil directed AI-built production pipelines for the game: generators for the world and most 3D models, sound processing with an audio classifier, GPU-driven rendering, a local tool for tuning the running game, and trailers and development videos made by script. Because most models come from generator programs, they can be run again when he changes his mind. He had the agents build tools that let a person adjust results without opening the code, set up routines for how the agents show and explain their work, and had them build tools to lay out the story, edit it and check that it holds together. He makes the game's music himself, in Logic and with AI music tools, and uses an AI voice tool for voices.

Everything that is third-party or made by AI is logged with its source and licence. Plants popped into view and frames spiked until the design changed. Emil reported what he saw in play and set what done meant; the agents moved the ground cover, about 3 million plants, from the CPU to the GPU, and when he later reported lag they traced it to its cause and switched the graphics backend.

## Senior Software Engineer, Klarna

Aug 2026 to present · full-time, on-site · Stockholm

Technologies: Java/Spring Boot, TypeScript/React, Node/Express, Python, LangChain/LangSmith, Kafka, PostgreSQL, AWS, Docker, Kubernetes.

Klarna is a Swedish payments company. The role is in financial crime: AI tooling that checks whether merchants market Klarna's credit products in line with UK and US regulations. The area is regulated, so his work there is described only in general terms, and much of it is left out.

Core engineer, with shared ownership, on a case-management system for compliance work and its LLM pipeline, which gathers evidence and evaluates financial promotions. The work spans the whole stack of an event-driven microservice system with a backend-for-frontend layer and contract-first APIs: Java Spring Boot services, Node/Express, React interfaces and LLM-based pipelines. The main system in his work there runs on Kubernetes in production. In close collaboration with analysts and business operations.

His approach is to start from how the compliance analysts work, and to build tools they can trust. He works AI-first: with tools such as Claude Code he builds workflows, agents and skills and sets up MCP servers to go from idea to a tested feature quickly, and checks the output. He also looks beyond the backlog for where the product should go next, and led a collaboration between teams to build a compliance agent on a browser-automation platform. His manager describes work that spans different departments and calls for structure and coordination skills, which he has, and says that he works independently, plans, follows up and delivers within set deadlines.

### An AI browser agent

Emil found the opportunity: he saw what another team was building on a browser-automation platform, contacted them and ran a hackathon with them. He started and led the collaboration between the teams, and coded the agent himself: an LLM agent that navigates websites, flags certain behaviour and records evidence in line with UK regulatory standards. He wrote it in Python with LangChain, and contributed to the infrastructure it runs on. He tested and created benchmarks for it and made it faster and more effective.

He split the work between the model and code on purpose. The LLM makes the decisions along the way: where to look on a site and which paths are worth following. The compliance checks themselves run as ordinary code, so the important judgements don't rest on the AI, and the result is solid and can be explained. Every run is traced, and recorded runs can be replayed as tests. He took it to a working prototype at MVP stage, demoed it and won the backing of the people who decide.

### Case management for compliance work

A TypeScript application in production, with Emil as one of its core engineers and a shared owner. He designed the review flow, where analysts agree or disagree with each AI verdict, so that they can follow it and challenge it; reviews are versioned. He built case routing to several review teams with role-based access control, and made case decisions auditable.

When he added a feature that many teams' apps needed, he proposed one shared access group so that a person gets the feature in every app; it was adopted. The review flow, case routing and auditable case decisions shipped to production.

### Reliability of an LLM pipeline

Emil made the production AI pipeline that checks merchants' web pages more reliable, with better handling of images and files in the cloud, clearer errors, diagnostics and debugging probes for LLM API calls. Working from logs and evaluation data, he traced production problems in the pipeline to their root cause and fixed them. He made the pipeline accept much larger images and cut its token use.

The pipeline handles more kinds of images and files and much larger images, uses fewer tokens, and its errors say which step failed.

### Tools and AI skills for the team

He built a one-command local environment that starts the database and services, resets migrations and seeds test data, and shared AI skills for code review, pull requests and documentation that the team used daily. He also wrote a script that checks whether a change is live in production, reviewed teammates' code, and planned the rollout order of changes across services.

## Software Developer and Team Lead, Axis Communications

Aug 2023 to Jun 2026 · full-time, on-site · Lund

Titles: 2023 Software Developer; 2024 Software Developer | Team Lead; 2026 Experienced Software Developer | Team Lead.

Technologies: Rust (tokio), C, embedded Linux (Yocto/OpenEmbedded), systemd, asynchronous programming, REST, JSON-RPC, WebSocket, MQTT, RTP, TLS, Jenkins, Python functional testing.

Axis makes network cameras and audio products. Emil worked on network speakers and on AXIS Audio Manager Edge, which streams content and manages sites of audio devices. Internal product details, and more of the features he worked on, are left out.

He was a firmware and backend developer: his work covered designing, maintaining and debugging firmware for network speakers on embedded Linux (Yocto/OpenEmbedded) and building backend logic for network audio devices, mostly in Rust, together with C. Much of it was asynchronous: streaming, device management and APIs. He also wrote Python tests that ran against real speakers. The product's APIs were designed in small groups of two to four engineers, and he was highly active in many of them, among them load distribution between devices; visual text paging for devices with screens; and a large wrapper API for creating and maintaining paging on a site. He set up the systemd units and start order for more than ten services that depended on each other, each started in its own way and restarted under special conditions. TLS was standard at Axis and he used it a lot, and he took part in many threat-modelling sessions. He used Jenkins extensively: daily builds, test runs before each merge and daily tests of the main branch. About a year in he became team lead for the 12 engineers, and he was its team lead for almost two years, to the end of his time at Axis.

He co-led recruitment with his manager, onboarded student engineers and represented Axis at fairs. He was the official supervisor of a student employee and helped many others, was a student ambassador, represented his team at evenings for university students looking for jobs and thesis work, spent a day helping young people start coding at Ideon Coder Kids, an event Axis sponsored, and took part in films for the Axis YouTube channel. He built developer tools for daily work: a device manager, automatic flashing of devices, and tracking of pull requests and tickets. He led innovation projects, among them one in device security.

### Team lead for 12 engineers

Emil was the team's scrum master and led its daily agile work, run as Kanban: the backlog, stand-ups and retrospectives. He owned the backlog for the entire system the 12 engineers worked on and set its priorities together with the product owner, supported feature planning, tracked the team's progress and kept coding. He was responsible for the team's deliveries and was the link between the team, its product manager and its manager; he worked with the team daily and was free to take his own initiatives. With his manager he worked on psychological safety and accountability: he was open about his own mistakes, listened for people who found things unclear so that everyone knew what they were responsible for, and kept track of how the team worked. He held retrospectives and one-to-ones to find out what slowed the team down and what got in people's way, then led the meetings where the team decided what to do about it.

He kept up communication with the frontend, mobile-app, UX, cloud and quality-assurance teams. He set up channels to reach other teams, redesigned the meetings, and kept the stand-up and retrospective formats that worked. A daily stand-up with more than 12 engineers was hard to follow, so he split the team into feature groups with their own stand-ups and held whole-team stand-ups less often. At first it looked as if it might create silos; instead people could listen and follow along rather than being overwhelmed. Meetings got more efficient and communication improved. The new stand-up and retrospective formats were among the changes the team appreciated most.

### Streaming and device management in Rust

The software runs on devices in customers' networks around the world, with high requirements on security and reliability. He worked on features from idea to production, including load distribution between devices and real-time streaming over RTP. Rust was his main language there: asynchronous code with tokio, his own async traits, unsafe blocks written carefully where they were needed, and an HTTP server with chunked streaming. He built many WebSocket APIs, mostly with JSON-RPC.

### An RTP streaming feature, designed and shipped by two

Emil and one other engineer owned the feature between them: they designed it, wrote the plan and all its tasks, built it, tested it and shipped it on their own. The feature shipped in the product.

### A race condition between Rust and C

The race made the system flaky and was hard to reproduce. Emil found the cause through careful analysis of how the services interacted, and fixed it. To make sure it could not happen again, he added watchdogs and heartbeat monitoring between the services.

### Customer stories for the team

Emil wanted the team to see what its work meant for customers. He contacted sales engineers around the world and brought back stories about what the team had built. It helped the team's motivation and its decisions.

### An early AI pilot in production work

Emil was in an early pilot of AI tools for production work and used them in his own production work. He drove improvements in how the tools were used: prompts, context limits, avoiding code bloat, security and technical debt. His team was one of the first at Axis to use them; he compared ways of working with AI in A/B tests and shared the techniques that worked with the team.

## Founder, Kinquis

2022 to 2024 · Lund and Norrbotten

A side business in traditional mowing of bogland (myrslåtter): environmental work that keeps bogs open and protects biodiversity and cultural heritage.

Emil ran it next to his studies and his job at Axis: leasing land, applying for environmental support, planning, field work, paperwork and bookkeeping. It made a profit and is no longer active.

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

A five-year engineering master's (300 ECTS credits); mechatronics joins mechanics with electronics and software. His thesis was submitted to LTH's department of Industrial Electrical Engineering and Automation. He found that he liked programming during his studies, chose mechatronics because it includes programming, and added courses that were pure programming, such as Efficient C and further Java courses. During his studies he also supervised and examined labs in a Java programming course, worked at Axis and founded Kinquis.

## Basic military training (GMU), Swedish Armed Forces

2017

Group leader on the Stridsvagn 122, the main battle tank. Swedish Armed Forces, Södra skånska regementet (P 7).

## Cambridge English: Advanced (CAE), University of Cambridge

2017

Certificate in Advanced English (CAE), level C1. Cambridge English, University of Cambridge.

## Upper-secondary school, S:t Petri

2014 to 2017

Natural sciences. S:t Petri.
