/** The Worker's entry point: the public pages, the site's address from site/site.json, and the app. */
import site from "../../site/site.json";
import { makeApp } from "./app.ts";
import { buildKnowledge } from "./knowledge.ts";
import { PAGES } from "./pages.ts";

const BASE = "https://" + site.domain;
export default makeApp(buildKnowledge(PAGES, BASE), BASE);
