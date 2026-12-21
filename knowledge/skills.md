# Skills

> Written with AI from Emil's own material. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson).

Levels in brackets are Emil's own rating, from his CV of 2026, written before he joined Klarna. A skill without a level was not rated, which is not the same as a low level.

Emil has left some things out on purpose. This is a public page, and parts of his work are sensitive or belong to his employers, so it holds a selection: his main work and the stories behind it, in general terms where needed. Many tools, tasks and responsibilities are not listed. When something isn't mentioned, the page doesn't say he lacks it: he may well have done it, and Emil can answer it.

## Languages and frameworks

- **Java** [proficient]: Spring Boot services in an event-driven microservice system, with Data JPA, Kafka, Flyway, Resilience4j and Spring Retry; tests with JUnit 5, Testcontainers and WireMock; supervised and examined Java labs at university. (Klarna, LTH)
- **Rust** [proficient]: Main language at Axis, much of it asynchronous: tokio, his own async traits, unsafe blocks written carefully where needed, an HTTP server with chunked streaming. (Axis)
- **C** [proficient]: Embedded Linux (Yocto/OpenEmbedded), together with Rust, including asynchronous C services. (Axis)
- **Python** [proficient]: Tests on real speakers at Axis, rules for an AI agent at Klarna. (Axis, Klarna)
- **SQL** [familiar]: At Klarna, PostgreSQL with Flyway migrations and Spring Data JPA. (Klarna)
- **JavaScript** [familiar]: At Klarna, used with TypeScript and React in a production application and in a Node/Express backend. (Klarna)
- **TypeScript / React**: One of the maintainers of a case-management application in production; React with Redux, Formik and React Hook Form; Jest and React Testing Library. (Klarna)
- **Node.js / Express**: A backend-for-frontend layer in Express with streaming proxies, security headers and route contract tests. (Klarna)
- **Go** [familiar]: A course and a passed technical interview in Go; has not shipped Go at work.

## AI and LLM

- **LLM agents (LangChain)**: Custom AI browser agent; provider-independent design; tested, benchmarked and made faster. (Klarna)
- **LLM APIs**: At Klarna, AI built into production systems through LLM APIs, with models that read images in a production evaluation pipeline, and custom internal helper tools, such as command-line helpers, built on LLM APIs; he has also used the Anthropic and Gemini APIs. (Klarna)
- **LLM tracing and evaluation (LangSmith)**: Tracing, recorded runs replayed as tests, benchmarks. (Klarna)
- **Prompts and tools for agents**: Prompt engineering and tool design for a LangChain agent at Klarna; skills and MCP-connected tools for the game's agents; steps that rewrite a prompt to find its intent. (Klarna, Cluring Studios)
- **Explainable AI**: The model decides where to look and gathers evidence; the compliance checks run as code; people review the output, and case decisions are auditable. (Klarna)
- **Browser automation**: Puppeteer, and an AI browser agent; capturing web pages and images at scale for a production evaluation pipeline. (Klarna)
- **Image processing**: sharp and OpenCV. (Klarna)
- **AI coding tools**: In daily use since an early pilot of AI coding tools in production work at Axis; Claude Code and Cursor in AI-first work at Klarna; agent-written code in the game company. (Cluring Studios, Klarna, Axis)
- **Multi-agent workflows**: Written as scripts, with separate agents for building and reviewing; parallel agents in their own git worktrees, with a lock on the shared engine. (Cluring Studios)
- **Skills, context and memory for agents**: Skills and rules that load when needed, and a memory of corrections; files of common complaints, problems and what worked, so the setup improves itself; AI skills used by a team. (Cluring Studios, Klarna)
- **MCP**: Built and shipped his own remote MCP server (TypeScript SDK, Streamable HTTP, resources, tools with input schemas and prompts), with a chat that is an MCP client of it, for his interactive CV; has set up many MCP servers that connect agents to live tools such as a game editor and Blender, and has automated how agents find and connect the servers a task needs; set up MCP servers in his AI-first work at Klarna. (Ask Emil (interactive CV), Cluring Studios, Klarna)
- **Evaluating AI output**: AI reviewers, some not told what the work is meant to be, an independent critic for the biggest tasks, regression scripts and performance limits; teaching agents what they cannot see, so a person checks the rest; sounds judged from spectrograms; replayed runs and benchmarks; taste written as tests, a look review run like CI, and a custom critic agent that catches AI failure modes. (Cluring Studios, Klarna)
- **Permissions and limits for agents**: Settings that block force-push and hard reset, a question before any push or publish, stop rules, a cut in token spend that he ordered, and the source and licence of everything AI-made. (Cluring Studios)
- **AI for sound, music and 3D**: Audio classification, AI music and voice tools, scripted 3D models; Suno and ElevenLabs next to his own production in Logic; a live sound helper for playtesting. (Cluring Studios)
- **AI for writing and story**: Tools that lay out a story, edit it and check that it holds together, beyond brainstorming. (Cluring Studios)
- **Teaching others to use AI**: Taught his co-founder to build with agents, set up workflows and bootstrap a large project; built small LLM tools at Axis and shared them and his findings; helped a small law firm set up Claude Code with skills and agents; shares with his co-founder how to get reliable AI work on large systems: licences, output quality, token use and MCP servers; shared AI techniques he had compared in A/B tests with his team at Axis. (Cluring Studios, Axis)
- **Content pipelines (Godot, Blender, shaders)**: Directs the AI agents that build them: more than 70 headless Blender generators, about 80 custom GPU shaders and a one-command world rebuild. (Cluring Studios)
- **Model routing and cost**: Effort levels set how deep reviews go, cheaper models do mechanical work and a different model writes the story. (Cluring Studios)

