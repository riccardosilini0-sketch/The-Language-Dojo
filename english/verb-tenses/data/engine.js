/* =====================================================================
   Verb Tenses — content registry
   Content files call TenseDojo.add() (a new topic) or TenseDojo.extend()
   (more exercises for an existing topic). The interface (app.js) only
   reads from this registry: grammar content and interface logic stay separate.

   Topic: { id, area, group, title, short, intro, form?, uses: [[label, example]], q: [...] }
     area: "tenses" | "contrasts" | "mixed" | "challenges"

   Belt = CEFR level of the exercise (it classifies materials, not students):
     1 White A1 · 2 Yellow A2 · 3 Orange B1 · 4 Green B2 · 5 Blue C1 · 6 Black C2

   Exercise formats (compact arrays). Write answers in full: contractions typed by
   students (I'm, she's, won't, hadn't…) are accepted automatically.
     ["g", belt, "Sentence with ___ (verb).", ["answer", "other accepted answer"], "Explanation"]          fill in the gap
     ["m", belt, "Sentence with ___ .", ["correct", "wrong", "wrong", "wrong"], "Explanation"]              multiple choice (first = correct)
     ["c", belt, "Sentence with ___ (subject / verb).", ["answer"], "Explanation"]                          sentence completion
     ["t", belt, "Instruction", "Original sentence.", "New sentence with ___ .", ["answer"], "Explanation"]  sentence transformation
     ["e", belt, "Sentence with [segment] [segment] [segment].", wrongIndex, ["correction"], "Explanation"] error correction (segments in [ ], index from 0)
     ["k", belt, "Sentence (with ___ or complete).", ["Correct tense", "Tense", "Tense", "Tense"], "Explanation"] choose the correct tense
     ["i", belt, "Frase italiana.", "English sentence with ___ .", ["answer"], "Explanation"]               translation from Italian
     ["x", belt, "Short context.", "Sentence with ___ (verb).", ["answer"], "Explanation"]                  context-based gap
     ["q", belt, "Instruction", "you / enjoy / learning English?", ["Do you enjoy learning English?"], "Explanation"]   write the full sentence from prompts
     ["o", belt, "What are you doing?", ["other accepted order"], "Explanation"]                           word order (tiles made from the first sentence)
     ["j", belt, "I am knowing him.", false, ["I know him."], "Explanation"]                                right or wrong? (true = already correct; corrections if wrong)
     ["d", belt, "Context", [["Speaker", "Line with ___ (verb)"], …], [["gap 1"], ["gap 2"], …], "Explanation"]  dialogue / short text with several gaps
     ["h", belt, "Instruction", [["Beginning", "ending"], …], "Explanation"]                                match the halves
     ["p", belt, "Title", ["Paragraph with ___ (verb) …", …], [["gap 1"], ["gap 2"], …], ["why gap 1", "why gap 2", …], "Intro?"]
                                                                                                           text completion (a long text with many gaps)
   ===================================================================== */
