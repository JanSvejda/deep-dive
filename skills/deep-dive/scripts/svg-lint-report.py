"""Formats the JSON report that svg-lint.js leaves in the dumped DOM (read from stdin)."""
import html
import json
import re
import sys

m = re.search(r'<pre id="out">(.*?)</pre>', sys.stdin.read(), re.S)
items = json.loads(html.unescape(m.group(1))) if m else []
for f in items:
    pair = f"{f['a']}  <->  {f['b']}" if f["b"] else f["a"]
    print(f"{f['kind']:<17}{f['where']}\n{'':17}{pair}")
print(f"{len(items)} finding(s)")
sys.exit(1 if items else 0)
