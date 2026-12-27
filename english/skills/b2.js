/* =====================================================================
   Skill Development — B2 First: complete preparation (addresses that start with #b2)
     #b2                    the six areas, the exam at a glance
     #b2-mocks              complete mock examinations         #b2-m4  one examination   #b2-m4-rue | -w | -l | -s  one paper
     #b2-reading, -use, -writing, -listening, -speaking        practice by part, in three stages
     #b2-s-<set>-<1…4>      one part of a Speaking set (A2 Key: #a2-s-<set>-<1|2>, data/a2-speaking.js; B1 Preliminary: #b1-s-<set>-<1…4>, data/b1-speaking.js; C1 Advanced: #c1-s-…, data/c1-speaking.js)
     #a2-mocks, #b1-mocks, #c1-mocks      the mock examinations of the other levels   #b1-m2  one examination   #b1-m2-r  one paper
   Content: data/b2-exam.js (stages, mock examinations), data/b2-speaking.js, data/b2-guides.js; data/exam-mocks.js (A2, B1, C1).
   The tasks themselves are those of app.js: here they are mounted together as a paper, with a timer and marks.
   Nothing is saved: results stay on the page until it is closed.
   ===================================================================== */
(function () {
  "use strict";
  const ALL = window.Skills.mocks || {}, X = window.Skills.b2, { stages, mocks, guides, speaking } = X;
  const STAGE = { 1: "Foundation", 2: "Intermediate", 3: "Advanced" };
  const PAPERS = [
    ["rue", "Reading and Use of English", "7 parts · 52 questions", 75, "75 minutes"],
    ["w", "Writing", "2 parts · 140–190 words each", 80, "80 minutes"],
    ["l", "Listening", "4 parts · 30 questions", 40, "about 40 minutes"],
    ["s", "Speaking", "4 parts", 14, "about 14 minutes"]
  ];
  const CRITERIA = {
    w: [["Content", "Is everything in the task covered, and would the reader learn all they need?"], ["Communicative Achievement", "Are the format, register and tone right for this reader?"],
      ["Organisation", "Is it easy to follow, with clear paragraphs and varied links between ideas?"], ["Language", "Is there a range of vocabulary and structures, used accurately enough to be clear?"]],
    s: [["Grammar and Vocabulary", "Did you use some complex structures and precise words, mostly correctly?"], ["Discourse Management", "Were your answers long enough, relevant and well connected?"],
      ["Pronunciation", "Is the recording easy to understand, with clear stress and sounds?"], ["Interactive Communication", "Did you start and answer, react to your partner and move towards a decision?"]]
  };
  /* The four examinations. parts: the parts of each paper with questions (w6 and w7 of A2 are texts inside the Reading and Writing paper);
     size: questions; worth: marks for each question (1 in the other parts); words: limits of the texts; read: how the marks of the first paper are grouped */
  const LIS = n => [`There are ${n} parts and you hear everything twice.`, "Use the pauses before each recording to read the questions.", "One mark for each correct answer. You can use headphones."];
  const EX = {
    b2: { id: "b2", name: "B2 First", level: 4, mocks, papers: PAPERS, crit: CRITERIA, words: { w: [140, 190] }, notes: {},
      parts: { rue: ["u1", "u2", "u3", "u4", "u5", "u6", "u7"], l: ["l1", "l2", "l3", "l4"] },
      size: { u1: 8, u2: 8, u3: 8, u4: 6, u5: 6, u6: 6, u7: 10, l1: 8, l2: 10, l3: 5, l4: 7 }, worth: { u4: 2, u5: 2, u6: 2 },
      read: { rue: [["Reading", ["u1", "u5", "u6", "u7"]], ["Use of English", ["u2", "u3", "u4"]]] },
      intro: "Each examination has the four papers of B2 First. You can sit them in one session or one at a time.",
      cover: {
        rue: ["You have 75 minutes for the seven parts, in the order you prefer.", "Parts 1, 2, 3 and 7: one mark for each correct answer. Part 4: up to two marks. Parts 5 and 6: two marks.", "Spelling must be correct in Parts 2, 3 and 4."],
        w: ["You have 80 minutes for two texts of 140–190 words each.", "Part 1 is compulsory. In Part 2, choose one of the three tasks.", "The two parts carry equal marks."],
        l: LIS("four"),
        s: ["You need about 14 minutes. The best way is with a partner; alone, you can record yourself.", "Part 2: each candidate speaks for one minute about two photographs.", "Part 3: two minutes of discussion, then one minute to decide."] } },
    a2: { id: "a2", name: "A2 Key", level: 2, mocks: ALL.a2 || [], words: { w6: [25], w7: [35] }, notes: {},
      papers: [["rw", "Reading and Writing", "7 parts · 32 questions", 60, "60 minutes"], ["l", "Listening", "5 parts · 25 questions", 30, "about 30 minutes"], ["s", "Speaking", "2 parts", 10, "about 10 minutes"]],
      crit: { w: [CRITERIA.w[0], ["Organisation", "Are the ideas in a clear order, with simple links such as and, but and because?"], ["Language", "Are the words and the grammar clear enough to understand, even with some mistakes?"]],
        s: [["Grammar and Vocabulary", "Did you use simple sentences and everyday words correctly most of the time?"], CRITERIA.s[2], ["Interactive Communication", "Did you answer without long pauses, ask your partner questions and react?"]] },
      parts: { rw: ["r1", "r2", "r3", "r4", "r5", "w6", "w7"], l: ["l1", "l2", "l3", "l4", "l5"] },
      size: { r1: 6, r2: 7, r3: 5, r4: 6, r5: 6, w6: 1, w7: 1, l1: 5, l2: 5, l3: 5, l4: 5, l5: 5 }, worth: {}, read: { rw: [["Reading", ["r1", "r2", "r3", "r4", "r5"]]] },
      intro: "Each examination has the three papers of A2 Key. You can sit them in one session or one at a time.",
      cover: {
        rw: ["You have 60 minutes for the seven parts, in the order you prefer.", "Parts 1 to 5: one mark for each correct answer. Parts 6 and 7: up to 15 marks for each text.", "Write at least 25 words in Part 6 and at least 35 words in Part 7."],
        l: LIS("five"),
        s: ["You need about 10 minutes. The best way is with a partner; alone, you can record yourself.", "Part 1: give full answers, not only one word.", "Part 2: talk about all the pictures and ask your partner questions."] } },
    b1: { id: "b1", name: "B1 Preliminary", level: 3, mocks: ALL.b1 || [], words: { w: [80, 130] }, notes: { w: "Your text is far from 100 words: too short may leave out content, too long may lose the reader." },
      papers: [["r", "Reading", "6 parts · 32 questions", 45, "45 minutes"], ["w", "Writing", "2 parts · about 100 words each", 45, "45 minutes"], ["l", "Listening", "4 parts · 25 questions", 30, "about 30 minutes"], ["s", "Speaking", "4 parts", 12, "about 12 minutes"]],
      crit: { w: CRITERIA.w, s: [["Grammar and Vocabulary", "Did you use a range of everyday words and simple structures, and try some complex ones?"], CRITERIA.s[1], CRITERIA.s[2], ["Interactive Communication", "Did you start and answer, react to your partner and talk about all the ideas before deciding?"]] },
      parts: { r: ["r1", "r2", "r3", "r4", "r5", "r6"], l: ["l1", "l2", "l3", "l4"] },
      size: { r1: 5, r2: 5, r3: 5, r4: 5, r5: 6, r6: 6, l1: 7, l2: 6, l3: 6, l4: 6 }, worth: {}, read: {},
      intro: "Each examination has the four papers of B1 Preliminary. You can sit them in one session or one at a time.",
      cover: {
        r: ["You have 45 minutes for the six parts, in the order you prefer.", "One mark for each correct answer.", "Spelling must be correct in Part 6."],
        w: ["You have 45 minutes for two texts of about 100 words each.", "Part 1 is compulsory: answer the email using all the notes. In Part 2, choose the article or the story.", "The two parts carry equal marks."],
        l: LIS("four"),
        s: ["You need about 12 minutes. The best way is with a partner; alone, you can record yourself.", "Part 2: each candidate describes one photograph for about a minute.", "Part 3: talk about all the ideas before you choose the best one."] } },
    c1: { id: "c1", name: "C1 Advanced", level: 5, mocks: ALL.c1 || [], words: { w: [220, 260] }, notes: {},
      papers: [["rue", "Reading and Use of English", "8 parts · 56 questions", 90, "90 minutes"], ["w", "Writing", "2 parts · 220–260 words each", 90, "90 minutes"], ["l", "Listening", "4 parts · 30 questions", 40, "about 40 minutes"], ["s", "Speaking", "4 parts", 15, "about 15 minutes"]],
      crit: { w: CRITERIA.w, s: [["Grammatical Resource", "Did you use a wide range of structures, simple and complex, with good control?"], ["Lexical Resource", "Did you find precise words, also for abstract or unfamiliar topics?"], CRITERIA.s[1], CRITERIA.s[2], ["Interactive Communication", "Did you link your ideas to your partner’s, add something new and move towards a decision?"]] },
      parts: { rue: ["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8"], l: ["l1", "l2", "l3", "l4"] },
      size: { u1: 8, u2: 8, u3: 8, u4: 6, u5: 6, u6: 4, u7: 6, u8: 10, l1: 6, l2: 8, l3: 6, l4: 10 }, worth: { u4: 2, u5: 2, u6: 2, u7: 2 },
      read: { rue: [["Reading", ["u1", "u5", "u6", "u7", "u8"]], ["Use of English", ["u2", "u3", "u4"]]] },
      intro: "Each examination has the four papers of C1 Advanced. You can sit them in one session or one at a time.",
      cover: {
        rue: ["You have 90 minutes for the eight parts, in the order you prefer.", "Parts 1, 2, 3 and 8: one mark for each correct answer. Part 4: up to two marks. Parts 5, 6 and 7: two marks.", "Spelling must be correct in Parts 2, 3 and 4."],
        w: ["You have 90 minutes for two texts of 220–260 words each.", "Part 1 is compulsory. In Part 2, choose one of the three tasks.", "The two parts carry equal marks."],
        l: LIS("four"),
        s: ["You need about 15 minutes. The best way is with a partner; alone, you can record yourself.", "Part 2: choose two of your three photographs, compare them and answer both questions.", "Part 3: two minutes of discussion, then one minute to decide."] } }
  };
  let E = EX.b2;                // the examination on the page
  const PAPER_ICON = { rue: "reading", rw: "reading", r: "reading", w: "writing", l: "listening", s: "speaking" };
  const results = {};           // "b2-4-rue" → {marks, total, parts, w: the texts inside a paper}
  let A = null, V = null, run = null, media = null;
  const $ = (s, r = V) => r.querySelector(s), $$ = (s, r = V) => [...r.querySelectorAll(s)];
  const no = t => `<span translate="no">${A.esc(t)}</span>`;
  const part = p => A.EXAMS.find(x => x.id === E.id).parts.find(q => q[0] === p);
  const shortPart = p => part(p)[1].replace(/^(Reading and Use of English|Reading and Writing|Reading|Writing|Listening) /, "");
  const back = (href, label) => `<a class="back" href="${href}">${A.ICON.back} ${label}</a>`;
  const clock = s => `${s < 0 ? "+" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;
  const pct = (a, b) => Math.round(a / b * 100);
  // the examination that uses a task (shown in the practice lists, so that a teacher can keep an exam unseen)
  const examOf = {}; mocks.forEach(m => [...Object.values(m.parts), m.w1, ...m.w2, "s:" + m.s].forEach(id => { examOf[id] = m.n; }));
  ["a2", "b1", "c1"].forEach(x => EX[x].mocks.forEach(m => [...Object.values(m.parts), m.w1, ...(m.w2 || []), `${x}:${m.s}`].forEach(id => { if (id) examOf[id] = m.n; })));
  const tag = id => examOf[id] ? `<span class="sk-exam">Mock ${examOf[id]}</span>` : "";
  const stageOf = t => t.stage || stages[t.id] || 2;

  /* ---------- the six areas ---------- */
  const AREAS = [
    ["mocks", "Complete Mock Examinations", "Whole papers in exam conditions: timer, marks for every part and review of your mistakes.", "exam"],
    ["reading", "Reading Practice", "Parts 5, 6 and 7: multiple choice, gapped text and multiple matching.", "reading", ["u5", "u6", "u7"]],
    ["use", "Use of English Practice", "Parts 1 to 4: multiple-choice cloze, open cloze, word formation and key word transformations.", "use", ["u1", "u2", "u3", "u4"]],
    ["writing", "Writing Practice", "The Part 1 essay and all the Part 2 text types, with model answers and a writing guide.", "writing", ["w1", "w2"]],
    ["listening", "Listening Practice", "The four parts of the paper, with recordings, answers and transcripts.", "listening", ["l1", "l2", "l3", "l4"]],
    ["speaking", "Speaking Practice", "The four parts of the interview, with the real timing, alone or with a partner.", "speaking"]
  ];
  const tasksIn = p => A.TASKS.filter(t => t.exam === "b2" && t.part === p);
  function hub() {
    V.innerHTML = `${back("#exams", "Cambridge Exams")}
      <div class="vhead"><div class="tk-chips">${A.chip(4)}</div><h2>B2 First: complete preparation</h2><p>Practise one part at a time, then sit complete examinations. All the material is original and follows the current format of the exam.</p></div>
      ${window.Dojo.list(AREAS.map(([k, name, desc, icon, ps]) => window.Dojo.row({ href: `#b2-${k}`, badge: A.ICON[icon], title: name, sub: desc,
        meta: k === "mocks" ? `${mocks.length} exams` : k === "speaking" ? `${speaking.length * 4} tasks` : `${ps.reduce((n, p) => n + tasksIn(p).length, 0)} tasks` })))}
      <h3 class="idx-h">The exam at a glance</h3>
      <div class="b2-table"><table><thead><tr><th>Paper</th><th>Contents</th><th>Time</th><th>Marks</th></tr></thead><tbody>
        ${PAPERS.map(([k, n, c, , t]) => `<tr><th>${n}</th><td>${c}</td><td>${t}</td><td>${{ rue: "70", w: "40", l: "30", s: "–" }[k]}</td></tr>`).join("")}</tbody></table></div>
      <div class="card sk-note"><h3>How to use this section</h3><ul>
        <li>Start each part with the Foundation tasks, then move to Intermediate and Advanced.</li>
        <li>Read the strategy of a part before your first task.</li>
        <li>Every task of an examination can also be done on its own. The label Mock shows which examination it comes from: leave those tasks out if you want to sit that examination without having seen its texts.</li>
        <li>The marks on this site are a guide for your study, not official Cambridge scores.</li></ul></div>`;
  }

  /* ---------- practice by part ---------- */
  let stage = "all";
  const strategy = p => guides.parts[p] ? `<details class="b2-guide"><summary>Strategy for this part</summary><ul translate="no">${guides.parts[p].map(x => `<li>${A.esc(x)}</li>`).join("")}</ul></details>` : "";
  const toolkit = list => `<div class="b2-kit">${list.map(([t, rows]) => `<details class="b2-guide"><summary translate="no">${A.esc(t)}</summary><div translate="no">${rows.map(r =>
    typeof r === "string" ? `<p>${A.esc(r)}</p>` : r.length === 3 ? `<p class="kt-fix"><s>${A.esc(r[0])}</s> <b>${A.esc(r[1])}</b><span>${A.esc(r[2])}</span></p>` : `<h4>${A.esc(r[0])}</h4><ul>${r[1].map(x => `<li>${A.esc(x)}</li>`).join("")}</ul>`).join("")}</div></details>`).join("")}</div>`;
  const stageBar = () => `<div class="seg lv-filter" id="b2Stage" role="group" aria-label="Stage">${[["all", "All stages"], ["1", STAGE[1]], ["2", STAGE[2]], ["3", STAGE[3]]].map(([v, l]) => `<button type="button" data-stage="${v}" class="${stage === v ? "on" : ""}" aria-pressed="${stage === v}">${l}</button>`).join("")}</div>`;
  const inStage = s => stage === "all" || +stage === s;
  function practice(area) {
    const [k, name, desc, , ps] = area;
    const body = k === "speaking" ? [1, 2, 3, 4].map(n => {
      const ss = speaking.filter(s => inStage(s.stage)).sort((a, b) => a.stage - b.stage);
      return `<h3 class="idx-h">${`Part ${n}`} · ${SPEAK[n][0]}</h3><p class="b2-desc">${SPEAK[n][2]}</p>${strategy("s" + n)}
        ${ss.length ? window.Dojo.list(ss.map(s => window.Dojo.row({ href: `#b2-s-${s.id}-${n}`, title: A.esc(speakTitle(s, n)), notr: true, sub: STAGE[s.stage], meta: `${tag("s:" + s.id)}${A.ICON.clock}${SPEAK[n][1]} min` }))) : none}`;
    }).join("") : ps.map(p => {
      const ts = tasksIn(p).filter(t => inStage(stageOf(t))).sort((a, b) => stageOf(a) - stageOf(b));
      return `<h3 class="idx-h">${shortPart(p)} · ${part(p)[2]}</h3><p class="b2-desc">${part(p)[3]}</p>${strategy(p)}
        ${ts.length ? window.Dojo.list(ts.map(t => window.Dojo.row({ href: `#t-${t.id}`, title: A.esc(t.title), notr: true, sub: `${STAGE[stageOf(t)]} · ${p === "w2" ? A.typeLabel(t) + " · " : ""}${A.esc(t.topic)}`, meta: `${tag(t.id)}${A.ICON.clock}${t.time} min` }))) : none}`;
    }).join("");
    V.innerHTML = `${back("#b2", "B2 First: complete preparation")}<div class="vhead"><h2>${name}</h2><p>${desc}</p></div>
      ${k === "writing" ? `<h3 class="idx-h">Writing guide</h3>${toolkit(guides.writing)}` : k === "speaking" ? `<h3 class="idx-h">Useful language and strategies</h3>${toolkit(guides.speaking)}` : ""}
      ${stageBar()}${body}`;
    $("#b2Stage").onclick = e => { const b = e.target.closest("[data-stage]"); if (!b) return; stage = b.dataset.stage; const y = scrollY; practice(area); scrollTo(0, y); };
  }
  const none = `<div class="card empty"><h3>No tasks at this stage yet</h3></div>`;

  /* ---------- mock examinations ---------- */
  const done = m => E.papers.filter(p => results[`${E.id}-${m.n}-${p[0]}`]).length;
  function mockList() {
    const n = E.papers.length;
    V.innerHTML = `${E.id === "b2" ? back("#b2", "B2 First: complete preparation") : back("#exams", "Cambridge Exams")}<div class="vhead">${E.id === "b2" ? "" : `<div class="tk-chips">${A.chip(E.level)}<span class="tk-type">${E.name}</span></div>`}<h2>Complete Mock Examinations</h2><p>${E.intro}</p></div>
      ${window.Dojo.list(E.mocks.map(m => window.Dojo.row({ href: `#${E.id}-m${m.n}`, badge: m.n, color: A.B.get(E.level).color, title: `Mock Examination ${m.n}`, sub: no(m.topics), meta: done(m) ? `${done(m)} of ${n} papers done` : `${n} papers` })))}
      <div class="card sk-note"><h3>How it works</h3><ul>
        <li>The timer starts when you press Start. You can move freely between the parts of a paper.</li>
        <li>Answers, explanations and transcripts appear only when you finish the paper.</li>
        <li>${E.id === "b2" ? "In Writing and Speaking you assess yourself with the four official criteria." : "In Writing and Speaking you assess yourself with the official criteria."}</li>
        ${E.id === "b2" ? "" : "<li>Every task of an examination is also in the practice lists of its part, with the label Mock: leave those tasks out if you want to sit the examination without having seen its texts.</li>"}
        <li>Results are not saved: write them down before you close the page.</li></ul></div>`;
  }
  function mockPage(m) {
    const R = k => results[`${E.id}-${m.n}-${k}`];
    const sum = (r, ps, i) => ps.reduce((n, p) => n + r.parts[p][i], 0);
    const lines = [];
    // the handbooks count some parts of the first paper as Reading and the others as Use of English
    E.papers.forEach(([k, name]) => { const r = R(k); if (!r) return;
      if (E.read[k]) E.read[k].forEach(([n, ps]) => lines.push([n, sum(r, ps, 0), sum(r, ps, 1)]));
      else lines.push([{ w: "Writing (your own assessment)", s: "Speaking (your own assessment)" }[k] || name, r.marks, r.total]);
      if (r.w) lines.push(["Writing (your own assessment)", r.w.marks, r.w.total]); });
    V.innerHTML = `${back(`#${E.id}-mocks`, "Complete Mock Examinations")}<div class="vhead"><div class="tk-chips">${A.chip(E.level)}${E.id === "b2" ? "" : `<span class="tk-type">${E.name}</span>`}</div><h2>Mock Examination ${m.n}</h2><p translate="no">${A.esc(m.topics)}</p></div>
      ${window.Dojo.list(E.papers.map(([k, n, c, , t]) => window.Dojo.row({ href: `#${E.id}-m${m.n}-${k}`, badge: R(k) ? A.ICON.check : A.ICON[PAPER_ICON[k]], title: n, sub: c, meta: R(k) ? `${R(k).marks + (R(k).w ? R(k).w.marks : 0)} / ${R(k).total + (R(k).w ? R(k).w.total : 0)}` : `${A.ICON.clock}${t}` })))}
      ${lines.length ? `<h3 class="idx-h">Your results</h3>${table(lines)}<p class="b2-desc">${E.level > 3 ? "In the real exam the four skills and Use of English have the same weight. These marks are a guide for your study, not an official Cambridge score." : "In the real exam the four skills have the same weight. These marks are a guide for your study, not an official Cambridge score."}</p>` : ""}`;
  }
  const table = rows => `<div class="b2-table"><table><thead><tr><th></th><th>Marks</th><th></th></tr></thead><tbody>${rows.map(([n, a, b]) => `<tr><th>${n}</th><td>${a} / ${b}</td><td class="b2-bar"><span class="bar"><span style="width:${pct(a, b)}%;background:var(--app)"></span></span> ${pct(a, b)}%</td></tr>`).join("")}</tbody></table></div>`;

  /* ---------- a paper ---------- */
  function paper(m, k) {
    const P = E.papers.find(p => p[0] === k), here = `${E.id}-m${m.n}-${k}`;
    V.innerHTML = `${back(`#${E.id}-m${m.n}`, E.id === "b2" ? `Mock Examination ${m.n}` : `${E.name} · Mock Examination ${m.n}`)}<div class="vhead"><h2>${P[1]}</h2><p>${P[2]} · ${P[4]}</p></div>
      <div class="card b2-cover"><h3>Before you start</h3><ul>${E.cover[k].map(x => `<li>${x}</li>`).join("")}</ul><button class="btn ink lg" type="button" id="b2Go">Start</button></div>`;
    $("#b2Go").onclick = () => {
      run = { m, k, P, hash: here, left: P[3] * 60, on: true, ctx: {} };
      (E.parts[k] ? objective : k === "w" ? writing : speakingPaper)();
      run.tick = setInterval(() => {
        if (!run || !run.on) return;
        run.left--; const c = $("#b2Clock"); if (!c) return;
        c.textContent = clock(run.left); c.classList.toggle("over", run.left < 0);
        if (run.left === 0) A.toast("Time is up. Finish the paper, or go on without the clock.");
      }, 1000);
      window.Dojo.toView();
    };
  }
  const bar = names => `<div class="b2-run q-card"><div class="b2-top"><span class="b2-clock">${A.ICON.clock}<span id="b2Clock" role="timer">${clock(run.left)}</span></span><span id="b2Count"></span><button class="btn ink sm" type="button" id="b2End">Finish the paper</button></div>
      <div class="seg b2-nav" role="group" aria-label="Parts">${names.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join("")}</div></div>`;
  function show(i) {
    run.i = i; $$("audio").forEach(a => a.pause());
    $$(".b2-part").forEach((b, j) => { b.hidden = j !== i; });
    $$(".b2-nav button").forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-pressed", j === i); });
    if (run.list && run.list[i].c) A.focus(run.list[i].c);
  }
  const nav = n => { $(".b2-nav").onclick = e => { const b = e.target.closest("[data-i]"); if (!b) return; show(+b.dataset.i); const s = $("#b2Sum"); if (s.getBoundingClientRect().bottom < 0) s.scrollIntoView({ block: "end", behavior: "instant" }); };
    V.querySelectorAll("[data-go]").forEach(b => { b.onclick = () => { show(+b.dataset.go); window.Dojo.toView(); }; }); };
  const steps = (i, n) => `<div class="b2-steps">${i ? `<button class="btn soft" type="button" data-go="${i - 1}">${A.ICON.back} Previous part</button>` : ""}<span></span>${i < n - 1 ? `<button class="btn" type="button" data-go="${i + 1}">Next part ${A.ICON.arrow}</button>` : ""}</div>`;

  // Reading and Use of English, Listening: every part is on the page, one shown at a time
  const answered = box => $$(".qitem", box).filter(x => x.querySelector(".on")).length + $$("input[type=text], .cg select, .gslot select", box).filter(x => x.value.trim()).length;
  function objective() {
    const ps = E.parts[run.k], SIZE = E.size, isText = p => p[0] === "w"; let off = 0;
    V.innerHTML = bar(ps.map(shortPart)) + `<div id="b2Sum" aria-live="polite"></div>` + ps.map((p, i) => {
      const t = A.byId[run.m.parts[p]], from = off + 1; off += SIZE[p];
      return `<section class="b2-part" hidden><div class="tk-head"><div class="tk-chips"><span class="tk-type">${shortPart(p)} · ${part(p)[2]}</span><span class="tk-time">${from === off ? `Question ${from}` : `Questions ${from}–${off}`}</span></div>
        <h2 translate="no">${A.esc(t.title)}</h2><p class="tk-intro">${A.instruction(t)}</p></div>${t.intro && (E.id === "b2" ? p === "u7" : !/^For each question/.test(t.intro)) ? `<p class="tk-context" translate="no">${A.esc(t.intro)}</p>` : ""}<div class="b2-body"></div>${steps(i, ps.length)}</section>`;
    }).join("");
    let o = 0; run.list = ps.map((p, i) => { const box = $$(".b2-body")[i], id = run.m.parts[p], out = (run.m.skip || {})[p]; let c = null;
      const t = out ? { ...A.byId[id], statements: A.byId[id].statements.filter((x, j) => !out.includes(j)) } : A.byId[id];
      if (isText(p)) box.innerHTML = `${A.writingTask(t)}${area(i)}<div data-review></div>`; else c = A.mount(t, box, o);
      o += SIZE[p]; return { p, box, c, t }; });
    const total = o, count = () => {
      const ns = run.list.map(x => { if (x.c) return answered(x.box); const w = A.countWords($("textarea", x.box).value); $("[data-count]", x.box).textContent = `${w} words`; return w >= 5 ? 1 : 0; });
      $("#b2Count").innerHTML = `<b>${ns.reduce((a, b) => a + b, 0)}</b> of ${total} answered`;
      $$(".b2-nav button").forEach((b, i) => b.classList.toggle("full", ns[i] >= SIZE[ps[i]]));
      return ns.reduce((a, b) => a + b, 0);
    };
    run.count = count; ["click", "input", "change"].forEach(ev => run.list.forEach(x => x.box.addEventListener(ev, () => { if (run && run.on) count(); })));
    nav(); count(); show(0);
    $("#b2End").onclick = () => {
      const n = count(); if (n < total && !confirm(tr(`You have answered ${n} of ${total} questions. Finish the paper?`))) return;
      stop(); $$("audio").forEach(a => a.pause());
      const parts = {}, qs = ps.filter(p => !isText(p)), texts = run.list.filter(x => !x.c);
      run.list.filter(x => x.c).forEach(x => { parts[x.p] = A.grade(x.c); if (E.worth[x.p] && x.p !== "u4") parts[x.p] = parts[x.p].map(v => v * E.worth[x.p]); });
      const marks = qs.reduce((a, p) => a + parts[p][0], 0), tot = qs.reduce((a, p) => a + parts[p][1], 0);
      save(marks, tot, parts);
      // the texts inside the paper (A2 Key, Parts 6 and 7): own assessment, added to the page of the examination
      const own = [], res = results[`${E.id}-${run.m.n}-${run.k}`];
      texts.forEach((x, i) => { const ta = $("textarea", x.box); ta.readOnly = true;
        review($("[data-review]", x.box), x.t, A.countWords(ta.value), E.words[x.p], v => { own[i] = v; if (texts.every((y, j) => own[j] != null)) { res.w = { marks: own.reduce((a, b) => a + b, 0), total: texts.length * E.crit.w.length * 5 }; A.toast("Your assessment is on the page of the examination."); } }); });
      $("#b2Sum").innerHTML = `<div class="card tk-result"><div class="score">${marks}<span> / ${tot}</span></div><p><b>${pct(marks, tot) >= 80 ? "Excellent work." : pct(marks, tot) >= 60 ? "Good progress." : "Keep training."}</b> <span>Open each part to read the explanations.</span></p></div>
        ${table(qs.map(p => [`${shortPart(p)} · ${part(p)[2]}`, ...parts[p]]))}
        ${texts.length ? `<p class="tk-context">These are the marks of the questions. Open Parts 6 and 7 to assess your two texts and compare them with the model answers.</p>` : ""}
        <p class="b2-desc">These marks are a guide for your study, not an official Cambridge score.</p>
        <label class="b2-only"><input type="checkbox" id="b2Only"> <span>Show only the questions to review</span></label>`;
      $("#b2Only").onchange = e => V.classList.toggle("only-wrong", e.target.checked);
      after(); show(0); window.Dojo.toView();
    };
  }
  function stop() { run.on = false; clearInterval(run.tick); }
  function save(marks, total, parts) {
    results[`${E.id}-${run.m.n}-${run.k}`] = { marks, total, parts };
    if (window.Dojo.result) window.Dojo.result({ title: `${E.name} · Mock Examination ${run.m.n}`, type: run.P[1], score: marks, total });
  }
  function after() { $(".b2-top").innerHTML = `<span>${run.P[1]}: finished</span><a class="btn ink sm" href="#${E.id}-m${run.m.n}">Back to the examination</a>`; $(".b2-run").classList.add("done"); }
  const tr = s => window.Dojo.t ? window.Dojo.t(s) || s : s;

  /* own assessment with the criteria of the exam, 0–5 each */
  const assess = (k, name) => `<div class="card b2-assess"><h3>${name}</h3>${E.crit[k].map(([c, q], i) => `<div class="b2-crit"><div><b>${c}</b><span>${q}</span></div>
      <div class="ml" role="group" aria-label="${c}">${[0, 1, 2, 3, 4, 5].map(v => `<button type="button" class="mlb" data-c="${i}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}
      <p class="b2-desc">5 = strong ${CEFR[E.level]} or better, 3 = solid ${CEFR[E.level]}, 1 = not yet ${CEFR[E.level]}. This is your own estimate, not an official mark.</p></div>`;
  const CEFR = { 2: "A2", 3: "B1", 4: "B2", 5: "C1" };
  function assessed(root, cb) {
    const v = [], n = $$(".b2-crit", root).length; root.addEventListener("click", e => { const b = e.target.closest(".b2-crit .mlb"); if (!b) return;
      $$(".mlb", b.parentElement).forEach(x => x.classList.toggle("on", x === b)); v[+b.dataset.c] = +b.dataset.v; if (Array.from({ length: n }, (x, i) => v[i]).every(x => x != null)) cb(v.reduce((a, x) => a + x, 0)); });
  }

  // Writing
  const area = i => `<div class="wr-main"><label class="wl" for="b2T${i}">Your text</label><textarea id="b2T${i}" rows="${E.id === "a2" ? 8 : 14}" spellcheck="false" translate="no"></textarea><div class="wr-bar"><span data-count>0 words</span></div></div>`;
  // checklist, own assessment and model answer under a finished text; cb receives the marks
  function review(box, t, w, [lo, hi], cb) {
    const len = hi ? (w < lo || w > hi) && (E.notes.w || `Your text is outside ${lo}–${hi} words: too short may leave out content, too long may lose the reader.`) : w < lo && `Your text has fewer than ${lo} words: you may have left out part of the task.`;
    box.innerHTML = `${len ? `<div class="why bad"><b>Length.</b> <span>${len}</span></div>` : ""}
          <div class="card wr-check"><h3>Check your writing</h3><ul translate="no">${t.checklist.map(c => `<li><label><input type="checkbox"><span>${A.esc(c)}</span></label></li>`).join("")}</ul></div>${assess("w", "Assess your text")}
          <div class="card wr-model"><h3>Model answer</h3><p class="wr-sub">Compare it with your text: the comments explain what each part does.</p>${t.model.map(([p, c]) => `<div class="md-row"><div class="md-p" translate="no">${A.esc(p).replace(/\n/g, "<br>")}</div><div class="md-c" translate="no">${A.esc(c)}</div></div>`).join("")}</div>`;
    assessed(box, cb);
  }
  function writing() {
    const one = A.byId[run.m.w1], opts = run.m.w2.map(id => A.byId[id]), lim = E.words.w, lo = lim[0];
    V.innerHTML = bar(["Part 1", "Part 2"]) + `<div id="b2Sum"></div>
      <section class="b2-part" hidden><div class="tk-head"><div class="tk-chips"><span class="tk-type">Part 1 · ${A.esc(one.genre)}</span></div><p class="tk-intro">You must answer this question.</p></div>${A.writingTask(one)}${area(0)}<div data-review></div>${steps(0, 2)}</section>
      <section class="b2-part" hidden><div class="tk-head"><div class="tk-chips"><span class="tk-type">Part 2</span></div><p class="tk-intro">Write an answer to one of these questions.</p></div>
        <div class="seg b2-choice" role="group" aria-label="Question">${opts.map((t, i) => `<button type="button" data-o="${i}">${`Question ${i + 2}`} · ${A.esc(t.genre)}</button>`).join("")}</div>${opts.map(t => `<div class="b2-opt" hidden>${A.writingTask(t)}</div>`).join("")}${area(1)}<div data-review></div>${steps(1, 2)}</section>`;
    let pick = 0; const choose = i => { pick = i; $$(".b2-opt").forEach((x, j) => { x.hidden = j !== i; }); $$(".b2-choice button").forEach((x, j) => { x.classList.toggle("on", j === i); x.setAttribute("aria-pressed", j === i); }); };
    $(".b2-choice").onclick = e => { const b = e.target.closest("[data-o]"); if (b && run.on) choose(+b.dataset.o); }; choose(0);
    const words = () => $$("textarea").map(t => A.countWords(t.value));
    const count = () => { const w = words(); $$("[data-count]").forEach((c, i) => { c.textContent = `${w[i]} words`; }); $("#b2Count").innerHTML = `Part 1: ${w[0]} · Part 2: ${w[1]}`; $$(".b2-nav button").forEach((b, i) => b.classList.toggle("full", w[i] >= lo)); return w; };
    V.addEventListener("input", count); run.off = () => V.removeEventListener("input", count);
    nav(); count(); show(0);
    $("#b2End").onclick = () => {
      const w = count(); if (w.some(n => n < lo) && !confirm(tr(`At least one text has fewer than ${lo} words. Finish the paper?`))) return;
      stop(); $$("textarea").forEach(t => { t.readOnly = true; });
      const marks = [];
      $$("[data-review]").forEach((box, i) => {
        review(box, i ? opts[pick] : one, w[i], lim, v => { marks[i] = v; if (marks[0] != null && marks[1] != null) { save(marks[0] + marks[1], 40, null); A.toast("Your assessment is on the page of the examination."); } });
      });
      $("#b2Sum").innerHTML = `<p class="tk-context">Check and assess the two texts, then compare them with the model answers. Copy your texts if you want to keep them: nothing is saved.</p>`;
      after(); show(0); window.Dojo.toView();
    };
  }

  /* ---------- Speaking ---------- */
  const SPEAK = {
    1: ["Interview", 2, "Short personal questions from the examiner. Give full answers, but don’t recite a speech."],
    2: ["Long turn", 4, "Each candidate compares two photographs and answers a question for one minute; the other candidate then answers a short question."],
    3: ["Collaborative task", 4, "Talk to your partner about a question with five ideas for two minutes, then take one minute to reach a decision."],
    4: ["Discussion", 4, "Questions from the examiner that go deeper into the topic of Part 3."]
  };
  const timer = (sec, label) => `<button type="button" class="btn soft b2-timer" data-sec="${sec}">${A.ICON.clock}<span>${label}</span> <b translate="no">${clock(sec)}</b></button>`;
  const says = t => `<div class="b2-says"><span>Examiner</span><p translate="no">${A.esc(t)}</p></div>`;
  const sample = (rows, label) => rows ? `<details class="b2-guide"><summary>${label || "Sample answer (B2)"}</summary><div translate="no">${rows.map(([p, c]) => `<div class="md-row"><div class="md-p">${A.esc(p).replace(/\n/g, "<br>")}</div><div class="md-c">${A.esc(c)}</div></div>`).join("")}</div></details>` : "";
  // Until a file exists its space stays white. The licences ask for author, licence and link: they are printed under the photographs (data/b2-photo-credits.js)
  const credit = ([src], i) => { const c = (X.photoCredits || {})[src.replace(/^.*\/|\.jpg$/g, "")]; if (!c) return "";
    const [title, by, lic, url, page] = c, link = (h, t, x) => `<a href="${A.esc(h)}" target="_blank" rel="noopener"${x ? ` title="${A.esc(x)}"` : ""}>${A.esc(t)}</a>`;
    return `<span translate="no">${i < 0 ? "" : `${i + 1}. `}${link(page, by, title)}, ${url ? link(url, lic) : A.esc(lic)}</span>`; };
  const credits = ps => { const cr = ps.map((p, i) => credit(p, ps.length > 1 ? i : -1)).filter(Boolean).join(" · ");
    return cr ? `<p class="b2-credits"><span>${ps.length > 1 ? "Photographs (cropped), from Wikimedia Commons:" : "Photograph (cropped), from Wikimedia Commons:"}</span> ${cr}</p>` : ""; };
  window.Skills.creditsHTML = credits; // also for the picture stories of A2 Key (app.js)
  const photos = ps => {
    return `<div class="b2-photos${ps.length > 2 ? " three" : ps.length > 1 ? "" : " one"}">${ps.map(([src, alt], i) => `<figure><img src="${A.esc(src)}" alt="${A.esc(alt)}" onerror="this.remove()">${ps.length > 1 ? `<figcaption translate="no">${i + 1}</figcaption>` : ""}</figure>`).join("")}</div>${credits(ps)}`; };
  const canRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const recorder = () => canRec() ? `<div class="b2-rec"><button type="button" class="btn soft" data-rec>${A.ICON.mic} <span>Record yourself</span></button><audio controls hidden></audio><small>The recording stays on your device.</small></div>` : "";
  /* C1 Advanced: the same four parts as B2, but in Part 2 each candidate has THREE photographs, chooses two and answers two questions,
     Part 4 lasts five minutes and its questions are more abstract */
  const SPEAK5 = {
    1: ["Interview", 2, "Short questions from the examiner about you, your interests, your experiences and your plans. Add a reason or an example to every answer."],
    2: ["Long turn", 4, "Each candidate has three photographs, compares two of them and answers two questions for one minute; the other candidate then answers a short question."],
    3: ["Collaborative task", 4, "Look at the task for 15 seconds, discuss the ideas with your partner for two minutes, then take one minute to answer a different question together."],
    4: ["Discussion", 5, "Questions on the topic of Part 3, more and more abstract. Develop your ideas and respond to your partner’s."]
  };
  const speaking5 = window.Skills.c1Speaking || [];
  function speakHTML(s, n, c1) {
    const lv = c1 ? "C1" : "B2", last = c1 ? timer(300, "Five minutes for both candidates") : timer(240, "Four minutes for both candidates");
    if (n === 1) return s.part1.map(([topic, qs]) => `<h3 class="idx-h" translate="no">${A.esc(topic)}</h3>${qs.map(says).join("")}`).join("") + `<div class="b2-tools">${timer(120, "Two minutes for both candidates")}</div>` + recorder() + sample(s.samples[1], `Sample answer (${lv})`);
    if (n === 2) return ["A", "B"].map(c => { const x = s.part2[c], other = c === "A" ? "B" : "A"; return `<h3 class="idx-h">Candidate ${c}</h3>${says(x.say)}
        ${[].concat(x.question).map(q => `<p class="b2-q" translate="no">${A.esc(q)}</p>`).join("")}${photos(x.photos)}<div class="b2-tools">${timer(60, `Candidate ${c}: one minute`)}</div>
        ${says(x.follow)}<div class="b2-tools">${timer(30, `Candidate ${other}: 30 seconds`)}</div>${sample(x.sample, `Sample answer (${lv})`)}`; }).join("") + recorder();
    if (n === 3) { const x = s.part3; return `${says(x.say)}<div class="b2-map" translate="no"><p class="b2-q">${A.esc(x.question)}</p><ul>${x.prompts.map(p => `<li>${A.esc(p)}</li>`).join("")}</ul></div>
        <div class="b2-tools">${timer(15, "Look at the task")}${timer(120, "Discuss")}</div>${says(x.decide)}<div class="b2-tools">${timer(60, "Decide")}</div>
        <p class="b2-desc">Alone? Give your opinion on each idea, imagine what a partner could answer and react to it.</p>${recorder()}${sample(s.samples[3], `Sample dialogue (${lv})`)}`; }
    return s.part4.questions.map(says).join("") + `<div class="b2-tools">${last}</div>` + recorder() + sample(s.samples[4], `Sample answer (${lv})`);
  }
  /* B1 Preliminary: a different test, not an easier B2 one. Part 1: every question has a simpler one the examiner can use; Part 2: ONE photograph for each
     candidate, only described, without a question for the partner; Part 3: a situation with seven ideas; Part 4: questions on the same topic */
  const SPEAK1 = {
    1: ["Interview", 3, "The examiner asks you about yourself: your daily life, what you like, your past and your plans."],
    2: ["Photo description", 3, "Each candidate describes one photograph for about a minute. The other candidate only listens."],
    3: ["Collaborative task", 3, "The examiner describes a situation. Talk to your partner about the different ideas and choose the best one."],
    4: ["General conversation", 3, "Questions about the topic of Part 3: talk about your experiences, what you like and what you think."]
  };
  const speaking1 = window.Skills.b1Speaking || [];
  function speakHTML1(s, n) {
    if (n === 1) return s.part1.map(([topic, qs]) => `<h3 class="idx-h" translate="no">${A.esc(topic)}</h3>${qs.map(([q, easy]) => `<div class="b2-says"><span>Examiner</span><div><p translate="no">${A.esc(q)}</p><small><span>If you need help:</span> <span translate="no">${A.esc(easy)}</span></small></div></div>`).join("")}`).join("") + `<div class="b2-tools">${timer(180, "Three minutes for both candidates")}</div>` + recorder() + sample(s.samples[1], "Sample answer (B1)");
    if (n === 2) return ["A", "B"].map(c => { const x = s.part2[c]; return `<h3 class="idx-h">Candidate ${c}</h3>${says(x.say)}${photos([x.photo])}
        <details class="b2-guide"><summary>If you need help</summary><ul translate="no"><li>Talk about the people: what are they doing? What are they wearing?</li><li>Talk about the place: is it inside or outside? What’s the weather like?</li><li>Talk about the other things in the photograph: where are they?</li></ul></details>
        <div class="b2-tools">${timer(60, `Candidate ${c}: one minute`)}</div>${sample(x.sample, "Sample answer (B1)")}`; }).join("") + recorder();
    if (n === 3) { const x = s.part3; return `${says(`Now you’re going to talk about something together for about two minutes. ${x.situation} Here are some ideas. ${x.task}`)}<div class="b2-map" translate="no"><ul>${x.prompts.map(p => `<li>${A.esc(p)}</li>`).join("")}</ul></div>
        <div class="b2-tools">${timer(150, "Discuss")}</div>
        <p class="b2-desc">Alone? Give your opinion on each idea, imagine what a partner could answer and react to it.</p>${recorder()}${sample(s.samples[3], "Sample dialogue (B1)")}`; }
    return s.part4.questions.map(says).join("") + `<p class="b2-desc">Listen to your partner’s answers too: the examiner can ask you “How about you?”, “Do you agree?” or “What do you think?”.</p><div class="b2-tools">${timer(180, "Three minutes for both candidates")}</div>` + recorder() + sample(s.samples[4], "Sample answer (B1)");
  }
  function speakingPaper() {
    const { info, sets, html } = E.id === "b2" ? { info: SPEAK, sets: speaking, html: speakHTML } : SETS[E.id], s = sets.find(x => x.id === run.m.s), ns = Object.keys(info).map(Number);
    V.innerHTML = bar(ns.map(n => `Part ${n}`)) + `<div id="b2Sum"></div>` + ns.map((n, i) => `<section class="b2-part" hidden><div class="tk-head"><div class="tk-chips"><span class="tk-type">Part ${n} · ${info[n][0]}</span></div><p class="tk-intro">${info[n][2]}</p></div>${html(s, n)}${steps(i, ns.length)}</section>`).join("");
    $$("details").forEach(d => { d.hidden = true; });
    nav(); show(0);
    $("#b2End").onclick = () => {
      stop(); $$("details").forEach(d => { d.hidden = false; });
      $("#b2Sum").innerHTML = assess("s", "Assess your speaking"); assessed($("#b2Sum"), v => { save(v, E.crit.s.length * 5, null); A.toast("Your assessment is on the page of the examination."); });
      after(); window.Dojo.toView();
    };
  }
  const speakTitle = (s, n) => n === 1 ? s.part1.map(x => x.topic || x[0]).join(", ") : s["part" + n].title;
  const speakType = (n, P = SPEAK) => `Speaking – ${P[n][0].toLowerCase()}`;
  // the student came from the Speaking section of Skill Development (true) or from the pages of the exam (false)
  let bySkill = true;
  /* A2 Key: two parts only. Part 1: two questions about yourself, then two topics with short questions and one longer answer for each candidate;
     Part 2: five pictures to talk about together, the examiner's questions about them, then two more questions */
  const SPEAK2 = {
    1: ["Interview", 4, "The examiner asks you easy questions about yourself and about two topics. Then you give a longer answer: say two or three things."],
    2: ["Discussion with pictures", 6, "Look at five pictures with your partner. Say what you like and don’t like, and why. Then answer the examiner’s questions."]
  };
  const speaking2 = window.Skills.a2Speaking || [];
  const asks = (t, easy, who) => `<div class="b2-says"><span>Examiner</span><div><p translate="no">${who ? `<b>Candidate ${who}</b> ` : ""}${A.esc(t)}</p>${easy ? `<small><span>If you need help:</span> <span translate="no">${A.esc(easy)}</span></small>` : ""}</div></div>`;
  function speakHTML2(s, n) {
    if (n === 1) return `<h3 class="idx-h">About you</h3>${asks("What’s your name?")}${asks("Do you work, or are you a student?", "Do you work? Do you study?")}${asks("Where do you live?", "Do you live in a town or in a village?")}
      ${s.part1.map(t => `<h3 class="idx-h" translate="no">${A.esc(t.topic)}</h3>${t.questions.map(([w, q, e]) => asks(q, e, w)).join("")}${asks(t.tell[1], t.tell[2].join(" "), t.tell[0])}`).join("")}
      <div class="b2-tools">${timer(240, "Four minutes for both candidates")}</div>${recorder()}${sample(s.samples[1], "Sample answer (A2)")}`;
    const x = s.part2;
    return `${says(`Now, in this part of the test you’re going to talk together. Here are some pictures that show different ${x.things}. Do you like these different ${x.things}? Say why or why not.`)}
      <div class="b2-draw" translate="no">${x.pictures.map(([src, label, alt]) => `<figure><span>${A.esc(label)}</span><img src="${A.esc(src)}" alt="${A.esc(alt)}" onerror="this.remove()"></figure>`).join("")}</div>${credits(x.pictures)}
      <div class="b2-tools">${timer(120, "Talk together: up to two minutes")}</div>
      <details class="b2-guide"><summary>Useful language</summary><ul translate="no"><li>Do you like …? What about you? What do you think about …?</li><li>I like … because … / I don’t like … because … / I prefer …</li><li>Me too. / I agree. / I don’t agree. / That’s true.</li><li>Sorry, can you say that again, please?</li></ul></details>
      <h3 class="idx-h">Questions about the pictures</h3>${x.pictures.map(p => asks(p[3])).join("")}${asks(`Which of these ${x.things} do you like best?`)}
      <h3 class="idx-h">Two more questions</h3>${x.more.map(q => asks(`${q} (Why?)`)).join("")}
      <div class="b2-tools">${timer(120, "Two minutes for both candidates")}</div>
      <p class="b2-desc">Alone? Say what you think about every picture and give a reason each time.</p>${recorder()}${sample(s.samples[2], "Sample dialogue (A2)")}`;
  }
  // A2 Key, B1 Preliminary and C1 Advanced: only separate parts, without a course and without complete papers
  const SETS = {
    a2: { name: "A2 Key", level: 2, info: SPEAK2, sets: speaking2, html: speakHTML2 },
    b1: { name: "B1 Preliminary", level: 3, info: SPEAK1, sets: speaking1, html: speakHTML1 },
    c1: { name: "C1 Advanced", level: 5, info: SPEAK5, sets: speaking5, html: (s, n) => speakHTML(s, n, true) }
  };
  function speakingSet(id, s, n) {
    const { name, level, info, html } = SETS[id], tag = `${name} · Speaking Part ${n}`;
    V.innerHTML = `${bySkill ? back("#speaking", "Speaking") : back(`#p-${id}-s${n}`, tag)}<div class="tk-head"><div class="tk-chips">${A.chip(level)}<span class="tk-exam">${tag}</span><span class="tk-type">${speakType(n, info)}</span><span class="tk-time">${A.ICON.clock}${info[n][1]} min</span></div>
      <h2 translate="no">${A.esc(speakTitle(s, n))}</h2><p class="tk-intro">${info[n][2]}</p></div>${html(s, n)}
      ${n === 3 ? `<div class="b2-steps"><span></span><a class="btn" href="#${id}-s-${s.id}-4">Next part ${A.ICON.arrow}</a></div>` : ""}`;
  }
  function speakingTask(s, n) {
    V.innerHTML = `${bySkill ? back("#speaking", "Speaking") : back("#b2-speaking", "Speaking Practice")}<div class="tk-head"><div class="tk-chips">${A.chip(4)}<span class="tk-exam">B2 First · Speaking Part ${n}</span><span class="tk-type">${speakType(n)}</span><span class="tk-time">${A.ICON.clock}${SPEAK[n][1]} min</span></div>
      <h2 translate="no">${A.esc(speakTitle(s, n))}</h2><p class="tk-intro">${SPEAK[n][2]}</p></div>${speakHTML(s, n)}
      ${n === 3 ? `<div class="b2-steps"><span></span><a class="btn" href="#b2-s-${s.id}-4">Next part ${A.ICON.arrow}</a></div>` : ""}`; // Part 4 is about the topic of Part 3
  }
  /* timers and recorder: one listener for all the Speaking pages */
  let count = null;
  const quiet = () => { clearInterval(count); count = null; if (media) { try { media.stop(); } catch (e) {} } };
  async function onClick(e) {
    const t = e.target.closest(".b2-timer"), rec = e.target.closest("[data-rec]");
    if (t) {
      const was = t.classList.contains("on"); clearInterval(count); $$(".b2-timer.on").forEach(x => { x.classList.remove("on"); $("b", x).textContent = clock(+x.dataset.sec); });
      if (was) return;
      let s = +t.dataset.sec; t.classList.add("on");
      count = setInterval(() => { s--; $("b", t).textContent = clock(s); if (s <= 0) { clearInterval(count); t.classList.remove("on"); $("b", t).textContent = clock(+t.dataset.sec); A.toast("Time is up."); } }, 1000);
    } else if (rec) {
      if (media) { media.stop(); return; }
      let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (err) { A.toast("The microphone is not available. Check the permissions of the browser."); return; }
      const chunks = [], player = $("audio", rec.parentElement); media = new MediaRecorder(stream);
      media.ondataavailable = ev => { if (ev.data.size) chunks.push(ev.data); };
      media.onstop = () => { stream.getTracks().forEach(x => x.stop()); const type = media && media.mimeType || "audio/webm"; media = null; $("span", rec).textContent = "Record again"; rec.classList.remove("on");
        if (chunks.length) { if (player.src) URL.revokeObjectURL(player.src); player.src = URL.createObjectURL(new Blob(chunks, { type })); player.hidden = false; } };
      media.start(); rec.classList.add("on"); $("span", rec).textContent = "Stop recording";
    }
  }

  /* ---------- addresses ---------- */
  const RE = /^b2(?:$|-(mocks|reading|use|writing|listening|speaking)$|-m(\d+)(?:-(rue|w|l|s))?$|-s-([a-z0-9-]+)-([1-4])$)/;
  const RE1 = /^(?:(b1|c1)-s-([a-z]+)-([1-4])|(a2)-s-([a-z]+)-([12]))$/;
  const REM = /^(a2|b1|c1)-(?:mocks|m(\d+)(?:-(rw|rue|r|w|l|s))?)$/;
  window.addEventListener("beforeunload", e => { if (run && run.on) { e.preventDefault(); e.returnValue = ""; } });
  window.SkillsB2 = {
    owns: h => RE.test(h) || RE1.test(h) || REM.test(h),
    mocks: id => EX[id].mocks.length,
    tag: t => tag(t.href ? (t.exam === "b2" ? "s:" : t.exam + ":") + t.href.split("-s-")[1].replace(/-\d$/, "") : t.id),
    tab: h => /^(a2|b1|b2|c1)-s-/.test(h) && bySkill ? "speaking" : "exams",
    // the Speaking tasks for the lists of Skill Development, in the order of the parts; seen() = the student is on that list
    speaking: [["a2", speaking2, SPEAK2, "A2 Key", 2], ["b1", speaking1, SPEAK1, "B1 Preliminary", 3], ["b2", [...speaking].sort((a, b) => a.stage - b.stage), SPEAK, "B2 First", 4], ["c1", speaking5, SPEAK5, "C1 Advanced", 5]].flatMap(([id, sets, info, name, level]) =>
      Object.keys(info).map(Number).flatMap(n => sets.map(s => ({ level, exam: id, part: `s${n}`, href: `#${id}-s-${s.id}-${n}`, title: speakTitle(s, n), type: speakType(n, info), tag: `${name} · Speaking Part ${n}`, time: info[n][1] })))),
    seen(skill) { bySkill = skill; },
    // called before every change of page: false = stay on the paper that is under way
    leave() {
      if (run && run.on) {
        if (location.hash === "#" + run.hash) return false;
        if (!confirm(tr("The paper is not finished: if you leave, your answers are lost. Leave?"))) { history.replaceState(null, "", "#" + run.hash); return false; }
        stop();
      }
      quiet(); if (run && run.off) run.off(); run = null; if (V) V.classList.remove("only-wrong"); return true;
    },
    render(h, view, api) {
      A = api; if (V !== view) { V = view; V.addEventListener("click", onClick); }
      const m1 = RE1.exec(h), one = m1 && (m1[4] ? m1.slice(3) : m1), s1 = one && SETS[one[1]].sets.find(x => x.id === one[2]);
      if (one) { if (s1) return speakingSet(one[1], s1, +one[3]); location.replace("#speaking"); return; }
      const mk = REM.exec(h);
      if (mk) {
        E = EX[mk[1]]; const m = mk[2] && E.mocks.find(x => x.n === +mk[2]);
        return !m ? mockList() : mk[3] && E.papers.some(p => p[0] === mk[3]) ? paper(m, mk[3]) : mockPage(m);
      }
      E = EX.b2;
      const [, area, mn, pap, sid, sn] = RE.exec(h), m = mn && mocks.find(x => x.n === +mn), s = sid && speaking.find(x => x.id === sid);
      if (area === "mocks") return mockList();
      if (area === "speaking") bySkill = false;
      if (area) return practice(AREAS.find(a => a[0] === area));
      if (m) return pap ? paper(m, pap) : mockPage(m);
      if (s) return speakingTask(s, +sn);
      hub();
    }
  };
})();
