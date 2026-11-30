# -*- coding: utf-8 -*-
"""Check every source draft in RS-KB/src: cross-page links and referenced images."""
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
IMG_DIR = os.path.join(ROOT, "assets", "drawings")

href_re = re.compile(r'\]\((?!#)([^)]+?\.html)\)')
img_re = re.compile(r'!\[[^\]]*\]\(([^)]+\.(?:png|jpg|jpeg|gif|webp|avif|svg))\)')

problems = []
names = sorted(n for n in os.listdir(SRC) if n.endswith(".md"))
expected = {name[:-3] + ".html" for name in names}

for name in names:
    path = os.path.join(SRC, name)
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    for target in href_re.findall(text):
        base = os.path.basename(target)
        if base not in expected:
            problems.append((name, "link", target))
    for target in img_re.findall(text):
        base = os.path.basename(target)
        if not os.path.exists(os.path.join(IMG_DIR, base)):
            problems.append((name, "img", target))

print(f"drafts: {len(names)}")
print("pages expected:", ", ".join(sorted(expected)))
if problems:
    for name, kind, target in problems:
        print(f"  MISSING {kind:4} {name} -> {target}")
    sys.exit(1)
print("all links and images OK")
