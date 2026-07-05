# 日語特訓 — jp-learning-engine

A tiny, no-build web app for learning Japanese with flashcards + audio.
Sister project of [phonic-y1-rwi](https://github.com/charleskk6/phonic-y1-rwi),
same philosophy: **plain HTML/CSS/JS, zero dependencies, GitHub Pages**.

## Modes

- 🈁 **五十音** — hiragana 平假名 & katakana 片假名 flashcards:
  清音 (46) · 濁音／半濁音 (25) · 拗音 (33). Filter by script, group, or row
  (あ行, か行 …). Tap the card to reveal romaji + the counterpart script.
- 📚 **核心詞彙** — Core-2000/6000-style vocabulary via open JLPT word lists
  (N5 → N1, ~8000 words), split into 50-word decks. Tap to reveal the reading
  and English meaning.

Both modes: 🔊 correct pronunciation, ⭐ star difficult cards (persisted in
`localStorage`), star-only practice, shuffle, keyboard shortcuts
(← → navigate · Space speak · ↑ star · Enter flip · Esc home).

## Tech (all browser-native, no dependencies)

| Need | What it uses |
|------|--------------|
| Logic | Plain vanilla **JavaScript** (no framework, no build step) |
| Pronunciation | **Web Speech API** `speechSynthesis` in `ja-JP` |
| Better audio (optional) | Drop `.mp3` clips into [`audio/kana/`](audio/kana/) or [`audio/vocab/`](audio/vocab/) — used automatically, TTS otherwise |
| Fonts | **Noto Sans JP** via Google Fonts |
| Progress | `localStorage` (stars + per-level seen counts) |

## Vocabulary data

`data/n5.json … n1.json` are generated once by
[`scripts/convert_csv.py`](scripts/convert_csv.py) from
[jamsinclair/open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks)
(CSV word lists for JLPT N5–N1). To refresh:

```bash
python3 scripts/convert_csv.py
```

TTS always speaks the **kana reading**, never the kanji, so heteronyms
(行, 上手, 人気 …) are always pronounced as the deck intends.

## Run locally

Static site, but `fetch()` of the JSON needs http (not `file://`):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages (from `main`)

1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. The workflow in `.github/workflows/deploy.yml` deploys on every push to
   `main`. Live URL: <https://charleskk6.github.io/jp-learning-engine/>
