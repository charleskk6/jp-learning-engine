/*
 * 五十音 data — one record per mora, covering BOTH scripts.
 *
 * Each entry:
 *   romaji - Hepburn romanisation; doubles as the audio clip key
 *            (audio/kana/<romaji>.mp3 — hiragana & katakana are homophones)
 *   hira   - 平假名 glyph
 *   kata   - 片假名 glyph
 *   row    - gojūon row label used for the row filter chips
 *   group  - "seion" 清音 | "dakuon" 濁音 | "handakuon" 半濁音 | "youon" 拗音
 *
 * Counts (verify in console: KANA_BANK.filter(k => k.group === "...").length):
 *   seion 46 · dakuon 20 · handakuon 5 · youon 33  → total 104
 */

const KANA_BANK = [
  // ============ 清音 (46) ============
  { romaji: "a",   hira: "あ", kata: "ア", row: "あ行", group: "seion" },
  { romaji: "i",   hira: "い", kata: "イ", row: "あ行", group: "seion" },
  { romaji: "u",   hira: "う", kata: "ウ", row: "あ行", group: "seion" },
  { romaji: "e",   hira: "え", kata: "エ", row: "あ行", group: "seion" },
  { romaji: "o",   hira: "お", kata: "オ", row: "あ行", group: "seion" },

  { romaji: "ka",  hira: "か", kata: "カ", row: "か行", group: "seion" },
  { romaji: "ki",  hira: "き", kata: "キ", row: "か行", group: "seion" },
  { romaji: "ku",  hira: "く", kata: "ク", row: "か行", group: "seion" },
  { romaji: "ke",  hira: "け", kata: "ケ", row: "か行", group: "seion" },
  { romaji: "ko",  hira: "こ", kata: "コ", row: "か行", group: "seion" },

  { romaji: "sa",  hira: "さ", kata: "サ", row: "さ行", group: "seion" },
  { romaji: "shi", hira: "し", kata: "シ", row: "さ行", group: "seion" },
  { romaji: "su",  hira: "す", kata: "ス", row: "さ行", group: "seion" },
  { romaji: "se",  hira: "せ", kata: "セ", row: "さ行", group: "seion" },
  { romaji: "so",  hira: "そ", kata: "ソ", row: "さ行", group: "seion" },

  { romaji: "ta",  hira: "た", kata: "タ", row: "た行", group: "seion" },
  { romaji: "chi", hira: "ち", kata: "チ", row: "た行", group: "seion" },
  { romaji: "tsu", hira: "つ", kata: "ツ", row: "た行", group: "seion" },
  { romaji: "te",  hira: "て", kata: "テ", row: "た行", group: "seion" },
  { romaji: "to",  hira: "と", kata: "ト", row: "た行", group: "seion" },

  { romaji: "na",  hira: "な", kata: "ナ", row: "な行", group: "seion" },
  { romaji: "ni",  hira: "に", kata: "ニ", row: "な行", group: "seion" },
  { romaji: "nu",  hira: "ぬ", kata: "ヌ", row: "な行", group: "seion" },
  { romaji: "ne",  hira: "ね", kata: "ネ", row: "な行", group: "seion" },
  { romaji: "no",  hira: "の", kata: "ノ", row: "な行", group: "seion" },

  { romaji: "ha",  hira: "は", kata: "ハ", row: "は行", group: "seion" },
  { romaji: "hi",  hira: "ひ", kata: "ヒ", row: "は行", group: "seion" },
  { romaji: "fu",  hira: "ふ", kata: "フ", row: "は行", group: "seion" },
  { romaji: "he",  hira: "へ", kata: "ヘ", row: "は行", group: "seion" },
  { romaji: "ho",  hira: "ほ", kata: "ホ", row: "は行", group: "seion" },

  { romaji: "ma",  hira: "ま", kata: "マ", row: "ま行", group: "seion" },
  { romaji: "mi",  hira: "み", kata: "ミ", row: "ま行", group: "seion" },
  { romaji: "mu",  hira: "む", kata: "ム", row: "ま行", group: "seion" },
  { romaji: "me",  hira: "め", kata: "メ", row: "ま行", group: "seion" },
  { romaji: "mo",  hira: "も", kata: "モ", row: "ま行", group: "seion" },

  { romaji: "ya",  hira: "や", kata: "ヤ", row: "や行", group: "seion" },
  { romaji: "yu",  hira: "ゆ", kata: "ユ", row: "や行", group: "seion" },
  { romaji: "yo",  hira: "よ", kata: "ヨ", row: "や行", group: "seion" },

  { romaji: "ra",  hira: "ら", kata: "ラ", row: "ら行", group: "seion" },
  { romaji: "ri",  hira: "り", kata: "リ", row: "ら行", group: "seion" },
  { romaji: "ru",  hira: "る", kata: "ル", row: "ら行", group: "seion" },
  { romaji: "re",  hira: "れ", kata: "レ", row: "ら行", group: "seion" },
  { romaji: "ro",  hira: "ろ", kata: "ロ", row: "ら行", group: "seion" },

  { romaji: "wa",  hira: "わ", kata: "ワ", row: "わ行", group: "seion" },
  { romaji: "wo",  hira: "を", kata: "ヲ", row: "わ行", group: "seion" },

  { romaji: "n",   hira: "ん", kata: "ン", row: "ん",   group: "seion" },

  // ============ 濁音 (20) ============
  { romaji: "ga",  hira: "が", kata: "ガ", row: "が行", group: "dakuon" },
  { romaji: "gi",  hira: "ぎ", kata: "ギ", row: "が行", group: "dakuon" },
  { romaji: "gu",  hira: "ぐ", kata: "グ", row: "が行", group: "dakuon" },
  { romaji: "ge",  hira: "げ", kata: "ゲ", row: "が行", group: "dakuon" },
  { romaji: "go",  hira: "ご", kata: "ゴ", row: "が行", group: "dakuon" },

  { romaji: "za",  hira: "ざ", kata: "ザ", row: "ざ行", group: "dakuon" },
  { romaji: "ji",  hira: "じ", kata: "ジ", row: "ざ行", group: "dakuon" },
  { romaji: "zu",  hira: "ず", kata: "ズ", row: "ざ行", group: "dakuon" },
  { romaji: "ze",  hira: "ぜ", kata: "ゼ", row: "ざ行", group: "dakuon" },
  { romaji: "zo",  hira: "ぞ", kata: "ゾ", row: "ざ行", group: "dakuon" },

  { romaji: "da",  hira: "だ", kata: "ダ", row: "だ行", group: "dakuon" },
  { romaji: "dji", hira: "ぢ", kata: "ヂ", row: "だ行", group: "dakuon" },
  { romaji: "dzu", hira: "づ", kata: "ヅ", row: "だ行", group: "dakuon" },
  { romaji: "de",  hira: "で", kata: "デ", row: "だ行", group: "dakuon" },
  { romaji: "do",  hira: "ど", kata: "ド", row: "だ行", group: "dakuon" },

  { romaji: "ba",  hira: "ば", kata: "バ", row: "ば行", group: "dakuon" },
  { romaji: "bi",  hira: "び", kata: "ビ", row: "ば行", group: "dakuon" },
  { romaji: "bu",  hira: "ぶ", kata: "ブ", row: "ば行", group: "dakuon" },
  { romaji: "be",  hira: "べ", kata: "ベ", row: "ば行", group: "dakuon" },
  { romaji: "bo",  hira: "ぼ", kata: "ボ", row: "ば行", group: "dakuon" },

  // ============ 半濁音 (5) ============
  { romaji: "pa",  hira: "ぱ", kata: "パ", row: "ぱ行", group: "handakuon" },
  { romaji: "pi",  hira: "ぴ", kata: "ピ", row: "ぱ行", group: "handakuon" },
  { romaji: "pu",  hira: "ぷ", kata: "プ", row: "ぱ行", group: "handakuon" },
  { romaji: "pe",  hira: "ぺ", kata: "ペ", row: "ぱ行", group: "handakuon" },
  { romaji: "po",  hira: "ぽ", kata: "ポ", row: "ぱ行", group: "handakuon" },

  // ============ 拗音 (33) ============
  { romaji: "kya", hira: "きゃ", kata: "キャ", row: "きゃ行", group: "youon" },
  { romaji: "kyu", hira: "きゅ", kata: "キュ", row: "きゃ行", group: "youon" },
  { romaji: "kyo", hira: "きょ", kata: "キョ", row: "きゃ行", group: "youon" },

  { romaji: "sha", hira: "しゃ", kata: "シャ", row: "しゃ行", group: "youon" },
  { romaji: "shu", hira: "しゅ", kata: "シュ", row: "しゃ行", group: "youon" },
  { romaji: "sho", hira: "しょ", kata: "ショ", row: "しゃ行", group: "youon" },

  { romaji: "cha", hira: "ちゃ", kata: "チャ", row: "ちゃ行", group: "youon" },
  { romaji: "chu", hira: "ちゅ", kata: "チュ", row: "ちゃ行", group: "youon" },
  { romaji: "cho", hira: "ちょ", kata: "チョ", row: "ちゃ行", group: "youon" },

  { romaji: "nya", hira: "にゃ", kata: "ニャ", row: "にゃ行", group: "youon" },
  { romaji: "nyu", hira: "にゅ", kata: "ニュ", row: "にゃ行", group: "youon" },
  { romaji: "nyo", hira: "にょ", kata: "ニョ", row: "にゃ行", group: "youon" },

  { romaji: "hya", hira: "ひゃ", kata: "ヒャ", row: "ひゃ行", group: "youon" },
  { romaji: "hyu", hira: "ひゅ", kata: "ヒュ", row: "ひゃ行", group: "youon" },
  { romaji: "hyo", hira: "ひょ", kata: "ヒョ", row: "ひゃ行", group: "youon" },

  { romaji: "mya", hira: "みゃ", kata: "ミャ", row: "みゃ行", group: "youon" },
  { romaji: "myu", hira: "みゅ", kata: "ミュ", row: "みゃ行", group: "youon" },
  { romaji: "myo", hira: "みょ", kata: "ミョ", row: "みゃ行", group: "youon" },

  { romaji: "rya", hira: "りゃ", kata: "リャ", row: "りゃ行", group: "youon" },
  { romaji: "ryu", hira: "りゅ", kata: "リュ", row: "りゃ行", group: "youon" },
  { romaji: "ryo", hira: "りょ", kata: "リョ", row: "りゃ行", group: "youon" },

  { romaji: "gya", hira: "ぎゃ", kata: "ギャ", row: "ぎゃ行", group: "youon" },
  { romaji: "gyu", hira: "ぎゅ", kata: "ギュ", row: "ぎゃ行", group: "youon" },
  { romaji: "gyo", hira: "ぎょ", kata: "ギョ", row: "ぎゃ行", group: "youon" },

  { romaji: "ja",  hira: "じゃ", kata: "ジャ", row: "じゃ行", group: "youon" },
  { romaji: "ju",  hira: "じゅ", kata: "ジュ", row: "じゃ行", group: "youon" },
  { romaji: "jo",  hira: "じょ", kata: "ジョ", row: "じゃ行", group: "youon" },

  { romaji: "bya", hira: "びゃ", kata: "ビャ", row: "びゃ行", group: "youon" },
  { romaji: "byu", hira: "びゅ", kata: "ビュ", row: "びゃ行", group: "youon" },
  { romaji: "byo", hira: "びょ", kata: "ビョ", row: "びゃ行", group: "youon" },

  { romaji: "pya", hira: "ぴゃ", kata: "ピャ", row: "ぴゃ行", group: "youon" },
  { romaji: "pyu", hira: "ぴゅ", kata: "ピュ", row: "ぴゃ行", group: "youon" },
  { romaji: "pyo", hira: "ぴょ", kata: "ピョ", row: "ぴゃ行", group: "youon" },
];

window.KANA_BANK = KANA_BANK;
