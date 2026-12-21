/**
 * The pages the Worker holds: the public files in knowledge/ at the root of the repository, nothing else.
 * They are put into the Worker when it is deployed. A new page in knowledge/ needs a line here (a test checks that).
 */
import type { Page } from "./knowledge.ts";
import aiPlaybook from "../../knowledge/ai-playbook.md";
import career from "../../knowledge/career.md";
import findTheThread from "../../knowledge/find-the-thread.md";
import fitCheck from "../../knowledge/fit-check.md";
import interview from "../../knowledge/interview.md";
import personality from "../../knowledge/personality.md";
import profile from "../../knowledge/profile.md";
import skills from "../../knowledge/skills.md";
import whoIsEmil from "../../knowledge/who-is-emil.md";

export const PAGES: Page[] = [
  { slug: "who-is-emil", text: whoIsEmil },
  { slug: "profile", text: profile },
  { slug: "career", text: career },
  { slug: "skills", text: skills },
  { slug: "personality", text: personality },
  { slug: "ai-playbook", text: aiPlaybook },
  { slug: "fit-check", text: fitCheck },
  { slug: "interview", text: interview },
  { slug: "find-the-thread", text: findTheThread },
];
