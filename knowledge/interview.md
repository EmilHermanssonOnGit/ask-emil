# Interview Emil

> Written with AI from Emil's own material. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson).

Answers to questions that interviewers often ask, taken from Emil's record. Ask your own as well: the rest of the record is on [who-is-emil](who-is-emil.md). The record is public, and Emil has left sensitive details out on purpose, so a question it can't answer is one for him.

## Tell me about yourself

Emil is a senior software engineer with a degree in mechatronics. He started with Rust and C for network audio at Axis and became team lead for the 12 engineers in his team about a year in. At Klarna, as a senior software engineer on full-stack and LLM systems, core engineer, with shared ownership, on a compliance case-management system and its LLM pipeline. Next to that he is co-founder and CEO of Cluring Studios, a small indie game studio he built as code, where AI agents work as a full game team under his architecture, rules and quality gates.

## Why software, after a degree in mechanical engineering?

He found that he liked programming during his studies. He chose mechatronics because it includes programming, and added courses that were pure programming, such as Efficient C and further Java courses. At Axis, Rust became his main language.

## What did you do as a team lead?

He was the team's scrum master, owned the backlog for the team's whole system, set its priorities with the product owner and kept coding. The team worked in Kanban. Through retrospectives and one-to-ones he found out what slowed people down, and led the meetings where the team decided what to do about it. One example: a daily stand-up with more than 12 engineers was hard to follow, so he split the team into feature groups with their own stand-ups and held whole-team stand-ups less often. Some feared silos; instead people could follow along, and it became one of the changes the team liked most. He also co-led recruitment, onboarded student engineers, was the official supervisor of a student employee and helped many others.

## How do you lead people?

He makes sure everyone knows what is expected of them, listens for what is unclear, and is open about his own mistakes. With his manager at Axis he worked on psychological safety and accountability, so that people dared to ask questions and take their own initiatives.

## What have you designed yourself?

At Axis he and one other engineer owned a feature that takes in RTP audio streams and distributes them to network speakers: they designed it, planned it, built it, tested it and shipped it. Other APIs were designed in small groups of two to four engineers, where he was highly active, for example load distribution between devices. At Klarna he designed the review flow where analysts agree or disagree with AI verdicts.

## What was the hardest bug you fixed?

A race condition between asynchronous Rust and C services at Axis, hard to reproduce, that made the system flaky. He found it through careful analysis, and added watchdogs and heartbeat monitoring so that it could not happen again.

## What have you done on your own initiative?

At Klarna he saw an opening in what another team was building, ran a hackathon with them, led the collaboration, coded an AI agent, created benchmarks for it, demoed it and won the backing of the people who decide. He also proposed one shared access group for a feature that many teams' apps needed, so that a person gets it in every app, and it was adopted. At Axis he contacted sales engineers around the world and brought customer stories back to the team, and built developer tools for daily work. Outside work he has run a business and is starting another.

## How do you handle a mistake?

When a change of his worked locally but caused errors in a test environment, he told the team at once that it might be his and why. The cause was found quickly, and others became more open about their own mistakes.

## How do you work with AI?

He uses it for whole jobs, and builds the system around it. In his game studio, agents write the code, make 3D models, review each other and drive the live game editor through MCP. He designed how they work: roles and decision rights, rules and skills that load when needed, a critic agent that catches the ways AI goes wrong, models chosen by cost, and quality gates that turn his taste into automated tests. He shares this way of working with his co-founder. At Klarna he built AI skills that his team used daily, and at Axis his team was one of the first to use AI tools.

## How do you make AI reliable?

At Klarna, in his AI browser agent, the model decides where to look and which paths to follow, and the compliance checks run as ordinary code, so the important judgements don't rest on the AI; every run is traced. In the game, repeated complaints become written rules and scripts, another agent reviews the bigger tasks, and the agents learn what they can't see, so that a person checks the rest. Language models judge sound poorly, so he had a tool built where the agent judges a sound from its spectrogram, and a sound helper where he flags bad sounds during a ten-minute playthrough and the agents find replacements.

## What went wrong, and what did you do?

Agents said things were fixed when they weren't, took prompts too literally, and one metric looked fine while the problem was plain to see on screen. Now prompts are rewritten to find their intent, and nothing counts as done until it works for someone playing.

## What did you build in Rust?

Streaming, device management and APIs for network audio at Axis, much of it asynchronous with tokio, including load distribution between devices, real-time streaming over RTP and an HTTP server with chunked streaming. Rust was his main language there, and he wrote it largely by hand and designed the architecture of his parts himself; AI tools came later, in a pilot.

## What are you looking for next?

Roles in AI engineering, software engineering, product, AI enablement (mentoring teams in AI) or technical leadership, depending on the role and the company. He would take an engineering manager role that keeps technical responsibility, for architecture, roadmap and planning. He prefers hybrid or on-site work, because he likes working with colleagues in person.

## Worth asking him in person

- What would you want to do in your first months here?
- Tell me about a disagreement at work and how it ended.
- What would you do differently with the agents if you started over?
- When could you start, and what are you looking for in terms of salary?
