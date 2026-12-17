/* =====================================================================
   Language Dojo — Today's activities: the teacher's Google Sheet
   Receives the scores of a lesson opened with a link from "Today's
   activities" (only when the teacher asked for the results): one row in
   "Risultati" for every exercise a student checks. "Riepilogo" is rebuilt
   after every result: one row per student and lesson, with all the scores.
   The texts of the writing tasks that the students send go to "Testi",
   one row per text (a text sent again after a change is a new row).
   Lessons with "One attempt only": only the first result of each exercise
   and the first text of each writing task are recorded.
   Finishing later: when a student opens the lesson again (also on another
   device) with the same name and class, the page asks this script which
   exercises are already recorded ("resume") and ticks them.

   Setup (once):
   1. Create a Google Sheet (school account), e.g. "Language Dojo – Risultati".
   2. Extensions → Apps Script: replace everything with this file, save
      (or a standalone project at script.google.com, with SHEET_ID set to the
      sheet's id: the long code in its address between /d/ and /edit).
   3. Deploy → New deployment → type "Web app"; Execute as: Me;
      Who has access: Anyone. Deploy, authorise, copy the address ending in /exec.
   4. Put that address in assets/js/today/config.js (endpoint).
   After a change: Deploy → Manage deployments → Edit → Version: New version,
   so that the address stays the same.
   Opening the /exec address in a browser shows "Language Dojo: ready".
   ===================================================================== */

// the teacher's sheet; leave empty when this script is opened from the sheet (Extensions → Apps Script)
const SHEET_ID = "";
const LOG = "Risultati", SUMMARY = "Riepilogo", TEXTS = "Testi";
const HEAD = ["Data e ora", "Studente", "Classe", "Lezione", "Codice lezione", "N.", "Attività prevista", "Sezione",
  "Esercizio", "Tipo", "Punteggio", "Totale", "%", "Voto"];
const HEAD_T = ["Data e ora", "Studente", "Classe", "Lezione", "Codice lezione", "N.", "Attività prevista", "Sezione",
  "Esercizio", "Tipo", "Parole", "Testo"];

// run once from the editor: creates the two sheets and asks for the authorisation
function setup() {
  sheet(LOG, HEAD);
  sheet(TEXTS, HEAD_T);
  summary();
}

function doGet() {
  return ContentService.createTextOutput("Language Dojo: ready");
}

// scores (one row per exercise checked) and the texts of writing tasks (one row per text sent)
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out("bad request"); }
  if (!d || d.v !== 1 || !txt(d.student)) return out("ignored");
  if (d.ev === "resume") return resume(d);
  if (d.ev === "text") return addText(d);
  if (d.ev !== "result" || !(+d.total > 0)) return out("ignored");
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const num = x => (x === "" || x === null || x === undefined || isNaN(+x)) ? "" : +x;
    // one attempt only: a second result for the same exercise of the same student and lesson is not recorded
    if (+d.once === 1 && already(sheet(LOG, HEAD), d)) return out("already recorded");
    sheet(LOG, HEAD).appendRow([new Date(), txt(d.student), txt(d.klass), txt(d.lesson), txt(d.code), num(d.n), txt(d.activity), txt(d.section),
      txt(d.title), txt(d.type), num(d.score), num(d.total), num(d.pct), txt(d.mark)]);
    summary();
  } finally {
    lock.releaseLock();
  }
  return out("ok");
}

/* the text of a writing task: kept as written (line breaks included), up to 20,000 characters */
function addText(d) {
  const text = String(d.text || "").replace(/\r\n?/g, "\n").trim().slice(0, 20000);
  if (!text) return out("ignored");
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet(TEXTS, HEAD_T);
    if (+d.once === 1 && already(sh, d)) return out("already recorded");
    const num = x => (x === "" || x === null || x === undefined || isNaN(+x)) ? "" : +x;
    sh.appendRow([new Date(), txt(d.student), txt(d.klass), txt(d.lesson), txt(d.code), num(d.n), txt(d.activity), txt(d.section),
      txt(d.title), txt(d.type), num(d.words), /^[=+\-@]/.test(text) ? "'" + text : text]);
    sh.getRange(sh.getLastRow(), HEAD_T.length).setWrap(true);
  } finally {
    lock.releaseLock();
  }
  return out("ok");
}

