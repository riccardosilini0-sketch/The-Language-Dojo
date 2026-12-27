/* =====================================================================
   Language Dojo — exercise headers (shared by every section)
   Every exercise is introduced by three levels:
     1. TYPE         what kind of activity it is (shown in capitals)
     2. Title        the topic (no number: the order on the page changes with filters and levels)
                     (or the title of the text, when the exercise is built on a text)
     3. Instruction  what the student has to do, in one or two short sentences
   The same activity always has the same name, in every section of the site: TYPE below is the only list of
   names, and every section takes its labels from here (DojoEx.TYPE[key]); never write a type name in a section.
   ===================================================================== */
window.DojoEx = (function () {
  const TYPE = {
    mc: "Multiple choice",
    gaps: "Gap fill",
    gapText: "Text completion",
    gapDialogue: "Dialogue completion",
    openCloze: "Open cloze",
    wordOrder: "Word order",
    rewriting: "Sentence rewriting",
    errors: "Error correction",
    transform: "Sentence transformation",
    translation: "Translation",
    building: "Sentence building",
    matching: "Matching",
    trueFalse: "True or false",
    sorting: "Sorting",
    oddOne: "Odd one out",
    soundId: "Sound identification",
    stress: "Word stress",
    transcription: "Transcription",
    listening: "Listening",
    flashcards: "Flashcards",
    strokes: "Stroke order",
    charWriting: "Character writing",
    mixed: "Mixed question types",
    test: "Level test",
    readingMC: "Reading – multiple choice",
    readingShort: "Reading – short texts",
    readingGapped: "Reading – gapped text",
    readingMatch: "Reading – multiple matching",
    readingCross: "Reading – cross-text multiple matching",
    useMCC: "Use of English – multiple-choice cloze",
    useOpen: "Use of English – open cloze",
    useWF: "Use of English – word formation",
    wordForm: "Word formation",
    useKWT: "Use of English – key word transformation",
    listeningMC: "Listening – multiple choice",
    listeningTF: "Listening – true or false",
    listeningMatch: "Listening – matching",
    listeningNotes: "Listening – note completion",
    listeningSentences: "Listening – sentence completion",
    listeningGaps: "Listening – gap fill",
    listeningIntent: "Listening – speakers’ intentions",
    listeningOrder: "Listening – order of events",
    bestResponse: "Best response",
    naturalEnglish: "Natural English",
    rebuild: "Conversation building",
    functions: "Communicative functions",
    writing: g => "Writing – " + String(g).toLowerCase()
  };
  // default instructions; a section may give a more specific one for its own exercises
  const INSTR = {
    mc: "Choose the correct option for each question.",
    gaps: "Complete the sentences with the missing words.",
    gapText: "Read the whole text first, then complete it with the missing words.",
    gapDialogue: "Complete the dialogues with the missing words.",
    errors: "Identify and correct the mistakes in the following sentences.",
    transform: "Complete the second sentence so that it has a similar meaning to the first.",
    translation: "Translate the sentences into English.",
    building: "Write complete sentences using the words given.",
    wordOrder: "Put the words in the correct order to make a sentence.",
    rewriting: "Rewrite each sentence as shown, keeping the same meaning.",
    openCloze: "Read the whole text first, then write one word in each gap.",
    matching: "Match each item on the left with the correct item on the right.",
    trueFalse: "Decide whether each statement is true or false.",
    mixed: "Follow the instruction for each question, then check your answers.",
    test: "Answer all the questions, then check your answers."
  };
  // "Present Simple – 2"; no number when there is only one exercise on the topic
  // Titles carry no number: the order in which exercises are shown changes with filters and levels,
  // so a number would not match the position on the page. Exercises with the same topic are told apart
  // by their type and their level.
  const numbered = topic => topic;
  // numbers the exercises of each topic in the order in which they are shown
  function numberAll(list, topicOf, setTitle) {
    const tot = {}, seen = {};
    list.forEach(x => { const t = topicOf(x); if (t) tot[t] = (tot[t] || 0) + 1; });
    list.forEach(x => { const t = topicOf(x); if (!t) return; seen[t] = (seen[t] || 0) + 1; setTitle(x, numbered(t, seen[t], tot[t])); });
  }
  /* The order of the questions never gives the answers away ("make" eight times, then "do" eight times).
     spread(id, items, answerOf): when the same answer comes three times in a row, or the answers are grouped, the
     questions are mixed; otherwise they stay as written. The new order depends only on the id, so it is the same
     on the site, in Today's activities and in the PDF worksheets. Not for questions that follow a text or a recording. */
  function runs(keys) { let run = 1, max = 1, blocks = 1; for (let i = 1; i < keys.length; i++) { if (keys[i] === keys[i - 1]) run++; else { run = 1; blocks++; } max = Math.max(max, run); } return { max, blocks }; }
  function spread(id, items, answerOf) {
    // an activity started before December 2026's mixed order keeps the order it was started with (see todayMemory in site.js)
    if (items.length < 4 || (window.Dojo && window.Dojo.todayOldOrder && window.Dojo.todayOldOrder())) return items;
    const key = it => String(answerOf(it)).toLowerCase().trim(), keys = items.map(key), kinds = new Set(keys).size, now = runs(keys);
    if (kinds < 2 || !(now.max >= 3 || (items.length - kinds >= 2 && now.blocks <= kinds))) return items;
    const top = Math.max(...[...new Set(keys)].map(k => keys.filter(x => x === k).length));
    const goal = Math.max(2, Math.ceil(top / (items.length - top + 1)));
    let s = 0; for (const ch of String(id)) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { s = (s + 0x6D2B79F5) >>> 0; let x = Math.imul(s ^ (s >>> 15), s | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    let best = items, score = Infinity;
    for (let n = 0; n < 600 && score > 0; n++) {
      const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      const r = runs(a.map(key)), sc = Math.max(0, r.max - goal) + (r.blocks === a.length && kinds === 2 ? .5 : 0); // make, do, make, do… is a pattern too
      if (sc < score) { best = a; score = sc; }
    }
    return best;
  }
  return { TYPE, INSTR, numbered, numberAll, spread };
})();
