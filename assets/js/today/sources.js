/* =====================================================================
   Language Dojo — Today's activities: where the activities come from
   Every section the teacher can choose from is listed here with a short code
   (used in the links given to the students) and a way to list its activities.

   activity = { sec, r, label, lk?, title, group, topic, belt? }
     sec    catalog id of the section (english-basics, verb-tenses…)
     r      where it opens inside the section: "b-pron-gap" → #b-pron-gap,
            "belt=3#practice" → ?belt=3#practice
     label  kind of activity (Lesson, Fill in the gaps…); lk = key of DojoEx.TYPE when the label is one of those

   Sections whose activities are inside the page data are opened in a hidden frame
   (?ws=1, as the PDF Worksheet Builder does) and read through the hook they expose,
   so new lessons and exercises appear here automatically.
   ===================================================================== */
(function () {
  "use strict";
  const CEFR = { 1: "A1", 2: "A2", 3: "B1", 4: "B2", 5: "C1", 6: "C2" };

  /* ---- grammar engine (assets/js/grammar-lab.js) ---- */
  function grammar(w) {
    const G = w.__grammar, EX = w.DojoEx, CFG = w.GL.config;
    const grp = Object.fromEntries(CFG.groups || []), ids = new Set(G.LESSONS.map(l => l.id)), out = [];
    const bat = (b, group, topic) => out.push({ r: "b-" + b.id, label: EX.TYPE[b.typeKey] || "Practice", lk: EX.TYPE[b.typeKey] ? b.typeKey : null, title: b.title, group, topic, belt: b.belt });
    G.LESSONS.forEach(l => {
      const group = grp[l.group] || "";
      out.push({ r: "l-" + l.id, label: "Lesson", title: l.title, group, topic: l.title, belt: l.belt });
      G.ORDERED.filter(b => b.lesson === l.id).forEach(b => bat(b, group, l.title));
    });
    const review = G.ORDERED.filter(b => !ids.has(b.lesson));
    review.forEach(b => bat(b, "Review", CFG.reviewTitle || "Review"));
    return out;
  }

  /* ---- Verb Tenses ---- */
  function verbTenses(w) {
    const T = w.__tenseDojo, EX = w.DojoEx, out = [];
    const area = Object.fromEntries(T.AREAS.map(a => [a.id, a.title]));
    (T.TOPICS || Object.values(T.byId)).forEach(tp => {
      const group = area[T.areaKey(tp)] || "";
      out.push({ r: "t-" + tp.id, label: "Topic", title: tp.title, group, topic: tp.title });
      T.BATS.filter(b => b.topic === tp.id && !b.test).forEach(b => out.push({ r: "b-" + b.id, label: EX.TYPE[b.typeKey] || "Practice", lk: EX.TYPE[b.typeKey] ? b.typeKey : null, title: b.title, group, topic: tp.title, belt: b.belt }));
    });
    T.TESTS.forEach(b => out.push({ r: "b-" + b.id, label: EX.TYPE.test, lk: "test", title: b.title, group: area.exam || "Tests", topic: "Belt tests", belt: b.belt }));
    return out;
  }

  /* ---- Dependent Prepositions ---- */
  function depPrep(w) {
    const D = w.__depprep, EX = w.DojoEx;
    const cat = b => /verbs/.test(b.title) ? "Verbs + Prepositions" : /Adjectives/.test(b.title) ? "Adjectives + Prepositions" : /Nouns/.test(b.title) ? "Nouns + Prepositions" : /Confused/.test(b.title) ? "Easily Confused Prepositions" : b.type === "text" || b.type === "dialogue" ? "Texts" : "Dependent Prepositions";
    return [{ r: "reference", label: "Reference", title: "Verbs, adjectives and nouns + prepositions", group: "Reference", topic: "Reference" }]
      .concat(D.BATS.map(b => ({ r: "b-" + b.id, label: EX.TYPE[b.typeKey] || "Practice", lk: EX.TYPE[b.typeKey] ? b.typeKey : null, title: b.title, group: "Practice", topic: cat(b), belt: b.belt })));
  }

  /* ---- Skill Development ---- */
  function skills(w) {
    const K = w.__skills, SK = { reading: "Reading", use: "Use of English", writing: "Writing", listening: "Listening" };
    return K.TASKS.map(t => ({ r: "t-" + t.id, label: K.typeLabel(t), title: t.title, group: SK[t.skill] || t.skill, topic: SK[t.skill] || t.skill, belt: t.level }));
  }

  /* ---- Sounds of English ---- */
  function phonetics(w) {
    const P = w.__phon, out = [];
    (P.UNITS || []).forEach(u => {
      out.push({ r: u.id === "intro" ? "home" : u.id, label: "Unit", title: u.title, group: u.title, topic: u.title });
      P.LESSONS.filter(l => l.unit === u.id).forEach(l => out.push({ r: l.id, label: "Lesson", title: l.title, group: u.title, topic: u.title }));
      P.SOUNDS.filter(s => s.unit === u.id).forEach(s => out.push({ r: s.id, label: "Sound", title: `/${s.ipa}/ as in “${s.keyword}”`, group: u.title, topic: u.title }));
    });
    return out;
  }

  /* ---- Irregular Verbs, Phrasal Verbs: a tab of the app, up to a belt ---- */
  function verbApp(all) {
    return () => {
      const B = window.DojoBelts, out = [];
      [["list", "Verb list"], ["cards", "Flashcards"], ["practice", "Practice"]].forEach(([v, name]) => {
        [0, 1, 2, 3, 4, 5, 6].forEach(b => out.push({ r: (b ? `belt=${b}#` : "") + v, label: name, title: `${name} – ${!b ? all : b === 1 ? "White belt" : `White to ${B.get(b).short} belt`}`, group: "", topic: name, belt: b || null }));
      });
      return out;
    };
  }

  /* ---- Pronunciation Lab: one activity per tab ---- */
  const pronLab = () => [["words", "Tricky words"], ["pairs", "Minimal pairs"], ["dictation", "Dictation"], ["alikes", "Sound-alikes"], ["games", "Word games"], ["record", "Record and compare"]]
    .map(([r, title]) => ({ r, label: "Activity", title, group: "", topic: "Pronunciation Lab" }));

  /* ---- Mock Exams: the three parts of each exam and its training stations ---- */
  async function mockExams(frame) {
    const out = [];
    for (const ex of window.MOCK_EXAMS || []) {
      // r = "<exam folder>/<route>": the exam page is english/mock-exams/<exam folder>/index.html
      const dir = ex.url.replace(/\/index\.html$/, "").split("/").pop(), g = ex.title;
      [["home", "The test"], ["train", "Training"], ["mock", "Mock test"]].forEach(([r, title]) => out.push({ r: dir + "/" + r, label: "Mock exam", title, group: g, topic: "The exam" }));
      try {
        const st = await frame(ex.url, w => w.__mockExam, w => (w.__mockExam.X.stations || []).map(s => ({ id: s.id, name: s.name || s.title || s.id })));
        st.forEach(s => out.push({ r: dir + "/s-" + s.id, label: "Training station", title: s.name, group: g, topic: "Training stations" }));
      } catch (e) { /* the three parts are enough */ }
    }
    return out;
  }

  // code: short id used in the students' link (never change a code once lists have been shared)
  const G = id => ({ id, kind: "frame", ready: w => w.__grammar && w.DojoEx && w.GL, list: grammar });
  const SOURCES = [
    Object.assign(G("english-basics"), { code: "eb" }),
    { id: "verb-tenses", code: "vt", kind: "frame", ready: w => w.__tenseDojo && w.DojoEx, list: verbTenses },
    Object.assign(G("modal-verbs"), { code: "mv" }),
    Object.assign(G("comparison"), { code: "co" }),
    Object.assign(G("quantifiers"), { code: "qu" }),
    Object.assign(G("questions"), { code: "qs" }),
    Object.assign(G("passive-voice"), { code: "pa" }),
    Object.assign(G("conditionals"), { code: "cd" }),
    Object.assign(G("verb-patterns"), { code: "vp" }),
    Object.assign(G("relative-clauses"), { code: "rc" }),
    Object.assign(G("reported-speech"), { code: "rs" }),
    Object.assign(G("linking-words"), { code: "lw" }),
    { id: "irregular-verbs", code: "iv", kind: "static", list: verbApp("All verbs") },
    { id: "phrasal-verbs", code: "pv", kind: "static", list: verbApp("All phrasal verbs") },
    { id: "dependent-prepositions", code: "dp", kind: "frame", ready: w => w.__depprep && w.DojoEx, list: depPrep },
    Object.assign(G("vocabulary"), { code: "vo" }),
    Object.assign(G("collocations"), { code: "cl" }),
    Object.assign(G("word-formation"), { code: "wf" }),
    { id: "phonetics", code: "ph", kind: "frame", ready: w => w.__phon, list: phonetics },
    { id: "pronunciation-lab", code: "pl", kind: "static", list: pronLab },
    { id: "skills", code: "sk", kind: "frame", ready: w => w.__skills, list: skills },
    { id: "mock-exams", code: "me", kind: "custom", list: mockExams }
  ];
  window.DojoToday = { SOURCES, CEFR };
})();
