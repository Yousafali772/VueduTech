#!/usr/bin/env python3
"""Publish one scheduled VU Edu Tech blog post for a given date.

Reads scheduled-posts.json at the repo root, finds the entry for the
requested date (default: today in Asia/Karachi), builds the full post
page from the existing blog post template
(blog/vu-midterm-exam-preparation-tips/index.html), writes it to
blog/<slug>/index.html, adds a card to blog/index.html and the URL to
page-sitemap.xml.

Idempotent: if blog/<slug>/index.html already exists, nothing is
changed and the script exits 0. If no post is scheduled for the date,
it exits 1 with a clear message.

Usage:
    python3 scripts/publish-scheduled-post.py [--date YYYY-MM-DD]
                                              [--root PATH] [--dry-run]

--dry-run writes the generated page to /tmp/scheduled-post-dry-run/
instead of the repo and does not touch blog/index.html or the sitemap.
"""

import argparse
import html
import json
import re
import sys
import zlib
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

SITE = "https://vuedutech.com"
TEMPLATE_SLUG = "vu-midterm-exam-preparation-tips"
SCHEDULE_FILE = "scheduled-posts.json"


def fail(msg):
    print(f"ERROR: {msg}", file=sys.stderr)
    sys.exit(1)


def human_date(d):
    return d.strftime("%-d %B %Y")  # e.g. 7 December 2026


