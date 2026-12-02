# Skills

> Written with AI from Emil's own material. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson).

Levels in brackets are Emil's own rating, from his CV of 2026, written before he joined Klarna. A skill without a level was not rated, which is not the same as a low level.

The record is a selection: his main work and the stories behind it, not every tool, task or responsibility he has had. Something that isn't mentioned is neither confirmed nor ruled out, and Emil can answer it.

## Languages and frameworks

- **Java** [proficient]: Spring Boot services in an event-driven microservice system, with Data JPA, Kafka, Flyway, Resilience4j and Spring Retry; tests with JUnit 5, Testcontainers and WireMock; supervised and examined Java labs at university. (Klarna, LTH)
- **Rust** [proficient]: Main language at Axis, much of it asynchronous. (Axis)
- **C** [proficient]: Embedded Linux (Yocto/OpenEmbedded), together with Rust. (Axis)
- **Python** [proficient]: Tests on real speakers at Axis, rules for an AI agent at Klarna. (Axis, Klarna)
- **SQL** [familiar]: At Klarna, PostgreSQL with Flyway migrations and Spring Data JPA. (Klarna)
- **JavaScript** [familiar]: At Klarna, used with TypeScript and React in a production application and in a Node/Express backend. (Klarna)
- **TypeScript / React**: One of the maintainers of a case-management application in production; React with Redux, Formik and React Hook Form; Jest and React Testing Library. (Klarna)
- **Node.js / Express**: A backend-for-frontend layer in Express with streaming proxies, security headers and route contract tests. (Klarna)
- **Go** [familiar]: In his own time, not yet at work.

## AI and LLM

- **LLM agents (LangChain)**: Custom AI browser agent; provider-independent design. (Klarna)
- **LLM tracing and evaluation (LangSmith)**: Tracing, recorded runs replayed as tests, benchmarks. (Klarna)
- **Prompts and tools for agents**: Prompt engineering and tool design for a LangChain agent at Klarna; skills and MCP-connected tools for the game's agents. (Klarna, Cluring Studios)
- **Explainable AI**: The model gathers evidence and code makes the verdict; people review the output, and case decisions are auditable. (Klarna)
- **Browser automation**: Puppeteer, and an AI browser agent. (Klarna)
- **Image processing**: sharp and OpenCV. (Klarna)
- **AI coding tools**: Claude Code and Cursor, in daily use since his time at Axis: an early pilot in production work at Axis, AI-first work at Klarna, agent-written code in the game company. (Cluring Studios, Klarna, Axis)
- **Multi-agent workflows**: Written as scripts, with separate agents for building and reviewing. (Cluring Studios)
- **Skills, context and memory for agents**: Skills and rules that load when needed, and a memory of corrections; AI skills used by a team. (Cluring Studios, Klarna)
- **MCP**: Connects agents to live tools such as a game editor and Blender; developed MCPs at Klarna. (Cluring Studios, Klarna)
- **Evaluating AI output**: AI reviewers, some not told what the work is meant to be, an independent critic for the biggest tasks, regression scripts and performance limits; replayed runs and benchmarks. (Cluring Studios, Klarna)
- **Permissions and limits for agents**: Settings that block force-push and hard reset, a question before any push or publish, stop rules, a cut in token spend that he ordered, and the source and licence of everything AI-made. (Cluring Studios)
- **AI for sound, music and 3D**: Audio classification, AI music and voice tools, scripted 3D models. (Cluring Studios)
- **Content pipelines (Godot, Blender, shaders)**: Directs the AI agents that build them. (Cluring Studios)

## Data and infrastructure

