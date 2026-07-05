/* ============================================================
 * app.js — hash router + global keyboard dispatch
 *   #kana → 五十音 · #vocab → 核心詞彙 · (empty) → home
 * ============================================================ */

(function () {
  "use strict";

  function screenFromHash() {
    if (location.hash === "#kana") return "kana";
    if (location.hash === "#vocab") return "vocab";
    return "home";
  }

  function showScreen() {
    const screen = screenFromHash();
    document.body.dataset.screen = screen;
    Speech.stopPlayback();
    if (screen === "kana") KanaMode.activate();
    else if (screen === "vocab") VocabMode.activate();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showScreen);
  showScreen();

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const screen = document.body.dataset.screen;
    if (e.key === "Escape") { location.hash = ""; return; }
    if (screen === "kana") KanaMode.key(e);
    else if (screen === "vocab") VocabMode.key(e);
  });
})();
