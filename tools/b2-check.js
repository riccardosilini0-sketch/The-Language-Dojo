#!/usr/bin/env node
/* Checks the B2 First material (tasks, mock examinations, Speaking sets) against the format of the exam:
   numbers of questions, answer keys, word limits of Part 4, word counts of the Writing models, quotes of the Listening scripts.
   Run: node tools/b2-check.js   — errors stop with exit code 1; notes are things to look at by eye. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, ".."), dir = "english/skills/";
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const ctx = vm.createContext({ console }); ctx.window = ctx;
for (const m of read(dir + "index.html").matchAll(/src="data\/([a-z0-9-]+\.js)/g)) vm.runInContext(read(dir + "data/" + m[1]), ctx, { filename: m[1] });
const tasks = ctx.Skills.tasks, b2 = ctx.Skills.b2, ts = tasks.filter(t => t.exam === "b2");
const errors = [], notes = [];
const words = s => (String(s).match(/[A-Za-zÀ-ÿ0-9’'-]+/g) || []).filter(w => /[A-Za-z0-9]/.test(w)).length;
const plain = s => String(s).replace(/\s*\[pause [\d.]+\]\s*/g, " ").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
const full = s => s.toLowerCase().replace(/[’]/g, "'").replace(/can't/g, "cannot").replace(/won't/g, "will not").replace(/n't/g, " not").replace(/'(m|re|ve|ll|d|s)\b/g, " $1");
const FORMAT = { u1: ["mcc", 8], u2: ["open", 8], u3: ["wf", 8], u4: ["kwt", 6], u5: ["rmc", 6], u6: ["gapped", 7], u7: ["match", 10], l1: ["lmc", 8], l2: ["complete", 10], l3: ["lmatch", 5], l4: ["lmc", 7], w1: ["write"], w2: ["write"] };
const list = t => t.gaps || t.items || t.questions || t.statements || t.sentences || (t.tasks ? t.tasks[0].items : []);

