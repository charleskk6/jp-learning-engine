#!/usr/bin/env python3
"""One-time converter: JLPT vocabulary CSVs -> data/<level>.json

Source: https://github.com/jamsinclair/open-anki-jlpt-decks
CSV columns: expression,reading,meaning,tags,guid

Output: minified JSON array per level, short keys to keep files small:
  e = expression (card front), r = kana reading, m = English meaning
tags/guid are dropped (level is implied by the file). Entries with an
empty reading get the expression copied in, so the app never branches.
Exact-duplicate (e, r) pairs are dropped.

Run from the repo root:  python3 scripts/convert_csv.py
"""

import csv
import io
import json
import pathlib
import urllib.request

BASE = "https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/{}.csv"
LEVELS = ["n5", "n4", "n3", "n2", "n1"]
OUT_DIR = pathlib.Path(__file__).resolve().parent.parent / "data"


def convert(level):
    with urllib.request.urlopen(BASE.format(level)) as resp:
        text = resp.read().decode("utf-8")

    rows = csv.reader(io.StringIO(text))
    header = next(rows)  # expression,reading,meaning,tags,guid
    assert header[0] == "expression", f"unexpected header in {level}: {header}"

    seen = set()
    words = []
    for row in rows:
        if len(row) < 3:
            continue
        e, r, m = row[0].strip(), row[1].strip(), row[2].strip()
        if not e or not m:
            continue
        r = r or e  # kana-only entries: reading == expression
        if (e, r) in seen:
            continue
        seen.add((e, r))
        words.append({"e": e, "r": r, "m": m})

    out = OUT_DIR / f"{level}.json"
    out.write_text(
        json.dumps(words, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"{level}: {len(words)} words -> {out} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    OUT_DIR.mkdir(exist_ok=True)
    for level in LEVELS:
        convert(level)
