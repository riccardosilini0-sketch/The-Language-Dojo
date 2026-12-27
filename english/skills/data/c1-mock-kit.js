/* =====================================================================
   Skill Development — C1 Advanced, mock examinations 4–10: the frame shared by data/c1-mock-4.js … c1-mock-10.js
   Skills.c1Mock(n, {…}) turns one compact file into the sixteen tasks of an examination (ids c1-m4-u1 … c1-m4-l4) in the formats of core.js
   and adds the examination to Skills.mocks.c1. Speaking: the set `s` of data/c1-speaking.js. Needs b1-mock-kit.js (voices) and a2-mock-kit.js (word count).
     u1  { title, topic, text, gaps: [[[right, wrong ×3], why] ×8] }        the options are shuffled on the page
     u2  { title, topic, text, gaps: [[[accepted], why] ×8] }              u3  { title, topic, text, gaps: [[STEM, [accepted], why] ×8] }
     u4  { title, topic, items: [[sentence, KEY, before, after, [answers], why, [[first halves], [second halves]]] ×6] }
     u5  { voice, title, topic, text: [paragraphs], questions: [[question, [right, wrong ×3], why] ×6] }
     u6  { title, topic, about, one, sections: [[letter, name, text] ×4], statements: [[…, letter, why] ×4] }
     u7  { voice, title, topic, about, text: [paragraphs and "[1]"…"[6]"], sentences: [[paragraph, gap or 0, why] ×7] } (in the order of the gaps, the extra one last;
          ORDER mixes them for the page, in a different way for each examination)
     u8  { title, topic, about, one, sections ×4, statements ×10 }
     w1  { title, topic, event, about, question, points ×3, opinions ×3, explain, language, model }
     w2  [{ genre, slug, title, topic, prompt, language, model } ×3]        the checklist of each text type is below
     l1  { title, topic, extracts: [[context, [[speaker, line]…], [question, [right, wrong, wrong], why, quote] ×2] ×3] }
     l2  { title, topic, about, speaker: [name, voice], lines, gaps: [[before, after, [accepted], why, quote] ×8] }
     l3  { title, topic, about, speakers: { Presenter: voice, Name: voice }, lines, questions: [[question, [right, wrong ×3], why, quote] ×6] }
     l4  { title, topic, about, texts: [five monologues], one: { ask, options ×8, items: [[letter, why, quote] ×5] }, two: { … } }
   All the texts are original; people, places and studies are invented unless they are well-known facts.
   ===================================================================== */
