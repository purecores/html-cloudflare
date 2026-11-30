# -*- coding: utf-8 -*-
"""Full build: render every src/*.md to RS-KB/*.html, then report status and size."""
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
AM = r"C:\Users\33492\.claude\skills\magpie-skills\.skills\answer-me-with-html\scripts\am.mjs"

WDA_RE = re.compile(r"&W[DR]A|&PLCV|&CON|&WRE|&LAY|&BUSV")
NUM_RE = re.compile(r"\b(?:1[0-9]{3}[A-Z][0-9]|[0-9]{5,6}|I[0-9]{1,2}\.[0-7]|Q[0-9]{1,2}\.[0-7]|AI[1-4])\b")

rows = []
for name in sorted(n for n in os.listdir(SRC) if n.endswith(".md")):
    base = name[:-3]
    src = os.path.join(SRC, name)
    out = os.path.join(ROOT, base + ".html")
    r = subprocess.run(
        ["node", AM, "render", src, "-o", out, "--no-open"],
        cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace",
    )
    text = (r.stdout or "") + (r.stderr or "")
    ok = "\u2717" not in text and os.path.exists(out)
    with open(src, encoding="utf-8") as fh:
        body = fh.read()
    chars = len(body)
    figs = len(re.findall(r"!\[", body))
    tables = body.count("\n|---")
    links = len(re.findall(r"\]\([^)]+\.html\)", body))
    ste = len(re.findall(r"STE \d+ warning", text))
    warn = 0
    m = re.search(r"STE (\d+) warnings?", text)
    if m:
        warn = int(m.group(1))
    rows.append((base, ok, chars, figs, tables, links, warn))

print(f"{'page':40} {'ok':4} {'chars':>6} {'figs':>4} {'tables':>6} {'links':>5} {'ste':>4}")
total_chars = 0
for base, ok, chars, figs, tables, links, warn in rows:
    print(f"{base:40} {'OK' if ok else 'FAIL':4} {chars:6d} {figs:4d} {tables:6d} {links:5d} {warn:4d}")
    total_chars += chars
print(f"\npages: {len(rows)}  total chars: {total_chars}")
fail = [r[0] for r in rows if not r[1]]
if fail:
    print("FAILED:", ", ".join(fail))
    sys.exit(1)