def load_schedule(root):
    path = root / SCHEDULE_FILE
    if not path.exists():
        fail(f"{SCHEDULE_FILE} not found at {path}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        fail(f"{SCHEDULE_FILE} is not valid JSON: {exc}")
    if not isinstance(data, list):
        fail(f"{SCHEDULE_FILE} must contain a JSON array of posts")
    return data


def build_page(template, entry, pub_date):
    slug = entry["slug"]
    title = entry["title"]
    meta = entry["meta_description"]
    url = f"{SITE}/blog/{slug}/"
    date_iso = pub_date.isoformat()
    date_human = human_date(pub_date)

    page = template

    # <title>
    page = re.sub(r"<title>.*?</title>",
                  f"<title>{html.escape(title)} | VU Edu Tech</title>",
                  page, count=1, flags=re.S)
    # meta description (name, og, twitter) — match by attribute, not by old value
    page = re.sub(r'(<meta content=")[^"]*(" name="description"/>)',
                  rf'\g<1>{html.escape(meta, quote=True)}\g<2>',
                  page, count=1)
    page = re.sub(r'(<meta content=")[^"]*(" property="og:description"/>)',
                  rf'\g<1>{html.escape(meta, quote=True)}\g<2>',
                  page, count=1)
    page = re.sub(r'(<meta content=")[^"]*(" name="twitter:description"/>)',
                  rf'\g<1>{html.escape(meta, quote=True)}\g<2>',
                  page, count=1)
    # og:title / twitter:title — match by attribute, not by old value
    page = re.sub(r'(<meta content=")[^"]*(" property="og:title"/>)',
                  rf'\g<1>{html.escape(title)} | VU Edu Tech\g<2>',
                  page, count=1)
    page = re.sub(r'(<meta content=")[^"]*(" name="twitter:title"/>)',
                  rf'\g<1>{html.escape(title)} | VU Edu Tech\g<2>',
                  page, count=1)
    # canonical + og:url
    page = page.replace(
        f"{SITE}/blog/{TEMPLATE_SLUG}/", url)

    # Published date line (preserve the author byline after the date)
    page, n = re.subn(
        r'(<p class="mt-4 text-muted">Published )[^·<]+?( ·.*?</p>)',
        rf'\g<1>{date_human}\g<2>',
        page, count=1)
    if n != 1:
        fail("could not locate the published date line in the template")

    # H1 (any class)
    page = re.sub(r'(<h1[^>]*>).*?(</h1>)',
                  rf'\g<1>{html.escape(title)}\g<2>',
                  page, count=1, flags=re.S)

    # Article body: everything between </h1> and the closing
    # </div></section> before the author box (older templates closed
    # with </div></section></main>).
    body = entry["body"].strip()
    # Template may carry a one-off internal-link paragraph between
    # </section> and the author <aside>; drop it for new posts.
    new_main, n = re.subn(
        r'(</h1>).*?(</div></section>)(?:<p>.*?</p>)?\s*(<aside|</main>)',
        lambda m: m.group(1) + "\n" + body + "\n" + m.group(2) + m.group(3),
        page, count=1, flags=re.S)
    if n != 1:
        fail("could not locate the article body region in the template")
    page = new_main

    # FAQ section: the container div after </main> up to <footer.
    # Current template (18 Dec 2026) uses the vu-faqs accordion design;
    # older template used a plain container div. Support both.
    faq_items = [{"q": f.get("q") or f.get("question", ""),
                  "a": f.get("a") or f.get("answer", "")}
                 for f in entry["faqs"]]
    if '<div class="vu-faqs">' in page:
        faq_html = ['<div class="vu-faqs"><h2>Frequently Asked Questions</h2>']
        for item in faq_items:
            faq_html.append(
                f'<details class="vu-faq"><summary>{html.escape(item["q"])}'
                f'<span class="plus">+</span></summary>'
                f'<div class="faq-a">{html.escape(item["a"])}</div></details>')
        faq_block = "\n".join(faq_html)
        new_page, n = re.subn(
            r'(</main>\n)<div class="vu-faqs">.*?\n</div>(\n<footer>)',
            lambda m: m.group(1) + faq_block + "\n</div>" + m.group(2),
            page, count=1, flags=re.S)
    else:
        faq_html = ['<h2 class="mt-5 text-center">Frequently Asked Questions</h2>']
        for item in faq_items:
            faq_html.append(f'<h3 class="h5 mt-4">{html.escape(item["q"])}</h3>')
            faq_html.append(f'<p>{html.escape(item["a"])}</p>')
        faq_block = "\n".join(faq_html)
        new_page, n = re.subn(
            r'(</main>\n<div class="container">\n).*?(\n</div>\n<footer>)',
            lambda m: m.group(1) + faq_block + m.group(2),
            page, count=1, flags=re.S)
    if n != 1:
        fail("could not locate the FAQ section in the template")
    page = new_page

    # JSON-LD: replace both ld+json script blocks with fresh ones.
    blogposting = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": title,
        "description": meta,
        "url": url,
        "datePublished": date_iso,
        "dateModified": date_iso,
        "author": {"@type": "Person", "name": "Sir Sharjeel Khalid",
                   "url": f"{SITE}/blog/vu-founder-sir-sharjeel-khalid/"},
        "publisher": {"@type": "Organization", "name": "VU Edu Tech",
                      "url": f"{SITE}/",
                      "logo": {"@type": "ImageObject",
                               "url": f"{SITE}/assets/img/logo.png"}},
        "inLanguage": "en",
    }
    faqpage = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": item["q"],
             "acceptedAnswer": {"@type": "Answer", "text": item["a"]}}
            for item in faq_items
        ],
        "url": url,
    }
    ld_blog = ("<script type=\"application/ld+json\">\n"
               + json.dumps(blogposting, indent=2, ensure_ascii=False)
               + "\n</script>")
    ld_faq = ("<script type=\"application/ld+json\">\n"
              + json.dumps(faqpage, indent=2, ensure_ascii=False)
              + "\n</script>")
    # Replace both ld+json blocks in a single pass: first match gets the
    # BlogPosting block, second gets the FAQPage block. (Two separate
    # re.subn calls would both hit the first block.)
    ld_blocks = [ld_blog, ld_faq]
    counter = {"n": 0}

    def _ld_repl(match):
        block = ld_blocks[counter["n"]]
        counter["n"] += 1
        return block

    page, n = re.subn(r'<script type="application/ld\+json">.*?</script>',
                      _ld_repl, page, count=2, flags=re.S)
    if n != 2:
        fail("could not replace the JSON-LD blocks in the template")

    return page