(() => {
  const V = Skills.b1Voices, { cast, pause, counted } = Skills.mockTools, N = ["One", "Two", "Three", "Four", "Five"];
  const ORDER = [[3, 0, 5, 1, 6, 2, 4], [2, 5, 0, 6, 4, 1, 3], [6, 1, 3, 0, 4, 2, 5], [4, 2, 6, 5, 1, 3, 0], [1, 4, 2, 0, 5, 6, 3], [5, 3, 1, 4, 0, 6, 2], [0, 6, 4, 2, 5, 3, 1]];
  const FOUR = [[V.sonia, V.andrew, V.ada, V.brian], [V.ava, V.ryan, V.emma, V.ollie], [V.ada, V.davis, V.sonia, V.steffan], [V.nova, V.ollie, V.aria, V.ryan]];
  const FIVE = [["ollie", "ava", "davis", "sonia", "andrew"], ["ada", "brian", "emma", "ollie", "jenny"], ["andrew", "sonia", "steffan", "aria", "ollie"]];
  const GENERAL = ["The register is right for the reader and stays the same from beginning to end.", "I used a range of advanced structures and linking expressions.", "I wrote 220–260 words and checked accuracy."];
  const CHECK = {
    Essay: ["I chose two of the three points and discussed both in depth.", "My introduction presents the issue without repeating the task.", "I used the opinions in my own words, if at all.", "Each body paragraph has a clear topic sentence, development and examples.", "My conclusion says which point I consider stronger, and why."],
    Report: ["My report has a title and clear headings.", "The introduction states the purpose and the source of my information.", "I covered every point in the task.", "I described both what worked and what did not.", "My recommendations follow from what I described."],
    Proposal: ["My proposal has a title and clear headings.", "I described the present situation before suggesting changes.", "Every suggestion is practical and comes with a reason.", "I showed that I had thought about cost or possible objections.", "The conclusion makes a clear recommendation."],
    Review: ["My review has a title that catches the reader’s attention.", "I described the subject briefly, for someone who doesn’t know it.", "I gave my opinion through precise details, not only adjectives.", "I included at least one criticism.", "I said who would enjoy it and who would not."],
    "Formal letter": ["I said at the beginning why I am writing.", "I covered every point in the task.", "I supported my points with concrete examples.", "The tone is polite, even where I disagree.", "I used the correct formal opening and ending."],
    Email: ["I reacted to what my friend wrote before giving my own news or advice.", "I covered every point in the task.", "I gave examples from my own experience.", "The tone is friendly, but the ideas are well organised.", "I ended in a natural, personal way."]
  };
  const TASK = "Write 220–260 words.";
  Skills.c1Mock = (n, m) => {
    const id = p => `c1-m${n}-${p}`, base = (p, skill, type, time, x) => ({ id: id(p), skill, level: 5, type, time, exam: "c1", part: p.slice(0, 2), title: x.title, topic: x.topic });
    const { u1, u2, u3, u4, u5, u6, u7, u8, w1, w2, l1, l2, l3, l4 } = m, voices = o => ({ Narrator: V.ryan, ...Object.fromEntries(Object.entries(o).map(([k, v]) => [k, V[v]])) });
    const s1 = [["Narrator", "Part One. You will hear three different extracts. For each question, choose the answer, A, B or C, which fits best according to what you hear. There are two questions for each extract. [pause 4]"]];
    l1.extracts.forEach(([c, lines], i) => s1.push(["Narrator", `Extract ${N[i]}. ${c} [pause 6]`], ...pause(lines, 4, i === 2)));
    const s4 = [["Narrator", `Part Four. You will hear five short extracts in which people talk about ${l4.about}. While you listen, you must complete both tasks. You now have forty-five seconds to look at Part Four. [pause 45]`]];
    l4.texts.forEach((t, i) => s4.push(["Narrator", `Speaker ${N[i]}. [pause 1]`], [`Speaker ${i + 1}`, i < 4 ? `${t} [pause 2]` : t]));
    const match = (x, k) => ({ ask: `Task ${k}: ${x.ask}`, options: x.options.map((o, i) => ["ABCDEFGH"[i], o]), items: x.items.map(([l, w, q], i) => [`Speaker ${i + 1}`, l, w, q]) });
    const letters = x => `The ${x.one === "person" ? "people" : x.one + "s"} may be chosen more than once.`;
    Skills.add(
      { ...base("u1", "use", "mcc", 10, u1), text: u1.text, gaps: u1.gaps.map(([o, w]) => [o, 0, w]) },
      { ...base("u2", "use", "open", 10, u2), text: u2.text, gaps: u2.gaps },
      { ...base("u3", "use", "wf", 10, u3), text: u3.text, gaps: u3.gaps },
      { ...base("u4", "use", "kwt", 12, u4), words: "3–6", items: u4.items },
      { ...base("u5", "reading", "rmc", 18, u5), voice: V[u5.voice], text: u5.text, questions: u5.questions.map(([q, o, w]) => [q, o, 0, w]) },
      { ...base("u6", "reading", "cross", 15, u6), voices: FOUR[n % 4], instr: [`You are going to read four extracts from articles in which ${u6.one}s give their views on ${u6.about}. For each question, choose the correct ${u6.one}.`, `The ${u6.one}s may be chosen more than once.`], which: `Which ${u6.one}…`, sections: u6.sections, statements: u6.statements },
      { ...base("u7", "reading", "gapped", 18, u7), voice: V[u7.voice], instr: [`You are going to read ${u7.about}. Six paragraphs have been removed from the article. Choose the paragraph which fits each gap.`, "There is one extra paragraph which you do not need to use."], text: u7.text, sentences: ORDER[n % ORDER.length].map(i => u7.sentences[i]) },
      { ...base("u8", "reading", "match", 15, u8), voices: FOUR[(n + 2) % 4], instr: [`You are going to read an article in which ${u8.about}. For each question, choose the correct ${u8.one}.`, letters(u8)], which: `Which ${u8.one}…`, sections: u8.sections, statements: u8.statements },
      { ...base("w1", "writing", "write", 45, w1), genre: "Essay", words: "220–260 words", prompt: [`Your class has ${w1.event} on ${w1.about}. You have made the notes below.`, `Write an essay discussing two of the points in your notes. You should explain ${w1.explain}, giving reasons in support of your answer.`, `You may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible. ${TASK}`],
        input: { title: w1.question, lines: [...w1.points.map(p => `• ${p}`), "Some opinions expressed in the discussion:", ...w1.opinions.map(o => `“${o}”`)] }, checklist: [...CHECK.Essay, ...GENERAL], language: w1.language, model: counted(w1.model) },
      ...w2.map(x => ({ ...base("w2", "writing", "write", 45, x), id: id(`w2-${x.slug}`), genre: x.genre, words: "220–260 words", prompt: [...x.prompt.slice(0, -1), `${x.prompt[x.prompt.length - 1]} ${TASK}`], checklist: [...CHECK[x.genre], ...GENERAL], language: x.language, model: counted(x.model) })),
      { ...base("l1", "listening", "lmc", 10, l1), speakers: cast(s1), heads: Object.fromEntries(l1.extracts.map(([c], i) => [i * 2, `Extract ${N[i]} · ${c}`])), script: s1, questions: l1.extracts.flatMap(x => x.slice(2)).map(([q, o, w, quote]) => [q, o, 0, w, quote]) },
      { ...base("l2", "listening", "complete", 10, l2), speakers: voices({ [l2.speaker[0]]: l2.speaker[1] }), script: [["Narrator", `Part Two. You will hear ${l2.about}. For each question, complete the sentence with a word or short phrase. You now have forty-five seconds to look at Part Two. [pause 45]`], ...l2.lines.map(t => [l2.speaker[0], t])], sentences: l2.gaps },
      { ...base("l3", "listening", "lmc", 12, l3), speakers: voices(l3.speakers), script: [["Narrator", `Part Three. You will hear ${l3.about}. For each question, choose the answer, A, B, C or D, which fits best according to what you hear. You now have one minute to look at Part Three. [pause 60]`], ...l3.lines], questions: l3.questions.map(([q, o, w, quote]) => [q, o, 0, w, quote]) },
      { ...base("l4", "listening", "lmatch", 12, l4), speakers: voices(Object.fromEntries(FIVE[n % 3].map((v, i) => [`Speaker ${i + 1}`, v]))), script: s4, tasks: [match(l4.one, "One"), match(l4.two, "Two")] }
    );
    Skills.mocks.c1.push({ n, topics: m.topics, s: m.s, parts: Object.fromEntries(["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8", "l1", "l2", "l3", "l4"].map(p => [p, id(p)])), w1: id("w1"), w2: w2.map(x => id(`w2-${x.slug}`)) });
  };
})();
