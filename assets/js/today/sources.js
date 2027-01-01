/* =====================================================================
   Language Dojo — Today's activities: where the activities come from
   Every section the teacher can choose from is listed here with a short code
   (used in the links given to the students) and a way to list its activities.

   activity = { sec, r, label, lk?, title, group, topic, belt? }
     sec    catalog id of the section (english-basics, verb-tenses…)
     r      where it opens inside the section: "b-pron-gap" → #b-pron-gap,
            "belt=3#practice" → ?belt=3#practice
     label  kind of activity (Lesson, Fill in the gaps…); lk = key of DojoEx.TYPE when the label is one of those

   Practice is listed (exercises, tests, quizzes) and, in the grammar sections and Verb Tenses, the
   lessons too (label "Lesson"): a lesson in the list must be read down to its end before the
   student can go on (site.js, todayBar). Reference pages are left out.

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
      const belts = T.BATS.filter(b => b.topic === tp.id && !b.test).map(b => b.belt).filter(Boolean);
      out.push({ r: "t-" + tp.id, label: "Lesson", title: tp.title, group, topic: tp.title, belt: belts.length ? Math.min(...belts) : null });
      T.BATS.filter(b => b.topic === tp.id && !b.test).forEach(b => out.push({ r: "b-" + b.id, label: EX.TYPE[b.typeKey] || "Practice", lk: EX.TYPE[b.typeKey] ? b.typeKey : null, title: b.title, group, topic: tp.title, belt: b.belt }));
    });
    T.TESTS.forEach(b => out.push({ r: "b-" + b.id, label: EX.TYPE.test, lk: "test", title: b.title, group: area.exam || "Tests", topic: "Belt tests", belt: b.belt }));
    return out;
  }

  /* ---- Dependent Prepositions ---- */
  function depPrep(w) {
    const D = w.__depprep, EX = w.DojoEx;
    const cat = b => /verbs/.test(b.title) ? "Verbs + Prepositions" : /Adjectives/.test(b.title) ? "Adjectives + Prepositions" : /Nouns/.test(b.title) ? "Nouns + Prepositions" : /Confused/.test(b.title) ? "Easily Confused Prepositions" : b.type === "text" || b.type === "dialogue" ? "Texts" : "Dependent Prepositions";
    return D.BATS.map(b => ({ r: "b-" + b.id, label: EX.TYPE[b.typeKey] || "Practice", lk: EX.TYPE[b.typeKey] ? b.typeKey : null, title: b.title, group: "", topic: cat(b), belt: b.belt }));
  }

  /* ---- Skill Development ---- */
  function skills(w) {
    const K = w.__skills, SK = { reading: "Reading", use: "Use of English", writing: "Writing", listening: "Listening", video: "Video Comprehension" };
    // tasks of the Cambridge exams are grouped by exam and part (B1 Preliminary · Reading Part 1…)
    const ep = t => K.partOf && K.partOf(t);
    const rank = t => { const e = ep(t); return e ? K.EXAMS.indexOf(e.exam) * 20 + e.exam.parts.indexOf(e.part) : 100 + ["reading", "use", "writing", "listening", "video"].indexOf(t.skill); };
    return [...K.TASKS].sort((a, b) => rank(a) - rank(b)).map(t => { const e = ep(t); return { r: "t-" + t.id, label: K.typeLabel(t), title: t.title, group: e ? e.exam.name : SK[t.skill] || t.skill, topic: e ? `${e.exam.name} · ${e.part[1]}` : SK[t.skill] || t.skill, belt: t.level }; });
  }

  /* ---- Real-Life English: for every lesson, the dialogue, the two scored steps and the role play ---- */
  function realLife(w) {
    const R = w.__reallife, out = [];
    R.LESSONS.forEach(l => {
      const b = R.BANDS.find(x => x.id === l.band) || {}, group = `${l.band} · ${b.name || ""}`;
      [["dialogue", "Dialogue"], ["listening", "Listening comprehension"], ["practice", "Language practice"], ["roleplay", "Role play"]]
        .forEach(([st, label]) => out.push({ r: `l-${l.id}:${st}`, label, title: `${l.title} – ${label}`, group, topic: l.title, belt: l.level }));
    });
    return out;
  }

  /* ---- Sounds of English ---- */
  function phonetics(w) {
    const P = w.__phon, out = [], has = id => { try { return P.poolFor(id).length > 0; } catch (e) { return false; } };
    // the practice of a sound or lesson, the unit tests and the revision tests (#do:… starts the session directly)
    (P.UNITS || []).forEach(u => {
      const items = P.SOUNDS.filter(s => s.unit === u.id).map(s => [s.id, `/${s.ipa}/ as in “${s.keyword}”`]).concat(P.LESSONS.filter(l => l.unit === u.id).map(l => [l.id, l.title]));
      items.filter(([id]) => has(id)).forEach(([id, title]) => out.push({ r: "do:practice:" + id, label: "Practice", title, group: u.title, topic: u.title }));
      if (["vowels", "diphthongs", "consonants", "stress"].includes(u.id)) out.push({ r: "do:unit-test:" + u.id, label: "Unit test", title: `${u.title} – Unit test`, group: u.title, topic: u.title });
    });
    out.push({ r: "do:mixed", label: "Test", title: "Mixed revision", group: "Revision", topic: "Revision" });
    out.push({ r: "do:final", label: "Test", title: "Final test", group: "Revision", topic: "Revision" });
    return out;
  }

  /* ---- Irregular Verbs, Phrasal Verbs: a tab of the app, up to a belt ---- */
  function verbApp(all) {
    return () => {
      const B = window.DojoBelts, out = [];
      [["cards", "Flashcards"], ["practice", "Practice"]].forEach(([v, name]) => {
        [0, 1, 2, 3, 4, 5, 6].forEach(b => out.push({ r: (b ? `belt=${b}#` : "") + v, label: name, title: `${name} – ${!b ? all : b === 1 ? "White belt" : `White to ${B.get(b).short} belt`}`, group: "", topic: name, belt: b || null }));
      });
      return out;
    };
  }

  /* ---- Pronunciation Lab: one activity per tab ---- */
  const pronLab = () => [["words", "Tricky words"], ["pairs", "Minimal pairs"], ["dictation", "Dictation"], ["alikes", "Sound-alikes"], ["games", "Word games"], ["record", "Record and compare"]]
    .map(([r, title]) => ({ r, label: "Activity", title, group: "", topic: "Pronunciation Lab" }));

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
    Object.assign(G("emphasis-style"), { code: "es" }),
    { id: "irregular-verbs", code: "iv", kind: "static", list: verbApp("All verbs") },
    { id: "phrasal-verbs", code: "pv", kind: "static", list: verbApp("All phrasal verbs") },
    { id: "dependent-prepositions", code: "dp", kind: "frame", ready: w => w.__depprep && w.DojoEx, list: depPrep },
    Object.assign(G("vocabulary"), { code: "vo" }),
    Object.assign(G("collocations"), { code: "cl" }),
    Object.assign(G("word-formation"), { code: "wf" }),
    { id: "phonetics", code: "ph", kind: "frame", ready: w => w.__phon, list: phonetics },
    { id: "pronunciation-lab", code: "pl", kind: "static", list: pronLab },
    { id: "skills", code: "sk", kind: "frame", ready: w => w.__skills, list: skills },
    { id: "real-life", code: "rl", kind: "frame", ready: w => w.__reallife, list: realLife }
  ];
  window.DojoToday = { SOURCES, CEFR };
})();