## Data and infrastructure

- **Kafka / Avro**: Avro schemas and Schema Registry; Kafka in integration tests with Testcontainers. (Klarna)
- **PostgreSQL**: Flyway migrations, soft deletes and check constraints, Spring Data JPA, and integration tests against Postgres in Testcontainers. (Klarna)
- **Databricks / Spark**: Extended analytics on Databricks: an Asset Bundle job, Spark from_avro, streaming tables. (Klarna)
- **AWS (Lambda, S3, CloudWatch)**: Lambda functions; integration tests against AWS emulated with LocalStack; extensive use of CloudWatch: set up logs and debugged from them. (Klarna)
- **Docker**: Docker Compose. (Klarna)
- **Kubernetes / Helm**: Much work with Kubernetes: set up local clusters himself and worked with them through k9s; the main system in his Klarna work runs on Kubernetes in production. (Klarna)
- **CI/CD**: Build pipelines with deployment checks, and a script that checks whether a change is live in production. (Klarna)
- **Jenkins**: Used extensively at Axis: daily builds, test runs before each merge and daily tests of the main branch. (Axis)
- **Azure DevOps**: Used for the game studio. (Cluring Studios)
- **Git** (Klarna, Axis, Cluring Studios)
- **Jira**
- **Build and tooling**: Gradle, Yarn, uv, jq; code quality with Spotless, ESLint, Ruff, mypy. (Klarna)
- **Integrations**: Slack and GraphQL APIs, and HTTP clients with Resilience4j and Spring Retry, tested with WireMock. (Klarna)

## Embedded and hardware

- **Embedded Linux (Yocto / OpenEmbedded)**: Firmware for network devices. (Axis)
- **systemd**: Unit files and start order for more than ten services that depended on each other, with their own start and restart rules. (Axis)
- **Firmware design and debugging**: Design, maintenance and debugging of firmware for network speakers, as part of the team. (Axis)
- **EMC and signal-integrity testing** (Axis)
- **Mechatronics, sensors and measurement**: Fog-detection proof of concept with humidity and temperature sensors, I2C and climate-chamber tests. (LTH)
- **Microcontrollers and serial protocols**: RTOS, UART, SPI and I2C in study and hobby projects; built his own board. (LTH)
- **Audio networking**: RTP streaming, load distribution across devices, MQTT; receiving RTP streams and distributing them to speakers. (Axis)
- **CAD**: Much experience with SolidWorks, Onshape and Fusion, at university and for 3D printing. (LTH)

