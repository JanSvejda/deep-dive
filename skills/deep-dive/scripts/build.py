#!/usr/bin/env python3
"""Build a self-contained deep-dive page from a body source file.

Usage: build.py source.html page.html

The source holds the page content only, written as in assets/template.html:
  <title>...</title>                       the page title
  <header> ... <p class="bluf">...</p> ...  title, bottom line, goals
  <section id="..." data-time="2 min"> <h2>...</h2> ... </section>   one per layer
  <article class="idea-block i1" id="idea1" data-name="Short name"> ... </article>

The build adds everything that is the same on every page, so pages never restyle by hand:
the fonts, the house stylesheet, the section menu (from the sections: label = data-rail or
the h2, time = data-time), the row of ideas under the bottom line (from the idea blocks:
name = data-name or the h3), the skip link, and the house scripts. The output is one HTML
file with inline CSS and JS that opens anywhere: a static host, a file, or an artifact.
"""
import html
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, '..', 'assets')

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..700'
         '&family=Source+Sans+3:ital,wght@0,400..700;1,400..700&family=JetBrains+Mono:wght@400..600&display=swap">')
SCRIPTS = ('page.js', 'rail.js', 'check.js', 'nav.js')


def read(name):
    with open(os.path.join(ASSETS, name), encoding='utf-8') as f:
        return f.read()


def text_of(fragment):
    return html.unescape(re.sub(r'<[^>]+>', '', fragment)).strip()


def attr(tag, name):
    m = re.search(r'\b' + name + r'="([^"]*)"', tag)
    return m.group(1) if m else None


def rail(body):
    items = []
    for m in re.finditer(r'(<section\b[^>]*>)\s*(?:<h2[^>]*>(.*?)</h2>)?', body, re.S):
        tag, h2 = m.group(1), m.group(2) or ''
        sid = attr(tag, 'id')
        if not sid:
            continue
        label = attr(tag, 'data-rail') or text_of(h2) or sid
        time = attr(tag, 'data-time')
        items.append(f'<li><a href="#{sid}"><span class="lbl">{html.escape(label)}</span>'
                     + (f'<small>{html.escape(time)}</small>' if time else '') + '</a></li>')
    return ('<nav class="dd-rail" aria-label="Sections"><ol>' + ''.join(items) + '</ol>'
            '<p class="stopped-note" hidden>The menu marks where you stopped last time.</p></nav>')


def idea_index(body):
    row = []
    for m in re.finditer(r'(<article\b[^>]*\bidea-block\b[^>]*>)\s*(?:<h3[^>]*>(.*?)</h3>)?', body, re.S):
        tag, h3 = m.group(1), m.group(2) or ''
        n = re.search(r'\bi(\d)\b', attr(tag, 'class') or '')
        if not n:
            continue
        n = n.group(1)
        name = attr(tag, 'data-name') or text_of(re.sub(r'<span class="idea-no"[^>]*>.*?</span>', '', h3))
        row.append(f'<li class="i{n}"><a href="#{attr(tag, "id") or "idea" + n}"><b>{n}</b><span>{html.escape(name)}</span></a></li>')
    return '<ol class="idea-index" aria-label="The ideas of this page">' + ''.join(row) + '</ol>' if row else ''


def build(src):
    m = re.search(r'<title>(.*?)</title>\s*', src, re.S)
    title = m.group(1).strip() if m else 'Deep dive'
    body = (src[:m.start()] + src[m.end():]) if m else src
    body = body.strip()
    # the skip link lands on the page header
    body = re.sub(r'<header(?![^>]*\bid=)', '<header id="content" tabindex="-1"', body, count=1)
    if 'class="idea-index"' not in body:
        body = re.sub(r'(<p class="bluf">.*?</p>)', lambda x: x.group(1) + '\n  ' + idea_index(body), body, count=1, flags=re.S)
    # numeric ranges in headings never break ("3-5")
    body = re.sub(r'(<h[1-3][^>]*>)(.*?)(</h[1-3]>)',
                  lambda x: x.group(1) + re.sub(r'(?<=\d)-(?=\d)', '‑', x.group(2)) + x.group(3), body, flags=re.S)
    js = '\n'.join(read(f) for f in SCRIPTS)
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            f'<title>{title}</title>\n{FONTS}\n<style>\n{read("house.css")}\n</style>\n</head>\n<body>\n'
            '<a class="dd-skip" href="#content">Skip to content</a>\n<div class="wrap">\n'
            f'{rail(body)}\n\n{body}\n\n</div>\n<script>\n{js}\n</script>\n</body>\n</html>\n')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    with open(sys.argv[1], encoding='utf-8') as f:
        out = build(f.read())
    with open(sys.argv[2], 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'wrote {sys.argv[2]} ({len(out) // 1024} KB)')
