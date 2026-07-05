/* ============================================================
 * speech.js — Japanese TTS + optional pre-recorded clip fallback
 *
 * playAudio(dir, key, ttsText, rate) is the one entry point:
 * if audio/<dir>/<key>.mp3 exists it is played, else Web Speech
 * (ja-JP) speaks ttsText. Missing clips are cached as null so we
 * only probe each file once per session.
 * ============================================================ */

(function () {
  "use strict";

  // ---------- voice picking ----------
  let jaVoice = null;

  function refreshVoice() {
    const voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    const ja = voices.filter((v) => /^ja([-_]|$)/i.test(v.lang));
    if (!ja.length) { jaVoice = null; return; }
    jaVoice =
      ja.find((v) => /google.*日本語|google.*japanese/i.test(v.name)) ||
      ja.find((v) => /kyoko/i.test(v.name)) ||
      ja.find((v) => /o-?ren|otoya/i.test(v.name)) ||
      ja[0];
  }

  if (window.speechSynthesis) {
    refreshVoice();
    speechSynthesis.addEventListener("voiceschanged", refreshVoice);
  }

  function speakJa(text, rate) {
    if (!window.speechSynthesis || !text) return;
    speechSynthesis.cancel(); // rapid next/next must not queue up
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP"; // even with no matched voice, engine picks its ja default
    u.rate = rate || 0.9;
    if (jaVoice) u.voice = jaVoice;
    speechSynthesis.speak(u);
  }

  // ---------- optional clips (audio/<dir>/<key>.mp3) ----------
  const clipCache = {}; // "dir/key" -> Audio | null (null = known missing)
  let playing = null;   // currently playing clip

  function getClip(dir, key) {
    const id = dir + "/" + key;
    if (id in clipCache) return Promise.resolve(clipCache[id]);
    return new Promise((resolve) => {
      const audio = new Audio("audio/" + dir + "/" + encodeURIComponent(key) + ".mp3");
      audio.addEventListener("canplaythrough", () => { clipCache[id] = audio; resolve(audio); }, { once: true });
      audio.addEventListener("error", () => { clipCache[id] = null; resolve(null); }, { once: true });
      audio.load();
    });
  }

  async function playAudio(dir, key, ttsText, rate) {
    stopPlayback();
    const clip = await getClip(dir, key);
    if (clip) {
      playing = clip;
      clip.currentTime = 0;
      clip.play().catch(() => speakJa(ttsText, rate));
    } else {
      speakJa(ttsText, rate);
    }
  }

  function stopPlayback() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (playing) { playing.pause(); playing = null; }
  }

  window.Speech = { speakJa, playAudio, stopPlayback };
})();
