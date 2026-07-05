/* ============================================================
 * kana-mode.js — 五十音 flashcards (平假名 / 片假名)
 * ============================================================ */

(function () {
  "use strict";

  const el = {
    scriptSeg:    document.getElementById("kanaScript"),
    groupChips:   document.getElementById("kanaGroups"),
    rowChips:     document.getElementById("kanaRows"),
    progress:     document.getElementById("kanaProgress"),
    hint:         document.getElementById("kanaHint"),
    barFill:      document.getElementById("kanaBarFill"),
    card:         document.getElementById("kanaCard"),
    glyph:        document.getElementById("kanaGlyph"),
    reveal:       document.getElementById("kanaReveal"),
    romaji:       document.getElementById("kanaRomaji"),
    alt:          document.getElementById("kanaAlt"),
    starBtn:      document.getElementById("kanaStarBtn"),
    speakBtn:     document.getElementById("kanaSpeakBtn"),
    prevBtn:      document.getElementById("kanaPrevBtn"),
    nextBtn:      document.getElementById("kanaNextBtn"),
    shuffleBtn:   document.getElementById("kanaShuffleBtn"),
    starModeBtn:  document.getElementById("kanaStarModeBtn"),
    starCount:    document.getElementById("kanaStarCount"),
    clearStarsBtn: document.getElementById("kanaClearStarsBtn"),
  };

  // ---------- state ----------
  const filters = { script: "hira", group: "all", row: "all" };
  let deck = [];
  let index = 0;
  let starMode = false;
  let revealed = false;

  const STAR_KEY = "jple.kana.stars";
  let starred = Store.loadSet(STAR_KEY);

  // ---------- helpers ----------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function groupMatch(item) {
    if (filters.group === "all") return true;
    if (filters.group === "daku") return item.group === "dakuon" || item.group === "handakuon";
    return item.group === filters.group;
  }

  function pool() {
    let p = window.KANA_BANK.filter(groupMatch);
    if (filters.row !== "all") p = p.filter((k) => k.row === filters.row);
    if (starMode) p = p.filter((k) => starred.has(k[filters.script]));
    return p;
  }

  function current() { return deck[index]; }

  // Deck defaults to gojūon order (あいうえお…); the 🔀 button shuffles.
  function buildDeck(shuffled = false) {
    deck = shuffled ? shuffle(pool()) : pool();
    index = 0;
  }

  // ---------- row chips (rebuilt per group filter) ----------
  function renderRowChips() {
    const rows = [];
    window.KANA_BANK.filter(groupMatch).forEach((k) => {
      if (!rows.includes(k.row)) rows.push(k.row);
    });
    if (!rows.includes(filters.row)) filters.row = "all";

    el.rowChips.innerHTML = "";
    const mk = (label, value) => {
      const b = document.createElement("button");
      b.className = "chip" + (filters.row === value ? " is-on" : "");
      b.textContent = label;
      b.addEventListener("click", () => {
        filters.row = value;
        renderRowChips();
        buildDeck();
        render();
      });
      el.rowChips.appendChild(b);
    };
    mk("全部", "all");
    rows.forEach((r) => mk(r, r));
  }

  // ---------- render ----------
  function render() {
    const item = current();
    Speech.stopPlayback();
    revealed = false;
    el.reveal.hidden = true;

    if (!item) {
      el.glyph.textContent = starMode ? "☆" : "—";
      el.progress.textContent = starMode ? "未有星星" : "沒有卡片";
      el.barFill.style.width = "0";
      el.starBtn.hidden = true;
      return;
    }
    el.starBtn.hidden = false;

    el.glyph.textContent = item[filters.script];
    el.romaji.textContent = item.romaji;
    el.alt.textContent = filters.script === "hira" ? item.kata : item.hira;

    el.progress.textContent = `第 ${index + 1} / ${deck.length} 個`;
    el.barFill.style.width = `${((index + 1) / deck.length) * 100}%`;

    renderStar();

    // replay entrance animation
    el.card.classList.remove("card--enter");
    void el.card.offsetWidth;
    el.card.classList.add("card--enter");
  }

  function flip() {
    if (!current()) return;
    revealed = !revealed;
    el.reveal.hidden = !revealed;
    if (revealed) el.hint.textContent = "";
  }

  function speak() {
    const item = current();
    if (!item) return;
    Speech.playAudio("kana", item.romaji, item[filters.script], 0.8);
  }

  function go(delta) {
    if (!deck.length) return;
    index = (index + delta + deck.length) % deck.length;
    render();
  }

  // ---------- stars ----------
  function starId(item) { return item[filters.script]; }

  function renderStar() {
    const item = current();
    const on = item && starred.has(starId(item));
    el.starBtn.textContent = on ? "⭐" : "☆";
    el.starBtn.classList.toggle("is-on", !!on);
    el.starBtn.setAttribute("aria-pressed", on ? "true" : "false");
    el.starCount.textContent = starred.size;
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
    buildDeck();
    render();
  }

  function clearStars() {
    if (!starred.size) return;
    if (!confirm("清除所有五十音星星？")) return;
    starred = new Set();
    Store.saveSet(STAR_KEY, starred);
    if (starMode) { buildDeck(); }
    render();
  }

  // ---------- events ----------
  el.scriptSeg.querySelectorAll(".seg__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.script = btn.dataset.script;
      el.scriptSeg.querySelectorAll(".seg__btn").forEach((b) => b.classList.toggle("is-on", b === btn));
      render(); // keep position; just swap glyphs
    });
  });

  el.groupChips.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.group = btn.dataset.group;
      el.groupChips.querySelectorAll(".chip").forEach((b) => b.classList.toggle("is-on", b === btn));
      renderRowChips();
      buildDeck();
      render();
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
  el.shuffleBtn.addEventListener("click", () => { buildDeck(true); render(); });
  el.starModeBtn.addEventListener("click", toggleStarMode);
  el.clearStarsBtn.addEventListener("click", clearStars);

  // ---------- public ----------
  window.KanaMode = {
    activate() {
      if (!deck.length) { renderRowChips(); buildDeck(); }
      render();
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