## Practices and leadership

- **API design**: REST, JSON-RPC, WebSocket and MQTT at Axis, designed in small groups of engineers: load distribution, text paging for devices with screens, a large paging API; contract-first REST with OpenAPI and generated types, with route contract tests, at Klarna. (Axis, Klarna)
- **Monitoring AI in production**: Daily monitoring of a production LLM evaluation pipeline, finding and fixing problems. (Klarna)
- **Serverless and edge**: Cloudflare Workers and Workers AI for his MCP server and its chat; AWS Lambda at Klarna. (Ask Emil (interactive CV), Klarna)
- **Distributed and event-driven systems**: Load distribution between devices and management of device sites at Axis; event-driven microservices with Kafka and Avro, a backend-for-frontend layer, and retries with Resilience4j and Spring Retry at Klarna. (Axis, Klarna)
- **Concurrent and asynchronous programming**: Asynchronous Rust in daily work; university course. (Axis)
- **Performance**: Cut API response times in half several times at Axis; real-time streaming over RTP on network speakers at Axis; frame-time limits that the game's agent-written code must pass; a GPU performance gate on p95 and p99 frame times, draw calls and video memory, and a move to Vulkan after profiling. (Axis, Cluring Studios)
- **Role-based access control**: Case routing to several review teams with role-based access control. (Klarna)
- **Testing**: Python functional tests on devices; unit, integration and contract tests; 267 automated tests in 47 suites, motion regression tests and statistical A/B benchmarks in the game studio. (Axis, Klarna, Cluring Studios)
- **Production debugging**: From logs and evaluation data to root cause and fix in a production LLM pipeline; debugging probes for LLM API calls; a hard-to-reproduce race condition between Rust and C services, then guarded with watchdogs and heartbeat monitoring. (Klarna, Axis)
- **Security**: TLS used a lot and many threat-modelling sessions at Axis; role-based access at Klarna. (Axis, Klarna)
- **Developer tooling**: A device manager, automatic flashing and tracking of pull requests and tickets at Axis; a one-command local environment at Klarna. (Axis, Klarna)
- **Release planning**: Rollout order across services. (Klarna)
- **Code review, mentoring and onboarding**: Code reviews and mentorship as team lead; official supervisor of a student employee and mentor to many students, with a focus on clear expectations, psychological safety and initiative; onboarded student engineers; reviewed teammates' code at Klarna and built shared AI skills for code review. (Klarna, Axis)
- **Technical writing**: AI skills and conventions for code review, pull requests and system documentation at Klarna; a master's thesis written in a pair, public at Lund University (LUP Student Papers). (Klarna, LTH)
- **Team lead, scrum master and backlog owner**: Team lead and scrum master for 12 engineers at Axis from 2024 to 2026; owned the backlog for the team's entire system and set priorities with the product owner, led its daily agile work in Kanban, and held retrospectives and one-to-ones while coding. (Axis)
- **Working across teams**: Web, mobile, cloud and UX teams, and sales engineers. (Axis, Klarna)
- **Job fairs and outreach**: Job fairs; student ambassador, evenings for university students, a coding day for young people, films for the company's YouTube channel. (Axis)
- **Recruitment**: Co-led recruitment with his manager. (Axis)
- **Leading innovation projects**: Among them one in device security. (Axis)
- **Teaching**: Supervised and examined programming labs; a day helping young people start coding. (LTH, Axis)
- **Regulated domains**: FinCrime and financial promotions. (Klarna)
- **Product thinking**: Helped choose and prioritise major features at Axis, one reason he became team lead; at Klarna he starts from how compliance analysts work and looks beyond the backlog for where the product should go next; presented a prototype AI agent; brought customer stories from sales engineers back to the team; proposed one shared access group for a feature many teams' apps needed. (Klarna, Axis)
- **Running a business**: Planning, paperwork, bookkeeping and environmental support applications. (Kinquis, Cluring Studios)

## Spoken languages

- Swedish: native
- English: proficient, spoken and written; Cambridge Certificate in Advanced English (CAE) at level C1; very good in his earlier CVs