- **Kafka / Avro**: Avro schemas and Schema Registry; reviews of AI verdicts published as events; Kafka in integration tests with Testcontainers. (Klarna)
- **PostgreSQL**: Flyway migrations, soft deletes and check constraints, Spring Data JPA, and integration tests against Postgres in Testcontainers. (Klarna)
- **Databricks / Spark**: Extended Kafka-to-Databricks analytics: an Asset Bundle job, Spark from_avro, streaming tables. (Klarna)
- **AWS Lambda / S3**: Image processing on Lambda; integration tests against AWS emulated with LocalStack. (Klarna)
- **Docker**: Docker Compose. (Klarna)
- **Kubernetes / Helm**: Local clusters. (Klarna)
- **CI/CD**: Build pipelines with deployment checks, and a script that checks whether a change is live in production. (Klarna)
- **Jenkins**
- **GitHub Actions**
- **Git** (Klarna, Axis, Cluring Studios)
- **Jira**
- **Build and tooling**: Gradle, Yarn, uv, jq; code quality with Spotless, ESLint, Ruff, mypy. (Klarna)
- **Integrations**: Slack and GraphQL APIs, and HTTP clients with Resilience4j and Spring Retry, tested with WireMock. (Klarna)

## Embedded and hardware

- **Embedded Linux (Yocto / OpenEmbedded)**: Firmware for network devices. (Axis)
- **Firmware design and debugging**: Design, maintenance and debugging of firmware for network speakers, as part of the team. (Axis)
- **EMC and signal-integrity testing** (Axis)
- **Mechatronics, sensors and measurement**: Fog-detection proof of concept with humidity and temperature sensors, I2C and climate-chamber tests. (LTH)
- **Microcontrollers and serial protocols**: RTOS, UART, SPI and I2C in study and hobby projects; built his own board. (LTH)
- **Audio networking**: RTP streaming, load distribution across devices, MQTT. (Axis)

## Practices and leadership

- **API design**: REST, JSON-RPC and MQTT at Axis; contract-first REST with OpenAPI and generated types, with route contract tests, at Klarna. (Axis, Klarna)
- **Distributed and event-driven systems**: Load distribution between devices and management of device sites at Axis; event-driven microservices with Kafka and Avro, a backend-for-frontend layer, and retries with Resilience4j and Spring Retry at Klarna. (Axis, Klarna)
- **Concurrent and asynchronous programming**: Asynchronous Rust in daily work; university course. (Axis)
- **Performance**: Real-time streaming over RTP on network speakers at Axis; frame-time limits that the game's agent-written code must pass. (Axis, Cluring Studios)
- **Role-based access control**: Case routing to several review teams with role-based access control. (Klarna)
- **Testing**: Python functional tests on devices; unit, integration and contract tests. (Axis, Klarna, Cluring Studios)
- **Production debugging**: From logs and evaluation data to root cause and fix in a production LLM pipeline; debugging probes for LLM API calls. (Klarna)
- **Release planning**: Rollout order across services. (Klarna)
- **Code review, mentoring and onboarding**: Code reviews and mentorship as team lead; onboarded student engineers; reviewed teammates' code at Klarna and built shared AI skills for code review. (Klarna, Axis)
- **Technical writing**: AI skills and conventions for code review, pull requests and system documentation at Klarna; a master's thesis written in a pair, public at Lund University (LUP Student Papers). (Klarna, LTH)
- **Team lead, scrum master and backlog owner**: Team lead and scrum master for 12 engineers at Axis from 2024 to 2026; owned the backlog for the team's entire system, led its daily agile work, and held retrospectives and one-to-ones while coding. (Axis)
- **Working across teams**: Web, mobile, cloud and UX teams, and sales engineers. (Axis, Klarna)
- **Job fairs** (Axis)
- **Recruitment**: Co-led recruitment with his manager. (Axis)
- **Teaching**: Supervised and examined programming labs. (LTH)
- **Regulated domains**: FinCrime and financial promotions. (Klarna)
- **Product thinking**: At Klarna he starts from how compliance analysts work and looks beyond the backlog for where the product should go next; presented a prototype AI agent; brought customer stories from sales engineers back to the team. (Klarna, Axis)
- **Running a business** (Kinquis, Cluring Studios)

## Spoken languages

- Swedish: native
- English: very good, spoken and written
