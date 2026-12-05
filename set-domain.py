#!/usr/bin/env python3
"""Replace the placeholder domain with the real one in every file.
usage:  python3 set-domain.py https://yourdomain.com
"""
import os, sys
new = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else None
if not new or not new.startswith("http"):
    sys.exit("usage: python3 set-domain.py https://yourdomain.com")
old = "https://zainagency.vercel.app"
n = 0
for root, _, files in os.walk("."):
    for f in files:
        if f.endswith((".html", ".xml", ".txt")):
            p = os.path.join(root, f)
            s = open(p, encoding="utf8").read()
            if old in s:
                open(p, "w", encoding="utf8").write(s.replace(old, new)); n += 1
print("updated", n, "files")
