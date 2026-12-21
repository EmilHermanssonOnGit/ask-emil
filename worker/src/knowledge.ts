/**
 * The knowledge layer: Emil's public pages (knowledge/*.md) as data, with three questions you can ask of them.
 * Plain functions with no Workers or MCP code, so the MCP server, the chat and the tests all use the same thing.
 */

export type Page = { slug: string; text: string };
export type Topic = { slug: string; title: string; summary: string; url: string };
export type Hit = { slug: string; section: string; url: string; text: string; score: number };

type Section = { slug: string; path: string; text: string; terms: Map<string, number>; heading: Set<string> };

const INDEX = "who-is-emil"; // the whole record on one page, and the list of the other pages
// who-is-emil repeats the other pages under this heading; search reads only the part above it, so a fact is found once.
const INDEX_COPY_STARTS = "## Emil Hermansson";
const STOP = new Set(("a an and are as at be by did do does for from had has have he her him his how i in is it its me my of on or " +
  "s she that the their them they this to was were what when where which who why will with you your emil hermansson").split(" "));

/** Words of a text, lower case. Keeps C++, C#, Node.js and the like in one piece. */
export function words(text: string): string[] {
  return (text.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}+#]*(?:[.\-][\p{L}\p{N}+#]+)*/gu) ?? []).filter((w) => !STOP.has(w));
}

/** Links between pages become full web addresses, as on the site (site/build.py does the same). */
function absolute(text: string, base: string): string {
  return text.replace(/\]\(([a-z0-9-]+)\.md\)/g, (_, slug) => `](${base}/${slug})`);
}

function count(ws: string[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const w of ws) m.set(w, (m.get(w) ?? 0) + 1);
  return m;
}

/** A query word matches the same word, and a longer one it starts (rust: rust; lead: leader, leadership). */
function matches(term: string, word: string): boolean {
  return word === term || (term.length >= 4 && word.startsWith(term)) || word === term + "s";
}

export function buildKnowledge(pages: Page[], base: string) {
  const bySlug = new Map(pages.map((p) => [p.slug, { ...p, text: absolute(p.text, base) }]));
  const url = (slug: string) => `${base}/${slug}`;
  const titleOf = (text: string) => text.split("\n", 1)[0].replace(/^#\s*/, "").trim();

  // Summaries come from the table "What you can ask" on who-is-emil, so they are written once, in the record.
  const summaries = new Map<string, string>([[INDEX, "The whole record on one page: who Emil is, his career, skills, personality and how he works with AI, with a list of the other pages. Read this first."]]);
  for (const m of (bySlug.get(INDEX)?.text ?? "").matchAll(/^\|[^|]*\|\s*\[[^\]]+\]\([^)]*\/([a-z0-9-]+)\)\s*\|\s*([^|]+?)\s*\|$/gm)) {
    summaries.set(m[1], m[2]);
  }

  // Paragraphs that stand on many pages (the AI note, the public-selection note) are left out of search.
  const paragraphs = (t: string) => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const seen = new Map<string, number>();
  for (const p of pages) for (const para of new Set(paragraphs(p.text))) seen.set(para, (seen.get(para) ?? 0) + 1);
  const boilerplate = new Set([...seen].filter(([, n]) => n >= 3).map(([para]) => para));

  // Each heading starts a section; its path is the headings above it, e.g. "Career › Senior Software Engineer, Klarna".
  const sections: Section[] = [];
  for (const [slug, page] of bySlug) {
    let text = page.text.replace(/```mermaid[\s\S]*?```/g, ""); // diagrams are for GitHub
    if (slug === INDEX) text = text.split("\n" + INDEX_COPY_STARTS + "\n")[0];
    const stack: string[] = [];
    let body: string[] = [];
    const flush = () => {
      const clean = paragraphs(body.join("\n")).filter((p) => !boilerplate.has(p)).join("\n\n");
      if (!clean) return;
      const path = stack.filter(Boolean).join(" › ");
      sections.push({ slug, path, text: clean, terms: count(words(path + "\n" + clean)), heading: new Set(words(path)) });
    };
    for (const line of text.split("\n")) {
      const h = line.match(/^(#{1,6})\s+(.*)$/);
      if (!h) { body.push(line); continue; }
      flush();
      body = [];
      stack.length = h[1].length - 1;
      stack.push(h[1].length === 1 ? titleOf(line).replace("Emil Hermansson", "Profile") : h[2].trim());
    }
    flush();
  }
  const df = (term: string) => sections.filter((s) => [...s.terms.keys()].some((w) => matches(term, w))).length;

  return {
    /** Every page: slug, title, what it holds and its address. */
    listTopics(): Topic[] {
      return [...bySlug.values()].map((p) => ({
        slug: p.slug,
        title: p.slug === "profile" ? "Profile" : titleOf(p.text),
        summary: summaries.get(p.slug) ?? paragraphs(p.text).find((x) => !x.startsWith("#") && !boilerplate.has(x)) ?? "",
        url: url(p.slug),
      }));
    },

    /** One page as Markdown, links as full addresses; undefined if there is no such page. */
    getTopic(slug: string): string | undefined {
      return bySlug.get(slug)?.text;
    },

    /** The sections that best match the words of a query, best first. Keyword search with a little weight for rare words and headings. */
    searchKnowledge(query: string, limit = 5): Hit[] {
      const terms = [...new Set(words(query))].slice(0, 12);
      if (!terms.length) return [];
      const idf = new Map(terms.map((t) => [t, Math.log(1 + sections.length / (1 + df(t)))]));
      const hits: Hit[] = [];
      for (const s of sections) {
        let score = 0, found = 0;
        for (const t of terms) {
          let tf = 0;
          for (const [w, n] of s.terms) if (matches(t, w)) tf += n;
          if (!tf) continue;
          found++;
          const inHeading = [...s.heading].some((w) => matches(t, w));
          score += idf.get(t)! * (1 + Math.log(tf) + (inHeading ? 3 : 0));
        }
        if (found) hits.push({ slug: s.slug, section: s.path, url: url(s.slug), text: s.text, score: score * (found / terms.length) });
      }
      return hits.sort((a, b) => b.score - a.score).slice(0, Math.max(1, Math.min(limit, 10)));
    },
  };
}

export type Knowledge = ReturnType<typeof buildKnowledge>;
