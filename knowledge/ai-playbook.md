# How Emil works with AI

> Written with AI from Emil's own material. It is probably right, but AI makes mistakes, so check anything important with [Emil](https://www.linkedin.com/in/emil-hermansson).

This is how the agents that make Emil's game are set up. Emil defined the three review levels, required the agents to question his ideas, and approved which decisions are his and which are theirs, and when an agent must stop. The agents wrote the rules down, and he had them corrected when they fell short. Most of it was added after something went wrong.

```mermaid
flowchart LR
    A("Emil directs<br/>what is made, what done means") --> B("Agents build<br/>rules, skills, live tools")
    B --> C("Checks and critics<br/>scripts, limits, other agents")
    C -- "fails" --> B
    C -- "holds" --> D("Emil plays it")
    D -- "a correction" --> E("Memory, then a rule,<br/>then a check")
    E --> B
    D -- "good" --> A
```

## Who decides

1. **Split the decisions in writing.** Some are Emil's alone: the product, the story, the style, money, anything public. Some are the agents' alone: craft, tools, how to work. For the rest they make a proposal and wait.
2. **Let the agents object.** If a decision would hurt the result they are expected to say so first and suggest something better. Emil still decides.
3. **Keep one written focus.** A single file says what is being worked on, when it is done and what to leave alone. The agents' other ideas go on a list.

## What they know

4. **Load only what is needed.** A short set of rules is always loaded. The detailed rules load with the files they are about, and skills load when a task needs them.
5. **Save corrections with the reason.** A correction goes into memory so that Emil doesn't have to repeat it. If he still has to, it becomes a rule.
6. **Connect the real tools.** Through MCP the agents work in the editor, run the game and look at the result.

## How they are checked

7. **Use another agent as reviewer** when the work matters. Some reviewers aren't told what they are looking at, because a reviewer who knows what something is meant to be tends to see just that.
8. **Turn repeated complaints into checks.** A written rule, and a script where one is possible. A failing check is reported as failing.
9. **Look at the result, too.** A metric can miss a problem that is visible on screen.
10. **Find the cause before fixing.** Change one thing at a time until you know what causes the problem.
11. **Stop after two failed tries** and look for what is missing, such as a tool, a method or a clearer goal.

## Limits

12. **Block the dangerous actions in the settings,** and don't rely on instructions alone. Agents ask before anything is pushed or published.
13. **Pick how thorough to be, and watch the cost.** There are three levels: quick, one review, or repeated review with an independent critic. Emil also ordered a cut in what the agents spend on tokens.
14. **Log sources and licences** for everything that is third-party or made by AI.

## For your own team

Describe what you want AI to do and what goes wrong today. A useful answer picks the three points above that would change the most, gives the smallest first step for each, and says what not to copy yet.
