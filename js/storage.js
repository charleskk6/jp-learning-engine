/* ============================================================
 * storage.js — namespaced localStorage helpers (fail-safe)
 *
 * Keys used by the app:
 *   jple.kana.stars        Set of kana glyphs (あ vs ア independent)
 *   jple.vocab.stars       Set of "level:expr|reading" ids
 *   jple.vocab.seen.<lvl>  Set of "expr|reading" ids seen per level
 * ============================================================ */

(function () {
  "use strict";

  function loadSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key)) || []); }
    catch (e) { return new Set(); }
  }

  function saveSet(key, set) {
    try { localStorage.setItem(key, JSON.stringify([...set])); } catch (e) {}
  }

  window.Store = { loadSet, saveSet };
})();
