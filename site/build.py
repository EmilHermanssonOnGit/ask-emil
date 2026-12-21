#!/usr/bin/env python3
"""Builds the website: every file in knowledge/ becomes a page with the same name.

    python site/build.py [output folder, default _site]

knowledge/career.md -> /career (HTML) and /career.md (text). Also the home page (site/home.html with page.css, page.js and
assets/, copied as they are), llms.txt, sitemap.xml and robots.txt.
The address is in site/site.json; with a "domain" there, a CNAME file is written too. "fallback" is a plain-text copy of
who-is-emil for AIs that refuse the page, "mcp" the address of the MCP server (worker/), and "google_site_verification" the Search Console token. Python standard library only.
"""
import html
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONF = json.loads((ROOT / "site" / "site.json").read_text(encoding="utf-8"))
BASE = ("https://" + CONF["domain"]) if CONF.get("domain") else CONF["base"].rstrip("/")
PROMPT = "Visit the webpage %s/who-is-emil, tell me in short about Emil and what this is \U0001F389" % BASE
PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="canonical" href="{url}">
{verify}{alternate}<style>body{{max-width:46rem;margin:2rem auto;padding:0 1rem;font:1rem/1.6 system-ui,sans-serif;overflow-wrap:anywhere}}table{{border-collapse:collapse}}td,th{{border:1px solid #ccc;padding:.3rem .6rem;text-align:left;vertical-align:top}}blockquote{{margin:1rem 0;padding-left:1rem;border-left:3px solid #ccc}}</style>
</head>
<body>
<main>
{body}
</main>
</body>
</html>
"""


def absolute(text):
    """Links between the files become full addresses, so that they work wherever the text is read."""
    return re.sub(r"\]\(([a-z0-9-]+)\.md\)", lambda m: "](%s/%s)" % (BASE, m.group(1)), text)


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2">\1</a>', t)
    t = re.sub(r'(?<!href=")(?<!">)(https?://[^\s<"]*[^\s<".,;:!?)])', r'<a href="\1">\1</a>', t)  # bare addresses
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    return re.sub(r"(?<![\w*])\*([^*]+)\*(?![\w*])", r"<em>\1</em>", t)


def to_html(text):
    out, lines, i = [], text.split("\n"), 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("```"):
            j = next((k for k in range(i + 1, len(lines)) if lines[k].startswith("```")), len(lines))
            if line.strip() != "```mermaid":  # diagrams are for GitHub
                out.append("<pre>%s</pre>" % html.escape("\n".join(lines[i + 1:j])))
            i = j + 1
        elif re.match(r"#{1,6} ", line):
            n = len(line) - len(line.lstrip("#"))
            out.append("<h%d>%s</h%d>" % (n, inline(line[n + 1:]), n))
            i += 1
        elif line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            head, body = rows[0], [r for r in rows[1:] if not all(set(c) <= set("-: ") for c in r)]
            out.append("<table><tr>%s</tr>%s</table>" % ("".join("<th>%s</th>" % inline(c) for c in head), "".join(
                "<tr>%s</tr>" % "".join("<td>%s</td>" % inline(c) for c in r) for r in body)))
        elif re.match(r"- |\d+\. ", line):
            tag, items = ("ul" if line.startswith("- ") else "ol"), []
            start = re.match(r"\d+", line)
            while i < len(lines) and re.match(r"- |\d+\. ", lines[i]):
                items.append(re.sub(r"^(?:- |\d+\. )", "", lines[i]))
                i += 1
            out.append("<%s%s>%s</%s>" % (tag, ' start="%s"' % start.group() if start else "",
                                          "".join("<li>%s</li>" % inline(x) for x in items), tag))
        elif line.startswith(">"):
            quote = []
            while i < len(lines) and lines[i].startswith(">"):
                quote.append(lines[i].lstrip("> "))
                i += 1
            out.append("<blockquote>%s</blockquote>" % inline(" ".join(quote)))
        elif line.strip():
            out.append("<p>%s</p>" % inline(line))
            i += 1
        else:
            i += 1
    return "\n".join(out)


def page(url, title, description, body, alternate=""):
    token = CONF.get("google_site_verification")
    verify = '<meta name="google-site-verification" content="%s">\n' % html.escape(token) if token else ""
    return PAGE.format(url=url, title=html.escape(title), description=html.escape(description), body=body, alternate=alternate,
                       verify=verify)


def main(out):
    shutil.rmtree(out, ignore_errors=True)
    out.mkdir(parents=True)
    names = sorted(p.stem for p in (ROOT / "knowledge").glob("*.md"))
    names.sort(key=lambda n: n != "who-is-emil")
    titles, urls = {}, ["%s/" % BASE]
    for n in names:
        text = absolute((ROOT / "knowledge" / (n + ".md")).read_text(encoding="utf-8"))
        titles[n] = text.split("\n", 1)[0].lstrip("# ").strip().replace("Emil Hermansson", "Profile")
        url = "%s/%s" % (BASE, n)
        urls.append(url)
        nav = "" if n == "who-is-emil" else '<p><a href="%s/who-is-emil">Who is Emil?</a> has the whole record and a list of the pages.</p>' % BASE
        (out / (n + ".html")).write_text(page(
            url, "Emil Hermansson: " + titles[n],
            "Emil Hermansson, software engineer. " + titles[n], to_html(text) + "\n" + nav,
            '<link rel="alternate" type="text/markdown" href="%s.md">\n' % url), encoding="utf-8", newline="\n")
        (out / (n + ".md")).write_text(text, encoding="utf-8", newline="\n")
    token = CONF.get("google_site_verification")
    home = (ROOT / "site" / "home.html").read_text(encoding="utf-8").replace("{{prompt}}", html.escape(PROMPT)).replace("{{base}}", BASE).replace(
        "{{fallback}}", html.escape(CONF["fallback"])).replace(
        "{{verify}}", '<meta name="google-site-verification" content="%s">\n' % html.escape(token) if token else "")
    (out / "index.html").write_text(home, encoding="utf-8", newline="\n")  # a whole document of its own, with its own look
    for f in ("page.css", "page.js"):
        shutil.copyfile(ROOT / "site" / f, out / f)
    shutil.copytree(ROOT / "site" / "assets", out / "assets")
    (out / "404.html").write_text(page(BASE + "/", "Ask Emil", "Not found", '<p>Not here. Try <a href="%s/who-is-emil">Who is Emil?</a></p>' % BASE),
                                  encoding="utf-8", newline="\n")
    mcp = "\n## MCP server\n\n- [Ask Emil](%s): the same record over MCP (Streamable HTTP, no sign-in, read-only), with search\n" % CONF["mcp"] if CONF.get("mcp") else ""
    (out / "llms.txt").write_text("# Emil Hermansson\n\n> A CV you can ask questions. The whole record is on one page: %s/who-is-emil\n\n## Pages\n\n%s\n%s" % (
        BASE, "\n".join("- [%s](%s/%s)" % (titles[n], BASE, n) for n in names), mcp), encoding="utf-8", newline="\n")
    (out / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s\n</urlset>\n'
                                     % "\n".join("<url><loc>%s</loc></url>" % u for u in urls), encoding="utf-8", newline="\n")
    (out / "robots.txt").write_text("User-agent: *\nAllow: /\nSitemap: %s/sitemap.xml\n" % BASE, encoding="utf-8", newline="\n")
    if CONF.get("domain"):
        (out / "CNAME").write_text(CONF["domain"] + "\n", encoding="utf-8", newline="\n")
    print("%d pages -> %s" % (len(names) + 1, out))


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "_site")