window.TenseDojo = {
  topics: [],
  TYPES: {
    gap: "Fill in the gaps", mc: "Multiple choice", comp: "Sentence completion", trans: "Sentence transformation",
    error: "Error correction", tense: "Choose the correct tense", ita: "Translation", context: "In context",
    build: "Write the sentence", order: "Word order", judge: "Right or wrong?", dialogue: "Dialogue", halves: "Match the halves"
  },
  /* Lowest CEFR level at which each topic is normally taught (1 = A1 … 6 = C2).
     An exercise is never labelled below the level of its tense, nor above its CEIL. */
  FLOOR: {
    "present-simple": 1, "present-continuous": 1, "past-simple": 1, "be-going-to": 1,
    "present-perfect-simple": 2, "past-continuous": 2, "future-simple": 2, "present-continuous-future": 2, "present-simple-future": 2,
    "present-perfect-continuous": 3, "past-perfect-simple": 3, "future-continuous": 3,
    "past-perfect-continuous": 4, "used-to": 2, "future-perfect-simple": 4, "future-perfect-continuous": 5,
    "ps-vs-pc": 1, "pst-vs-pcont": 2, "will-vs-going-to": 2, "will-vs-pcont-future": 2, "will-vs-ps-timetable": 2, "pp-vs-ps": 2,
    "pps-vs-ppc": 3, "pst-vs-ppf": 3, "pcont-vs-ppf": 3, "will-vs-fcont": 3,
    "ppf-vs-ppfc": 4, "will-vs-fperf": 4, "fperf-vs-fperfc": 5,
    "all-present": 2, "all-past": 3, "all-future": 3, "present-past-mixed": 2,
    "past-narrative": 2, "future-forms": 2, "mixed-texts": 1,
    "challenge-intermediate": 3, "challenge-upper": 4, "challenge-advanced": 5
  },
  /* Highest CEFR level for each tense (beyond it the tense has nothing new to teach). */
  CEIL: {
    "present-simple": 4, "present-continuous": 4, "past-simple": 4, "be-going-to": 3, "used-to": 3,
    "present-continuous-future": 3, "present-simple-future": 4, "past-continuous": 4, "future-simple": 4,
    "present-perfect-simple": 5, "present-perfect-continuous": 5, "past-perfect-simple": 5, "future-continuous": 5,
    "past-perfect-continuous": 6, "future-perfect-simple": 6, "future-perfect-continuous": 6
  },
  parse(topicId, r, i) {
    const q = { id: topicId + "-" + i, topic: topicId, belt: Math.min(this.CEIL[topicId] || 6, Math.max(r[1], this.FLOOR[topicId] || 1)) };
    switch (r[0]) {
      case "g": return Object.assign(q, { type: "gap", text: r[2], answers: r[3], expl: r[4] });
      case "m": return Object.assign(q, { type: "mc", text: r[2], answers: r[3], expl: r[4] });
      case "c": return Object.assign(q, { type: "comp", text: r[2], answers: r[3], expl: r[4] });
      case "t": return Object.assign(q, { type: "trans", instr: r[2], source: r[3], text: r[4], answers: r[5], expl: r[6] });
      case "e": {
        // the correction replaces the whole part marked as wrong: when that part begins with its subject
        // ("[I will meet]") and a correction leaves it out ("am meeting", "'m meeting"), the subject is put back
        // ("I am meeting", "I'm meeting"), so the solution reads well and the student may write it as shown
        const seg = (r[2].match(/\[([^\]]+)\]/g) || [])[r[3]] || "", subj = (seg.slice(1, -1).match(/^(I|you|he|she|it|we|they)\b/i) || [])[0];
        const fix = a => !subj || new RegExp("\\b" + subj + "\\b", "i").test(a) ? a : a[0] === "'" ? subj + a : subj + " " + a;
        return Object.assign(q, { type: "error", raw: r[2], wrong: r[3], answers: r[4].map(fix), expl: r[5] });
      }
      case "k": return Object.assign(q, { type: "tense", text: r[2], answers: r[3], expl: r[4] });
      case "i": return Object.assign(q, { type: "ita", it: r[2], text: r[3], answers: r[4], expl: r[5] });
      case "x": return Object.assign(q, { type: "context", context: r[2], text: r[3], answers: r[4], expl: r[5] });
      case "q": return Object.assign(q, { type: "build", instr: r[2], text: r[3], answers: r[4], expl: r[5] });
      case "o": return Object.assign(q, { type: "order", text: r[2], answers: [r[2], ...(r[3] || [])], expl: r[4] });
      case "j": return Object.assign(q, { type: "judge", text: r[2], correct: !!r[3], answers: r[4] || [], expl: r[5] });
      case "d": return Object.assign(q, { type: "dialogue", context: r[2], lines: r[3], answers: r[4], expl: r[5] });
      case "p": return Object.assign(q, { type: "passage", title: r[2], paras: r[3], answers: r[4], expls: r[5], intro: r[6] || "", expl: "" });
      case "h": return Object.assign(q, { type: "halves", instr: r[2], pairs: r[3], answers: [], expl: r[4] });
    }
    throw new Error("Unknown exercise format in " + topicId + ": " + r[0]);
  },
  add(topic) {
    const raw = topic.q; topic.q = [];
    this.topics.push(topic);
    this.extend(topic.id, raw);
  },
  extend(topicId, rows) {
    const t = this.topics.find(x => x.id === topicId);
    if (!t) throw new Error("Unknown topic " + topicId);
    rows.forEach(r => { if (!this.repeated(r)) t.q.push(this.parse(topicId, r, t.q.length + 1)); });
  },
  /* The same sentence is used only once in the whole section: a row whose sentence already appeared
     (in any topic, in any single-sentence format) is left out, so students never meet it twice. */
  seen: new Set(),
  sentenceKeys(r) {
    const k = s => String(s).toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[\[\]]/g, " ").replace(/[’‘]/g, "'").replace(/[^a-z']+/g, " ").trim();
    const kc = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z'()/]+/g, " ").trim();   // keeps the verb in brackets
    // the answer in full: contractions expanded, "Past simple (wrote)" → "wrote"
    const ans = a => { a = String(a).toLowerCase().replace(/[’‘]/g, "'"); const m = a.match(/\(([^)]+)\)/); if (m) a = m[1];
      return k(a.replace(/won't/g, "will not").replace(/n't/g, " not").replace(/'ll/g, " will").replace(/'ve/g, " have").replace(/'d/g, " had").replace(/'re/g, " are").replace(/'m/g, " am")); };
    switch (r[0]) {
      // the same sentence with the same verb in brackets, or the same sentence with the same answer
      // (so a gap and a multiple choice built on one sentence count as the same exercise)
      case "g": case "c": return [kc(r[2]), k(r[2]) + "=" + ans(r[3][0])];
      case "m": case "k": return [k(r[2]) + "=" + ans(r[3][0])];
      case "x": return [kc(r[3]), k(r[3]) + "=" + ans(r[4][0])];
      case "e": case "j": return ["err:" + k(r[2])];
      case "i": return ["it:" + k(r[2]), k(r[3]) + "=" + ans(r[4][0])];
      case "t": return ["tr:" + k(r[3]) + "|" + k(r[4]), k(r[4]) + "=" + ans(r[5][0])];
      case "q": return ["q:" + k(r[3])];
      case "o": return ["o:" + k(r[2])];
    }
    return []; // texts, dialogues and matching exercises are never dropped
  },
  repeated(r) {
    const keys = this.sentenceKeys(r);
    if (keys.some(x => this.seen.has(x))) return true;
    keys.forEach(x => this.seen.add(x)); return false;
  }
};