/* finishing later: the scores and texts already recorded for this lesson, student and class, so that the
   students' page can tick the activities done (also on another device). Only numbers and titles are returned,
   never the texts written by the students. The last result of each exercise counts (the first with one attempt only). */
function resume(d) {
  const want = [txt(d.code) || txt(d.lesson), txt(d.student).toLowerCase(), txt(d.klass).toLowerCase()].join("\u0001");
  const rows = (name, head) => { const sh = sheet(name, head); return sh.getLastRow() < 2 ? [] : sh.getRange(2, 1, sh.getLastRow() - 1, head.length).getValues(); };
  const mine = r => [String(r[4]) || String(r[3]), String(r[1]).toLowerCase(), String(r[2]).toLowerCase()].join("\u0001") === want;
  const by = {};
  rows(LOG, HEAD).filter(mine).forEach(r => {
    const k = r[5] + "\u0001" + r[8];
    if (+d.once === 1 && by[k]) return;
    by[k] = { n: r[5], activity: String(r[6]), title: String(r[8]), score: r[10], total: r[11] };
  });
  const texts = rows(TEXTS, HEAD_T).filter(mine).map(r => ({ n: r[5], activity: String(r[6]) }));
  return ContentService.createTextOutput(JSON.stringify({ v: 1, results: Object.keys(by).map(k => by[k]), texts: texts }))
    .setMimeType(ContentService.MimeType.JSON);
}

/* is there already a row for this lesson, student, activity and exercise? (columns as in HEAD and HEAD_T) */
function already(sh, d) {
  if (sh.getLastRow() < 2) return false;
  const key = [txt(d.code) || txt(d.lesson), txt(d.student).toLowerCase(), txt(d.klass).toLowerCase(), String(d.n), txt(d.title)].join("\u0001");
  return sh.getRange(2, 1, sh.getLastRow() - 1, 9).getValues()
    .some(r => [String(r[4]) || String(r[3]), String(r[1]).toLowerCase(), String(r[2]).toLowerCase(), String(r[5]), String(r[8])].join("\u0001") === key);
}

/* one row per student and lesson: number of exercises, average score, every score in order */
function summary() {
  const log = sheet(LOG, HEAD), rows = log.getLastRow() > 1 ? log.getRange(2, 1, log.getLastRow() - 1, HEAD.length).getValues() : [];
  const by = {};
  rows.forEach(r => {
    const k = [r[4] || r[3], r[1], r[2]].join("\u0001");
    const s = by[k] || (by[k] = { lesson: r[3], code: r[4], student: r[1], klass: r[2], first: r[0], last: r[0], pcts: [], scores: [] });
    if (r[0] < s.first) s.first = r[0];
    if (r[0] > s.last) s.last = r[0];
    if (r[12] !== "") s.pcts.push(+r[12]);
    s.scores.push(`${r[8] || r[6]}: ${r[10]}/${r[11]}`);
  });
  const head = ["Lezione", "Codice lezione", "Studente", "Classe", "Inizio", "Ultimo esercizio", "Esercizi corretti", "Media %", "Punteggi"];
  const data = Object.keys(by).map(k => by[k]).sort((a, b) => b.first - a.first || String(a.student).localeCompare(String(b.student)))
    .map(s => [txt(s.lesson), txt(s.code), txt(s.student), txt(s.klass), s.first, s.last, s.scores.length,
      s.pcts.length ? Math.round(s.pcts.reduce((x, y) => x + y, 0) / s.pcts.length) : "", txt(s.scores.join(" · "), 5000)]);
  const sh = sheet(SUMMARY, head);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, head.length).clearContent();
  if (data.length) sh.getRange(2, 1, data.length, head.length).setValues(data);
}

function sheet(name, head) {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name, name === LOG ? 0 : 1);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

// plain text only: no formulas from outside, limited length
function txt(x, max) {
  const s = String(x === null || x === undefined ? "" : x).replace(/\s+/g, " ").trim().slice(0, max || 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out(s) {
  return ContentService.createTextOutput(s);
}