def add_to_blog_index(root, entry, pub_date):
    index_path = root / "blog" / "index.html"
    text = index_path.read_text(encoding="utf-8")
    slug = entry["slug"]
    if f"/blog/{slug}/" in text:
        print(f"blog/index.html already lists /blog/{slug}/ — skipped")
        return False
    # Rotate the three VU card images so each post card has a picture.
    # (zlib.crc32 is stable across runs, unlike hash().)
    thumb = f"/assets/img/vu/{(zlib.crc32(slug.encode()) % 3) + 1}.webp"
    card = f"""                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow-sm">
                        <div class="blog-thumb"><img src="{thumb}" alt="{html.escape(entry["title"], quote=True)}" loading="lazy"/><span class="cat-pill">Blog</span></div>
                        <div class="card-body">
                            <h3 class="card-title h5">{html.escape(entry["title"])}</h3>
                            <p class="text-muted small">{human_date(pub_date)}</p>
                            <p class="card-text">{html.escape(entry["excerpt"])}</p>
                            <a href="/blog/{slug}/" class="btn btn-primary">Read more</a>
                        </div>
                    </div>
                </div>
"""
    marker = '<div class="row mt-4">'
    if marker not in text:
        fail("could not locate the posts row in blog/index.html")
    text = text.replace(marker, marker + "\n" + card, 1)
    index_path.write_text(text, encoding="utf-8")
    print(f"Added card to blog/index.html: /blog/{slug}/")
    return True


def add_to_sitemap(root, entry, pub_date):
    sitemap_path = root / "page-sitemap.xml"
    text = sitemap_path.read_text(encoding="utf-8")
    url = f"{SITE}/blog/{entry['slug']}/"
    if f"<loc>{url}</loc>" in text:
        print(f"page-sitemap.xml already lists {url} — skipped")
        return False
    block = (f"   <url>\n      <loc>{url}</loc>\n"
             f"      <lastmod>{pub_date.isoformat()}</lastmod>\n   </url>\n")
    if "</urlset>" not in text:
        fail("could not locate </urlset> in page-sitemap.xml")
    text = text.replace("</urlset>", block + "</urlset>", 1)
    sitemap_path.write_text(text, encoding="utf-8")
    print(f"Added to page-sitemap.xml: {url}")
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--date", default=None,
                        help="date to publish, YYYY-MM-DD (default: today in Asia/Karachi)")
    parser.add_argument("--root", default=None,
                        help="repo root (default: parent of the scripts/ directory)")
    parser.add_argument("--dry-run", action="store_true",
                        help="write the page to /tmp/scheduled-post-dry-run/ only")
    args = parser.parse_args()

    if args.root:
        root = Path(args.root).resolve()
    else:
        root = Path(__file__).resolve().parent.parent

    if args.date:
        try:
            pub_date = date.fromisoformat(args.date)
        except ValueError:
            fail(f"--date must be YYYY-MM-DD, got {args.date!r}")
    else:
        pub_date = datetime.now(ZoneInfo("Asia/Karachi")).date()

    schedule = load_schedule(root)
    entries = [e for e in schedule if e.get("date") == pub_date.isoformat()]
    if not entries:
        fail(f"no post scheduled for {pub_date.isoformat()}")
    template_path = root / "blog" / TEMPLATE_SLUG / "index.html"
    if not template_path.exists():
        fail(f"template post not found at {template_path}")
    template = template_path.read_text(encoding="utf-8")
    for entry in entries:
        slug = entry["slug"]
        out_path = root / "blog" / slug / "index.html"
        if out_path.exists():
            print(f"SKIP: blog/{slug}/index.html already exists")
            continue
        for field in ("title", "meta_description", "excerpt", "body", "faqs"):
            if field not in entry:
                fail(f"scheduled entry {slug} is missing {field!r}")
        if len(entry["faqs"]) != 4:
            fail(f"scheduled entry {slug} must have exactly 4 FAQs")
        page = build_page(template, entry, pub_date)
        if args.dry_run:
            dry_dir = Path("/tmp/scheduled-post-dry-run") / slug
            dry_dir.mkdir(parents=True, exist_ok=True)
            (dry_dir / "index.html").write_text(page, encoding="utf-8")
            print(f"DRY RUN: wrote {dry_dir / 'index.html'}")
            continue
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(page, encoding="utf-8")
        print(f"Published blog/{slug}/index.html for {pub_date.isoformat()}")
        add_to_blog_index(root, entry, pub_date)
        add_to_sitemap(root, entry, pub_date)
    return 0


if __name__ == "__main__":
    sys.exit(main())
