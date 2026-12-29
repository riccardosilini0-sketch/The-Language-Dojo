/* =====================================================================
   Skill Development — interface
   Reading, Use of English, Writing and Listening tasks for A2–C1 (data/*.js).
   Students check their own answers; nothing is saved or sent anywhere.
   ===================================================================== */
(function () {
  "use strict";
  const { esc, toast } = window.Dojo;
  const B = window.DojoBelts;
  const TASKS = window.Skills.tasks;
  const AUDIO = window.SKILLS_AUDIO || {};
  const byId = Object.fromEntries(TASKS.map(t => [t.id, t]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICON = {
    back: I('<path d="M19 12H5M11 18l-6-6 6-6"/>'), arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    check: I('<path d="M20 6 9 17l-5-5"/>'), x: I('<path d="M18 6 6 18M6 6l12 12"/>'),
    restart: I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    reading: I('<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>'),
    use: I('<path d="M4 20 10 4h1l6 16M6.5 14h9"/><path d="M19 4v6"/>'),
    writing: I('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
    listening: I('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>'),
    speaking: I('<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'), mic: I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'), play: I('<path d="M7 5l12 7-12 7z"/>'),
    video: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>'),
    clock: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), exam: I('<path d="M9 4h6l1 2h3v15H5V6h3z"/><path d="M9 12l2 2 4-4"/>'), copy: I('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>')
  };

  const SKILLS = [
    ["reading", "Reading", "Understand the main ideas, details, opinions and the structure of texts."],
    ["use", "Use of English", "Grammar and vocabulary in context: collocations, word formation and transformations."],
    ["writing", "Writing", "Exam-style writing tasks with self-assessment checklists and annotated model answers."],
    ["listening", "Listening", "Recordings in the format of the Cambridge exams: listen twice, answer, then read the transcript."],
    ["speaking", "Speaking", "Interview, photographs, tasks with a partner and discussion, with timers and sample answers."],
    ["video", "Video Comprehension", "Short educational videos, each with three tasks: true or false, multiple choice and sentence completion."]
  ];
  const skillName = k => (SKILLS.find(s => s[0] === k) || [k, k])[1];
  /* Cambridge English exams, part by part: every task with exam + part belongs to one part (data/exams.js) */
  const EXAMS = [
    { id: "a2", name: "A2 Key", level: 2, desc: "Cambridge English A2 Key (KET): Reading and Writing in seven parts, Listening in five and Speaking in two.", parts: [
      ["r1", "Reading and Writing Part 1", "Short texts", "Six short texts – signs, notices, messages, emails. For each one, choose what it says (3 options)."],
      ["r2", "Reading and Writing Part 2", "Multiple matching", "Three short texts by or about three people, and seven questions: choose the text (A, B or C) that answers each one."],
      ["r3", "Reading and Writing Part 3", "Multiple choice", "A longer text – an article or a story – with five questions (3 options)."],
      ["r4", "Reading and Writing Part 4", "Multiple-choice cloze", "A factual text with six gaps: choose the word that fits each gap (3 options). Vocabulary: meaning, collocations, words that go together."],
      ["r5", "Reading and Writing Part 5", "Open cloze", "One or two short emails with six gaps: write one word in each gap. Grammar words: prepositions, pronouns, auxiliaries, articles…"],
      ["w6", "Reading and Writing Part 6", "Email or note", "Write a short email or note that covers three points. 25 words or more."],
      ["w7", "Reading and Writing Part 7", "Picture story", "Look at three pictures and write the story they show. 35 words or more."],
      ["l1", "Listening Part 1", "Short conversations", "Five short conversations: for each question, choose the correct picture (3 options)."],
      ["l2", "Listening Part 2", "Gap fill", "One speaker gives information: complete five notes with a word, a number, a date or a time."],
      ["l3", "Listening Part 3", "Multiple choice", "A longer conversation between two people, with five questions (3 options)."],
      ["l4", "Listening Part 4", "Multiple choice", "Five short recordings – conversations and monologues – with one question each (3 options)."],
      ["l5", "Listening Part 5", "Matching", "A conversation: match five people or things to the right option from a list of eight (A–H)."],
      ["s1", "Speaking Part 1", "Interview", "Easy questions about yourself and two topics, then a longer answer: “Tell me something about …”."],
      ["s2", "Speaking Part 2", "Discussion with pictures", "Five pictures on one topic: talk about them with your partner, then answer the examiner’s questions."]
    ] },
    { id: "b1", name: "B1 Preliminary", level: 3, desc: "Cambridge English B1 Preliminary (PET): Reading in six parts, Writing in two, Listening in four and Speaking in four.", parts: [
      ["r1", "Reading Part 1", "Short texts", "Five short texts – notices, labels, messages, emails. For each one, choose what it says (3 options)."],
      ["r2", "Reading Part 2", "Matching", "Five people want something: read eight short texts and choose the best one for each person."],
      ["r3", "Reading Part 3", "Multiple choice", "A longer text with five questions (4 options) on details, opinions, feelings and the writer’s purpose."],
      ["r4", "Reading Part 4", "Gapped text", "Five sentences have been removed from a text: choose the one that fits each gap. Three sentences are extra."],
      ["r5", "Reading Part 5", "Multiple-choice cloze", "A short text with six gaps: choose the word that fits each gap (4 options). Vocabulary: collocations, phrasal verbs, words that are easily confused."],
      ["r6", "Reading Part 6", "Open cloze", "A short text with six gaps: write one word in each gap. Grammar words: prepositions, pronouns, auxiliaries, articles…"],
      ["w1", "Writing Part 1", "Email", "Read an email and the notes on it, then write your answer using all the notes. About 100 words."],
      ["w2", "Writing Part 2", "Article or story", "Choose one task: an article or a story. About 100 words."],
      ["l1", "Listening Part 1", "Multiple choice with pictures", "Seven short recordings: for each question, choose the correct picture (3 options)."],
      ["l2", "Listening Part 2", "Multiple choice", "Six short conversations with one question each (3 options) on feelings, opinions and agreement."],
      ["l3", "Listening Part 3", "Gap fill", "One speaker gives information: complete six notes with one or two words, a number, a date or a time."],
      ["l4", "Listening Part 4", "Multiple choice", "An interview with six questions (3 options)."],
      ["s1", "Speaking Part 1", "Interview", "Questions from the examiner about yourself: daily life, likes and dislikes, past and future."],
      ["s2", "Speaking Part 2", "Photo description", "Describe one colour photograph on your own for about a minute."],
      ["s3", "Speaking Part 3", "Collaborative task", "A situation and seven ideas: discuss them with your partner and choose the best one."],
      ["s4", "Speaking Part 4", "General conversation", "Questions on the topic of Part 3: experiences, likes and opinions."]
    ] },
    { id: "b2", name: "B2 First", level: 4, desc: "Cambridge English B2 First (FCE): Reading and Use of English in seven parts, Writing in two and Listening in four.", parts: [
      ["u1", "Reading and Use of English Part 1", "Multiple-choice cloze", "A text with eight gaps: choose the word that fits each gap (4 options). Collocations, fixed phrases, phrasal verbs, linking words."],
      ["u2", "Reading and Use of English Part 2", "Open cloze", "A text with eight gaps: write one word in each gap. Grammar and fixed expressions."],
      ["u3", "Reading and Use of English Part 3", "Word formation", "A text with eight gaps: change the word in capitals to make the word that fits (prefixes, suffixes, plurals…)."],
      ["u4", "Reading and Use of English Part 4", "Key word transformation", "Six sentences: complete the second sentence so that it means the same as the first, using the word given (2–5 words)."],
      ["u5", "Reading and Use of English Part 5", "Multiple choice", "A long text with six questions (4 options) on detail, opinion, attitude, purpose and meaning from context."],
      ["u6", "Reading and Use of English Part 6", "Gapped text", "Six sentences have been removed from a text: choose the one that fits each gap. One sentence is extra."],
      ["u7", "Reading and Use of English Part 7", "Multiple matching", "One long text in sections or several short texts: match ten statements to the right section."],
      ["w1", "Writing Part 1", "Essay", "Write an essay giving your opinion on a question, using the two notes and an idea of your own. 140–190 words."],
      ["w2", "Writing Part 2", "Article, email, letter, review or report", "Choose one task from a choice of three. 140–190 words."],
      ["l1", "Listening Part 1", "Multiple choice", "Eight short extracts – monologues or conversations – with one question each (3 options): gist, opinion, attitude, purpose, agreement."],
      ["l2", "Listening Part 2", "Sentence completion", "A talk by one speaker: complete ten sentences with a word or short phrase you hear."],
      ["l3", "Listening Part 3", "Multiple matching", "Five short monologues on one theme: for each speaker, choose the right option from a list of eight (A–H)."],
      ["l4", "Listening Part 4", "Multiple choice", "An interview or conversation with seven questions (3 options) on opinions, attitudes and details."]
    ] },
    { id: "c1", name: "C1 Advanced", level: 5, desc: "Cambridge English C1 Advanced (CAE): Reading and Use of English in eight parts, Writing in two, Listening in four and Speaking in four.", parts: [
      ["u1", "Reading and Use of English Part 1", "Multiple-choice cloze", "A text with eight gaps: choose the word that fits each gap (4 options). Collocations, fixed phrases, idioms and fine differences of meaning."],
      ["u2", "Reading and Use of English Part 2", "Open cloze", "A text with eight gaps: write one word in each gap. Grammar, fixed phrases, linking words and phrasal verbs."],
      ["u3", "Reading and Use of English Part 3", "Word formation", "A text with eight gaps: change the word in capitals to make the word that fits. Often two changes: a prefix and a suffix, or a change inside the word."],
      ["u4", "Reading and Use of English Part 4", "Key word transformation", "Six sentences: complete the second sentence so that it means the same as the first, using the word given (3–6 words)."],
      ["u5", "Reading and Use of English Part 5", "Multiple choice", "A long text with six questions (4 options) on detail, opinion, attitude, implication, purpose and the organisation of the text."],
      ["u6", "Reading and Use of English Part 6", "Cross-text multiple matching", "Four short texts by four writers on the same topic: four questions on where their opinions agree and where they differ."],
      ["u7", "Reading and Use of English Part 7", "Gapped text", "Six paragraphs have been removed from a long text: choose the one that fits each gap. One paragraph is extra."],
      ["u8", "Reading and Use of English Part 8", "Multiple matching", "One long text in sections or several short texts: match ten statements to the right section."],
      ["w1", "Writing Part 1", "Essay", "Write an essay on two of the three points in the notes, saying which is more important and why. 220–260 words."],
      ["w2", "Writing Part 2", "Letter, email, proposal, report or review", "Choose one task from a choice of formats. 220–260 words."],
      ["l1", "Listening Part 1", "Multiple choice", "Three short conversations with two questions each (3 options): opinion, attitude, agreement, purpose."],
      ["l2", "Listening Part 2", "Sentence completion", "A talk by one speaker: complete eight sentences with the words you hear."],
      ["l3", "Listening Part 3", "Multiple choice", "An interview or discussion with six questions (4 options) on opinions, attitudes and details."],
      ["l4", "Listening Part 4", "Multiple matching", "Five short monologues on one theme and two tasks: for each speaker, choose the right option from two lists of eight."],
      ["s1", "Speaking Part 1", "Interview", "Questions from the examiner about you, your interests, your experiences and your plans."],
      ["s2", "Speaking Part 2", "Long turn", "Three photographs: compare two of them and answer two questions in one minute. Then a short question about your partner’s photographs."],
      ["s3", "Speaking Part 3", "Collaborative task", "A question with five ideas to discuss with your partner, then a different question on which to reach a decision."],
      ["s4", "Speaking Part 4", "Discussion", "Questions on the topic of Part 3, more and more abstract: develop, justify and compare opinions."]
    ] }
  ];
  const examById = Object.fromEntries(EXAMS.map(x => [x.id, x]));
  const partOf = t => { const x = examById[t.exam]; const p = x && x.parts.find(p => p[0] === t.part); return p ? { exam: x, part: p } : null; };
  const CEFR = { 2: "A2", 3: "B1", 4: "B2", 5: "C1" };
  const LEVELS = [2, 3, 4, 5];
  const TYPES = { notices: "Short texts", rmc: "Multiple choice", gapped: "Gapped text", match: "Multiple matching", cross: "Cross-text multiple matching", mcc: "Multiple-choice cloze", open: "Open cloze",
    wf: "Word formation", kwt: "Key word transformation", lmc: "Multiple choice", lpic: "Multiple choice with pictures", lmatch: "Multiple matching", complete: "Sentence completion",
    vmc: "Multiple choice", vtf: "True or false", vmatch: "Matching", vcomplete: "Note completion", vsentences: "Sentence completion" };
  const INSTR = {
    notices: ["For each question, choose the correct answer."],
    rmc: ["Read the text and the questions. For each question, choose the correct answer."],
    gapped: ["Some sentences have been removed from the article. Choose the sentence that fits each gap.", "There is one extra sentence that you do not need."],
    match: ["Read the texts. For each question, choose the correct person.", "Each person may be chosen more than once."],
    cross: ["Read the four texts. For each question, choose the correct writer.", "The writers may be chosen more than once."],
    mcc: ["Read the text and choose the word that best fits each gap."],
    open: ["Read the text and write one word in each gap."],
    wf: ["Use the word in capitals to form a word that fits in each gap."],
    kwt: ["Complete the second sentence so that it has a similar meaning to the first sentence, using the word given.", "Do not change the word given."],
    lmc: ["Listen to the recording and choose the correct answer for each question.", "You can listen twice."],
    lpic: ["For each question, choose the correct picture.", "You can listen twice."],
    lmatch: ["Listen and choose the correct answer for each item.", "You can listen twice."],
    complete: ["Listen and complete the sentences with a word or a short phrase.", "You can listen twice."],
    vmc: ["Watch the video and choose the best answer for each question.", "You can watch it as many times as you need."],
    vtf: ["Watch the video and decide whether each statement is true or false.", "You can watch it as many times as you need."],
    vmatch: ["Watch the video and do the matching task.", "You can watch it as many times as you need."],
    vcomplete: ["Watch the video and complete the notes with a word or a short phrase.", "You can watch it as many times as you need."],
    vsentences: ["Watch the video and complete the sentences with the words you hear (1–3 words or a number).", "You can watch it as many times as you need."]
  };
  const chip = l => B.chip(l, `${B.get(l).name} · ${CEFR[l]}`);
  /* Exercise headers (shared vocabulary in assets/js/exercises.js): TYPE · Title · Instruction */
  const EX = window.DojoEx;
  const TYPE_KEY = { notices: "readingShort", rmc: "readingMC", gapped: "readingGapped", match: "readingMatch", cross: "readingCross", mcc: "useMCC", open: "useOpen", wf: "useWF", kwt: "useKWT",
    lmc: "listeningMC", lpic: "listeningMC", lmatch: "listeningMatch", complete: "listeningSentences", vmc: "listeningMC", vtf: "listeningTF", vmatch: "listeningMatch", vcomplete: "listeningNotes", vsentences: "listeningSentences" };
  const typeLabel = t => t.type === "write" ? EX.TYPE.writing(t.genre) : EX.TYPE[TYPE_KEY[t.type]];
  const instruction = t => t.type === "write" ? "Read the task and write your answer. Then check it with the checklist and compare it with the model answer."
    : (t.instr || INSTR[t.type]).map(x => `<span>${x}</span>`).join(" ") + (t.type === "kwt" ? ` <span>Use between ${t.words.split("–")[0]} and ${t.words.split("–")[1]} words, including the word given.</span>` : "");

  /* ---------------- answer checking ---------------- */
  // capital letters, extra spaces, final punctuation and curly apostrophes are ignored; contractions are expanded
  function variants(s) {
    s = String(s || "").toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/\s+/g, " ").trim().replace(/[.!?,;:]+$/g, "").trim();
    s = s.replace(/\blet's\b/g, "let us").replace(/\bwon't\b/g, "will not").replace(/\bcan't\b/g, "cannot").replace(/\bcan not\b/g, "cannot").replace(/n't\b/g, " not")
      .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will");
    // 's (is / has) and 'd (had / would) are read one by one: "If you'd known, you'd have come" = had … would
    let out = [s];
    for (const [re, a, b] of [[/'s\b/, " is", " has"], [/'d\b/, " had", " would"]])
      while (out.length < 64 && out.some(x => re.test(x))) out = out.flatMap(x => re.test(x) ? [x.replace(re, a), x.replace(re, b)] : [x]);
    return out.map(x => x.replace(/\s+/g, " ").trim());
  }
  const accepts = (list, given) => { const g = variants(given); return !!String(given || "").trim() && list.some(a => variants(a).some(v => g.includes(v))); };

  /* ---------------- audio ---------------- */
  // the recording of a text, when there is one (texts without a recording simply have none)
  const player = (id, label) => AUDIO[id] && !(cur && cur.exam)
    ? `<div class="audio-box"><span class="al">${ICON.listening}${label}</span><audio controls preload="none" src="audio/${esc(AUDIO[id])}"></audio></div>` : "";

  /* ---------------- authentic video (official embedded player, privacy-enhanced mode) ---------------- */
  const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  // provider "ted": TED's own player (embed.ted.com, whole talk, fewer ads); otherwise YouTube with the segment start and end
  const videoSrc = v => v.provider === "ted"
    ? `https://embed.ted.com/talks/lang/en/${encodeURIComponent(v.slug)}`
    : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?start=${v.start || 0}${v.end ? `&end=${v.end}` : ""}&rel=0&modestbranding=1&playsinline=1`;
  const videoPane = t => { const v = t.video; return `<div class="video-box">
    <div class="vframe"><iframe id="vid" src="${videoSrc(v)}" title="${esc(v.speaker + ": " + v.title)}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <div class="vmeta">${v.provider === "ted" ? `<span>${ICON.listening}<span>Whole video</span> <b translate="no">${mmss(v.end)}</b></span><button class="btn soft sm" type="button" data-act="restart-video">${ICON.restart} Restart the video</button>`
      : `<span>${ICON.listening}<span>Segment</span> <b translate="no">${mmss(v.start || 0)} – ${mmss(v.end)}</b></span><button class="btn soft sm" type="button" data-act="restart-video">${ICON.restart} Restart the segment</button>`}</div>
    <p class="vcredit"><span translate="no">${esc(v.speaker)}, “${esc(v.title)}”, <a href="${esc(v.page)}" target="_blank" rel="noopener">${esc(v.source)}</a>. ${esc(v.credit)}</span></p>
    <a class="btn soft sm" id="trLink" href="${esc(v.transcript)}" target="_blank" rel="noopener" hidden>Official transcript ↗</a></div>`; };

  // the task on the page: {t, checked, check(), reset(), reveal()}; in a mock examination every part has its own
  // (exam: true, off: questions before this part, so that the numbers run from 1 to 52, score: [marks, total])
  let cur = null;
  const num = i => i + 1 + ((cur && cur.off) || 0);

  /* ---------------- router ---------------- */
  $("#tabs").innerHTML = [["home", "Overview"], ["exams", "Cambridge Exams"], ...SKILLS.map(s => [s[0], s[1]])].map(([k, l]) => `<a class="tab" href="#${k}" data-tab="${k}">${l}</a>`).join("");
  const view = () => $("#view");
  function route() {
    if (window.SkillsB2 && !window.SkillsB2.leave()) return; // a mock examination is under way and the student stays on it
    cur = null;
    const h = location.hash.replace(/^#\/?/, "") || "home";
    const task = h.startsWith("t-") ? byId[h.slice(2)] : null;
    const pm = /^p-(a2|b1|b2|c1)-([a-z]\d)$/.exec(h), part = pm && examById[pm[1]] && examById[pm[1]].parts.find(p => p[0] === pm[2]);
    const b2 = !!window.SkillsB2 && window.SkillsB2.owns(h);
    const tab = b2 ? window.SkillsB2.tab(h) : task ? (task.exam ? "exams" : task.skill) : part || h === "exams" ? "exams" : SKILLS.some(s => s[0] === h) ? h : "home";
    $$(".tab").forEach(a => { const on = a.dataset.tab === tab; a.classList.toggle("active", on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    window.Dojo.toView();
    if (b2) return window.SkillsB2.render(h, view(), API);
    if (task) return renderTask(task);
    if (part) return renderPart(examById[pm[1]], part);
    if (tab === "exams") return renderExams();
    if (tab === "home") return renderHome();
    return renderSkill(tab);
  }
  window.addEventListener("hashchange", route);

  /* ---------------- OVERVIEW ---------------- */
  function renderHome() {
    view().innerHTML = `
      <div class="vhead"><p>Practise the four skills tested in international English exams at levels A2, B1, B2 and C1. Every text and task is original, and every answer comes with an explanation.</p></div>
      ${window.Dojo.list([window.Dojo.row({ href: "#exams", badge: ICON.exam, title: "Cambridge Exams", sub: "A2 Key, B1 Preliminary, B2 First and C1 Advanced, part by part and as complete mock examinations.",
        meta: EXAMS.map(x => `<i class="bdot" style="background:${B.get(x.level).color}"></i>${CEFR[x.level]} ${TASKS.concat(window.SkillsB2.speaking).filter(t => t.exam === x.id).length}`).join(" ") }), window.Dojo.row({ href: "#b2", badge: ICON.check, title: "B2 First: complete preparation", sub: "Mock examinations with timer and marks, practice for every part in three stages, Speaking tasks and strategies.",
        meta: `<i class="bdot" style="background:${B.get(4).color}"></i>B2` })].concat(SKILLS.map(([k, name, desc]) => {
        const ts = tasksOf(k);
        return window.Dojo.row({ href: `#${k}`, badge: ICON[k], title: name, sub: desc, meta: LEVELS.map(l => `<i class="bdot" style="background:${B.get(l).color}"></i>${CEFR[l]} ${ts.filter(t => t.level === l).length}`).join(" ") });
      })))}
      <div class="card sk-note"><h3>How it works</h3><ul>
        <li>Choose a skill and a level, then a task.</li>
        <li>Do the task, then press “Check answers” to see what is right and why.</li>
        <li>In Writing you assess your own text with a checklist and compare it with a model answer.</li>
        <li>Nothing is saved: you can repeat every task as often as you like.</li></ul></div>`;
  }

  /* ---------------- SKILL page ---------------- */
  // a task that is also in Cambridge Exams says so: the exam and the part (A2 Key · Part 3, B1 Preliminary · Writing Part 1…)
  const examTag = t => { const ep = partOf(t); return ep ? `<span class="sk-exam" translate="no">${esc(ep.exam.name)} · ${esc(ep.part[1].replace(/^Reading and (Use of English|Writing) /, ""))}</span>` : ""; };
  // the level filter, shared by the skills and by Cambridge Exams: the level chosen stays on from one page to the next
  const filter = { level: "all" };
  const LEVEL_BAR = `<div class="seg lv-filter" id="skLevels" role="group" aria-label="Level"></div><div id="skList"></div>`;
  const drawLevels = () => { $("#skLevels").innerHTML = [["all", "All levels"], ...LEVELS.map(l => [String(l), CEFR[l]])].map(([v, l]) => `<button type="button" data-level="${v}" class="${filter.level === v ? "on" : ""}">${v !== "all" ? `<i class="bdot" style="background:${B.get(+v).color}"></i>` : ""}${l}</button>`).join(""); };
  const onLevel = draw => $("#skLevels").addEventListener("click", e => { const b = e.target.closest("[data-level]"); if (b) { filter.level = b.dataset.level; draw(); } });
  // the Speaking tasks are built by b2.js, which gives them ready for the lists: { level, href, title, type, tag, time }
  const tasksOf = k => k === "speaking" ? window.SkillsB2.speaking : TASKS.filter(t => t.skill === k);
  // the type of a task is the heading of its group, so the row shows only the topic
  const skillRow = t => window.Dojo.row(t.href
    ? { href: t.href, title: esc(t.title), notr: true, meta: `<span class="sk-exam" translate="no">${esc(t.tag)}</span>${ICON.clock}${t.time} min` }
    : { href: `#t-${t.id}`, title: esc(t.title), notr: true, sub: esc(t.topic), meta: `${examTag(t)}${ICON.clock}${t.time} min` });
  /* Inside each level the tasks are grouped by type, in the order of the exam parts (Part 1, Part 2 …);
     tasks that belong to no exam part come after them. */
  const typeOf = t => t.href ? t.type : typeLabel(t);
  const partNo = t => { const m = t.href ? /Part (\d+)/.exec(t.tag || "") : /(\d+)$/.exec(t.part || ""); return m && (t.href || partOf(t)) ? +m[1] : 99; };
  function grouped(list) {
    const order = list.map((t, i) => ({ t, i, p: partNo(t), k: typeOf(t) }));
    const first = {}; order.forEach(o => { const g = o.p + "|" + o.k; if (!(g in first)) first[g] = o.i; });
    order.sort((a, b) => a.p - b.p || first[a.p + "|" + a.k] - first[b.p + "|" + b.k] || a.i - b.i);
    const groups = [];
    order.forEach(o => { const g = groups[groups.length - 1]; if (g && g.p === o.p && g.k === o.k) g.items.push(o.t); else groups.push({ p: o.p, k: o.k, items: [o.t] }); });
    return groups.map(g => `<h4 class="ty-head">${esc(g.k.replace(/^[A-Z][a-z]+( of English)? – /, "").replace(/^./, c => c.toUpperCase()))}${g.p < 99 ? ` <span>Part ${g.p}</span>` : ""}</h4>${window.Dojo.list(g.items.map(skillRow))}`).join("");
  }
  function renderSkill(k) {
    if (k === "speaking") window.SkillsB2.seen(true);
    const desc = (SKILLS.find(s => s[0] === k) || [])[2] || "";
    const draw = () => {
      const ts = tasksOf(k).filter(t => (filter.level === "all" || t.level === +filter.level));
      drawLevels();
      $("#skList").innerHTML = LEVELS.filter(l => ts.some(t => t.level === l)).map(l => `
        <div class="lv-head">${chip(l)}</div>
        ${grouped(ts.filter(t => t.level === l))}`).join("")
        || `<div class="card empty"><h3>No tasks at this level yet</h3>New tasks are added regularly.</div>`;
    };
    view().innerHTML = `<div class="vhead"><h2>${skillName(k)}</h2><p>${desc}</p></div>
      ${LEVEL_BAR}`;
    draw();
    onLevel(draw);
  }

  /* ---------------- CAMBRIDGE EXAMS: the parts of A2 Key, B1 Preliminary, B2 First and C1 Advanced ---------------- */
  const inPart = (x, p) => (p[0][0] === "s" ? window.SkillsB2.speaking : TASKS).filter(t => t.exam === x.id && t.part === p[0]);
  function renderExams() {
    const draw = () => {
      drawLevels();
      $("#skList").innerHTML = EXAMS.filter(x => filter.level === "all" || x.level === +filter.level).map(x => `<div class="lv-head">${chip(x.level)}</div>${window.Dojo.list([x.id === "b2" ? window.Dojo.row({ href: "#b2", badge: ICON.check, color: B.get(4).color, title: "B2 First: complete preparation", sub: "Mock examinations, practice in three stages, Speaking and strategies." })
        : window.Dojo.row({ href: `#${x.id}-mocks`, badge: ICON.check, color: B.get(x.level).color, title: "Complete Mock Examinations", sub: "Whole papers in exam conditions: timer, marks for every part and review of your mistakes.", meta: `${window.SkillsB2.mocks(x.id)} exams` })])}${window.Dojo.list(x.parts.map(p => {
        const n = inPart(x, p).length;
        return window.Dojo.row({ href: `#p-${x.id}-${p[0]}`, badge: p[0].toUpperCase().replace(/^([A-Z])/, (m, c) => "WLS".includes(c) ? c : "P"), color: B.get(x.level).color, title: `${p[1]} · ${p[2]}`, sub: p[3], meta: `${n} ${n === 1 ? "task" : "tasks"}` });
      }), x.name)}`).join("");
    };
    view().innerHTML = `<div class="vhead"><h2>Cambridge Exams</h2><p>Practise every part of the Cambridge English exams A2 Key, B1 Preliminary, B2 First and C1 Advanced. All the texts and tasks are original, written in the format of the exam, and every answer comes with an explanation.</p></div>
      ${LEVEL_BAR}`;
    draw();
    onLevel(draw);
  }
  function renderPart(x, p) {
    const ts = inPart(x, p);
    if (p[0][0] === "s") window.SkillsB2.seen(false);
    view().innerHTML = `<a class="back" href="${x.id === "b2" ? "#b2" : "#exams"}">${ICON.back} ${x.id === "b2" ? "B2 First: complete preparation" : "Cambridge Exams"}</a>
      <div class="vhead"><div class="tk-chips">${chip(x.level)}<span class="tk-type">${esc(x.name)}</span></div><h2>${esc(p[1])} · ${esc(p[2])}</h2><p>${esc(p[3])}</p></div>
      ${ts.length ? window.Dojo.list(ts.map(t => window.Dojo.row({ href: t.href || `#t-${t.id}`, title: esc(t.title), notr: true, sub: t.href ? esc(t.type) : `${esc(typeLabel(t))} · ${esc(t.topic)}`, meta: `${window.SkillsB2.tag(t)}${ICON.clock}${t.time} min` }))) : `<div class="card empty"><h3>No tasks yet</h3>New tasks are added regularly.</div>`}`;
  }

  /* ---------------- TASK page ---------------- */
  function renderTask(t) {
    cur = { t, checked: false };
    const ep = partOf(t);
    const head = `<a class="back" href="${ep ? `#p-${ep.exam.id}-${ep.part[0]}` : `#${t.skill}`}">${ICON.back} ${ep ? esc(`${ep.exam.name} · ${ep.part[1]}`) : skillName(t.skill)}</a>
      <div class="tk-head"><div class="tk-chips">${chip(t.level)}${ep ? `<span class="tk-exam">${esc(ep.exam.name)} · ${esc(ep.part[1])}</span>` : ""}<span class="tk-type">${esc(typeLabel(t))}</span><span class="tk-time">${ICON.clock}${t.time} min</span></div>
      <h2>${esc(t.title)}</h2><p class="tk-intro">${instruction(t)}</p></div>
      ${t.intro ? `<p class="tk-context">${esc(t.intro)}</p>` : ""}`;
    const foot = `<div class="tk-foot" id="tkFoot"></div><div id="tkResult" aria-live="polite"></div>`;
    view().innerHTML = head + `<div id="tkBody"></div>` + (t.type === "write" ? "" : foot);
    BUILD()[t.type](t, $("#tkBody"));
    if (t.type !== "write") drawFoot();
  }
  const BUILD = () => ({ notices: buildNotices, rmc: buildChoice, lmc: buildChoice, lpic: buildPictures, lmatch: buildListenMatch, gapped: buildGapped, match: buildMatch, cross: buildMatch, mcc: buildCloze, open: buildCloze, wf: buildCloze, kwt: buildKwt, complete: buildComplete, write: buildWriting,
      vmc: buildChoice, vtf: buildTrueFalse, vmatch: buildVideoMatch, vcomplete: buildComplete, vsentences: buildComplete });
  /* what the pages of the examinations (b2.js) use: mount(task, box, off) builds a task without header and buttons and returns its state;
     focus(state) makes it the active one; grade(state) checks it and returns [marks, total] */
  const API = {
    B, ICON, EXAMS, TASKS, byId, esc, toast, chip, typeLabel, instruction, countWords: s => countWords(s), writingTask: t => writingTask(t),
    mount(t, box, off) { cur = { t, checked: false, exam: true, off }; BUILD()[t.type](t, box); return cur; },
    focus(c) { cur = c; },
    grade(c) { cur = c; c.warned = true; c.check(); c.checked = true; return c.score; }
  };
  function drawFoot() {
    $("#tkFoot").innerHTML = cur.checked
      ? `<button class="btn soft" type="button" data-act="reset">${ICON.restart} Try again</button><button class="btn" type="button" data-act="reveal">Show all answers</button>`
      : `<button class="btn ink lg" type="button" data-act="check">${ICON.check} Check answers</button>`;
  }
  function showResult(ok, n) {
    if (cur && cur.exam) { cur.score = [ok, n]; return; }
    const pct = Math.round(ok / n * 100);
    if (cur) window.Dojo && window.Dojo.result && window.Dojo.result({ title: cur.t.title, type: typeLabel(cur.t), score: ok, total: n });
    $("#tkResult").innerHTML = `<div class="card tk-result"><div class="score">${ok}<span> / ${n}</span></div>
      <p><b>${pct >= 80 ? "Excellent work." : pct >= 60 ? "Good progress." : "Keep training."}</b> <span>Read the explanations to see why each answer is right.</span></p>
      <div class="bar"><span style="width:${pct}%;background:${pct >= 80 ? "var(--ok)" : pct >= 60 ? "var(--kincha)" : "var(--shu)"}"></span></div></div>`;
  }
  const why = (text, ok, time, quote) => `<div class="why ${ok ? "good" : "bad"}"><b>${ok ? "Correct." : "Not quite."}</b> <span translate="no">${esc(text)}</span>${time ? ` <span class="tchip" translate="no">${esc(time)}</span>` : ""}${quote ? `<p class="evq"><span>In the recording</span> <q translate="no">${esc(quote)}</q></p>` : ""}</div>`;
  // recorded listening: the last field of an answer is the words of the recording that give it; in a video task it is a time
  const whyX = (t, text, ok, extra) => t.script ? why(text, ok, null, extra) : why(text, ok, extra);

  /* ----- recorded listening (exam format): the recording can be played twice before the answers are checked;
     the transcript (speaker labels without "#2", no [pause] marks) opens after checking ----- */
  const spName = sp => sp.replace(/#\d+$/, "");
  const spoken = l => l.replace(/\s*\[pause [\d.]+\]\s*/g, " ").replace(/\{([^|}]+)\|[^}]+\}/g, "$1").trim();  // {written|said}: the transcript shows the written form
  const lisPane = t => `${AUDIO[t.id]
      ? `<div class="audio-box lis-audio"><span class="al">${ICON.listening}Recording</span><audio controls preload="none" id="lisAudio" src="audio/${esc(AUDIO[t.id])}"></audio><span class="plays" id="lisPlays">${t.twice ? "Every extract is played twice, as in the exam." : "You can listen twice."}</span></div>`
      : `<div class="audio-box lis-audio"><span class="al">${ICON.listening}Recording</span><span class="plays">The recording is being prepared: it will be ready in a few minutes.</span></div>`}
    <p class="tr-hint" id="trHint" hidden>Tap any word to hear the recording from that point.</p>
    <div class="transcript" id="tr" hidden translate="no">${t.script.map(([sp, l], i) => `<p data-l="${i}"${spName(sp) === "Narrator" ? ' class="narr"' : ""}><b>${esc(spName(sp))}:</b> ${spoken(l).split(/\s+/).map((w, j) => `<span class="w" data-w="${j}">${esc(w)}</span>`).join(" ")}</p>`).join("")}</div>
    <button class="btn soft sm" type="button" data-act="transcript" id="trBtn" disabled>Show transcript</button>`;
  function twoPlays(box) {
    const a = $("#lisAudio", box), info = $("#lisPlays", box); if (!a) return;
    let n = 0;
    a.addEventListener("ended", () => {
      if (cur.checked) return;
      n++;
      if (cur.t && cur.t.twice) n = 2; // the recording itself plays every extract twice
      if (n === 1) info.textContent = "You can listen once more.";
      else { a.controls = false; a.classList.add("spent"); info.textContent = "You have listened twice. Check your answers to listen again."; }
    });
  }
  function freePlays(box = document) {
    const a = $("#lisAudio", box); if (!a) return;
    a.controls = true; a.classList.remove("spent"); $("#lisPlays", box).textContent = "Listen again as many times as you like, and read the transcript.";
    followAudio(a, $("#tr", box), $("#trHint", box));
  }
  /* ----- the transcript follows the recording: the line and the word being said are highlighted; a word (or the button
     of a line) plays the recording from there. Times: audio/<recording>.json, made by tools/audio/align.py:
     {p: [[line, start, [start of each word], end], …]} in hundredths of a second; an extract played twice has two rows
     for each line. Without that file the transcript is plain text, as before. ----- */
  async function followAudio(a, tr, hint) {
    if (!tr || tr.dataset.sync) return; tr.dataset.sync = "loading";
    let rows;
    try { const r = await fetch(a.getAttribute("src").replace(/\.mp3$/, ".json")); if (!r.ok) throw 0; rows = (await r.json()).p; } catch (e) { delete tr.dataset.sync; return; }
    const lines = $$("p[data-l]", tr), words = lines.map(p => $$(".w", p));
    if (rows.some(([l, , ws]) => !words[l] || words[l].length !== ws.length)) return; // the script has changed since the recording
    tr.dataset.sync = "on"; tr.classList.add("synced"); hint.classList.add("on"); hint.hidden = tr.hidden;
    const label = (window.Dojo.t && window.Dojo.t("Listen from this line")) || "Listen from this line";
    lines.forEach(p => p.insertAdjacentHTML("afterbegin", `<button type="button" class="tr-play" aria-label="${esc(label)}" title="${esc(label)}">${ICON.play}</button>`));
    // the last item of a list of times that is not after t (-1: none)
    const last = (list, t, at) => { let lo = 0, hi = list.length; while (lo < hi) { const m = (lo + hi) >> 1; if (at(list[m]) <= t) lo = m + 1; else hi = m; } return lo - 1; };
    let line = null, word = null, raf = 0, hands = 0;
    const mark = (old, now) => { if (old !== now) { if (old) old.classList.remove("now"); if (now) now.classList.add("now"); } return now; };
    // keep the word in view, moving only the transcript, never the page; not while the reader is scrolling
    const inView = el => {
      if (tr.hidden || Date.now() - hands < 4000) return;
      const b = tr.getBoundingClientRect(), r = el.getBoundingClientRect();
      if (r.top < b.top + 24 || r.bottom > b.bottom - 60) tr.scrollTo({ top: tr.scrollTop + r.top - b.top - b.height * .3, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    };
    const draw = () => {
      const t = a.currentTime * 100 + 3, row = rows[last(rows, t, r => r[1])], on = row && t < row[3] + 40 && !(a.paused && !a.currentTime);
      line = mark(line, on ? lines[row[0]] : null);
      const was = word; word = mark(word, on ? words[row[0]][Math.max(0, last(row[2], t, x => x))] : null);
      if (word && word !== was) inView(word);
    };
    const loop = () => { draw(); raf = a.paused ? 0 : requestAnimationFrame(loop); };
    const start = () => { if (!raf) loop(); };
    ["play", "playing"].forEach(ev => a.addEventListener(ev, start));
    ["seeking", "seeked", "timeupdate", "pause"].forEach(ev => a.addEventListener(ev, draw));
    ["wheel", "touchmove"].forEach(ev => tr.addEventListener(ev, () => { hands = Date.now(); }, { passive: true }));
    const playFrom = t => {
      const go = () => { a.currentTime = Math.max(0, t / 100 - .04); };
      hands = 0;
      if (a.readyState) go(); else a.addEventListener("loadedmetadata", go, { once: true });
      const p = a.play(); if (p) p.catch(() => {});
    };
    tr.addEventListener("click", e => {
      const p = e.target.closest("p[data-l]"), w = e.target.closest(".w"), b = e.target.closest(".tr-play");
      if (!p || !(w || b) || (w && !getSelection().isCollapsed)) return; // selecting text to copy it is not a tap
      const at = r => w ? r[2][+w.dataset.w] : r[1], now = a.currentTime * 100;
      const found = rows.filter(r => r[0] === +p.dataset.l).map(at).sort((x, y) => Math.abs(x - now) - Math.abs(y - now)); // played twice: the nearer one
      if (found.length) playFrom(found[0]);
    });
    draw();
  }
  const showTranscript = () => { const a = $("#trLink"); if (a) a.hidden = false; };

  /* ----- multiple choice (reading and listening); options appear in a random order ----- */
  function buildChoice(t, box) {
    const listening = t.type === "lmc" || t.type === "vmc";
    const left = t.video ? videoPane(t) : listening
      ? lisPane(t)
      : `${player(t.id, "Listen to the text")}<article class="passage" translate="no">${t.text.map(p => `<p>${esc(p)}</p>`).join("")}</article>`;
    box.innerHTML = `<div class="split${listening ? " lis" : ""}"><div class="pane">${left}</div><div class="pane qs">${t.questions.map(([q, opts], i) => `${t.heads && t.heads[i] ? `<p class="qhead" translate="no">${esc(t.heads[i])}</p>` : ""}
      <div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${num(i)}</span>${esc(q)}</p>
      <div class="ch" translate="no">${shuffle(opts.map((o, j) => j)).map((j, pos) => `<button type="button" class="chb" data-o="${j}"><span class="k">${"ABCD"[pos]}</span><span>${esc(opts[j])}</span></button>`).join("")}</div><div class="exp"></div></div>`).join("")}</div></div>`;
    const sel = {};
    box.addEventListener("click", e => {
      const b = e.target.closest(".chb"); if (!b || cur.checked) return;
      const q = b.closest(".qitem"); sel[q.dataset.q] = +b.dataset.o; $$(".chb", q).forEach(x => x.classList.toggle("on", x === b));
    });
    cur.check = () => {
      if (Object.keys(sel).length < t.questions.length && !confirm1()) return false;
      let ok = 0;
      t.questions.forEach(([, , ans, w, time], i) => {
        const q = $(`.qitem[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".chb", q).forEach(x => { x.disabled = true; const o = +x.dataset.o; if (o === ans) x.classList.add("right"); else if (o === sel[i]) x.classList.add("wrong"); });
        $(".exp", q).innerHTML = whyX(t, w, good, time);
      });
      if ($("#trBtn", box)) $("#trBtn", box).disabled = false; showTranscript(); freePlays(box);
      showResult(ok, t.questions.length); return true;
    };
    cur.reveal = () => {};
    if (listening && t.script) twoPlays(box);
  }

  /* ----- listening with pictures (A2 Key Listening Part 1): questions [question, [[image, description] ×3], answer, why, quote] ----- */
  function buildPictures(t, box) {
    box.innerHTML = `<div class="split lis"><div class="pane">${lisPane(t)}</div><div class="pane qs">${t.questions.map(([q, pics], i) => `
      <div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${num(i)}</span>${esc(q)}</p>
      <div class="pics">${pics.map(([src, alt], j) => `<button type="button" class="picb chb" data-o="${j}" aria-label="${"ABC"[j]}: ${esc(alt)}"><span class="k">${"ABC"[j]}</span><img src="${esc(src)}" alt="${esc(alt)}" width="200" height="150" loading="lazy" onerror="if(!this.dataset.retry){this.dataset.retry=1;setTimeout(()=>{this.src=this.getAttribute('src').split('?')[0]+'?r='+Date.now()},500)}"></button>`).join("")}</div><div class="exp"></div></div>`).join("")}</div></div>`;
    const sel = {};
    box.addEventListener("click", e => {
      const b = e.target.closest(".picb"); if (!b || cur.checked) return;
      const q = b.closest(".qitem"); sel[q.dataset.q] = +b.dataset.o; $$(".picb", q).forEach(x => x.classList.toggle("on", x === b));
    });
    cur.check = () => {
      if (Object.keys(sel).length < t.questions.length && !confirm1()) return false;
      let ok = 0;
      t.questions.forEach(([, pics, ans, w, quote], i) => {
        const q = $(`.qitem[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".picb", q).forEach(x => { x.disabled = true; const o = +x.dataset.o; if (o === ans) x.classList.add("right"); else if (o === sel[i]) x.classList.add("wrong"); });
        $(".exp", q).innerHTML = whyX(t, w, good, quote);
      });
      $("#trBtn", box).disabled = false; freePlays(box); showResult(ok, t.questions.length); return true;
    };
    cur.reveal = () => {};
    twoPlays(box);
  }

  /* ----- listening: matching (A2 Key Part 5, C1 Advanced Part 4 with two tasks)
     tasks: [{ ask, options: [[letter, text]], items: [[label, letter, why, quote]] }]; the items are numbered across tasks ----- */
  function buildListenMatch(t, box) {
    let n = 0;
    const all = [];
    box.innerHTML = `<div class="split lis"><div class="pane">${lisPane(t)}</div><div class="pane qs">${t.tasks.map((k, ti) => `
      ${t.tasks.length > 1 ? `<p class="qhead">Task ${["One", "Two"][ti]}</p>` : ""}<p class="which" translate="no">${esc(k.ask)}</p>
      <div class="sents" translate="no">${k.options.map(([l, d]) => `<div class="sent"><span class="k">${l}</span><span>${esc(d)}</span></div>`).join("")}</div>
      ${k.items.map(it => { const i = n++; all.push([ti, it]); return `<div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${num(i)}</span>${esc(it[0])}</p>
        <div class="ml">${k.options.map(([l]) => `<button type="button" class="mlb" data-l="${l}">${l}</button>`).join("")}</div><div class="exp"></div></div>`; }).join("")}`).join("")}</div></div>`;
    const sel = {};
    box.addEventListener("click", e => { const b = e.target.closest(".mlb"); if (!b || cur.checked) return; const q = b.closest(".qitem"); sel[q.dataset.q] = b.dataset.l; $$(".mlb", q).forEach(x => x.classList.toggle("on", x === b)); });
    cur.check = () => {
      if (Object.keys(sel).length < all.length && !confirm1()) return false;
      let ok = 0;
      all.forEach(([, [, ans, w, quote]], i) => {
        const q = $(`.qitem[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".mlb", q).forEach(x => { x.disabled = true; if (x.dataset.l === ans) x.classList.add("right"); else if (x.dataset.l === sel[i]) x.classList.add("wrong"); });
        $(".exp", q).innerHTML = whyX(t, w, good, quote);
      });
      $("#trBtn", box).disabled = false; freePlays(box); showResult(ok, all.length); return true;
    };
    cur.reveal = () => {};
    twoPlays(box);
  }

  /* ----- short texts (B1 Preliminary Reading Part 1): items [kind, text, [3 options], answer index, why] ----- */
  function buildNotices(t, box) {
    box.innerHTML = `${player(t.id, "Listen to the texts")}<div class="ntc-list">${t.items.map(([kind, text, opts], i) => `
      <div class="qitem ntc" data-q="${i}"><span class="qn">${num(i)}</span>
        <div class="ntc-text ntc-${esc(kind)}" translate="no">${esc(text).split("\n").map(l => `<p>${l}</p>`).join("")}</div>
        <div class="ch" translate="no">${shuffle(opts.map((o, j) => j)).map((j, pos) => `<button type="button" class="chb" data-o="${j}"><span class="k">${"ABC"[pos]}</span><span>${esc(opts[j])}</span></button>`).join("")}</div><div class="exp"></div></div>`).join("")}</div>`;
    const sel = {};
    box.addEventListener("click", e => {
      const b = e.target.closest(".chb"); if (!b || cur.checked) return;
      const q = b.closest(".qitem"); sel[q.dataset.q] = +b.dataset.o; $$(".chb", q).forEach(x => x.classList.toggle("on", x === b));
    });
    cur.check = () => {
      if (Object.keys(sel).length < t.items.length && !confirm1()) return false;
      let ok = 0;
      t.items.forEach(([, , , ans, w], i) => {
        const q = $(`.qitem[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".chb", q).forEach(x => { x.disabled = true; const o = +x.dataset.o; if (o === ans) x.classList.add("right"); else if (o === sel[i]) x.classList.add("wrong"); });
        $(".exp", q).innerHTML = why(w, good);
      });
      showResult(ok, t.items.length); return true;
    };
    cur.reveal = () => {};
  }

  /* ----- gapped text ----- */
  function buildGapped(t, box) {
    const L = t.sentences.map((_, i) => "ABCDEFGH"[i]);
    const gapHtml = n => `<span class="gslot" data-g="${n}"><label class="sr-only" for="g${n}">Gap ${n}</label><select id="g${n}" data-g="${n}"><option value="">${num(n - 1)} …</option>${L.map(l => `<option value="${l}">${num(n - 1)} · ${l}</option>`).join("")}</select><span class="gtext"></span></span>`;
    box.innerHTML = `<div class="split"><div class="pane">${player(t.id, "Listen to the text")}<article class="passage" translate="no">${t.text.map(p => `<p>${esc(p).replace(/\[(\d+)\]/g, (m, n) => gapHtml(n))}</p>`).join("")}</article></div>
      <div class="pane qs"><div class="sents" translate="no">${t.sentences.map(([s], i) => `<div class="sent"><span class="k">${L[i]}</span><span>${esc(s)}</span></div>`).join("")}</div><div class="exp-list" id="gexp"></div></div></div>`;
    box.addEventListener("change", e => { const s = e.target.closest("select[data-g]"); if (!s) return; const i = L.indexOf(s.value); s.parentElement.querySelector(".gtext").textContent = i >= 0 ? t.sentences[i][0] : ""; });
    const gaps = [...new Set(t.text.join(" ").match(/\[(\d+)\]/g).map(x => +x.slice(1, -1)))];
    cur.check = () => {
      const val = n => $(`select[data-g="${n}"]`, box).value;
      if (gaps.some(n => !val(n)) && !confirm1()) return false;
      let ok = 0;
      const exp = gaps.map(n => {
        const i = t.sentences.findIndex(s => s[1] === n), good = val(n) === L[i]; if (good) ok++;
        const slot = $(`.gslot[data-g="${n}"]`, box); slot.classList.add(good ? "right" : "wrong"); $("select", slot).disabled = true;
        return `<div class="exp-i"><b>${num(n - 1)} → ${L[i]}</b>${why(t.sentences[i][2], good)}</div>`;
      });
      t.sentences.forEach((x, i) => { if (!x[1]) exp.push(`<div class="exp-i"><b>${L[i]} – extra</b><div class="why">${esc(x[2])}</div></div>`); });
      $("#gexp", box).innerHTML = exp.join(""); showResult(ok, gaps.length); return true;
    };
    cur.reveal = () => gaps.forEach(n => { const i = t.sentences.findIndex(s => s[1] === n); const s = $(`select[data-g="${n}"]`, box); s.value = L[i]; s.parentElement.querySelector(".gtext").textContent = t.sentences[i][0]; });
  }

  /* ----- multiple matching ----- */
  function buildMatch(t, box) {
    const letters = t.sections.map(s => s[0]);
    box.innerHTML = `<div class="split"><div class="pane">${player(t.id, "Listen to the texts")}<article class="passage" translate="no">${t.sections.map(([l, name, text]) => `<section class="msec"><h4><span class="k">${l}</span>${esc(name)}</h4><p>${esc(text)}</p></section>`).join("")}</article></div>
      <div class="pane qs"><p class="which">${esc(t.which || "Which person…")}</p>${t.statements.map(([s], i) => `<div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${num(i)}</span>${esc(s)}</p>
        <div class="ml">${letters.map(l => `<button type="button" class="mlb" data-l="${l}">${l}</button>`).join("")}</div><div class="exp"></div></div>`).join("")}</div></div>`;
    const sel = {};
    box.addEventListener("click", e => { const b = e.target.closest(".mlb"); if (!b || cur.checked) return; const q = b.closest(".qitem"); sel[q.dataset.q] = b.dataset.l; $$(".mlb", q).forEach(x => x.classList.toggle("on", x === b)); });
    cur.check = () => {
      if (Object.keys(sel).length < t.statements.length && !confirm1()) return false;
      let ok = 0;
      t.statements.forEach(([, ans, w], i) => {
        const q = $(`.qitem[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".mlb", q).forEach(x => { x.disabled = true; if (x.dataset.l === ans) x.classList.add("right"); else if (x.dataset.l === sel[i]) x.classList.add("wrong"); });
        $(".exp", q).innerHTML = why(w, good);
      });
      showResult(ok, t.statements.length); return true;
    };
    cur.reveal = () => {};
  }

  /* ----- cloze texts: multiple choice, open, word formation ----- */
  function buildCloze(t, box) {
    const orders = t.type === "mcc" ? t.gaps.map(g => shuffle(g[0].map((_, i) => i))) : [];
    const gapHtml = n => {
      const g = t.gaps[n - 1];
      if (t.type === "mcc") return `<span class="cg" data-g="${n}"><span class="gn">${num(n - 1)}</span><select data-g="${n}" aria-label="Gap ${n}"><option value="">…</option>${orders[n - 1].map(i => `<option value="${i}">${esc(g[0][i])}</option>`).join("")}</select></span>`;
      const ans = t.type === "wf" ? g[1] : g[0];
      const size = Math.max(7, Math.max(...ans.map(a => a.length)) + 2);
      return `<span class="cg" data-g="${n}"><span class="gn">${num(n - 1)}</span><input type="text" data-g="${n}" size="${size}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Gap ${n}">${t.type === "wf" ? `<span class="stem">${esc(g[0])}</span>` : ""}</span>`;
    };
    // the text is one paragraph or a list; a part that starts with "From: …" is shown as an email (A2 Key Part 5), one line per row
    const fill = s => esc(s).replace(/\{(\d+)\}/g, (m, n) => gapHtml(+n));
    const block = s => /^From: /.test(s)
      ? `<div class="cz-mail"><p class="cz-from">${esc(s.split("\n")[0])}</p>${s.split("\n").slice(1).map(l => `<p>${fill(l)}</p>`).join("")}</div>`
      : `<p>${fill(s)}</p>`;
    box.innerHTML = `<article class="passage cloze" translate="no">${[].concat(t.text).map(block).join("")}</article><div class="exp-list" id="cexp"></div>`;
    const val = n => $(`[data-g="${n}"]:is(select,input)`, box).value;
    const right = (g, n) => t.type === "mcc" ? val(n) === String(g[1]) : accepts(t.type === "wf" ? g[1] : g[0], val(n));
    cur.check = () => {
      if (t.gaps.some((g, i) => !val(i + 1).trim()) && !confirm1()) return false;
      let ok = 0;
      const exp = t.gaps.map((g, i) => {
        const n = i + 1, good = right(g, n); if (good) ok++;
        const el = $(`.cg[data-g="${n}"]`, box); el.classList.add(good ? "right" : "wrong"); $(":is(select,input)", el).disabled = true;
        const answer = t.type === "mcc" ? g[0][g[1]] : (t.type === "wf" ? g[1] : g[0]).join(" / ");
        return `<div class="exp-i"><b>${num(n - 1)} · ${esc(answer)}</b>${why(t.type === "mcc" ? g[2] : t.type === "wf" ? g[2] : g[1], good)}</div>`;
      });
      $("#cexp", box).innerHTML = exp.join(""); showResult(ok, t.gaps.length); return true;
    };
    cur.reveal = () => t.gaps.forEach((g, i) => { const el = $(`[data-g="${i + 1}"]:is(select,input)`, box); el.value = t.type === "mcc" ? String(g[1]) : (t.type === "wf" ? g[1] : g[0])[0]; });
  }

  /* ----- key word transformations ----- */
  // marks as in the exam: 2 for the whole answer, 1 when only one of its two halves is right (last field: [[first halves], [second halves]]);
  // no marks without the key word, or with fewer than two or more than five words (contractions count as two words, can't as one)
  function kwtMarks([, key, , , ans, , halves], given, max = 5) {
    const g = variants(given).filter(v => { const n = v.split(" ").length; return n >= 2 && n <= max && variants(key).some(k => (" " + v + " ").includes(" " + k + " ")); });
    if (!g.length) return 0;
    if (accepts(ans, given)) return 2;
    const has = (list, test) => (list || []).some(x => variants(x).some(h => g.some(v => test(v, h))));
    return halves && (has(halves[0], (v, h) => v.startsWith(h + " ")) || has(halves[1], (v, h) => v.endsWith(" " + h))) ? 1 : 0;
  }
  function buildKwt(t, box) {
    box.innerHTML = `<div class="kwt">${t.items.map(([first, key, start, end, ans], i) => `<div class="kw card" data-q="${i}">
      <p class="kw1" translate="no"><span class="qn">${num(i)}</span>${esc(first)}</p><p class="kwkey" translate="no">${esc(key)}</p>
      <p class="kw2" translate="no">${esc(start)} <input type="text" data-q="${i}" size="${Math.max(16, Math.max(...ans.map(a => a.length)) + 2)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Answer ${i + 1}"> ${esc(end)}</p><div class="exp"></div></div>`).join("")}</div>`;
    cur.check = () => {
      const val = i => $(`input[data-q="${i}"]`, box).value;
      if (t.items.some((x, i) => !val(i).trim()) && !confirm1()) return false;
      let ok = 0, marks = 0;
      t.items.forEach(([, key, , , ans, w], i) => {
        const inp = $(`input[data-q="${i}"]`, box), given = val(i);
        // the word given is used without changing it (CAN'T is not cannot, WOULD is not 'd)
        const kn = x => " " + String(x || "").toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
        const good = accepts(ans, given) && kn(given).includes(" " + kn(key).trim() + " "); if (good) ok++;
        inp.disabled = true; inp.classList.add(good ? "right" : "wrong");
        const m = cur.exam ? kwtMarks(t.items[i], given, +t.words.split("–")[1]) : 0; marks += m;
        $(`.kw[data-q="${i}"] .exp`, box).innerHTML = `${cur.exam ? `<p class="kwm">${["0 marks", "1 mark", "2 marks"][m]}</p>` : ""}<p class="kwans" translate="no">${ans.slice(0, 1).map(esc).join("")}</p>` + why(w, good);
      });
      if (cur.exam) showResult(marks, t.items.length * 2); else showResult(ok, t.items.length);
      return true;
    };
    cur.reveal = () => t.items.forEach((x, i) => { $(`input[data-q="${i}"]`, box).value = x[4][0]; });
  }

  /* ----- listening: sentence completion ----- */
  function buildComplete(t, box) {
    const left = t.video ? videoPane(t) : lisPane(t);
    box.innerHTML = `<div class="split lis"><div class="pane">${left}</div>
      <div class="pane qs">${t.notesTitle ? `<p class="qhead notes-title" translate="no">${esc(t.notesTitle)}</p>` : ""}${t.sentences.map(([a, b, ans], i) => `<div class="qitem" data-q="${i}"><p class="cs" translate="no"><span class="qn">${num(i)}</span>${esc(a)} <input type="text" data-q="${i}" size="${Math.max(10, Math.max(...ans.map(x => x.length)) + 2)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Answer ${i + 1}">${esc(b)}</p><div class="exp"></div></div>`).join("")}</div></div>`;
    cur.check = () => {
      const val = i => $(`input[data-q="${i}"]`, box).value;
      if (t.sentences.some((x, i) => !val(i).trim()) && !confirm1()) return false;
      let ok = 0;
      t.sentences.forEach(([, , ans, w, time], i) => {
        const inp = $(`input[data-q="${i}"]`, box), good = accepts(ans, val(i)); if (good) ok++;
        inp.disabled = true; inp.classList.add(good ? "right" : "wrong");
        $(`.qitem[data-q="${i}"] .exp`, box).innerHTML = `<p class="kwans" translate="no">${esc(ans[0])}</p>` + whyX(t, w, good, time);
      });
      if ($("#trBtn", box)) $("#trBtn", box).disabled = false; showTranscript(); freePlays(box); showResult(ok, t.sentences.length); return true;
    };
    cur.reveal = () => t.sentences.forEach((x, i) => { $(`input[data-q="${i}"]`, box).value = x[2][0]; });
    if (t.script) twoPlays(box);
  }

  /* ----- video: true or false ----- */
  function buildTrueFalse(t, box) {
    box.innerHTML = `<div class="split lis"><div class="pane">${videoPane(t)}</div><div class="pane qs">${t.statements.map(([st], i) => `
      <div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${num(i)}</span>${esc(st)}</p>
      <div class="tf"><button type="button" class="tfb" data-v="1">${ICON.check} True</button><button type="button" class="tfb" data-v="0">${ICON.x} False</button></div><div class="exp"></div></div>`).join("")}</div></div>`;
    const sel = {};
    box.addEventListener("click", e => { const b = e.target.closest(".tfb"); if (!b || cur.checked) return; const q = b.closest(".qitem"); sel[q.dataset.q] = b.dataset.v === "1"; $$(".tfb", q).forEach(x => x.classList.toggle("on", x === b)); });
    cur.check = () => {
      if (Object.keys(sel).length < t.statements.length && !confirm1()) return false;
      let ok = 0;
      t.statements.forEach(([, ans, w, time], i) => {
        const q = $(`.qitem[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".tfb", q).forEach(x => { x.disabled = true; const v = x.dataset.v === "1"; if (v === ans) x.classList.add("right"); else if (sel[i] === v) x.classList.add("wrong"); });
        $(".exp", q).innerHTML = why(w, good, time);
      });
      showTranscript(); showResult(ok, t.statements.length); return true;
    };
    cur.reveal = () => {};
  }

  /* ----- video: matching ----- */
  function buildVideoMatch(t, box) {
    const keys = t.options.map(o => o[0]);
    box.innerHTML = `<div class="split lis"><div class="pane">${videoPane(t)}</div><div class="pane qs">
      <p class="which">${esc(t.ask)}</p>
      <div class="sents" translate="no">${t.options.map(([k, d]) => `<div class="sent"><span class="k">${k}</span><span>${esc(d)}</span></div>`).join("")}</div>
      ${t.items.map(([it], i) => `<div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${num(i)}</span>${esc(it)}</p>
        <div class="ml">${keys.map(k => `<button type="button" class="mlb" data-l="${k}">${k}</button>`).join("")}</div><div class="exp"></div></div>`).join("")}</div></div>`;
    const sel = {};
    box.addEventListener("click", e => { const b = e.target.closest(".mlb"); if (!b || cur.checked) return; const q = b.closest(".qitem"); sel[q.dataset.q] = b.dataset.l; $$(".mlb", q).forEach(x => x.classList.toggle("on", x === b)); });
    cur.check = () => {
      if (Object.keys(sel).length < t.items.length && !confirm1()) return false;
      let ok = 0;
      t.items.forEach(([, ans, w, time], i) => {
        const q = $(`.qitem[data-q="${i}"]`, box), good = sel[i] === ans; if (good) ok++;
        $$(".mlb", q).forEach(x => { x.disabled = true; if (x.dataset.l === ans) x.classList.add("right"); else if (x.dataset.l === sel[i]) x.classList.add("wrong"); });
        $(".exp", q).innerHTML = why(w, good, time);
      });
      showTranscript(); showResult(ok, t.items.length); return true;
    };
    cur.reveal = () => {};
  }

  /* ----- writing ----- */
  const countWords = s => (s.trim().match(/[A-Za-zÀ-ÿ0-9’'-]+/g) || []).length;
  const writingTask = t => `<div class="wr-task card"><div translate="no">${t.prompt.map(p => `<p>${esc(p)}</p>`).join("")}</div>
        ${t.input ? `<div class="wr-input" translate="no"><span class="wl">${esc(t.input.title)}</span>${t.input.lines.map(l => `<p>${esc(l)}</p>`).join("")}</div>` : ""}
        ${t.notes ? `<div class="wr-notes"><b>${esc(t.notesLabel || "Write about:")}</b><ol translate="no">${t.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ol></div>` : ""}
        ${t.pictures ? `<div class="wr-pics">${t.pictures.map(([src, alt], i) => `<figure><span class="wr-scene" translate="no" aria-hidden="true">${esc(alt)}</span><img src="${esc(src)}" alt="${esc(alt)}" width="360" height="270" loading="lazy" onerror="this.previousElementSibling.removeAttribute('aria-hidden');this.remove()"><figcaption>${i + 1}</figcaption></figure>`).join("")}</div>${(window.Skills.creditsHTML || (() => ""))(t.pictures)}` : ""}
        <p class="wr-words">${ICON.writing}<span translate="no">${esc(t.words)}</span></p></div>`;
  function buildWriting(t, box) {
    // in Today's activities, when the teacher collects the results, the text can be sent to the teacher's sheet;
    // with one attempt only it is sent once, and the model answer appears after sending
    const D = window.Dojo, rec = !!(D.todayRec && D.todayRec()), once = rec && !!(D.todayOnce && D.todayOnce());
    box.innerHTML = `
      ${writingTask(t)}
      <div class="wr-grid">
        <div class="wr-main">
          <label class="wl" for="wrText">Your text</label>
          <textarea id="wrText" rows="14" spellcheck="false" placeholder="Write your answer here…" translate="no"></textarea>
          <div class="wr-bar"><span id="wrCount">0 words</span><span class="wr-btns"><button class="btn soft sm" type="button" data-act="copy">${ICON.copy} Copy text</button>${rec ? `<button class="btn primary sm" type="button" data-act="send" id="sendBtn">${ICON.check} <span>Send to my teacher</span></button>` : ""}</span></div>
          <p class="wr-warn">${rec ? (once ? "When your text is ready, send it to your teacher: you can send it only once." : "When your text is ready, send it to your teacher. If you change it, you can send it again.") : "Your text is not saved: copy it before you leave the page."}</p>
        </div>
        <aside class="wr-side">
          <div class="card wr-check"><h3>Check your writing</h3><p class="wr-sub" id="ckCount"></p>
            <ul translate="no">${t.checklist.map((c, i) => `<li><label><input type="checkbox" data-ck="${i}"><span>${esc(c)}</span></label></li>`).join("")}</ul></div>
          <details class="card wr-lang"><summary>Useful language</summary><div translate="no">${t.language.map(([f, ps]) => `<h4>${esc(f)}</h4><ul>${ps.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`).join("")}</div></details>
        </aside>
      </div>
      <div class="wr-model-box"${once ? " hidden" : ""} id="modelBox"><button class="btn ink" type="button" data-act="model" id="modelBtn">Show model answer</button>
        <div class="card wr-model" id="wrModel" hidden><h3>Model answer</h3><p class="wr-sub">Compare it with your text: the comments explain what each part does.</p>
          ${t.model.map(([p, c]) => `<div class="md-row"><div class="md-p" translate="no">${esc(p).replace(/\n/g, "<br>")}</div><div class="md-c" translate="no">${esc(c)}</div></div>`).join("")}</div></div>`;
    const ta = $("#wrText"), upd = () => { $("#wrCount").textContent = `${countWords(ta.value)} words`; };
    ta.addEventListener("input", upd); upd();
    const ck = () => { $("#ckCount").textContent = `${$$("[data-ck]:checked").length} of ${t.checklist.length} checked`; };
    box.addEventListener("change", e => { if (e.target.matches("[data-ck]")) ck(); }); ck();
  }

  function confirm1() { if (cur.exam) return true; toast("Answer all the questions first, or press Check answers again to check anyway."); if (cur.warned) return true; cur.warned = true; return false; }

  /* ---------------- events ---------------- */
  view().addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b || !cur) return;
    const a = b.dataset.act;
    if (a === "check") { if (cur.check()) { cur.checked = true; drawFoot(); } }
    else if (a === "reset") renderTask(cur.t);
    else if (a === "reveal") { cur.reveal(); toast("All the correct answers are shown."); $$("#tkBody .exp, #tkBody .exp-list").forEach(x => x.classList.add("open")); }
    else if (a === "restart-video") { const f = $("#vid"), v = cur.t.video; if (f) f.src = videoSrc(v) + (v.provider === "ted" ? "" : "&autoplay=1"); }
    else if (a === "transcript") { const tr = $("#tr", b.closest(".pane")); tr.hidden = !tr.hidden; b.textContent = tr.hidden ? "Show transcript" : "Hide transcript"; const h = $("#trHint", tr.parentElement); if (h) h.hidden = tr.hidden || !h.classList.contains("on"); }
    else if (a === "model") { const m = $("#wrModel"); m.hidden = !m.hidden; b.textContent = m.hidden ? "Show model answer" : "Hide model answer"; if (!m.hidden) m.scrollIntoView({ behavior: "smooth", block: "start" }); }
    else if (a === "send") {
      const v = $("#wrText").value;
      if (!v.trim()) { toast("Write your text first."); return; }
      const res = window.Dojo.todayText({ title: cur.t.title, type: typeLabel(cur.t), text: v, words: countWords(v) });
      if (res === "off") return;
      const once = window.Dojo.todayOnce && window.Dojo.todayOnce();
      b.querySelector("span").textContent = once ? "Sent" : "Send again";
      if (once) { b.disabled = true; $("#wrText").readOnly = true; $("#modelBox").hidden = false; }
    }
    else if (a === "copy") { const v = $("#wrText").value; if (!v.trim()) { toast("There is nothing to copy yet."); return; } (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast("Text copied."), () => { $("#wrText").select(); document.execCommand("copy"); toast("Text copied."); }); }
  });

  route();
  window.__skills = { variants, accepts, kwtMarks, TASKS, typeLabel, instruction, EXAMS, partOf }; // used by automated tests
})();
