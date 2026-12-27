/* Builds tools/audio/jobs.json: every piece of audio the site needs.
   Run by the GitHub Action before generate.py (node tools/audio/build_jobs.js), so the audio
   always follows the content files. Each job: {set, key, text, accent, ipa?}
   set "phonetics" → english/phonetics/audio + data/audio.js
   set "verbs"     → english/irregular-verbs/audio + audio-data.js
   set "phrasal"   → english/phrasal-verbs/audio + audio-data.js (one recording per phrasal verb)
   set "pronlab"   → english/pronunciation-lab/audio + audio-data.js (words and sentences of the Pronunciation Lab)
   set "skills"    → english/skills/audio + data/audio.js: {set, key, parts: [[voice, text]…], rate} = one track
   set "reallife"  → english/real-life/audio + data/audio.js: one track per line of each dialogue (key "lesson:line",
                     the speaker's voice, British Dragon HD voices) and one per word or expression of the lesson
                     (key "x:" + text in lower case). hq: higher-quality source and encoding (see generate.py) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "../..");
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");

// homographs: force the intended pronunciation (SSBE IPA)
const IPA = { read: "riːd", lead: "liːd", live: "lɪv", does: "dʌz", wound: "wuːnd", tear: "teə", bow: "baʊ" };
const jobs = new Map();
const add = (set, text, accent = "bre", ipa) => {
  text = String(text || "").trim(); if (!text) return;
  const key = (accent === "ga" ? "ga:" : "") + text.toLowerCase();
  const id = set + "|" + key;
  if (!jobs.has(id)) jobs.set(id, { set, key, text, accent, ipa: ipa || (accent === "bre" ? IPA[text.toLowerCase()] : undefined) });
};

/* ---------- Sounds of English ---------- */
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext("var window = this.window;", ctx);
for (const f of ["core", "vowels", "diphthongs", "consonants", "lessons", "exercises"]) {
  let src = read(`english/phonetics/data/${f}.js`);
  if (f === "core") src = src.replace("window.Phon =", "window.Phon = this.Phon =");
  vm.runInContext(src.replace(/^Phon\./m, "window.Phon."), ctx);
}
const P = ctx.window.Phon;
const gaWords = cell => cell.replace(/\(.*?\)/g, "").split(/[,–-]/).map(s => s.trim()).filter(w => /^[a-z]+$/i.test(w));
P.sounds.forEach(s => {
  add("phonetics", s.keyword);
  s.examples.forEach(([w]) => add("phonetics", w));
  (s.compare || []).forEach(c => (c.pairs || []).forEach(([a, b]) => { add("phonetics", a); add("phonetics", b); }));
  if (s.ga) s.ga.rows.forEach(r => gaWords(r[0]).forEach(w => { add("phonetics", w); add("phonetics", w, "ga"); }));
});
P.lessons.forEach(l => l.blocks.forEach(b => {
  if (b[0] === "stress") b[1].forEach(x => add("phonetics", x[0]));
  if (b[0] === "ga") b[1].forEach(r => gaWords(r[0]).forEach(w => { add("phonetics", w); add("phonetics", w, "ga"); }));
  if (b[0] === "sentences") b[2].forEach(r => add("phonetics", r[r.length - 1]));
}));
P.exercises.forEach(({ row: r }) => {
  if (r[0] === "multi") add("phonetics", r[2]);
  if (r[0] === "seg") add("phonetics", r[3]);
  if (r[0] === "stress" && !r[7]) add("phonetics", r[2]);
});

/* ---------- Irregular verbs (same keys as english/irregular-verbs/app.js) ---------- */
const vctx = { window: {} }; vm.createContext(vctx);
vm.runInContext(read("english/irregular-verbs/verbs-data.js"), vctx);
const sayKey = (v, f) => (v.say && v.say[f]) || v[f].replace(/\s*[\/,]\s*/g, " or ");
vctx.window.VERB_DATA.forEach(r => {
  const v = { base: r[0], past: r[1], pp: r[2], say: (r[4] && r[4].say) || {} };
  ["base", "past", "pp"].forEach(f => add("verbs", sayKey(v, f)));
});

/* ---------- Phrasal verbs (key: the phrasal verb in lower case, as in english/phrasal-verbs/app.js) ---------- */
const pctx = { window: {} }; vm.createContext(pctx);
vm.runInContext(read("english/phrasal-verbs/phrasal-data.js"), pctx);
pctx.window.PHRASAL_DATA.forEach(r => add("phrasal", r[0]));

