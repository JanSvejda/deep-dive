#!/usr/bin/env bash
# Geometry lint for the SVG diagrams of an explainer page.
# Usage: svg-lint.sh page.html [width]     (width defaults to 760 CSS px)
# Prints one line per finding; exit code 1 when anything is found.
# Needs a Chromium: $CHROME, a Playwright download (chrome-headless-shell preferred: full
# Chrome for Testing sometimes stops honouring --headless --dump-dom), or an installed Chrome.
set -euo pipefail
page="$1"; width="${2:-760}"
here="$(cd "$(dirname "$0")" && pwd)"

chrome="${CHROME:-}"
if [ -z "$chrome" ]; then
  for c in "$HOME"/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-*/chrome-headless-shell \
           "$HOME"/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-*/chrome-headless-shell \
           "$HOME"/Library/Caches/ms-playwright/chromium-*/chrome-mac*/*.app/Contents/MacOS/* \
           "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux*/chrome \
           "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
           "/Applications/Chromium.app/Contents/MacOS/Chromium" \
           "$(command -v chromium 2>/dev/null || true)" "$(command -v google-chrome 2>/dev/null || true)"; do
    [ -n "$c" ] && [ -x "$c" ] && { chrome="$c"; break; }
  done
fi
[ -n "$chrome" ] || { echo "no Chromium found; set CHROME" >&2; exit 2; }

tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
# Headless windows do not go below ~500px, so narrow widths are checked inside an iframe.
{ cat "$page"; printf '<script>\n'; cat "$here/svg-lint.js"; printf '\n</script>\n'; } > "$tmp/page.html"
printf '<!doctype html><body style="margin:0"><iframe id="f" src="page.html" width="%s" height="3000" style="border:0"></iframe><script>var f=document.getElementById("f"),n=0,t=setInterval(function(){var d=f.contentDocument,r=d&&d.getElementById("svg-lint-report");if(r||++n>200){clearInterval(t);var p=document.createElement("pre");p.id="out";p.textContent=r?r.textContent:"[]";document.body.appendChild(p);}},50);</script>' "$width" > "$tmp/frame.html"

"$chrome" --headless --disable-gpu --allow-file-access-from-files --virtual-time-budget=20000 \
  --window-size=1200,3000 --dump-dom "file://$tmp/frame.html" 2>/dev/null \
  | python3 "$here/svg-lint-report.py"
