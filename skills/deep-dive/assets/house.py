"""deep-dive house style: turns a page body into the explorable-essay layout.

apply(top_html, ideas) moves the header's section navigation into the section menu, adds the
row of ideas under the bottom line, and returns the new body. FONTS is the stylesheet link;
CSS is the whole stylesheet (pages load no other CSS); JS the menu, check-layer and keyboard scripts.
ideas: list of (number, name) for the page's 3-5 ideas, in order.
"""
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..700'
         '&family=Source+Sans+3:ital,wght@0,400..700;1,400..700&family=JetBrains+Mono:wght@400..600&display=swap">')
CSS = open(os.path.join(HERE, 'house.css')).read()
JS = '\n'.join(open(os.path.join(HERE, f)).read() for f in ('rail.js', 'check.js', 'nav.js'))


def apply(top, ideas, extra_ticks=(('recap', 'Recap', ''),), proper_names=()):
    m = re.search(r'<nav class="layers-nav"[^>]*>(.*?)</nav>', top, re.S)
    assert m, 'page has no layers-nav'
    items = re.findall(r'<a href="#([\w-]+)"><small>([^<]*)</small>([^<]*)</a>', m.group(1))
    ref = [it for it in items if it[0] == 'reference']
    items = [it for it in items if it[0] != 'reference']
    for tid, name, t in extra_ticks:
        if f'id="{tid}"' in top:
            items.append((tid, t, name))
    items += ref
    lis = ''.join(f'<li><a href="#{i}"><span class="lbl">{name.strip()}</span>' + (f'<small>{t}</small>' if t else '') + '</a></li>'
                  for i, t, name in items)
    rail = (f'<nav class="dd-rail" aria-label="Sections"><ol>{lis}</ol>'
            '<p class="stopped-note" hidden>The menu marks where you stopped last time.</p></nav>')
    top = top.replace(m.group(0), '')
    top = top.replace('<div class="wrap">', '<a class="dd-skip" href="#content">Skip to content</a>\n<div class="wrap">\n' + rail, 1)
    # the skip link lands on the first sheet (the page header)
    top = re.sub(r'<header(?![^>]*\bid=)', '<header id="content" tabindex="-1"', top, count=1)
    # the ideas as one quiet row under the bottom line
    row = ''.join(f'<li class="i{n}"><a href="#idea{n}"><b>{n}</b><span>{name}</span></a></li>' for n, name in ideas)
    top = re.sub(r'(<p class="bluf">.*?</p>)', lambda m: m.group(1) + '\n  <ol class="idea-index" aria-label="The ideas of this page">' + row + '</ol>', top, count=1, flags=re.S)
    # layout belongs to the stylesheet, not to inline styles in the header
    top = re.sub(r'(<header[^>]*?) style="[^"]*"', r'\1', top, count=1)
    top = top.replace('<div style="display:grid;gap:6px">', '<div class="goals-wrap">', 1)
    top = re.sub(r'(<dl class="why"[^>]*?) style="[^"]*"', r'\1', top)   # term strip box from older markup
    top = re.sub(r'<div class="eyebrow"[^>]*>After about (\d+|ten) minutes you can</div>', lambda m: '<p class="goals-lead">After about ' + ('ten' if m.group(1) == '10' else m.group(1)) + ' minutes you can:</p>', top)
    # no labels above headings: drop the old eyebrow lines, and carry the idea number in the heading
    top = re.sub(r'\s*<div class="eyebrow"[^>]*>.*?</div>', '', top, flags=re.S)
    def idea_head(m):
        n, name, h3 = m.group(1), m.group(2).strip(), m.group(3)
        # the idea name sits in the margin only when the heading says something else
        label = '' if re.sub(r'<[^>]+>', '', h3).strip().lower() == name.lower() else f'<span class="idea-name">{name}</span>'
        return f'<h3><span class="idea-no" aria-hidden="true">{n}</span>{label}{h3}</h3>'
    top = re.sub(r'<span class="itag"><span class="n">(\d)</span>([^<]*)</span>\s*<h3>(.*?)</h3>', idea_head, top, flags=re.S)
    # figure labels: sentence case in the UI face; mono stays for real identifiers
    proper = {'postgresql': 'PostgreSQL', 'rabbitmq': 'RabbitMQ', 'sql': 'SQL', 'json': 'JSON'}
    proper.update({n.lower(): n for n in proper_names})   # the page's own product names
    def sentence(txt):
        t = txt.lower()
        t = t[:1].upper() + t[1:]
        for k, v in proper.items():
            t = re.sub(r'\b' + k + r'\b', v, t, flags=re.I)
        return t
    def relabel(m):
        attrs, txt = m.group(1), m.group(2)
        if not re.search(r'[A-Z]{3}', txt) or txt != txt.upper():
            return m.group(0)
        attrs = re.sub(r'font:\s*\d{3}\s+(\d+(?:\.\d+)?)px\s+var\(--font-mono\)', r'font:600 \1px var(--font-ui)', attrs)
        attrs = attrs.replace('font-family:var(--font-mono);', 'font-family:var(--font-ui);font-weight:600;')
        return f'<text{attrs}>{sentence(txt)}</text>'
    top = re.sub(r'<text([^>]*font-mono[^>]*)>([^<]*)</text>', relabel, top)
    # numeric ranges in headings never break ("3-5")
    top = re.sub(r'(<h[1-3][^>]*>)(.*?)(</h[1-3]>)', lambda m: m.group(1) + re.sub(r'(?<=\d)-(?=\d)', '‑', m.group(2)) + m.group(3), top, flags=re.S)
    # keep hyphenated title words together (e.g. "deep-dive") on narrow screens
    top = re.sub(r'(<h1[^>]*>)(.*?)(</h1>)', lambda m: m.group(1) + re.sub(r'(?<=\w)-(?=\w)', '\u2011', m.group(2)) + m.group(3), top, count=1, flags=re.S)
    return top