/* ---------- Pronunciation Lab: every word and sentence (key: the text in lower case, as in english/pronunciation-lab/app.js) ---------- */
const lctx = { window: {} }; vm.createContext(lctx);
vm.runInContext(read("english/pronunciation-lab/data.js"), lctx);
const PL = lctx.window.PronLab;
// words whose spelling has two pronunciations: force the one the exercise needs
const PL_IPA = { desert: "ˈdezət", live: "lɪv", close: "kləʊz" };
const pl = t => add("pronlab", t, "bre", PL_IPA[String(t).toLowerCase()]);
PL.tricky.forEach(g => g.words.forEach(([w]) => pl(w)));
PL.pairs.forEach(s => s.pairs.forEach(([a, b]) => { pl(a); pl(b); }));
PL.dictation.forEach(s => s.items.forEach(([t]) => pl(t)));
PL.homophones.forEach(set => set.items.forEach(([s, a]) => pl(s.replace("___", a).replace(/^./, c => c.toUpperCase()))));
PL.confusables.forEach(set => set.items.forEach(([a, b]) => { pl(a); pl(b); }));
PL.silent.forEach(set => set.items.forEach(([w]) => pl(w)));
PL.syllables.forEach(set => set.items.forEach(([w]) => pl(w)));
PL.shadow.forEach(s => s.items.forEach(pl));

