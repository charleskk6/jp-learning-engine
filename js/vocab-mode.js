/* ============================================================
 * vocab-mode.js — 核心詞彙 flashcards (JLPT N5–N1)
 *
 * data/<level>.json = [{e: expression, r: reading, m: meaning}]
 * Levels are fetched lazily and cached; each level is sliced
 * into 50-word decks (副本). TTS always speaks the READING —
 * isolated kanji have no context so engines misread heteronyms.
 * ============================================================ */

(function () {
  "use strict";

  const DECK_SIZE = 50;

  const el = {
    levelSeg:      document.getElementById("vocabLevels"),
    levelProgress: document.getElementById("vocabLevelProgress"),
    deckChips:     document.getElementById("vocabDecks"),
    progress:      document.getElementById("vocabProgress"),
    hint:          document.getElementById("vocabHint"),
    barFill:       document.getElementById("vocabBarFill"),
    card:          document.getElementById("vocabCard"),
    word:          document.getElementById("vocabWord"),
    reveal:        document.getElementById("vocabReveal"),
    reading:       document.getElementById("vocabReading"),
    meaning:       document.getElementById("vocabMeaning"),
    starBtn:       document.getElementById("vocabStarBtn"),
    speakBtn:      document.getElementById("vocabSpeakBtn"),
    prevBtn:       document.getElementById("vocabPrevBtn"),
    nextBtn:       document.getElementById("vocabNextBtn"),
    shuffleBtn:    document.getElementById("vocabShuffleBtn"),
    starModeBtn:   document.getElementById("vocabStarModeBtn"),
    starCount:     document.getElementById("vocabStarCount"),
    clearStarsBtn: document.getElementById("vocabClearStarsBtn"),
  };

  // ---------- state ----------
  let level = "n5";
  let deckIndex = 0;
  let deck = [];
  let index = 0;
  let starMode = false;
  let revealed = false;
  const levelCache = {}; // level -> words array

  const STAR_KEY = "jple.vocab.stars";
  let starred = Store.loadSet(STAR_KEY);
  let seen = Store.loadSet("jple.vocab.seen." + level);

  // ---------- helpers ----------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function wordId(w) { return w.e + "|" + w.r; }       // per-level id
  function starId(w) { return level + ":" + wordId(w); } // global id

  function words() { return levelCache[level] || []; }

  function levelStarCount() {
    const prefix = level + ":";
    let n = 0;
    starred.forEach((id) => { if (id.startsWith(prefix)) n++; });
    return n;
  }

  // ---------- data ----------
  async function loadLevel(lvl) {
    level = lvl;
    seen = Store.loadSet("jple.vocab.seen." + level);
    if (!levelCache[lvl]) {
      el.levelProgress.textContent = "載入中…";
      try {
        const resp = await fetch("data/" + lvl + ".json");
        levelCache[lvl] = await resp.json();
      } catch (e) {
        el.levelProgress.textContent = "載入失敗 — 請重試";
        levelCache[lvl] = null;
        return;
      }
      if (level !== lvl) return; // user switched away mid-fetch
    }
    deckIndex = 0;
    renderDeckChips();
    buildDeck();
    render();
  }

  // ---------- decks ----------
  function deckCount() { return Math.ceil(words().length / DECK_SIZE) || 0; }

  function deckSlice(i) {
    return words().slice(i * DECK_SIZE, (i + 1) * DECK_SIZE);
  }

  function deckSeenCount(i) {
    return deckSlice(i).reduce((n, w) => n + (seen.has(wordId(w)) ? 1 : 0), 0);
  }

  function renderDeckChips() {
    el.deckChips.innerHTML = "";
    if (starMode) return; // deck chips hidden in star-only mode
    for (let i = 0; i < deckCount(); i++) {
      const b = document.createElement("button");
      b.className = "chip" + (i === deckIndex ? " is-on" : "");
      const slice = deckSlice(i);
      b.innerHTML =
        `副本 ${i + 1}` +
        `<span class="chip__badge">${deckSeenCount(i)}/${slice.length}</span>`;
      b.addEventListener("click", () => {
        deckIndex = i;
        buildDeck();
        renderDeckChips();
        render();
      });
      el.deckChips.appendChild(b);
    }
  }

  function buildDeck() {
    if (starMode) {
      const prefix = level + ":";
      deck = shuffle(words().filter((w) => starred.has(prefix + wordId(w))));
    } else {
      deck = shuffle(deckSlice(deckIndex));
    }
    index = 0;
  }

  function current() { return deck[index]; }

  // ---------- render ----------
  function render() {
    const item = current();
    Speech.stopPlayback();
    revealed = false;
    el.reveal.hidden = true;

    // mark seen first so the progress line includes the current card
    if (item) {
      const id = wordId(item);
      if (!seen.has(id)) {
        seen.add(id);
        Store.saveSet("jple.vocab.seen." + level, seen);
      }
    }

    el.levelProgress.textContent =
      `${level.toUpperCase()} 進度 ${seen.size} / ${words().length}` +
      (starMode ? "" : ` ・ 副本 ${deckIndex + 1}/${deckCount()}`);

    if (!item) {
      el.word.textContent = starMode ? "☆" : "—";
      el.progress.textContent = starMode ? "此級別未有星星" : "沒有卡片";
      el.barFill.style.width = "0";
      el.starBtn.hidden = true;
      return;
    }
    el.starBtn.hidden = false;

    el.word.textContent = item.e;
    el.reading.textContent = item.r;
    el.meaning.textContent = item.m;

    el.progress.textContent = `第 ${index + 1} / ${deck.length} 個`;
    el.barFill.style.width = `${((index + 1) / deck.length) * 100}%`;

    renderStar();

    el.card.classList.remove("card--enter");
    void el.card.offsetWidth;
    el.card.classList.add("card--enter");
  }

  function flip() {
    const item = current();
    if (!item) return;
    revealed = !revealed;
    el.reveal.hidden = !revealed;
    if (revealed) {
      el.hint.textContent = "";
      speak(); // auto-speak the reading on reveal (user-gesture context)
    }
  }

  function speak() {
    const item = current();
    if (!item) return;
    Speech.playAudio("vocab", item.r, item.r, 0.9); // reading, never kanji
  }

  function go(delta) {
    if (!deck.length) return;
    index = (index + delta + deck.length) % deck.length;
    render();
  }

  // ---------- stars ----------
  function renderStar() {
    const item = current();
    const on = item && starred.has(starId(item));
    el.starBtn.textContent = on ? "⭐" : "☆";
    el.starBtn.classList.toggle("is-on", !!on);
    el.starBtn.setAttribute("aria-pressed", on ? "true" : "false");
    el.starCount.textContent = levelStarCount();
  }

  function toggleStar() {
    const item = current();
    if (!item) return;
    const id = starId(item);
    if (starred.has(id)) starred.delete(id);
    else starred.add(id);
    Store.saveSet(STAR_KEY, starred);
    renderStar();
    if (starMode && !starred.has(id)) { buildDeck(); render(); }
  }

  function toggleStarMode() {
    starMode = !starMode;
    el.starModeBtn.classList.toggle("is-on", starMode);
    renderDeckChips();
    buildDeck();
    render();
  }

  function clearStars() {
    const prefix = level + ":";
    const count = levelStarCount();
    if (!count) return;
    if (!confirm(`清除 ${level.toUpperCase()} 的 ${count} 顆星星？`)) return;
    starred = new Set([...starred].filter((id) => !id.startsWith(prefix)));
    Store.saveSet(STAR_KEY, starred);
    if (starMode) buildDeck();
    render();
  }

  // ---------- events ----------
  el.levelSeg.querySelectorAll(".seg__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      el.levelSeg.querySelectorAll(".seg__btn").forEach((b) => b.classList.toggle("is-on", b === btn));
      loadLevel(btn.dataset.level);
    });
  });

  el.card.addEventListener("click", (e) => {
    if (e.target === el.starBtn) return;
    flip();
  });
  el.starBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleStar(); });
  el.speakBtn.addEventListener("click", speak);
  el.prevBtn.addEventListener("click", () => go(-1));
  el.nextBtn.addEventListener("click", () => go(1));
  el.shuffleBtn.addEventListener("click", () => { buildDeck(); render(); });
  el.starModeBtn.addEventListener("click", toggleStarMode);
  el.clearStarsBtn.addEventListener("click", clearStars);

  // ---------- public ----------
  let started = false;
  window.VocabMode = {
    activate() {
      if (!started) { started = true; loadLevel(level); }
      else render();
    },
    key(e) {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowUp") { e.preventDefault(); toggleStar(); }
      else if (e.key === " ") { e.preventDefault(); speak(); }
      else if (e.key === "Enter" || e.key === "f" || e.key === "F") flip();
    },
  };
})();
