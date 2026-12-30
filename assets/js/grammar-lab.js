/* =====================================================================
   Language Dojo — grammar sections engine (Modal Verbs, The Passive Voice …)
   Data: window.GL = { config, lessons, batteries }, filled by the section's data/*.js.
   Lessons: form and structure, main uses with examples, common mistakes, contrasts.
   Practice: batteries of 10–15 questions (or a text with many gaps), checked all
   together, with the correct answer and an explanation for each item.
   Every exercise header: TYPE · Title (topic – n, or the title of the text) · Instruction.
   ===================================================================== */
(function () {
  "use strict";
  const { esc, toast } = window.Dojo;
  const B = window.DojoBelts, EX = window.DojoEx;
  const GL = window.GL, CFG = GL.config, LESSONS = GL.lessons, BATS = GL.batteries;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lessonById = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const batById = Object.fromEntries(BATS.map(b => [b.id, b]));
  const BELTS = [...new Set(LESSONS.map(l => l.belt).concat(BATS.map(b => b.belt)))].sort();
  const CEFR = { 1: "A1", 2: "A2", 3: "B1", 4: "B2", 5: "C1", 6: "C2" };
  const beltChip = l => B.chip(l, `${B.get(l).name} · ${CEFR[l]}`);
  const bdot = l => `<i class="bdot" style="background:${B.get(l).color}" title="${B.get(l).name}"></i>`;
  // [text] marks the key words of an example; ~~text~~ marks a wrong form
  const hl = s => esc(s).replace(/\[([^\]]+)\]/g, '<b class="hl">$1</b>').replace(/~~([^~]+)~~/g, '<s class="no">$1</s>');
  const plain = s => String(s).replace(/ \[(?='(?:ll|m|re|ve|s|d)\b)/g, "").replace(/[[\]]/g, "");

  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICON = {
    back: I('<path d="M19 12H5M11 18l-6-6 6-6"/>'), arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    check: I('<path d="M20 6 9 17l-5-5"/>'), restart: I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    book: I('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'),
    target: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
    chev: I('<path d="m6 9 6 6 6-6"/>'),
    info: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>')
  };

  /* ---------------- exercise headers ---------------- */
  const KEY = { wf: "wordForm", wftext: "useWF", mc: "mc", gap: "gaps", correct: "errors", transform: "transform", rewrite: "rewriting", build: "building", text: "gapText", cloze: "openCloze", dialogue: "gapDialogue", halves: "matching", order: "wordOrder", translate: "translation", sort: "sorting" };
  const TYPE_ORDER = ["wordForm", "useWF", "mc", "gaps", "transform", "rewriting", "errors", "wordOrder", "building", "translation", "sorting", "matching", "gapDialogue", "gapText", "openCloze"];
  const DEFAULT_INSTR = {
    mc: "Choose the correct option to complete each sentence.",
    gap: "Complete the sentences with the correct form.",
    correct: "Each sentence contains a mistake. Write the correct sentence.",
    transform: "Complete the second sentence so that it has a similar meaning to the first. Use the word given, where there is one.",
    rewrite: "Rewrite each sentence as shown in the instruction.",
    text: "Read the whole text first, then complete the gaps.",
    cloze: "Read the whole text first, then write one word in each gap.",
    build: "Write a complete sentence with the words given. Add the words you need and use the correct forms.",
    dialogue: "Read the whole dialogue first, then complete the gaps.",
    halves: "Match the beginnings of the sentences with the correct endings.",
    order: "Put the words in the correct order to make sentences. Click the words or type the sentence.",
    translate: "Translate the sentences into English.",
    sort: "Choose the correct group for each word or expression.",
    wf: "Use the word given in capitals at the end of each sentence to form a word that fits in the gap.",
    wftext: "Read the text. Use the word given in capitals to form a word that fits in each gap."
  };
  // batteries built on a text: the count is in gaps, and the title is the title of the text
  const isText = b => b.type === "text" || b.type === "cloze" || b.type === "dialogue" || b.type === "wftext";
  BATS.forEach(b => {
    if (b.type === "text" && b.parts.some(p => p[0] && p[0] !== "#")) b.type = "dialogue";
    b.typeKey = KEY[b.type];
    const answerOf = { mc: it => it[1][it[2]], sort: it => it[1], gap: it => it[1].map(g => g[0]).join("|") }[b.type];
    if (answerOf && !b.img) b.items = EX.spread(b.id, b.items, answerOf);
    b.instr = b.instr || CFG.instr && CFG.instr[b.type] || DEFAULT_INSTR[b.type];
    b.n = isText(b) ? b.gaps.length : b.type === "halves" ? b.left.length : b.items.length;
  });
  // the "review" topic: with mixed batteries it is the section's review; with only the final test it is called so
  const REVIEW = BATS.filter(b => b.lesson === "review").every(b => b.test) ? "Final test" : CFG.reviewTitle;
  const topicOf = b => b.lesson === "review" ? REVIEW : (lessonById[b.lesson] || {}).title;
  // the order of the batteries on each lesson page and in the practice list: by level, then as written
  const ORDERED = BELTS.flatMap(l => BATS.filter(b => b.belt === l));
  EX.numberAll(ORDERED.filter(b => !b.title), topicOf, (b, t) => { b.title = t; });
  BATS.forEach(b => { if (!b.title) b.title = topicOf(b); });
  const batsOf = id => ORDERED.filter(b => b.lesson === id);

  /* ---------------- answer checking ---------------- */
  function variants(s) {
    s = String(s || "").toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/[“”]/g, "\"").replace(/\s+/g, " ").trim().replace(/[.!?,;:]+$/g, "").trim();
    s = s.replace(/\blet's\b/g, "let us");
    s = s.replace(/\bamn't\b/g, "amn_t"); // ‘amn't’ does not exist: never read it as ‘am not’
    s = s.replace(/\bwon't\b/g, "will not").replace(/\bshan't\b/g, "shall not").replace(/\bcan't\b/g, "cannot").replace(/\bcan not\b/g, "cannot").replace(/n't\b/g, " not")
      .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will");
    // 's (is / has) and 'd (had / would) are read one by one: "If you'd known, you'd have come" = had … would
    let out = [s];
    for (const [re, a, b] of [[/'s\b/, " is", " has"], [/'d\b/, " had", " would"]])
      while (out.length < 64 && out.some(x => re.test(x))) out = out.flatMap(x => re.test(x) ? [x.replace(re, a), x.replace(re, b)] : [x]);
    return out.map(x => x.replace(/\s+/g, " ").trim());
  }
  // exact: true on a battery (e.g. the possessive 's) compares the words as written, without reading 's as is / has
  const exactNorm = x => String(x || "").toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/\s+/g, " ").trim().replace(/[.!?,;:]+$/g, "").trim();
  const acceptsExact = (list, given) => !!String(given || "").trim() && list.some(a => exactNorm(a) === exactNorm(given));
  const accepts = (list, given) => { if (!String(given || "").trim()) return false; const g = variants(given); return list.some(a => variants(a).some(v => g.includes(v))); };
  const sentNorm = x => variants(String(x || "").replace(/[.,!?;:–—"“”]/g, " ").replace(/\s-\s/g, " "));
  // a contraction at the end of a clause (‘Yes, I'm.’) is kept as it is, so it never matches the full form:
  // affirmative short answers need the full form (Yes, I am). A final possessive (at the doctor's.) is marked the same way on both sides.
  const clauseEnd = x => String(x || "").replace(/[’‘`´ʼ′]/g, "'").replace(/([A-Za-z])'(m|re|s|ve|ll|d)(?=\s*(?:[.,!?;:–—)]|$))/g, "$1_$2");
  const sameSentence = (list, given) => { if (!String(given || "").trim()) return false; const g = sentNorm(clauseEnd(given)); return list.some(a => sentNorm(clauseEnd(a)).some(v => g.includes(v))); };

  // the key word of a transformation is in the answer (every reading of 's and 'd counts: HAS = he's, WOULD = I'd)
  const keyUsed = (key, given) => { if (!key) return true; const ks = sentNorm(key); return sentNorm(given).some(v => { const a = " " + v + " "; return ks.some(k => a.includes(" " + k + " ") || v.split(" ").some(w => w && w.startsWith(k))); }); };
  // in a transformation the key word is used without changing it: CAN is not can't, CAN'T is not cannot, WOULD is not 'd
  const keyKept = (key, given) => {
    if (!key) return true;
    const n = x => " " + String(x || "").toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
    return n(given).includes(" " + n(key).trim() + " ");
  };

  // the part of a transformation answer that belongs in the gap: the words printed before or after it are taken away
  const inGap = (given, start, end) => {
    const w = x => String(x || "").toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/[.,!?;:…"“”]/g, " ").split(/\s+/).filter(Boolean);
    let g = String(given || "").trim().split(/\s+/);
    const low = () => w(g.join(" ")), s0 = w(start), e0 = w(end);
    if (s0.length && g.length > s0.length && s0.every((x, i) => low()[i] === x)) g = g.slice(s0.length);
    if (e0.length && g.length > e0.length && e0.every((x, i) => low()[low().length - e0.length + i] === x)) g = g.slice(0, g.length - e0.length);
    return g.join(" ");
  };

  /* ---------------- router ---------------- */
  $("#tabs").innerHTML = [["home", "Overview"], ["lessons", "Lessons"], ["practice", "Practice"]].map(([k, l]) => `<a class="tab" href="#${k}" data-tab="${k}">${l}</a>`).join("");
  const view = () => $("#view");
  let cur = null;
  function route() {
    const h = location.hash.replace(/^#\/?/, "") || "home";
    const bat = h.startsWith("b-") ? batById[h.slice(2)] : null;
    const les = h.startsWith("l-") ? lessonById[h.slice(2)] : null;
    const tab = bat ? "practice" : les ? "lessons" : ["lessons", "practice"].includes(h) ? h : "home";
    $$(".tab").forEach(a => { const on = a.dataset.tab === tab; a.classList.toggle("active", on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    window.Dojo.toView();
    cur = null;
    if (bat) return renderBattery(bat);
    if (les) return renderLesson(les);
    if (tab === "lessons") return renderLessons();
    if (tab === "practice") return renderPractice();
    renderHome();
  }
  window.addEventListener("hashchange", route);

  /* ---------------- OVERVIEW ---------------- */
  const nQ = bs => bs.reduce((s, b) => s + b.n, 0);
  const { row, list } = window.Dojo;
  function renderHome() {
    view().innerHTML = `
      <div class="vhead"><p>${CFG.intro}</p>
        <div class="gl-start">${LESSONS.length ? `<a class="btn primary lg" href="#l-${LESSONS[0].id}">Start with the first lesson ${ICON.arrow}</a>` : ""}<a class="btn soft lg" href="#practice">${ICON.target} Go to practice</a></div></div>
      ${list([
        row({ href: "#lessons", badge: ICON.book, title: "Lessons", sub: `${LESSONS.length} lessons: form, main uses with examples, common mistakes and comparisons.` }),
        row({ href: "#practice", badge: ICON.target, title: "Practice", sub: `${BATS.length} batteries, ${nQ(BATS)} questions in all.`, meta: BELTS.map(l => `${bdot(l)}${BATS.filter(b => b.belt === l).length}`).join(" ") })
      ])}
      ${list(BELTS.map(l => row({ badge: CEFR[l], color: B.get(l).color === "#f4f1ea" || l === 1 ? "#b9b2a5" : B.get(l).color, title: `${B.get(l).name} · ${CEFR[l]}`, sub: CFG.levels[l] || "" })), "Levels")}`;
  }

  /* ---------------- LESSONS list ---------------- */
  function renderLessons() {
    let n = 0;
    view().innerHTML = `<div class="vhead"><h2>Lessons</h2><p>${CFG.lessonsLead}</p></div>` +
      CFG.groups.map(([g, label]) => {
        const ls = LESSONS.filter(l => l.group === g);
        return ls.length ? list(ls.map(l => row({ href: `#l-${l.id}`, badge: ++n, title: esc(l.title), sub: esc(l.short),
          meta: `${bdot(l.belt)} ${B.get(l.belt).short} · ${CEFR[l.belt]} · ${batsOf(l.id).length} batteries` })), label) : "";
      }).join("");
  }

  /* ---------------- LESSON page ----------------
     A visual map first (the rule in a formula, one branch per use with an example), then the details:
     the form as cards, the uses with their examples in evidence (the explanation opens on request),
     the common mistakes as wrong → right pairs, the comparisons side by side. */
  const exList = (exs, big) => `<ul class="exs${big ? " big" : ""}" translate="no">${exs.map(([en, it]) => `<li><span class="en">${hl(en)}</span>${it ? `<span class="it" lang="it">${esc(it)}</span>` : ""}</li>`).join("")}</ul>`;
  const why = t => t ? `<details class="why"><summary>${ICON.info || ""}<span>Explanation</span></summary><p>${hl(t)}</p></details>` : "";
  // the columns of the summary table as signs: + affirmative, – negative, ? question
  const SIGN = h => /affirm|positive/i.test(h) ? "+" : /negat/i.test(h) ? "–" : /question|interrog/i.test(h) ? "?" : /short/i.test(h) ? "↩" : "";
  function formula(l) {
    if (l.words) return `<div class="lm-forms rows" translate="no">${l.words.map(([g, ws]) => `<span class="lm-f"><i>${esc(g)}</i>${ws.slice(0, 3).map(w => esc(w[0])).join(", ")}…</span>`).join("")}</div>`;
    const t = l.table;
    if (t && t.length === 2) {
      const row = t[1];
      return `<div class="lm-forms" translate="no">${t[0].slice(1).map((h, i) => row[i + 1] ? `<span class="lm-f"><i>${SIGN(h) || esc(h)}</i>${esc(plain(row[i + 1]))}</span>` : "").join("")}</div>`;
    }
    // several rows (zero / first conditional, I / you / he…): one line per row with its first two forms
    if (t && t.length > 2 && t.length <= 7 && t[1][0]) return `<div class="lm-forms rows" translate="no">${t.slice(1).map(r => `<span class="lm-f"><i>${esc(r[0])}</i>${r.slice(1, 3).filter(Boolean).map(x => esc(plain(x))).join(", ")}</span>`).join("")}</div>`;
    return l.form && l.form.length ? `<p class="lm-rule">${hl(l.form[0].split(/[.:] /)[0])}</p>` : "";
  }
  // a transformation shown as a map: what changes into what (reported speech: tenses, time and place words)
  function shiftMap(t) {
    return `<div class="shift-map" translate="no">${t.slice(1).map(r => `<div class="shift"><span class="sh-from">${esc(r[0])}</span><span class="sh-arrow" aria-hidden="true">→</span><span class="sh-to"><mark>${esc(r[1])}</mark></span>${r[2] ? `<span class="sh-ex">${esc(r[2])}</span>` : ""}</div>`).join("")}</div>`;
  }
  function lessonMap(l) {
    const nodes = l.uses.map(([t, , exs, belt], i) => `<a href="#" class="lm-node" data-jump="use-${i}"><span class="lm-n">${i + 1}</span><span class="lm-b"><b>${hl(t)}${belt ? bdot(belt) : ""}</b>${exs && exs[0] ? `<span class="lm-ex" translate="no">${hl(exs[0][0])}</span>` : ""}</span></a>`);
    if (l.mistakes && l.mistakes.length) nodes.push(`<a href="#" class="lm-node lm-warn" data-jump="mistakes"><span class="lm-n">!</span><span class="lm-b"><b>Common mistakes</b><span class="lm-ex" translate="no"><s class="no">${esc(l.mistakes[0][0])}</s> → ${esc(l.mistakes[0][1])}</span></span></a>`);
    (l.contrasts || []).forEach(([t]) => nodes.push(`<a href="#" class="lm-node lm-cmp" data-jump="contrasts"><span class="lm-n">⇄</span><span class="lm-b"><b>${hl(t)}</b></span></a>`));
    return `<section class="lmap" aria-label="Lesson map">
      <div class="lm-center"><span class="lm-k">Lesson map</span><b class="lm-title">${esc(l.title)}</b>${l.shift ? "" : formula(l)}</div>
      ${l.shift ? shiftMap(l.table) : ""}
      <div class="lm-nodes">${nodes.join("")}</div></section>`;
  }
  function renderLesson(l) {
    const secs = [["form", l.words ? "Word bank" : "Form and structure"], ["uses", "Main uses"], l.mistakes && l.mistakes.length ? ["mistakes", "Common mistakes"] : null, l.contrasts && l.contrasts.length ? ["contrasts", "Comparisons"] : null].filter(Boolean);
    const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1];
    const bats = batsOf(l.id);
    view().innerHTML = `<a class="back" href="#lessons">${ICON.back} Lessons</a>
      <article class="lesson">
        <div class="les-head">${beltChip(l.belt)}</div>
        <h2>${esc(l.title)}</h2>
        <p class="les-intro">${hl(l.intro)}</p>
        ${CFG.lessonMap === true ? lessonMap(l) : ""}
        ${secs.map(([k, t], n) => `<section class="les-sec" id="sec-${k}"><h3><span class="n">${n + 1}</span>${t}</h3>${section(l, k)}</section>`).join("")}
        ${bats.length ? `<section class="les-practice les-sec" id="sec-practice"><h3>Practice</h3><div class="bat-list">${bats.map(b => batRow(b, l.title)).join("")}</div></section>` : ""}
        <div class="les-next">${prev ? `<a class="btn soft" href="#l-${prev.id}">${ICON.back} ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="btn soft" href="#l-${next.id}">${esc(next.title)} ${ICON.arrow}</a>` : ""}</div>
      </article>`;
  }
  function formCards(t) {
    // a small table (one or two rows) becomes one card per column; a larger one stays a table
    if (t.length <= 3 && t[0].length <= 6) return `<div class="fcards" translate="no">${t[0].slice(1).map((h, c) => `<div class="fcard"><span class="fc-h">${SIGN(h) ? `<i>${SIGN(h)}</i>` : ""}${esc(h)}</span>${t.slice(1).map(r => `<span class="fc-v">${t.length > 2 && r[0] ? `<small>${esc(r[0])}</small>` : ""}${esc(plain(r[c + 1] || ""))}</span>`).join("")}</div>`).join("")}</div>`;
    return `<div class="gl-table-wrap"><table class="gl-table" translate="no"><thead><tr>${t[0].map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(plain(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  // a topic's words, grouped by meaning: one card per group, English and Italian side by side
  const wordBank = groups => `<div class="wbank">${groups.map(([g, ws]) => `<div class="wb-card"><h4>${esc(g)}<span>${ws.length}</span></h4>
    <ul translate="no">${ws.map(([en, it, note]) => `<li><b>${esc(en)}</b><span lang="it">${esc(it)}</span>${note ? `<em>${esc(note)}</em>` : ""}</li>`).join("")}</ul></div>`).join("")}</div>`;
  // the structure as a coloured table: one row per form, the formula in chips, an example with the same colours
  // markup in pattern rows: {k:…} key word, {w:…} the word that changes, {l:…} link word, {x:…} other part
  const PROLES = ["k", "w", "l", "x"];
  const pmark = (s, c) => esc(s).replace(/\{([kwlx]):([^}]*)\}/g, (m, r, t) => `<span class="${c} ${c}-${r}">${t}</span>`).replace(/<\/span><span class="pc /g, '</span><span class="pc glue ');
  function patternTable(p) {
    // the legend follows the order in which the colours first appear in the formulas
    const all = p.rows.map(r => r[1] + " " + r[2]).join(" "), first = r => { const i = all.indexOf("{" + r + ":"); return i < 0 ? 1e9 : i; };
    const used = PROLES.filter(r => first(r) < 1e9 && p.key && p.key[r]).sort((a, b) => first(a) - first(b));
    return `<div class="pat" translate="no"><div class="pat-key">${used.map(r => `<span class="pk"><i class="pc-${r}"></i>${esc(p.key[r])}</span>`).join("")}</div>
      <div class="pat-rows">${p.rows.map(([lab, f, ex]) => `<div class="pat-row"><span class="pat-lab">${esc(lab)}</span><span class="pat-f">${pmark(f, "pc")}</span><span class="pat-ex">${pmark(ex, "pe")}</span></div>`).join("")}</div></div>`;
  }
  function section(l, k) {
    if (k === "form" && l.words) return wordBank(l.words);
    if (k === "form") return (l.pattern ? patternTable(l.pattern) : "") + (l.table ? (l.shift ? shiftMap(l.table) : formCards(l.table)) : "") +
      `<ul class="form-list">${l.form.map(f => `<li class="${/~~/.test(f) ? "warn" : ""}">${hl(f)}</li>`).join("")}</ul>`;
    if (k === "uses") return l.uses.map(([t, expl, exs, belt], i) => `<div class="use" id="sec-use-${i}"><h4><span class="un">${i + 1}</span>${hl(t)}${belt ? bdot(belt) : ""}</h4>${exList(exs, true)}${why(expl)}</div>`).join("");
    if (k === "mistakes") return `<div class="mist">${l.mistakes.map(([w, r, y]) => `<div class="mi"><span class="w" translate="no">${esc(w)}</span><span class="r" translate="no">${esc(r)}</span><p>${hl(y)}</p></div>`).join("")}</div>`;
    if (k === "contrasts") return l.contrasts.map(([t, expl, sides]) => `<div class="cmp"><h4>${hl(t)}</h4>
      <div class="cmp-pair" translate="no">${sides.map(([lab, en, it, note]) => `<div><b class="lab">${esc(lab)}</b><span class="en">${hl(en)}</span>${it ? `<span class="it" lang="it">${esc(it)}</span>` : ""}${note ? `<span class="note">${hl(note)}</span>` : ""}</div>`).join("")}</div>${why(expl)}</div>`).join("");
    return "";
  }
  view().addEventListener("click", e => { const j = e.target.closest("[data-jump]"); if (!j) return; e.preventDefault(); const t = $("#sec-" + j.dataset.jump); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); });

  /* ---------------- PRACTICE list ---------------- */
  const pf = { lesson: "all", belt: "all", type: "all" };
  function batCard(b) {
    return `<a class="card card-link bat-card" href="#b-${b.id}"><span class="bt-type">${EX.TYPE[b.typeKey]}</span><h4${isText(b) ? ' translate="no"' : ""}>${esc(b.title)}</h4><p>${b.instr}</p>
      <div class="bt-meta"><span>${bdot(b.belt)} ${B.get(b.belt).short} · ${CEFR[b.belt]}</span><span>${b.n} ${isText(b) ? "gaps" : "questions"}</span></div></a>`;
  }
  // one compact row per battery, inside the group of its lesson
  function batRow(b, topic) {
    const sub = b.title && b.title !== topic ? b.title : "";
    return `<a class="bat-row" href="#b-${b.id}"><span class="br-t"><b>${EX.TYPE[b.typeKey]}</b>${sub ? `<span${isText(b) ? ' translate="no"' : ""}>${esc(sub)}</span>` : ""}</span>
      <span class="br-m">${bdot(b.belt)} ${B.get(b.belt).short} · ${CEFR[b.belt]}</span><span class="br-n">${b.n} ${isText(b) ? "gaps" : "questions"}</span><span class="br-go" aria-hidden="true">${ICON.arrow}</span></a>`;
  }
  function renderPractice() {
    const grp = Object.fromEntries(CFG.groups || []);
    const withBats = LESSONS.filter(l => batsOf(l.id).length), groups = [...new Set(withBats.map(l => l.group))];
    const used = TYPE_ORDER.filter(k => BATS.some(b => b.typeKey === k));
    view().innerHTML = `<div class="vhead"><h2>Practice</h2><p>Choose a topic, answer all the questions, then check: you get your score and an explanation for every answer.</p></div>
      <div class="pr-bar">
        <label class="pr-sel"><span>Topic</span><select id="plesson"><option value="all">All topics</option>${groups.map(g => `<optgroup label="${esc(grp[g] || g)}">${withBats.filter(l => l.group === g).map(l => `<option value="${l.id}">${esc(l.title)}</option>`).join("")}</optgroup>`).join("")}${BATS.some(b => b.lesson === "review") ? `<option value="review">${esc(REVIEW)}</option>` : ""}</select></label>
        ${used.length > 1 ? `<label class="pr-sel"><span>Type</span><select id="ptype"><option value="all">All types</option>${used.map(k => `<option value="${k}">${esc(EX.TYPE[k])}</option>`).join("")}</select></label>` : ""}
        ${BELTS.length > 1 ? `<div class="pr-lv"><span>Level</span><div class="seg" id="pbelt" role="group" aria-label="Level">${[["all", "All"], ...BELTS.map(l => [String(l), CEFR[l]])].map(([v, l]) => `<button type="button" data-v="${v}" class="${pf.belt === v ? "on" : ""}">${v !== "all" ? bdot(+v) : ""}${l}</button>`).join("")}</div></div>` : ""}
      </div>
      <div class="pr-count"><span id="pcount"></span><button type="button" class="pr-all" id="pall"></button></div>
      <div id="plist"></div>`;
    $("#plesson").value = pf.lesson; if ($("#ptype")) $("#ptype").value = pf.type;
    $("#plesson").addEventListener("change", e => { pf.lesson = e.target.value; drawPractice(); });
    if ($("#ptype")) $("#ptype").addEventListener("change", e => { pf.type = e.target.value; drawPractice(); });
    if ($("#pbelt")) $("#pbelt").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; pf.belt = b.dataset.v; $$("#pbelt button").forEach(x => x.classList.toggle("on", x === b)); drawPractice(); });
    $("#pall").addEventListener("click", () => { const ds = $$("#plist details"), open = !ds.every(d => d.open); ds.forEach(d => { d.open = open; }); allLabel(); });
    $("#plist").addEventListener("toggle", allLabel, true);
    drawPractice();
  }
  function allLabel() { const ds = $$("#plist details"); $("#pall").hidden = ds.length < 2; $("#pall").textContent = ds.every(d => d.open) ? "Close all" : "Open all"; }
  function drawPractice() {
    const list = ORDERED.filter(b => (pf.lesson === "all" || b.lesson === pf.lesson) && (pf.belt === "all" || b.belt === +pf.belt) && (pf.type === "all" || b.typeKey === pf.type));
    // topics in the order of the lessons, the mixed review last; inside a topic the batteries go by level
    const pos = id => { const i = LESSONS.findIndex(l => l.id === id); return i < 0 ? LESSONS.length : i; };
    const ids = [...new Set(list.map(b => b.lesson))].sort((a, b) => pos(a) - pos(b));
    // with every topic shown the groups start closed: the student opens the one the teacher names
    const open = ids.length <= 2 || pf.belt !== "all" || pf.type !== "all";
    $("#pcount").textContent = `${list.length} ${list.length === 1 ? "battery" : "batteries"}`;
    $("#plist").innerHTML = ids.map(id => {
      const bs = list.filter(b => b.lesson === id), les = lessonById[id], title = les ? les.title : REVIEW;
      const belts = [...new Set(bs.map(b => b.belt))].sort();
      return `<details class="pr-group" ${open ? "open" : ""}><summary><span class="pg-t">${esc(title)}</span><span class="pg-m">${belts.map(bdot).join("")}<span>${bs.length} ${bs.length === 1 ? "battery" : "batteries"}</span></span><span class="pg-c" aria-hidden="true">${ICON.chev}</span></summary>
        <div class="bat-rows">${bs.map(b => batRow(b, title)).join("")}</div></details>`;
    }).join("") || `<div class="card empty"><h3>No batteries with these settings</h3>Choose another topic, level or type.</div>`;
    allLabel();
  }

  /* ---------------- BATTERY ---------------- */
  function renderBattery(b) {
    cur = { b, checked: false };
    const les = lessonById[b.lesson];
    view().innerHTML = `<a class="back" href="${les ? "#l-" + les.id : "#practice"}">${ICON.back} ${les ? esc(les.title) : "Practice"}</a>
      <div class="bt-head"><div class="bt-chips">${beltChip(b.belt)}<span class="bt-type">${EX.TYPE[b.typeKey]}</span><span class="bt-n">${b.n} ${isText(b) ? "gaps" : "questions"}</span></div>
        <h2${isText(b) ? ' translate="no"' : ""}>${esc(b.title)}</h2><p class="bt-goal">${b.instr}</p></div>
      ${b.img ? `<figure class="bt-img card"><img src="${esc(b.img[0])}" alt="${esc(b.img[1])}"></figure>` : ""}<div id="btBody"></div><div class="bt-foot" id="btFoot"></div><div id="btResult" aria-live="polite"></div>`;
    ({ wf: buildWF, wftext: buildWFText, mc: buildMC, gap: buildGap, correct: buildCorrect, transform: buildTransform, rewrite: buildRewrite, build: buildRewrite, order: buildOrder, translate: buildTranslate, sort: buildSort, text: buildText, cloze: buildText, dialogue: buildText, halves: buildHalves })[b.type](b, $("#btBody"));
    drawFoot();
  }
  const nextBat = b => { const i = ORDERED.indexOf(b); return ORDERED.slice(i + 1).find(x => x.lesson === b.lesson); };
  function drawFoot() {
    const b = cur.b, nx = nextBat(b);
    $("#btFoot").innerHTML = cur.checked
      ? `<button class="btn ink" type="button" data-act="retry">${ICON.restart} Try again</button>${nx ? `<a class="btn primary" href="#b-${nx.id}">Next battery ${ICON.arrow}</a>` : ""}<a class="btn soft" href="#practice">Choose another battery</a>`
      : `<button class="btn ink lg" type="button" data-act="check">${ICON.check} Check answers</button>`;
  }
  const fb = (ok, answer, why) => `<div class="fbk ${ok ? "good" : "bad"}"><b>${ok ? "Correct." : "Not quite."}</b>${answer ? ` <span class="ans" translate="no">${answer}</span>` : ""}${why ? ` <span class="why" translate="no">${hl(why)}</span>` : ""}</div>`;
  function showResult(ok, n) {
    const pct = Math.round(ok / n * 100);
    if (cur) window.Dojo && window.Dojo.result && window.Dojo.result({ title: cur.b.title, type: EX.TYPE[cur.b.typeKey] || "", score: ok, total: n });
    $("#btResult").innerHTML = `<div class="card bt-result"><div class="score">${ok}<span> / ${n}</span></div><p><b>${pct >= 80 ? "Excellent work." : pct >= 60 ? "Good progress." : "Keep training."}</b> <span>Read the explanations under each answer, then try again or move on.</span></p>
      <div class="bar"><span style="width:${pct}%;background:${pct >= 80 ? "var(--ok)" : pct >= 60 ? "var(--kincha)" : "var(--shu)"}"></span></div>${cur && cur.b.test ? testGrade(ok, n) : ""}</div>`;
    $("#btResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  // final tests (test: true): score out of 100 and the mark out of 10 (pass mark 60/100 = 6); the mark is rounded to the nearest half
  function testGrade(ok, n) {
    const pts = Math.round(ok / n * 100), mark = Math.max(3, Math.round(pts / 5) / 2);
    return `<p class="test-grade"><span>Score: <b>${pts} / 100</b></span><span>Mark: <b>${String(mark).replace(".", ",")} / 10</b></span><span>${pts >= 60 ? "Pass" : "Below the pass mark (60 / 100)"}</span></p>`;
  }
  function incomplete() { if (cur.warned) return false; cur.warned = true; toast("Some answers are missing. Press Check answers again to check anyway."); return true; }
  const input = (attrs, size) => `<input type="text" ${attrs} size="${Math.min(size, 34)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`;
  const qn = i => `<span class="qn">${i + 1}</span>`;
  const fillGaps = (s, gaps) => { let k = 0; return esc(s).replace(/___( \([^)]*\))?/g, () => `<b>${esc(gaps[k++][0])}</b>`); };

  /* word formation (Cambridge Use of English, Part 3): the stem word in capitals is changed to fit the gap.
     wf items: [sentence with ___, STEM, [accepted answers], word class, explanation]
     wftext gaps: [[accepted answers], STEM, word class, explanation] */
  const stem = w => `<span class="wf-stem" translate="no">${esc(w)}</span>`;
  const wfNote = (cls, why) => `${cls ? `<span class="wf-cls">${esc(cls)}</span> ` : ""}${why ? hl(why) : ""}`;
  const also = acc => acc.length > 1 ? `<br><span class="why">Also accepted: ${acc.slice(1).map(esc).join(" / ")}</span>` : "";
  function buildWF(b, box) {
    box.innerHTML = `<ol class="qlist wf-list">${b.items.map(([s, w, acc], i) => `<li class="qi" data-q="${i}"><div class="wf-row"><p class="qs" translate="no">${qn(i)}${esc(s).replace("___", input(`aria-label="Answer ${i + 1}: form a word from ${esc(w)}"`, Math.max(10, Math.max(...acc.map(a => a.length)) + 3)))}</p>${stem(w)}</div><div class="fbx"></div></li>`).join("")}</ol>`;
    cur.check = () => {
      if ($$("input", box).some(x => !x.value.trim()) && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([s, w, acc, cls, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), x = $("input", li), good = accepts(acc, x.value); if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong");
        $(".fbx", li).innerHTML = `<div class="fbk ${good ? "good" : "bad"}"><b>${good ? "Correct." : "Not quite."}</b> <span class="ans" translate="no">${esc(s).replace("___", `<b>${esc(acc[0])}</b>`)} <span class="wf-from">${esc(w)} → ${esc(acc[0])}</span>${also(acc)}</span> <span class="why" translate="no">${wfNote(cls, why)}</span></div>`;
      });
      showResult(ok, b.items.length); return true;
    };
  }
  function buildWFText(b, box) {
    const sizeOf = n => Math.max(10, Math.max(...b.gaps[n - 1][0].map(a => a.length)) + 3);
    const fill = s => esc(s).replace(/\{(\d+)\}/g, (m, n) => `<span class="tg"><span class="gn">${n}</span>${input(`data-g="${n}" aria-label="Gap ${n}: form a word from ${esc(b.gaps[n - 1][1])}"`, sizeOf(+n))}${stem(b.gaps[n - 1][1])}</span>`);
    box.innerHTML = `<div class="card textbox wf-text" translate="no">${b.parts.map(([sp, line]) => sp === "#" ? (line === b.title ? "" : `<h4 class="dh">${esc(line)}</h4>`) : `<p class="pl">${fill(line)}</p>`).join("")}</div><ol class="gexp" id="gexp"></ol>`;
    cur.check = () => {
      if ($$("input", box).some(x => !x.value.trim()) && incomplete()) return false;
      let ok = 0;
      $("#gexp").innerHTML = b.gaps.map(([acc, w, cls, why], i) => {
        const x = $(`input[data-g="${i + 1}"]`, box), good = accepts(acc, x.value); if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong");
        return `<li><div class="fbk ${good ? "good" : "bad"}"><b>${good ? "Correct." : "Not quite."}</b> <span class="ans" translate="no">${i + 1} · ${esc(w)} → <b>${esc(acc.join(" / "))}</b></span> <span class="why" translate="no">${wfNote(cls, why)}</span></div></li>`;
      }).join("");
      showResult(ok, b.gaps.length); return true;
    };
  }

  function buildMC(b, box) {
    const orders = b.items.map(it => shuffle(it[1].map((_, j) => j)));
    box.innerHTML = `<ol class="qlist">${b.items.map(([s, opts], i) => `<li class="qi" data-q="${i}"><p class="qs" translate="no">${qn(i)}${hl(s).split("___").join('<span class="blank">…</span>')}</p>
      <div class="opts-row" translate="no">${orders[i].map((j, pos) => `<button type="button" class="ob" data-o="${j}"><span class="k">${"abcd"[pos]}</span>${esc(opts[j])}</button>`).join("")}</div><div class="fbx"></div></li>`).join("")}</ol>`;
    const sel = {};
    box.addEventListener("click", e => { const o = e.target.closest(".ob"); if (!o || cur.checked) return; const li = o.closest(".qi"); sel[li.dataset.q] = +o.dataset.o; $$(".ob", li).forEach(x => x.classList.toggle("on", x === o)); });
    cur.check = () => {
      if (Object.keys(sel).length < b.items.length && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([s, opts, ans, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".ob", li).forEach(x => { x.disabled = true; const o = +x.dataset.o; if (o === ans) x.classList.add("right"); else if (o === sel[i]) x.classList.add("wrong"); });
        const bits = String(opts[ans]).split(/\s*…\s*/);
        let k = 0; $(".fbx", li).innerHTML = fb(good, esc(plain(s)).replace(/___/g, () => `<b>${esc(bits[k++] || bits[0])}</b>`), why);
      });
      showResult(ok, b.items.length); return true;
    };
  }
  /* sorting: each item goes into one of the groups in b.cats; items are [word or expression, index of the group, explanation] */
  function buildSort(b, box) {
    box.innerHTML = `<ol class="qlist sort-list">${b.items.map(([w], i) => `<li class="qi" data-q="${i}"><p class="qs" translate="no">${qn(i)}<b>${esc(w)}</b></p>
      <div class="opts-row" translate="no">${b.cats.map((c, j) => `<button type="button" class="ob" data-o="${j}">${esc(c)}</button>`).join("")}</div><div class="fbx"></div></li>`).join("")}</ol>`;
    const sel = {};
    box.addEventListener("click", e => { const o = e.target.closest(".ob"); if (!o || cur.checked) return; const li = o.closest(".qi"); sel[li.dataset.q] = +o.dataset.o; $$(".ob", li).forEach(x => x.classList.toggle("on", x === o)); });
    cur.check = () => {
      if (Object.keys(sel).length < b.items.length && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([w, ans, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".ob", li).forEach(x => { x.disabled = true; const o = +x.dataset.o; if (o === ans) x.classList.add("right"); else if (o === sel[i]) x.classList.add("wrong"); });
        $(".fbx", li).innerHTML = fb(good, `${esc(w)} → <b>${esc(b.cats[ans])}</b>`, why);
      });
      showResult(ok, b.items.length); return true;
    };
  }
  function buildGap(b, box) {
    box.innerHTML = `<ol class="qlist">${b.items.map(([s, gaps], i) => { let k = 0; return `<li class="qi" data-q="${i}"><p class="qs" translate="no">${qn(i)}${esc(s).replace(/___/g, () => { const g = gaps[k]; return input(`data-g="${k++}" aria-label="Answer ${i + 1}"`, Math.max(6, Math.max(...g.map(a => a.length)) + 2)); })}</p><div class="fbx"></div></li>`; }).join("")}</ol>`;
    cur.check = () => {
      if ($$("input", box).some(x => !x.value.trim()) && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([s, gaps, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), ins = $$("input", li);
        const res = ins.map((x, k) => (b.exact ? acceptsExact : accepts)(gaps[k], x.value)); const good = res.every(Boolean); if (good) ok++;
        ins.forEach((x, k) => { x.disabled = true; x.classList.add(res[k] ? "right" : "wrong"); });
        const also = gaps.some(g => g.length > 1) ? `<br><span class="why">Also accepted: ${gaps.filter(g => g.length > 1).map(g => g.slice(1).map(esc).join(" / ")).join(" · ")}</span>` : "";
        $(".fbx", li).innerHTML = fb(good, fillGaps(s, gaps) + also, why);
      });
      showResult(ok, b.items.length); return true;
    };
  }
  function buildCorrect(b, box) {
    box.innerHTML = `<ol class="qlist">${b.items.map(([s], i) => `<li class="qi" data-q="${i}"><p class="qs wrongs" translate="no">${qn(i)}${esc(s)}</p><div class="row-in">${input(`class="sent" data-q="${i}" aria-label="Correct sentence ${i + 1}" placeholder="Write the correct sentence"`, 40)}</div><div class="fbx"></div></li>`).join("")}</ol>`;
    $$("input.sent", box).forEach(x => x.addEventListener("focus", () => { if (!x.value && !cur.checked) x.value = b.items[+x.dataset.q][0]; }, { once: true }));
    cur.check = () => {
      if ($$("input", box).some(x => !x.value.trim() || x.value === b.items[+x.dataset.q][0]) && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([s, acc, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), x = $("input", li), good = window.Dojo.transOk ? window.Dojo.transOk(acc, x.value, sameSentence) : sameSentence(acc, x.value); if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong");
        $(".fbx", li).innerHTML = fb(good, esc(acc[0]), why);
      });
      showResult(ok, b.items.length); return true;
    };
  }
  function buildTransform(b, box) {
    box.innerHTML = `<ol class="qlist">${b.items.map(([first, key, start, end, acc], i) => `<li class="qi" data-q="${i}"><p class="qs" translate="no">${qn(i)}${esc(first)}</p>${key ? `<p class="tkey" translate="no">${esc(key)}</p>` : ""}
      <p class="t2" translate="no">${esc(start)} ${input(`data-q="${i}" aria-label="Answer ${i + 1}"`, Math.max(14, Math.max(...acc.map(a => a.length)) + 2))} ${esc(end)}</p><div class="fbx"></div></li>`).join("")}</ol>`;
    cur.check = () => {
      if ($$("input", box).some(x => !x.value.trim()) && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([first, key, start, end, acc, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), x = $("input", li);
        // the key word must be used (contractions are expanded: NEEDN'T = need not, CAN = can / cannot)
        // words of the second sentence typed again in the gap ("cannot ski" before "ski.") are not counted as a mistake
        const given = inGap(x.value, start, end);
        const keyOk = keyKept(key, given);
        const good = accepts(acc, given) && keyOk; if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong");
        $(".fbx", li).innerHTML = fb(good, `${esc(start)} <b>${esc(acc[0])}</b> ${esc(end)}`, why);
      });
      showResult(ok, b.items.length); return true;
    };
  }
  // rewrite the whole sentence (e.g. from active to passive); a cue may say how to start
  function buildRewrite(b, box) {
    box.innerHTML = `<ol class="qlist">${b.items.map(([s, acc, why, cue], i) => `<li class="qi" data-q="${i}"><p class="qs" translate="no">${qn(i)}${esc(s)}</p><div class="row-in">${input(`class="sent" data-q="${i}" aria-label="Sentence ${i + 1}" placeholder="${cue ? esc(cue) + " …" : "Write the new sentence"}"`, 40)}</div><div class="fbx"></div></li>`).join("")}</ol>`;
    $$("input.sent", box).forEach(x => x.addEventListener("focus", () => { const cue = b.items[+x.dataset.q][3]; if (cue && !x.value && !cur.checked) x.value = cue + " "; }, { once: true }));
    cur.check = () => {
      if ($$("input", box).some(x => { const cue = b.items[+x.dataset.q][3]; return !x.value.trim() || (cue && x.value.trim() === cue); }) && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([s, acc, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), x = $("input", li), good = window.Dojo.transOk ? window.Dojo.transOk(acc, x.value, sameSentence) : sameSentence(acc, x.value); if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong");
        $(".fbx", li).innerHTML = fb(good, esc(acc[0]) + (acc.length > 1 ? `<br><span class="why">Also accepted: ${acc.slice(1).map(esc).join(" · ")}</span>` : ""), why);
      });
      showResult(ok, b.items.length); return true;
    };
  }
  /* sentence building: order items are [words separated by " / ", [accepted sentences], explanation].
     The words are shown as buttons: a click adds the word to the answer; the answer can also be typed. */
  function buildOrder(b, box) {
    const words = s => s.split(/\s*\/\s*/);
    box.innerHTML = `<ol class="qlist">${b.items.map(([s], i) => `<li class="qi" data-q="${i}"><div class="ord-words" translate="no">${qn(i)}${words(s).map((w, j) => `<button type="button" class="ow" data-w="${j}">${esc(w)}</button>`).join("")}<button type="button" class="ow-reset" aria-label="Start again">${ICON.restart}</button></div>
      <div class="row-in">${input(`class="sent" data-q="${i}" aria-label="Sentence ${i + 1}" placeholder="Click the words or type the sentence"`, 40)}</div><div class="fbx"></div></li>`).join("")}</ol>`;
    box.addEventListener("click", e => {
      if (cur.checked) return;
      const li = e.target.closest(".qi"); if (!li) return;
      const x = $("input", li), w = e.target.closest(".ow");
      if (w && !w.disabled) { x.value = (x.value.trim() + " " + w.textContent).trim(); w.disabled = true; }
      if (e.target.closest(".ow-reset")) { x.value = ""; $$(".ow", li).forEach(o => { o.disabled = false; }); x.focus(); }
    });
    cur.check = () => {
      if ($$("input", box).some(x => !x.value.trim()) && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([s, acc, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), x = $("input", li), good = window.Dojo.transOk ? window.Dojo.transOk(acc, x.value, sameSentence) : sameSentence(acc, x.value); if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong"); $$("button", li).forEach(o => { o.disabled = true; });
        $(".fbx", li).innerHTML = fb(good, esc(acc[0]) + (acc.length > 1 ? `<br><span class="why">Also accepted: ${acc.slice(1).map(esc).join(" · ")}</span>` : ""), why);
      });
      showResult(ok, b.items.length); return true;
    };
  }
  /* translation into English: translate items are [Italian sentence, hint or "", [accepted English sentences], model answer, explanation]
     (the same shape as the translations of Dependent Prepositions, so the PDF Worksheet Builder reads both) */
  function buildTranslate(b, box) {
    box.innerHTML = `<ol class="qlist">${b.items.map(([it, hint], i) => `<li class="qi" data-q="${i}"><p class="qs" lang="it" translate="no">${qn(i)}${esc(it)}${hint ? ` <span class="tr-hint">(${esc(hint)})</span>` : ""}</p><div class="row-in">${input(`class="sent" data-q="${i}" aria-label="Translation ${i + 1}" placeholder="Write the sentence in English"`, 40)}</div><div class="fbx"></div></li>`).join("")}</ol>`;
    cur.check = () => {
      if ($$("input", box).some(x => !x.value.trim()) && incomplete()) return false;
      let ok = 0;
      b.items.forEach(([it, hint, acc, model, why], i) => {
        const li = $(`.qi[data-q="${i}"]`, box), x = $("input", li), good = window.Dojo.transOk ? window.Dojo.transOk(acc, x.value, sameSentence) : sameSentence(acc, x.value); if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong");
        const others = acc.filter(a => a !== model);
        $(".fbx", li).innerHTML = fb(good, esc(model) + (others.length ? `<br><span class="why">Also accepted: ${others.map(esc).join(" · ")}</span>` : ""), why);
      });
      showResult(ok, b.items.length); return true;
    };
  }
  // a "#" heading that only repeats the battery title (already shown above the text) is not printed again
  function buildText(b, box) {
    const sizeOf = n => Math.max(6, Math.max(...b.gaps[n - 1][0].map(a => a.length)) + 2);
    const fill = s => esc(s).replace(/\{(\d+)\}/g, (m, n) => `<span class="tg"><span class="gn">${n}</span>${input(`data-g="${n}" aria-label="Gap ${n}"`, sizeOf(+n))}</span>`);
    box.innerHTML = `<div class="card textbox" translate="no">${b.parts.map(([sp, line]) => sp === "#" ? (line === b.title ? "" : `<h4 class="dh">${esc(line)}</h4>`) : sp ? `<p class="dl"><b>${esc(sp)}:</b> ${fill(line)}</p>` : `<p class="pl">${fill(line)}</p>`).join("")}</div><ol class="gexp" id="gexp"></ol>`;
    cur.check = () => {
      if ($$("input", box).some(x => !x.value.trim()) && incomplete()) return false;
      let ok = 0;
      $("#gexp").innerHTML = b.gaps.map(([acc, why], i) => {
        const x = $(`input[data-g="${i + 1}"]`, box), good = accepts(acc, x.value); if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong");
        return `<li>${fb(good, `${i + 1} · <b>${esc(acc.join(" / "))}</b>`, why)}</li>`;
      }).join("");
      showResult(ok, b.gaps.length); return true;
    };
  }
  function buildHalves(b, box) {
    const L = b.right.map((_, i) => "abcdefghijklmnop"[i]);
    box.innerHTML = `<div class="halves">
      <ol class="hl-left">${b.left.map((s, i) => `<li class="qi" data-q="${i}"><p class="qs" translate="no">${qn(i)}${esc(s)} …</p>
        <label class="sr-only" for="h${i}">Ending for ${i + 1}</label><select id="h${i}" data-q="${i}"><option value="">…</option>${L.map(l => `<option value="${l}">${l}</option>`).join("")}</select><div class="fbx"></div></li>`).join("")}</ol>
      <ul class="hl-right card" translate="no">${b.right.map((r, i) => `<li><span class="k">${L[i]}</span>${esc(r)}</li>`).join("")}</ul></div>`;
    cur.check = () => {
      if ($$("select", box).some(x => !x.value) && incomplete()) return false;
      let ok = 0;
      b.left.forEach((s, i) => {
        const li = $(`.qi[data-q="${i}"]`, box), x = $("select", li), good = x.value === b.answers[i]; if (good) ok++;
        x.disabled = true; x.classList.add(good ? "right" : "wrong");
        $(".fbx", li).innerHTML = fb(good, `${esc(s)} <b>${esc(b.right[L.indexOf(b.answers[i])])}</b>`, b.why ? b.why[i] : "");
      });
      showResult(ok, b.left.length); return true;
    };
  }

  /* ---------------- events ---------------- */
  view().addEventListener("click", e => {
    const a = e.target.closest("[data-act]"); if (!a || !cur) return;
    if (a.dataset.act === "check") { if (cur.check()) { cur.checked = true; drawFoot(); } }
    else if (a.dataset.act === "retry") { renderBattery(cur.b); window.Dojo.toView(true); }
  });
  view().addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("#btBody input") && !cur?.checked) { e.preventDefault(); const ins = $$("#btBody input:not([disabled])"); const i = ins.indexOf(e.target); if (ins[i + 1]) ins[i + 1].focus(); } });

  route();
  window.__grammar = { variants, accepts, acceptsExact, sameSentence, keyUsed, keyKept, BATS, LESSONS, ORDERED }; // used by automated tests
})();