/* ---------- Skill Development: one recording per task (several voices in one track) ---------- */
const sctx = { window: {} }; vm.createContext(sctx);
vm.runInContext("var window = this.window;", sctx);
// every data file loaded by the Skills page (except the generated audio map), in the same order
const skillFiles = [...read("english/skills/index.html").matchAll(/src="data\/([a-z0-9-]+)\.js/g)].map(m => m[1]).filter(f => f !== "audio");
for (const f of skillFiles) {
  let src = read(`english/skills/data/${f}.js`);
  if (f === "core") src = src.replace("window.Skills =", "window.Skills = this.Skills =");
  vm.runInContext(src.replace(/^Skills\./m, "window.Skills."), sctx);
}
// twice: true (B2 First Listening Part 1) → every extract is played twice, one after the other, as in the exam.
// An extract starts at a line of the narrator that begins with its number ("One. You hear…").
function playTwice(script) {
  const out = []; let ext = null;
  const close = () => { if (ext && ext.length) out.push(...ext, ["Narrator", "Now listen again. [pause 1]", -1], ...ext); ext = null; };
  script.forEach(l => { if (l[0] === "Narrator" && /^(One|Two|Three|Four|Five|Six|Seven|Eight)\. /.test(l[1])) { close(); out.push(l); ext = []; } else (ext || out).push(l); });
  close(); return out;
}
/* Text for the voice of a reading text (what the student sees is unchanged). Without this the voices read
   "4.30" as "four point thirty", "9.00–20.00" as numbers with a dash, 30°C badly, and notices in CAPITALS
   letter by letter or shouted. */
const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty"];
const num = n => n < 20 ? NUM[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + NUM[n % 10] : "");
// a clock time: 4.30 → four thirty, 8.05 → eight oh five, 9.00 → nine o'clock, 20.00 → eight p.m.
// (no "o'clock" inside a range: "between ten and twelve", "nine a.m. to eight p.m.")
function clock(h, m, bare) {
  const pm = h >= 13 && h <= 23, h12 = pm ? h - 12 : h === 0 ? 12 : h;
  const mins = m === 0 ? "" : m < 10 ? " oh " + num(m) : " " + num(m);
  return num(h12) + mins + (pm ? " p.m." : m === 0 && !bare ? " o'clock" : "");
}
const KEEP_CAPS = new Set(["UK", "USA", "US", "EU", "TV", "PE", "IT", "ID", "OK", "DJ", "BBC", "CV", "DVD", "PC", "ICT", "UN", "NHS", "VIP", "PIN", "SMS", "GPS", "CD", "UFO", "DIY", "FAQ", "WC", "B&B"]);
const CAP = "[A-Z][A-Z’'&]*[A-Z]";
function speakable(t) {
  return t
    .replace(/\b(\d{1,2})[.:](\d{2})\s*[–-]\s*(\d{1,2})[.:](\d{2})\b/g, (_, a, b, c, d) =>
      `${clock(+a, +b, true)}${+a < 12 && +c >= 13 ? " a.m." : ""} to ${clock(+c, +d, true)}`)
    .replace(/\b(\d{1,2})[.:](\d{2})\b/g, (x, a, b, off, all) => clock(+a, +b, /\b(between|from)\s+$/.test(all.slice(0, off)) || /^\s*(and|to|–|-)\s/.test(all.slice(off + x.length))))
    .replace(/\b(\d+)\s*[–-]\s*(\d+)(?=\s*(?:am|pm|a\.m\.|p\.m\.)|-year|\b)/g, "$1 to $2")
    .replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s*[–-]\s*(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, "$1 to $2")
    .replace(/(\d+)\s*°C\b/g, "$1 degrees").replace(/(\d+)\s*kg\b/g, (_, n) => n + (n === "1" ? " kilo" : " kilos"))
    .replace(/\b(\d+)\s*km\b/g, "$1 kilometres")
    // notices in capitals: a run of words in sentence case, a single word unless it's an abbreviation
    .replace(new RegExp(`\\b${CAP}(?:\\s+${CAP}|\\s+[A-Z]\\b)+\\b`, "g"), w => w.charAt(0) + w.slice(1).toLowerCase())
    .replace(new RegExp(`\\b${CAP}\\b`, "g"), w => KEEP_CAPS.has(w) ? w : w.charAt(0) + w.slice(1).toLowerCase())
    .replace(/\.\./g, ".").replace(/([!?,])\./g, "$1");
}
sctx.window.Skills.tasks.forEach(t => {
  let parts = null;
  // lines: the line of the script each part comes from (-1: not in the script), used by align.py for the transcript
  let lines = null;
  if (t.skill === "listening" && t.script) {
    const numbered = t.script.map(([sp, line], i) => [sp, line, i]), all = t.twice ? playTwice(numbered) : numbered;
    parts = all.map(([sp, line]) => [t.speakers[sp], line]); lines = all.map(l => l[2]);
  }
  else if (t.skill === "reading" && (t.voice || t.voices)) {
    if (t.text) parts = t.text.map(p => [t.voice, p.replace(/\s*\[\d+\]\s*/g, " ")]);
    if (t.sections) parts = t.sections.flatMap(([l, name, text], i) => { const v = t.voices ? t.voices[i] : t.voice; return [[v, `${l}. ${name}.`], [v, text]]; });
    if (t.type === "notices") parts = t.items.map(([kind, text], i) => [t.voice, `${i + 1}. ${text.replace(/\n/g, ". ").replace(/\.\s*\./g, ".")}`]);
    if (parts) parts = parts.map(([v, x]) => [v, speakable(x)]);
  }
  if (parts) jobs.set("skills|" + t.id, Object.assign({ set: "skills", key: t.id, parts, rate: t.skill === "listening" ? (t.level <= 3 ? "-6%" : "0%") : "-4%" }, t.skill === "listening" ? { level: t.level, lines }
    // a reading text with Dragon HD voices is made like the listening tracks: paragraph by paragraph, each one checked;
    // at A2 and B1 with a pause after every sentence
    : parts.every(([v]) => v.includes(":DragonHD")) ? { level: t.level <= 3 ? t.level : 5 } : {}));
});

/* ---------- Real-Life English: every line of every dialogue, and the words and expressions of each lesson ---------- */
const rctx = { window: {} }; vm.createContext(rctx);
vm.runInContext("var window = this.window;", rctx);
const rlFiles = [...read("english/real-life/index.html").matchAll(/src="data\/([a-z0-9-]+)\.js/g)].map(m => m[1]).filter(f => f !== "audio");
for (const f of rlFiles) {
  let src = read(`english/real-life/data/${f}.js`);
  if (f === "core") src = src.replace("window.RL =", "window.RL = this.RL =");
  vm.runInContext(src.replace(/^RL\./m, "window.RL."), rctx);
}
// same rules as english/real-life/app.js: the key is the text without {marks} in lower case;
// what is read leaves out notes in brackets and "+ -ing", and reads "a / b" as two phrases
const rlPlain = t => String(t).replace(/[{}]/g, "");
const rlSpoken = t => rlPlain(t).replace(/\s*\([^)]*\)/g, "").replace(/\s*\+\s*-?[a-z-]+/gi, "").replace(/([.?!])\s+\/\s+/g, "$1 ").replace(/\s+\/\s+/g, ", ").replace(/\s+/g, " ").trim();
const RL_RATE = { 2: "-6%", 3: "-2%", 4: "0%" };
rctx.window.RL.lessons.forEach(l => {
  l.lines.forEach(([sp, t], i) => jobs.set(`reallife|${l.id}:${i}`, { set: "reallife", key: `${l.id}:${i}`, parts: [[l.speakers[sp].voice, rlPlain(t)]], rate: RL_RATE[l.level] || "0%", hq: true }));
  const phrase = t => { const key = "x:" + rlPlain(t).toLowerCase(); if (!jobs.has("reallife|" + key)) jobs.set("reallife|" + key, { set: "reallife", key, parts: [["en-GB-AdaMultilingualNeural", rlSpoken(t)]], rate: "-4%", hq: true }); };
  l.vocab.forEach(v => phrase(v[0]));
  l.expressions.forEach(f => f.items.forEach(x => phrase(x[0])));
  l.natural.forEach(n => phrase(n[0]));
});

const list = [...jobs.values()];
fs.writeFileSync(path.join(__dirname, "jobs.json"), JSON.stringify(list, null, 0));
console.log(`jobs: ${list.length} (phonetics ${list.filter(j => j.set === "phonetics").length}, verbs ${list.filter(j => j.set === "verbs").length}, phrasal ${list.filter(j => j.set === "phrasal").length}, pronlab ${list.filter(j => j.set === "pronlab").length}, skills ${list.filter(j => j.set === "skills").length}, reallife ${list.filter(j => j.set === "reallife").length})`);
