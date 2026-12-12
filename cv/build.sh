#!/usr/bin/env bash
# Regenerate assets/docs/Sagar_Nayal_CV.pdf from cv/cv.html.
# Requires Chromium/Chrome. Set CHROME_PATH if it is not on PATH.
set -euo pipefail

cd "$(dirname "$0")/.."

chrome="${CHROME_PATH:-chrome}"
out="assets/docs/Sagar_Nayal_CV.pdf"

"$chrome" \
  --headless=new \
  --no-sandbox \
  --disable-gpu \
  --no-pdf-header-footer \
  --virtual-time-budget=6000 \
  --print-to-pdf="$out" \
  "file://$PWD/cv/cv.html"

echo "wrote $out"
