#!/usr/bin/env python3
"""Normalize generated food photos into repo-ready WebP files.

Usage:
  python3 scripts/normalize-images.py <dir> <max_width> <max_kb>
    <dir>      e.g. public/images/dishes  (or hero / categories / blog)
    <max_width> e.g. 1056 for dishes, 1280 for hero
    <max_kb>    e.g. 120 for dishes, 250 for hero

- Renames media-generation-<slug>-0-<uuid>.webp -> <slug>.webp
- Resizes to max_width (keeps aspect), saves WebP quality 80,
  stepping quality down to 60 until under max_kb.
- Deletes *.json sidecar files left by the media pipeline.
Run from the repo root.
"""
import glob
import os
import re
import sys

from PIL import Image

def main() -> None:
    if len(sys.argv) != 4:
        print(__doc__)
        sys.exit(1)
    directory, max_width, max_kb = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
    for sidecar in glob.glob(os.path.join(directory, "*.json")):
        os.remove(sidecar)
        print(f"removed sidecar {sidecar}")
    for path in sorted(glob.glob(os.path.join(directory, "media-generation-*.webp"))):
        m = re.match(r"media-generation-(.+?)-0-[0-9a-f-]+\.webp$", os.path.basename(path))
        if not m:
            print(f"SKIP (unrecognized name): {path}")
            continue
        slug = m.group(1)
        target = os.path.join(directory, f"{slug}.webp")
        im = Image.open(path).convert("RGB")
        if im.width > max_width:
            im = im.resize((max_width, round(im.height * max_width / im.width)), Image.LANCZOS)
        quality = 80
        while quality >= 55:
            im.save(target, "WEBP", quality=quality, method=6)
            if os.path.getsize(target) <= max_kb * 1024 or quality == 55:
                break
            quality -= 5
        try:
            os.remove(path)
        except FileNotFoundError:
            pass  # another concurrent normalize run already renamed it
        print(f"{slug}.webp  {im.size[0]}x{im.size[1]}  {os.path.getsize(target)//1024} KB (q{quality})")

if __name__ == "__main__":
    main()