const seen = new Set();
for (const t of ts) {
  const err = x => errors.push(`${t.id}: ${x}`), note = x => notes.push(`${t.id}: ${x}`);
  if (seen.has(t.id)) err("id used twice"); seen.add(t.id);
  if (tasks.filter(x => x.id === t.id).length > 1) err("id used twice");
  const [type, n] = FORMAT[t.part]; if (t.type !== type) err(`type ${t.type} in ${t.part}`);
  if (n && list(t).length !== n) err(`${list(t).length} questions, not ${n}`);
  if (!t.stage && !b2.stages[t.id]) err("no stage");
  list(t).forEach((x, i) => { const why = { mcc: 2, open: 1, wf: 2, kwt: 5, rmc: 3, lmc: 3, gapped: 2, match: 2, complete: 3, lmatch: 2 }[t.type]; if (why && !String(x[why] || "").trim()) err(`${i + 1}: no explanation`); });
  if (t.gaps) { const nums = [].concat(t.text).join(" ").match(/\{(\d)\}/g) || []; if (nums.join() !== "{1},{2},{3},{4},{5},{6},{7},{8}") err("gaps in the text: " + nums); }
  if (t.type === "mcc" || t.type === "rmc" || t.type === "lmc") list(t).forEach((q, i) => { const o = t.type === "mcc" ? q[0] : q[1], a = t.type === "mcc" ? q[1] : q[2];
    if (o.length !== (t.type === "lmc" ? 3 : 4)) err(`${i + 1}: ${o.length} options`); if (new Set(o).size !== o.length) err(`${i + 1}: repeated option`); if (!(a >= 0 && a < o.length)) err(`${i + 1}: key ${a}`); });
  if (t.type === "open") t.gaps.forEach(([a], i) => a.forEach(w => { if (/\s|n't|n’t/.test(w)) err(`${i + 1}: "${w}" is not one word`); }));
  if (t.type === "wf") t.gaps.forEach(([stem, a], i) => a.forEach(w => { if (w.toLowerCase() === stem.toLowerCase()) err(`${i + 1}: the stem does not change`); if (/\s/.test(w)) err(`${i + 1}: two words`); }));
  if (t.type === "kwt") t.items.forEach(([first, key, , , ans, , h], i) => {
    if (key !== key.toUpperCase()) err(`${i + 1}: key word not in capitals`);
    ans.forEach(a => { const f = full(a), k = full(key), c = f.split(" ").length; if (c < 2 || c > 5) err(`${i + 1}: "${a}" has ${c} words`); if (!(" " + f + " ").includes(" " + k + " ")) err(`${i + 1}: "${a}" without ${key}`); });
    if (!h) return err(`${i + 1}: no halves`);
    ans.forEach(a => { const f = full(a); if (!h[0].some(x => f.startsWith(full(x) + " ")) || !h[1].some(x => f.endsWith(" " + full(x)))) note(`${i + 1}: halves don't cover "${a}"`); });
  });
  if (t.type === "gapped") { const g = t.sentences.map(s => s[1]).filter(Boolean).sort().join(); if (g !== "1,2,3,4,5,6") err("sentences for gaps " + g); if ((t.text.join(" ").match(/\[\d\]/g) || []).join("") !== "[1][2][3][4][5][6]") err("gaps in the text"); }
  if (t.type === "match") t.statements.forEach(([, l], i) => { if (!t.sections.some(s => s[0] === l)) err(`${i + 1}: letter ${l}`); });
  if (t.type === "lmatch") { const k = t.tasks[0]; if (k.options.length !== 8) err("not 8 options"); if (new Set(k.items.map(x => x[1])).size !== 5) err("a letter is the key twice"); k.items.forEach(x => { if (!k.options.some(o => o[0] === x[1])) err("letter " + x[1]); }); }
  if (t.script) { const all = plain(t.script.map(l => l[1]).join(" "));
    t.script.forEach(([sp]) => { if (!t.speakers[sp]) err(`no voice for ${sp}`); });
    list(t).forEach((x, i) => { const q = x[x.length - 1]; if (!all.includes(plain(q))) err(`${i + 1}: the quote is not in the script: ${q}`);
      if (t.type === "complete") { if (!x[2].some(a => plain(q).toLowerCase().includes(a.toLowerCase()))) note(`${i + 1}: "${x[2][0]}" is not in the quote`); if (x[2][0].split(" ").length > 3) err(`${i + 1}: more than three words`); } }); }
  if (t.type === "write") { const n = t.model.reduce((a, m) => a + words(m[0]), 0); if (n < 140 || n > 190) err(`model answer: ${n} words`);
    t.model.forEach(m => { const c = /About (\d+) words/.exec(m[1]); if (c && Math.abs(c[1] - n) > 10) note(`the comment says ${c[1]} words, the model has ${n}`); });
    const p = words(t.prompt.concat(t.input ? [t.input.title].concat(t.input.lines) : []).join(" ")), max = t.part === "w1" ? 120 : 82; if (p > max) note(`task of ${p} words`); }
  if (t.part === "u5" || t.part === "u6" || t.part === "u7") { const n = words([].concat(t.text || [], (t.sections || []).map(s => s[2]), t.type === "gapped" ? t.sentences.filter(s => s[1]).map(s => s[0]) : []).join(" ")); if (n < 480) note(`text of ${n} words (exam texts: about 500–650)`); }
  // quotations from the text in the explanations of the reading tasks
  if (t.skill === "reading") { const v = t.voices || [t.voice]; if (!v[0]) err("no voice: the text would have no recording"); else if (/^b2-m/.test(t.id) && v.some(x => !/:DragonHD/.test(x))) err("use Dragon HD voices"); if (t.voices && t.voices.length !== t.sections.length) err("one voice for each section"); }
  if (t.skill === "reading") { const all = plain([].concat(t.text || [], (t.sections || []).map(s => s[2])).join(" ")).toLowerCase(), qs = [].concat(t.questions || [], t.statements || [], []);
    qs.forEach((q, i) => { const w = String(q[3] || q[2]); (w.match(/[‘“]([^“”]+?)[’”](?=[\s,.;:?)]|$)/g) || []).forEach(m => m.slice(1, -1).split("…").forEach(x => { const y = plain(x).toLowerCase().replace(/[.,;?]$/, "").trim(); if (y.split(" ").length > 3 && !all.includes(y)) note(`${i + 1}: check the quotation “${x.trim()}”`); })); }); }
}
for (const m of b2.mocks) {
  for (const [p] of Object.entries(FORMAT)) { const ids = p === "w1" ? [m.w1] : p === "w2" ? m.w2 : [m.parts[p]]; ids.forEach(id => { const t = ts.find(x => x.id === id); if (!t) errors.push(`mock ${m.n} ${p}: ${id} not found`); else { if (t.part !== p) errors.push(`mock ${m.n}: ${id} is ${t.part}, not ${p}`); } }); }
  if (m.w2.length !== 3 || new Set(m.w2.map(id => (ts.find(x => x.id === id) || {}).genre)).size !== 3) errors.push(`mock ${m.n}: Part 2 needs three different text types`);
  if (!b2.speaking.some(s => s.id === m.s)) errors.push(`mock ${m.n}: Speaking set ${m.s} not found`);
}
const used = b2.mocks.flatMap(m => [...Object.values(m.parts), m.w1, ...m.w2]); if (new Set(used).size !== used.length) errors.push("a task is in two examinations");
for (const p of Object.keys(FORMAT)) { const n = ts.filter(t => t.part === p).length; if (n < 10) notes.push(`${p}: only ${n} tasks`); }
const photos = [];
for (const s of b2.speaking) {
  const err = x => errors.push(`speaking ${s.id}: ${x}`);
  if (s.part3.prompts.length !== 5) err("Part 3 needs five prompts"); if (s.part4.questions.length !== 6) err("Part 4 needs six questions");
  for (const c of ["A", "B"]) { const x = s.part2[c]; if (x.photos.length !== 2) err("two photographs for each candidate"); photos.push(...x.photos); if (!x.question.endsWith("?")) err("question of Part 2"); const n = x.sample.reduce((a, r) => a + words(r[0]), 0); if (n < 100 || n > 165) notes.push(`speaking ${s.id}: sample ${c} of ${n} words (one minute: about 110–150)`); }
}
const missing = photos.filter(p => !fs.existsSync(path.join(ROOT, dir, p[0])));
for (const p of photos) if (!missing.includes(p) && !(b2.photoCredits || {})[path.basename(p[0], ".jpg")]) notes.push(`speaking: no credit for ${path.basename(p[0])} (needed unless it is your own photograph)`);
if (process.argv.includes("--drawings")) { for (const s of ctx.Skills.a2Speaking || []) { console.log(`\n${s.part2.title}`); for (const p of s.part2.pictures) if (!fs.existsSync(path.join(ROOT, dir, p[0]))) console.log(`${path.basename(p[0])}: ${p[2]}`); } process.exit(0); }
if (process.argv.includes("--photos")) { missing.forEach(p => console.log(`${path.basename(p[0])}: ${p[1]}`)); process.exit(0); }
// B1 Preliminary Speaking: one photograph for each candidate, seven ideas, five questions
const b1s = ctx.Skills.b1Speaking || [];
for (const s of b1s) {
  const err = x => errors.push(`B1 speaking ${s.id}: ${x}`);
  if (s.part1.length !== 2 || s.part1.some(([, q]) => q.length !== 3 || q.some(x => x.length !== 2 || x.some(y => !y || !/[?.]$/.test(y))))) err("Part 1: two topics, three questions each, every one with a simpler question");
  for (const c of ["A", "B"]) { const x = s.part2[c], n = x.sample.reduce((a, r) => a + words(r[0]), 0); if (!fs.existsSync(path.join(__dirname, "../english/skills", x.photo[0]))) err(`photograph missing: ${x.photo[0]}`); if (!(b2.photoCredits || {})[path.basename(x.photo[0], ".jpg")]) notes.push(`speaking: no credit for ${x.photo[0]}`); if (n < 90 || n > 160) notes.push(`B1 speaking ${s.id}: sample ${c} of ${n} words`); }
  if (s.part3.prompts.length !== 7) err("Part 3: seven ideas"); if (s.part4.questions.length !== 5) err("Part 4: five questions");
  if (![1, 3, 4].every(n => s.samples[n] && s.samples[n].length)) err("sample answers");
}
// C1 Advanced Speaking: three photographs and two questions for each candidate
const c1s = ctx.Skills.c1Speaking || [];
for (const s of c1s) {
  const err = x => errors.push(`C1 speaking ${s.id}: ${x}`);
  if (s.part1.length !== 2 || s.part1.some(([, q]) => q.length !== 3)) err("Part 1: two topics, three questions each");
  for (const c of ["A", "B"]) { const x = s.part2[c], n = x.sample.reduce((a, r) => a + words(r[0]), 0); if (x.photos.length !== 3 || x.question.length !== 2) err("Part 2: three photographs and two questions"); if (!x.follow.startsWith(`Candidate ${c === "A" ? "B" : "A"}`)) err("Part 2: the short question is for the other candidate");
    for (const [f] of x.photos) { if (!fs.existsSync(path.join(__dirname, "../english/skills", f))) err(`photograph missing: ${f}`); if (!(b2.photoCredits || {})[path.basename(f, ".jpg")]) notes.push(`speaking: no credit for ${f}`); }
    if (n < 130 || n > 190) notes.push(`C1 speaking ${s.id}: sample ${c} of ${n} words`); }
  if (s.part3.prompts.length !== 5) err("Part 3: five ideas"); if (s.part4.questions.length !== 6) err("Part 4: six questions");
  if (![1, 3, 4].every(n => s.samples[n] && s.samples[n].length)) err("sample answers");
}
// A2 Key Speaking: two parts, five pictures
const a2s = ctx.Skills.a2Speaking || []; let draw = 0;
for (const s of a2s) {
  const err = x => errors.push(`A2 speaking ${s.id}: ${x}`);
  if (s.part1.length !== 2 || s.part1.some((t, i) => t.questions.map(q => q[0]).join("") !== (i ? "BBAA" : "AABB") || t.questions.some(q => !/\?$/.test(q[1]) || !/\?$/.test(q[2])) || t.tell[2].length !== 3)) err("Part 1: two topics, two short questions for each candidate, one longer answer");
  if (s.part2.pictures.length !== 5 || s.part2.pictures.some(p => p.length !== 4) || s.part2.more.length !== 2) err("Part 2: five pictures and two more questions");
  for (const [f] of s.part2.pictures) if (fs.existsSync(path.join(ROOT, dir, f)) && !(b2.photoCredits || {})[path.basename(f, ".jpg")]) notes.push(`speaking: no credit for ${f}`);
  draw += s.part2.pictures.filter(p => !fs.existsSync(path.join(ROOT, dir, p[0]))).length;
}
// mock examinations of A2 Key, B1 Preliminary and C1 Advanced: every part once, the right number of questions, no task in two examinations
const SHAPE = { a2: { r1: 6, r2: 7, r3: 5, r4: 6, r5: 6, w6: 0, w7: 0, l1: 5, l2: 5, l3: 5, l4: 5, l5: 5 }, b1: { r1: 5, r2: 5, r3: 5, r4: 5, r5: 6, r6: 6, l1: 7, l2: 6, l3: 6, l4: 6 },
  c1: { u1: 8, u2: 8, u3: 8, u4: 6, u5: 6, u6: 4, u7: 6, u8: 10, l1: 6, l2: 8, l3: 6, l4: 10 } };
const seenIn = {}, sets = { a2: ctx.Skills.a2Speaking, b1: ctx.Skills.b1Speaking, c1: ctx.Skills.c1Speaking };
for (const [x, list] of Object.entries(ctx.Skills.mocks || {})) for (const m of list) {
  const err = y => errors.push(`${x} mock ${m.n}: ${y}`), use = (id, part) => { const t = tasks.find(t => t.id === id); if (!t) { err(`no task ${id}`); return null; } if (t.exam !== x || t.part !== part) err(`${id} is not ${x} ${part}`); if (seenIn[id]) err(`${id} is also in ${seenIn[id]}`); seenIn[id] = `${x} mock ${m.n}`; return t; };
  for (const [p, n] of Object.entries(SHAPE[x])) { const t = use(m.parts[p], p); if (!t || !n) continue;
    const have = ((t.statements || t.items || t.questions || {}).length) - ((m.skip || {})[p] || []).length; if (have && have !== n && !["complete", "lmatch"].includes(t.type)) err(`${p}: ${have} questions, ${n} in the exam`);
    if (p === "u4" && t.items.some(i => !i[6])) err(`${t.id}: halves of the answers`); }
  if (x !== "a2") { use(m.w1, "w1"); if (m.w2.length !== (x === "b1" ? 2 : 3)) err("options of Writing Part 2"); m.w2.forEach(id => use(id, "w2")); }
  if (!(sets[x] || []).some(s => s.id === m.s)) err(`no Speaking set ${m.s}`);
}
console.log(`${Object.entries(ctx.Skills.mocks || {}).map(([x, l]) => `${l.length} ${x.toUpperCase()}`).join(", ")} mock examinations (data/exam-mocks.js)`);
console.log(`${a2s.length} A2 Speaking sets (${draw} pictures missing: --drawings)`);
console.log(`${b1s.length} B1 and ${c1s.length} C1 Speaking sets, ${ts.length} tasks, ${b2.mocks.length} mock examinations, ${b2.speaking.length} Speaking sets; ${missing.length} photographs still to add (list: --photos)`);
if (notes.length) console.log("\nNotes\n" + notes.map(x => "  " + x).join("\n"));
if (errors.length) { console.log("\nERRORS\n" + errors.map(x => "  " + x).join("\n")); process.exit(1); }
console.log("\nNo errors.");
