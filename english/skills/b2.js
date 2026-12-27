/* =====================================================================
   Skill Development — B2 First: complete preparation (addresses that start with #b2)
     #b2                    the six areas, the exam at a glance
     #b2-mocks              complete mock examinations         #b2-m4  one examination   #b2-m4-rue | -w | -l | -s  one paper
     #b2-reading, -use, -writing, -listening, -speaking        practice by part, in three stages
     #b2-s-<set>-<1…4>      one part of a Speaking set (A2 Key: #a2-s-<set>-<1|2>, data/a2-speaking.js; B1 Preliminary: #b1-s-<set>-<1…4>, data/b1-speaking.js; C1 Advanced: #c1-s-…, data/c1-speaking.js)
   Content: data/b2-exam.js (stages, mock examinations), data/b2-speaking.js, data/b2-guides.js.
   The tasks themselves are those of app.js: here they are mounted together as a paper, with a timer and marks.
   Nothing is saved: results stay on the page until it is closed.
   ===================================================================== */
(function () {
  "use strict";
  const X = window.Skills.b2, { stages, mocks, guides, speaking } = X;
  const STAGE = { 1: "Foundation", 2: "Intermediate", 3: "Advanced" };
  const PARTS = { rue: ["u1", "u2", "u3", "u4", "u5", "u6", "u7"], l: ["l1", "l2", "l3", "l4"] };
  const SIZE = { u1: 8, u2: 8, u3: 8, u4: 6, u5: 6, u6: 6, u7: 10, l1: 8, l2: 10, l3: 5, l4: 7 };   // questions
  const WORTH = { u4: 2, u5: 2, u6: 2 };                                                            // marks for each question (1 in the other parts)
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
  const results = {};           // "4-rue" → {marks, total, parts}
  let A = null, V = null, run = null, media = null;
  const $ = (s, r = V) => r.querySelector(s), $$ = (s, r = V) => [...r.querySelectorAll(s)];
  const no = t => `<span translate="no">${A.esc(t)}</span>`;
  const part = p => A.EXAMS.find(x => x.id === "b2").parts.find(q => q[0] === p);
  const shortPart = p => part(p)[1].replace(/^Reading and Use of English |^Writing |^Listening /, "");
  const back = (href, label) => `<a class="back" href="${href}">${A.ICON.back} ${label}</a>`;
  const clock = s => `${s < 0 ? "+" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;
  const pct = (a, b) => Math.round(a / b * 100);
  // the examination that uses a task (shown in the practice lists, so that a teacher can keep an exam unseen)
  const examOf = {}; mocks.forEach(m => [...Object.values(m.parts), m.w1, ...m.w2, "s:" + m.s].forEach(id => { examOf[id] = m.n; }));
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
  const done = m => PAPERS.filter(p => results[`${m.n}-${p[0]}`]).length;
  function mockList() {
    V.innerHTML = `${back("#b2", "B2 First: complete preparation")}<div class="vhead"><h2>Complete Mock Examinations</h2><p>Each examination has the four papers of B2 First. You can sit them in one session or one at a time.</p></div>
      ${window.Dojo.list(mocks.map(m => window.Dojo.row({ href: `#b2-m${m.n}`, badge: m.n, color: A.B.get(4).color, title: `Mock Examination ${m.n}`, sub: no(m.topics), meta: done(m) ? `${done(m)} of 4 papers done` : "4 papers" })))}
      <div class="card sk-note"><h3>How it works</h3><ul>
        <li>The timer starts when you press Start. You can move freely between the parts of a paper.</li>
        <li>Answers, explanations and transcripts appear only when you finish the paper.</li>
        <li>In Writing and Speaking you assess yourself with the four official criteria.</li>
        <li>Results are not saved: write them down before you close the page.</li></ul></div>`;
  }
  function mockPage(m) {
    const R = k => results[`${m.n}-${k}`], rue = R("rue");
    const sum = (r, ps, i) => ps.reduce((n, p) => n + r.parts[p][i], 0);
    const lines = [];
    // the handbook counts Parts 1, 5, 6 and 7 as Reading and Parts 2, 3 and 4 as Use of English
    if (rue) { const a = ["u1", "u5", "u6", "u7"], b = ["u2", "u3", "u4"]; lines.push(["Reading", sum(rue, a, 0), sum(rue, a, 1)], ["Use of English", sum(rue, b, 0), sum(rue, b, 1)]); }
    if (R("w")) lines.push(["Writing (your own assessment)", R("w").marks, R("w").total]);
    if (R("l")) lines.push(["Listening", R("l").marks, R("l").total]);
    if (R("s")) lines.push(["Speaking (your own assessment)", R("s").marks, R("s").total]);
    V.innerHTML = `${back("#b2-mocks", "Complete Mock Examinations")}<div class="vhead"><div class="tk-chips">${A.chip(4)}</div><h2>Mock Examination ${m.n}</h2><p translate="no">${A.esc(m.topics)}</p></div>
      ${window.Dojo.list(PAPERS.map(([k, n, c, , t]) => window.Dojo.row({ href: `#b2-m${m.n}-${k}`, badge: R(k) ? A.ICON.check : A.ICON[{ rue: "reading", w: "writing", l: "listening", s: "speaking" }[k]], title: n, sub: c, meta: R(k) ? `${R(k).marks} / ${R(k).total}` : `${A.ICON.clock}${t}` })))}
      ${lines.length ? `<h3 class="idx-h">Your results</h3>${table(lines)}<p class="b2-desc">In the real exam the four skills and Use of English have the same weight. These marks are a guide for your study, not an official Cambridge score.</p>` : ""}`;
  }
  const table = rows => `<div class="b2-table"><table><thead><tr><th></th><th>Marks</th><th></th></tr></thead><tbody>${rows.map(([n, a, b]) => `<tr><th>${n}</th><td>${a} / ${b}</td><td class="b2-bar"><span class="bar"><span style="width:${pct(a, b)}%;background:var(--app)"></span></span> ${pct(a, b)}%</td></tr>`).join("")}</tbody></table></div>`;

  /* ---------- a paper ---------- */
  const COVER = {
    rue: ["You have 75 minutes for the seven parts, in the order you prefer.", "Parts 1, 2, 3 and 7: one mark for each correct answer. Part 4: up to two marks. Parts 5 and 6: two marks.", "Spelling must be correct in Parts 2, 3 and 4."],
    w: ["You have 80 minutes for two texts of 140–190 words each.", "Part 1 is compulsory. In Part 2, choose one of the three tasks.", "The two parts carry equal marks."],
    l: ["There are four parts and you hear everything twice.", "Use the pauses before each recording to read the questions.", "One mark for each correct answer. You can use headphones."],
    s: ["You need about 14 minutes. The best way is with a partner; alone, you can record yourself.", "Part 2: each candidate speaks for one minute about two photographs.", "Part 3: two minutes of discussion, then one minute to decide."]
  };
  function paper(m, k) {
    const P = PAPERS.find(p => p[0] === k), here = `b2-m${m.n}-${k}`;
    V.innerHTML = `${back(`#b2-m${m.n}`, `Mock Examination ${m.n}`)}<div class="vhead"><h2>${P[1]}</h2><p>${P[2]} · ${P[4]}</p></div>
      <div class="card b2-cover"><h3>Before you start</h3><ul>${COVER[k].map(x => `<li>${x}</li>`).join("")}</ul><button class="btn ink lg" type="button" id="b2Go">Start</button></div>`;
    $("#b2Go").onclick = () => {
      run = { m, k, P, hash: here, left: P[3] * 60, on: true, ctx: {} };
      ({ rue: objective, l: objective, w: writing, s: speakingPaper })[k]();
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
    if (run.list) A.focus(run.list[i].c);
  }
  const nav = n => { $(".b2-nav").onclick = e => { const b = e.target.closest("[data-i]"); if (!b) return; show(+b.dataset.i); const s = $("#b2Sum"); if (s.getBoundingClientRect().bottom < 0) s.scrollIntoView({ block: "end", behavior: "instant" }); };
    V.querySelectorAll("[data-go]").forEach(b => { b.onclick = () => { show(+b.dataset.go); window.Dojo.toView(); }; }); };
  const steps = (i, n) => `<div class="b2-steps">${i ? `<button class="btn soft" type="button" data-go="${i - 1}">${A.ICON.back} Previous part</button>` : ""}<span></span>${i < n - 1 ? `<button class="btn" type="button" data-go="${i + 1}">Next part ${A.ICON.arrow}</button>` : ""}</div>`;

  // Reading and Use of English, Listening: every part is on the page, one shown at a time
  const answered = box => $$(".qitem", box).filter(x => x.querySelector(".on")).length + $$("input[type=text], .cg select, .gslot select", box).filter(x => x.value.trim()).length;
  function objective() {
    const ps = PARTS[run.k]; let off = 0;
    V.innerHTML = bar(ps.map(shortPart)) + `<div id="b2Sum" aria-live="polite"></div>` + ps.map((p, i) => {
      const t = A.byId[run.m.parts[p]], from = off + 1; off += SIZE[p];
      return `<section class="b2-part" hidden><div class="tk-head"><div class="tk-chips"><span class="tk-type">${shortPart(p)} · ${part(p)[2]}</span><span class="tk-time">Questions ${from}–${off}</span></div>
        <h2 translate="no">${A.esc(t.title)}</h2><p class="tk-intro">${A.instruction(t)}</p></div>${t.intro && p === "u7" ? `<p class="tk-context" translate="no">${A.esc(t.intro)}</p>` : ""}<div class="b2-body"></div>${steps(i, ps.length)}</section>`;
    }).join("");
    let o = 0; run.list = ps.map((p, i) => { const box = $$(".b2-body")[i], c = A.mount(A.byId[run.m.parts[p]], box, o); o += SIZE[p]; return { p, box, c }; });
    const total = o, count = () => {
      const ns = run.list.map(x => answered(x.box));
      $("#b2Count").innerHTML = `<b>${ns.reduce((a, b) => a + b, 0)}</b> of ${total} answered`;
      $$(".b2-nav button").forEach((b, i) => b.classList.toggle("full", ns[i] >= SIZE[ps[i]]));
      return ns.reduce((a, b) => a + b, 0);
    };
    run.count = count; ["click", "input", "change"].forEach(ev => run.list.forEach(x => x.box.addEventListener(ev, () => { if (run && run.on) count(); })));
    nav(); count(); show(0);
    $("#b2End").onclick = () => {
      const n = count(); if (n < total && !confirm(tr(`You have answered ${n} of ${total} questions. Finish the paper?`))) return;
      stop(); $$("audio").forEach(a => a.pause());
      const parts = {}; run.list.forEach(x => { parts[x.p] = A.grade(x.c); if (WORTH[x.p] && x.p !== "u4") parts[x.p] = parts[x.p].map(v => v * WORTH[x.p]); });
      const marks = ps.reduce((a, p) => a + parts[p][0], 0), tot = ps.reduce((a, p) => a + parts[p][1], 0);
      save(marks, tot, parts);
      $("#b2Sum").innerHTML = `<div class="card tk-result"><div class="score">${marks}<span> / ${tot}</span></div><p><b>${pct(marks, tot) >= 80 ? "Excellent work." : pct(marks, tot) >= 60 ? "Good progress." : "Keep training."}</b> <span>Open each part to read the explanations.</span></p></div>
        ${table(ps.map(p => [`${shortPart(p)} · ${part(p)[2]}`, ...parts[p]]))}
        <p class="b2-desc">These marks are a guide for your study, not an official Cambridge score.</p>
        <label class="b2-only"><input type="checkbox" id="b2Only"> <span>Show only the questions to review</span></label>`;
      $("#b2Only").onchange = e => V.classList.toggle("only-wrong", e.target.checked);
      after(); show(0); window.Dojo.toView();
    };
  }
  function stop() { run.on = false; clearInterval(run.tick); }
  function save(marks, total, parts) {
    results[`${run.m.n}-${run.k}`] = { marks, total, parts };
    if (window.Dojo.result) window.Dojo.result({ title: `B2 First · Mock Examination ${run.m.n}`, type: run.P[1], score: marks, total });
  }
  function after() { $(".b2-top").innerHTML = `<span>${run.P[1]}: finished</span><a class="btn ink sm" href="#b2-m${run.m.n}">Back to the examination</a>`; $(".b2-run").classList.add("done"); }
  const tr = s => window.Dojo.t ? window.Dojo.t(s) || s : s;

  /* own assessment with the four criteria, 0–5 each */
  const assess = (k, name) => `<div class="card b2-assess"><h3>${name}</h3>${CRITERIA[k].map(([c, q], i) => `<div class="b2-crit"><div><b>${c}</b><span>${q}</span></div>
      <div class="ml" role="group" aria-label="${c}">${[0, 1, 2, 3, 4, 5].map(v => `<button type="button" class="mlb" data-c="${i}" data-v="${v}">${v}</button>`).join("")}</div></div>`).join("")}
      <p class="b2-desc">5 = strong B2 or better, 3 = solid B2, 1 = not yet B2. This is your own estimate, not an official mark.</p></div>`;
  function assessed(root, cb) {
    const v = []; root.addEventListener("click", e => { const b = e.target.closest(".b2-crit .mlb"); if (!b) return;
      $$(".mlb", b.parentElement).forEach(x => x.classList.toggle("on", x === b)); v[+b.dataset.c] = +b.dataset.v; if ([0, 1, 2, 3].every(i => v[i] != null)) cb(v.reduce((a, x) => a + x, 0)); });
  }

  // Writing
  function writing() {
    const one = A.byId[run.m.w1], opts = run.m.w2.map(id => A.byId[id]);
    const area = i => `<div class="wr-main"><label class="wl" for="b2T${i}">Your text</label><textarea id="b2T${i}" rows="14" spellcheck="false" translate="no"></textarea><div class="wr-bar"><span data-count>0 words</span></div></div>`;
    V.innerHTML = bar(["Part 1", "Part 2"]) + `<div id="b2Sum"></div>
      <section class="b2-part" hidden><div class="tk-head"><div class="tk-chips"><span class="tk-type">Part 1 · Essay</span></div><p class="tk-intro">You must answer this question.</p></div>${A.writingTask(one)}${area(0)}<div data-review></div>${steps(0, 2)}</section>
      <section class="b2-part" hidden><div class="tk-head"><div class="tk-chips"><span class="tk-type">Part 2</span></div><p class="tk-intro">Write an answer to one of these questions.</p></div>
        <div class="seg b2-choice" role="group" aria-label="Question">${opts.map((t, i) => `<button type="button" data-o="${i}">${`Question ${i + 2}`} · ${A.esc(t.genre)}</button>`).join("")}</div>${opts.map(t => `<div class="b2-opt" hidden>${A.writingTask(t)}</div>`).join("")}${area(1)}<div data-review></div>${steps(1, 2)}</section>`;
    let pick = 0; const choose = i => { pick = i; $$(".b2-opt").forEach((x, j) => { x.hidden = j !== i; }); $$(".b2-choice button").forEach((x, j) => { x.classList.toggle("on", j === i); x.setAttribute("aria-pressed", j === i); }); };
    $(".b2-choice").onclick = e => { const b = e.target.closest("[data-o]"); if (b && run.on) choose(+b.dataset.o); }; choose(0);
    const words = () => $$("textarea").map(t => A.countWords(t.value));
    const count = () => { const w = words(); $$("[data-count]").forEach((c, i) => { c.textContent = `${w[i]} words`; }); $("#b2Count").innerHTML = `Part 1: ${w[0]} · Part 2: ${w[1]}`; $$(".b2-nav button").forEach((b, i) => b.classList.toggle("full", w[i] >= 140)); return w; };
    V.addEventListener("input", count); run.off = () => V.removeEventListener("input", count);
    nav(); count(); show(0);
    $("#b2End").onclick = () => {
      const w = count(); if (w.some(n => n < 140) && !confirm(tr("At least one text has fewer than 140 words. Finish the paper?"))) return;
      stop(); $$("textarea").forEach(t => { t.readOnly = true; });
      const marks = [];
      $$("[data-review]").forEach((box, i) => {
        const t = i ? opts[pick] : one;
        box.innerHTML = `${w[i] < 140 || w[i] > 190 ? `<div class="why bad"><b>Length.</b> <span>Your text is outside 140–190 words: too short may leave out content, too long may lose the reader.</span></div>` : ""}
          <div class="card wr-check"><h3>Check your writing</h3><ul translate="no">${t.checklist.map(c => `<li><label><input type="checkbox"><span>${A.esc(c)}</span></label></li>`).join("")}</ul></div>${assess("w", "Assess your text")}
          <div class="card wr-model"><h3>Model answer</h3><p class="wr-sub">Compare it with your text: the comments explain what each part does.</p>${t.model.map(([p, c]) => `<div class="md-row"><div class="md-p" translate="no">${A.esc(p).replace(/\n/g, "<br>")}</div><div class="md-c" translate="no">${A.esc(c)}</div></div>`).join("")}</div>`;
        assessed(box, v => { marks[i] = v; if (marks[0] != null && marks[1] != null) { save(marks[0] + marks[1], 40, null); A.toast("Your assessment is on the page of the examination."); } });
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
    const s = speaking.find(x => x.id === run.m.s);
    V.innerHTML = bar(["Part 1", "Part 2", "Part 3", "Part 4"]) + `<div id="b2Sum"></div>` + [1, 2, 3, 4].map((n, i) => `<section class="b2-part" hidden><div class="tk-head"><div class="tk-chips"><span class="tk-type">Part ${n} · ${SPEAK[n][0]}</span></div><p class="tk-intro">${SPEAK[n][2]}</p></div>${speakHTML(s, n)}${steps(i, 4)}</section>`).join("");
    $$("details").forEach(d => { d.hidden = true; });
    nav(); show(0);
    $("#b2End").onclick = () => {
      stop(); $$("details").forEach(d => { d.hidden = false; });
      $("#b2Sum").innerHTML = assess("s", "Assess your speaking"); assessed($("#b2Sum"), v => { save(v, 20, null); A.toast("Your assessment is on the page of the examination."); });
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
  window.addEventListener("beforeunload", e => { if (run && run.on) { e.preventDefault(); e.returnValue = ""; } });
  window.SkillsB2 = {
    owns: h => RE.test(h) || RE1.test(h),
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
