# -*- coding: utf-8 -*-
"""Full quality gate for RS-KB/src: links, images, table integrity, forbidden words, P0 facts, and am.mjs lint."""
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
IMG_DIR = os.path.join(ROOT, "assets", "drawings")
AM = os.environ.get(
    "AM_SCRIPT",
    r"C:\Users\33492\.claude\skills\magpie-skills\.skills\answer-me-with-html\scripts\am.mjs",
)

HREF_RE = re.compile(r"\]\((?!#|https?://|mailto:)([^)]+?\.html)(?:#[^)]+)?\)")
IMG_RE = re.compile(r"!\[[^\]]*\]\(([^)]+\.(?:png|jpg|jpeg|gif|webp|avif|svg))\)")
BARE_PAGE_RE = re.compile(r"第\s*\d+\s*页")
FORBIDDEN_WORDS = ["可能", "大概", "综上所述", "进行优化", "赋能", "闭环"]

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

# P0 fact guardrails (patterns that MUST NOT appear outside explicit warning/counter-example context)
P0_GUARDS = [
    (re.compile(r"EL2904[^\n]{0,30}851159431(?!.*851167833)"), "EL2904 mislabeled as 851159431 (should be 851167833)"),
    (re.compile(r"113968103[^\n]{0,20}光栅"), "113968103 mislabeled as 光栅 (M12 4mm 2kHz sensor)"),
    (re.compile(r"113968100[^\n]{0,20}光幕"), "113968100 mislabeled as 光幕 (M18 PNP photoelectric)"),
    (re.compile(r"K13[^\n]{0,25}EL1008"), "K13 mislabeled as EL1008 (should be EL1409 851216110)"),
]


def check_tables(lines, fname):
    errs = []
    in_code = False
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.strip().startswith("```"):
            in_code = not in_code
            i += 1
            continue
        if not in_code and line.strip().startswith("|") and i + 1 < len(lines) and re.match(r"^\s*\|[\s:-]+\|", lines[i + 1]):
            header_cols = len([c for c in line.strip().strip("|").split("|")])
            sep_cols = len([c for c in lines[i + 1].strip().strip("|").split("|")])
            if header_cols != sep_cols:
                errs.append((fname, i + 1, f"table header({header_cols}) != sep({sep_cols})"))
            j = i + 2
            while j < len(lines) and lines[j].strip().startswith("|"):
                # ignore escaped pipes
                row_clean = lines[j].replace(r"\|", "PIPE").strip().strip("|")
                row_cols = len(row_clean.split("|"))
                if row_cols != header_cols:
                    errs.append((fname, j + 1, f"table row has {row_cols} cols, expected {header_cols}"))
                j += 1
            i = j
            continue
        i += 1
    return errs


def main():
    names = sorted(n for n in os.listdir(SRC) if n.endswith(".md"))
    expected_html = {n[:-3] + ".html" for n in names}

    hard_errors = []
    warnings = []
    used_imgs = set()

    for name in names:
        path = os.path.join(SRC, name)
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
        lines = text.splitlines()

        # 1. Cross-page links (must be direct filename, no ../)
        for target in HREF_RE.findall(text):
            if "/" in target or "\\" in target:
                hard_errors.append((name, "link-path", f"relative prefix not allowed: {target}"))
            elif target not in expected_html:
                hard_errors.append((name, "link-missing", target))

        # 2. Image paths (must resolve from src/)
        for target in IMG_RE.findall(text):
            resolved = os.path.normpath(os.path.join(SRC, target))
            if not os.path.exists(resolved):
                hard_errors.append((name, "img-missing", target))
            else:
                used_imgs.add(os.path.basename(resolved))

        # 3. Markdown table column consistency
        for fn, ln, msg in check_tables(lines, name):
            hard_errors.append((fn, f"table:L{ln}", msg))

        # 4. Forbidden words & bare page numbers (skip code fences)
        in_code = False
        for idx, line in enumerate(lines, 1):
            if line.strip().startswith("```"):
                in_code = not in_code
                continue
            if in_code:
                continue
            if BARE_PAGE_RE.search(line):
                warnings.append((name, f"bare-page:L{idx}", line.strip()[:60]))
            for w in FORBIDDEN_WORDS:
                if w in line and "禁用" not in line and "不写" not in line and "~~" not in line:
                    warnings.append((name, f"word({w}):L{idx}", line.strip()[:60]))
            for pat, desc in P0_GUARDS:
                if pat.search(line) and "严禁" not in line and "误" not in line and "旧" not in line and "非" not in line and "切勿" not in line:
                    hard_errors.append((name, f"P0-guard:L{idx}", desc))

    # 5. Unused images report
    all_imgs = {f for f in os.listdir(IMG_DIR) if f.endswith((".png", ".jpg", ".jpeg", ".webp", ".svg"))}
    unused = sorted(all_imgs - used_imgs)

    # 6. am.mjs lint check
    ste_total = 0
    lint_fails = []
    if os.path.exists(AM):
        for name in names:
            src_path = os.path.join(SRC, name)
            r = subprocess.run(
                ["node", AM, "lint", src_path],
                cwd=ROOT,
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
            )
            out = (r.stdout or "") + (r.stderr or "")
            if "\u2717" in out or r.returncode != 0:
                lint_fails.append((name, out.strip()[:200]))
            m = re.search(r"STE (\d+) warning", out)
            if m:
                cnt = int(m.group(1))
                ste_total += cnt
                warnings.append((name, f"STE:{cnt}", "run am lint for lines"))

    print(f"Drafts checked : {len(names)}")
    print(f"Images used    : {len(used_imgs)} / {len(all_imgs)} (unused: {len(unused)})")
    print(f"Hard errors    : {len(hard_errors)}")
    print(f"Lint failures  : {len(lint_fails)}")
    print(f"Warnings total : {len(warnings)} (STE total: {ste_total})")

    if hard_errors:
        print("\n=== HARD ERRORS ===")
        for item in hard_errors:
            print(" ", item)
    if lint_fails:
        print("\n=== LINT FAILURES ===")
        for fn, msg in lint_fails:
            print(f"  {fn}: {msg}")
    if warnings:
        print("\n=== WARNINGS (first 40) ===")
        for item in warnings[:40]:
            print(" ", item)
    if unused:
        print(f"\n=== UNUSED IMAGES ({len(unused)}) ===")
        print(" ", ", ".join(unused[:20]), ("..." if len(unused) > 20 else ""))

    if hard_errors or lint_fails:
        sys.exit(1)
    print("\nALL HARD CHECKS PASSED!")


if __name__ == "__main__":
    main()
