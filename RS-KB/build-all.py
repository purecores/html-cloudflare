# -*- coding: utf-8 -*-
"""Full build: render every src/*.md to RS-KB/*.html, report accurate stats and verify zero errors."""
import os
import re
import subprocess
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
AM = os.environ.get(
    "AM_SCRIPT",
    r"C:\Users\33492\.claude\skills\magpie-skills\.skills\answer-me-with-html\scripts\am.mjs",
)

HAN_RE = re.compile(r"[\u4e00-\u9fff]")

rows = []
for name in sorted(n for n in os.listdir(SRC) if n.endswith(".md")):
    base = name[:-3]
    src = os.path.join(SRC, name)
    out = os.path.join(ROOT, base + ".html")
    if os.path.exists(out):
        os.remove(out)
    r = subprocess.run(
        ["node", AM, "render", src, "-o", out, "--no-open"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    text = (r.stdout or "") + (r.stderr or "")
    ok = (r.returncode == 0) and ("\u2717" not in text) and os.path.exists(out)
    with open(src, encoding="utf-8") as fh:
        body = fh.read()
    han = len(HAN_RE.findall(body))
    figs = len(re.findall(r"!\[", body))
    tables = body.count("\n|---")
    links = len(re.findall(r"\]\([^)]+\.html", body))
    warn = 0
    m = re.search(r"STE (\d+) warning", text)
    if m:
        warn = int(m.group(1))
    rows.append((base, ok, han, figs, tables, links, warn, text if not ok else ""))

print(f"{'page':44} {'ok':4} {'han':>6} {'figs':>4} {'tbl':>4} {'lnk':>4} {'ste':>4}")
total_han = 0
total_ste = 0
for base, ok, han, figs, tables, links, warn, err in rows:
    print(f"{base:44} {'OK' if ok else 'FAIL':4} {han:6d} {figs:4d} {tables:4d} {links:4d} {warn:4d}")
    total_han += han
    total_ste += warn
    if err:
        print("  ERR:", err.strip()[:300])

print(f"\npages: {len(rows)}  total han: {total_han}  total STE warnings: {total_ste}")
fail = [r[0] for r in rows if not r[1]]
if fail:
    print("FAILED:", ", ".join(fail))
    sys.exit(1)
