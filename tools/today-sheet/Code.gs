/* =====================================================================
   Language Dojo — Today's activities: the teacher's Google Sheet
   Receives what the students do during a lesson opened with a link from
   "Today's activities" (only when the teacher asked for the results) and
   writes one row per event in the sheet "Risultati". The sheet "Riepilogo"
   is rebuilt after every result: one row per student and lesson.

   Setup (once):
   1. Create a Google Sheet (school account), e.g. "Language Dojo – Risultati".
   2. Extensions → Apps Script: replace everything with this file, save
      (or a standalone project at script.google.com, with SHEET_ID set to the
      sheet's id: the long code in its address between /d/ and /edit).
   3. Deploy → New deployment → type "Web app"; Execute as: Me;
      Who has access: Anyone. Deploy, authorise, copy the address ending in /exec.
   4. Put that address in assets/js/today/config.js (endpoint).
   Opening the /exec address in a browser shows "Language Dojo: ready".
   ===================================================================== */

// the teacher's sheet; leave empty when this script is opened from the sheet (Extensions → Apps Script)
const SHEET_ID = "";
const LOG = "Risultati", SUMMARY = "Riepilogo";
const HEAD = ["Data e ora", "Studente", "Classe", "Lezione", "Codice lezione", "N.", "Attività prevista", "Sezione", "Evento",
  "Esercizio svolto", "Tipo", "Punteggio", "Totale", "%", "Voto", "Pagina"];
const EVENTS = { join: "Ha iniziato", open: "Ha aperto l'attività", result: "Risultato", done: "Segnata come fatta", undone: "Tolta la spunta" };

// run once from the editor: creates the two sheets and asks for the authorisation
function setup() {
  sheet(LOG, HEAD);
  summary();
}

function doGet() {
  return ContentService.createTextOutput("Language Dojo: ready");
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out("bad request"); }
  if (!d || d.v !== 1 || !EVENTS[d.ev] || !txt(d.student)) return out("ignored");
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet(LOG, HEAD);
    const num = x => (x === "" || x === null || x === undefined || isNaN(+x)) ? "" : +x;
    sh.appendRow([new Date(), txt(d.student), txt(d.klass), txt(d.lesson), txt(d.code), num(d.n), txt(d.activity), txt(d.section), EVENTS[d.ev],
      txt(d.title), txt(d.type), num(d.score), num(d.total), num(d.pct), txt(d.mark), txt(d.page)]);
    if (d.ev === "result" || d.ev === "done" || d.ev === "join") summary();
  } finally {
    lock.releaseLock();
  }
  return out("ok");
}

/* one row per student and lesson: exercises checked, average score, activities marked as done */
function summary() {
  const log = sheet(LOG, HEAD), rows = log.getLastRow() > 1 ? log.getRange(2, 1, log.getLastRow() - 1, HEAD.length).getValues() : [];
  const by = {};
  rows.forEach(r => {
    const k = [r[4] || r[3], r[1], r[2]].join("\u0001");
    const s = by[k] || (by[k] = { lesson: r[3], code: r[4], student: r[1], klass: r[2], first: r[0], last: r[0], results: 0, pcts: [], done: {}, of: 0 });
    if (r[0] < s.first) s.first = r[0];
    if (r[0] > s.last) s.last = r[0];
    if (r[8] === EVENTS.result && r[13] !== "") { s.results++; s.pcts.push(+r[13]); }
    if (r[8] === EVENTS.done && r[5] !== "") s.done[r[5]] = true;
    if (r[8] === EVENTS.undone && r[5] !== "") delete s.done[r[5]];
  });
  const head = ["Lezione", "Codice lezione", "Studente", "Classe", "Inizio", "Ultima attività", "Esercizi corretti", "Media %", "Attività segnate come fatte"];
  const data = Object.keys(by).map(k => by[k]).sort((a, b) => b.first - a.first || String(a.student).localeCompare(String(b.student)))
    .map(s => [txt(s.lesson), txt(s.code), txt(s.student), txt(s.klass), s.first, s.last, s.results, s.pcts.length ? Math.round(s.pcts.reduce((x, y) => x + y, 0) / s.pcts.length) : "", Object.keys(s.done).length]);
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
function txt(x) {
  const s = String(x === null || x === undefined ? "" : x).replace(/\s+/g, " ").trim().slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out(s) {
  return ContentService.createTextOutput(s);
}
