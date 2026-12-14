#!/usr/bin/env python3
"""Swap the public site address everywhere (canonicals, sitemap, schema, llms.txt, robots, feed).
Usage: python3 scripts/change_domain.py https://marketerr.divinegamingblogspot.workers.dev"""
import sys, pathlib
OLD = "https://prince-resume.divinegamingblogspot.workers.dev"
new = sys.argv[1].rstrip("/")
assert new.startswith("https://") and new != OLD, "give the new https:// address"
root = pathlib.Path(__file__).resolve().parent.parent
n = 0
for p in root.rglob("*"):
    if not p.is_file() or ".git" in p.parts or p.suffix not in {".html",".xml",".txt",".json",".md",".py",".js",".webmanifest"} or p.name == "change_domain.py": continue
    try: t = p.read_text(encoding="utf-8")
    except Exception: continue
    if OLD in t: p.write_text(t.replace(OLD, new), encoding="utf-8"); n += 1
print("updated files:", n)
