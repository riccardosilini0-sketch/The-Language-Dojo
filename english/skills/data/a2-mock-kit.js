/* =====================================================================
   Skill Development — A2 Key, mock examinations 4–10: the frame shared by data/a2-mock-4.js … a2-mock-10.js
   Skills.a2Mock(n, {…}) turns one compact file into the twelve tasks of an examination (ids a2-m4-r1 … a2-m4-l5) in the formats of core.js
   and adds the examination to Skills.mocks.a2. Speaking: the set `s` of data/a2-speaking.js. Needs b1-mock-kit.js (voices, picture descriptions).
     r1  { voice, title, topic, items: [[kind, text, [right, wrong, wrong], why] ×6] }          the options are shuffled on the page
     r2  { title, topic, about, sections: [[letter, name, text] ×3], statements: [[who, letter, why] ×7] }
     r3  { voice, title, topic, intro, text: [paragraphs], questions: [[question, [right, wrong, wrong], why] ×5] }
     r4  { title, topic, text: [paragraphs with {1}…{6}], gaps: [[[right, wrong, wrong], why] ×6] }     r5  { title, topic, text, gaps: [[[accepted], why] ×6] }
     w6  { title, topic, to, prompt, notes ×3, checklist (what this email needs), language, model }
     w7  { title, topic, pictures: [what each picture shows ×3], language, model }      photographs from Wikimedia Commons: img/writing/a2-m<n>-w7-1.jpg …
          (credits in b2-photo-credits.js); if a file is missing, the page leaves a white space with the description
     l1  { title, topic, items: [[question, [picture ×3], index of the right one, why, quote, [[speaker, line]…]] ×5] }
     l2  { title, topic, about, speaker: [name, voice], notes, lines, gaps: [[before, after, [accepted], why, quote] ×5] }
     l3  { title, topic, about, speakers: { name: voice ×2 }, lines, questions: [[question, [right, wrong, wrong], why, quote] ×5] }
     l4  { title, topic, items: [[context, question, [[speaker, line]…], [right, wrong, wrong], why, quote] ×5] }
     l5  { title, topic, about, ask, speakers: { name: voice ×2 }, lines, options: [×8], items: [[name, letter, why, quote] ×5] }
   All the texts are original; people and places are invented.
   ===================================================================== */
(() => {
  const V = Skills.b1Voices, N = ["One", "Two", "Three", "Four", "Five"];
  const TRIO = [[V.ada, V.andrew, V.sonia], [V.ava, V.ollie, V.emma], [V.sonia, V.brian, V.ada], [V.jenny, V.ollie, V.ada]];
  const SPELL = "Write one word or a number or a date or a time.";
  // {w} in the last comment of a model answer = its number of words
  const counted = Skills.mockTools.counted = model => { const w = model.map(x => x[0]).join(" ").split(/\s+/).filter(x => /\w/.test(x)).length; return model.map(([t, c]) => [t, c.replace("{w}", w)]); };
  Skills.a2Mock = (n, m) => {
    const id = p => `a2-m${n}-${p}`, base = (p, skill, type, time, x) => ({ id: id(p), skill, level: 2, type, time, exam: "a2", part: p, title: x.title, topic: x.topic });
    const { r1, r2, r3, r4, r5, w6, w7, l1, l2, l3, l4, l5 } = m, { cast, pause, alt } = Skills.mockTools;
    const s1 = [["Narrator", "Part One. For each question, choose the correct answer. Look at question one. [pause 4]"]];
    l1.items.forEach(([q, , , , , lines], i) => s1.push(["Narrator", `${N[i]}. ${q} [pause 4]`], ...pause(lines, 3, i === 4)));
    const s4 = [["Narrator", "Part Four. For each question, choose the correct answer. [pause 3]"]];
    l4.items.forEach(([c, q, lines], i) => s4.push(["Narrator", `${N[i]}. ${c} ${q} [pause 4]`], ...pause(lines, 3, i === 4)));
    const voices = o => ({ Narrator: V.ryan, ...Object.fromEntries(Object.entries(o).map(([k, v]) => [k, V[v]])) });
    Skills.add(
      { ...base("r1", "reading", "notices", 8, r1), voice: V[r1.voice], items: r1.items.map(([k, t, o, w]) => [k, t, o, 0, w]) },
      { ...base("r2", "reading", "match", 10, r2), voices: TRIO[n % TRIO.length], instr: [`Read the article about three young people and ${r2.about}.`, "For each question, choose A, B or C."], which: "Which person…", sections: r2.sections, statements: r2.statements },
      { ...base("r3", "reading", "rmc", 10, r3), voice: V[r3.voice], intro: r3.intro, text: r3.text, questions: r3.questions.map(([q, o, w]) => [q, o, 0, w]) },
      { ...base("r4", "use", "mcc", 6, r4), intro: "For each question, choose the correct answer.", text: r4.text, gaps: r4.gaps.map(([o, w]) => [o, 0, w]) },
      { ...base("r5", "use", "open", 6, r5), intro: "For each question, write the correct answer. Write one word for each gap.", text: r5.text, gaps: r5.gaps },
      { ...base("w6", "writing", "write", 10, w6), genre: "Email", words: "25 words or more", prompt: [w6.prompt, `Write an email to ${w6.to}.`], notesLabel: "In your email:", notes: w6.notes,
        checklist: ["I wrote about all three points.", ...w6.checklist, "I started and finished my email in a friendly way.", "I wrote 25 words or more and checked capital letters, full stops and spelling."], language: w6.language, model: counted(w6.model) },
      { ...base("w7", "writing", "write", 12, w7), genre: "Story", words: "35 words or more", prompt: ["Look at the three pictures.", "Write the story shown in the pictures."], pictures: w7.pictures.map((d, i) => [`img/writing/${id("w7")}-${i + 1}.jpg`, d]),
        checklist: ["My story tells what happens in all three pictures.", "I gave the people names, or I said who they are.", "I used the past simple.", "I used words like first, then, when, so and in the end to put the events in order.", "I said how the people felt.", "I wrote 35 words or more and checked capital letters, full stops and spelling."], language: w7.language, model: counted(w7.model) },
      { ...base("l1", "listening", "lpic", 10, l1), speakers: cast(s1), script: s1, questions: l1.items.map(([q, ks, a, w, quote]) => [q, ks.map(k => [`img/listen/${k}.svg`, alt(k)]), a, w, quote]) },
      { ...base("l2", "listening", "complete", 8, l2), instr: ["For each question, write the correct answer in the gap.", SPELL, "You can listen twice."], notesTitle: l2.notes, speakers: voices({ [l2.speaker[0]]: l2.speaker[1] }),
        script: [["Narrator", `Part Two. For each question, write the correct answer in the gap. ${SPELL} You will hear ${l2.about}. You now have ten seconds to look at Part Two. [pause 10]`], ...l2.lines.map(t => [l2.speaker[0], t])], sentences: l2.gaps },
      { ...base("l3", "listening", "lmc", 8, l3), speakers: voices(l3.speakers), script: [["Narrator", `Part Three. For each question, choose the correct answer. You will hear ${l3.about}. You now have twenty seconds to look at Part Three. [pause 20]`], ...l3.lines], questions: l3.questions.map(([q, o, w, quote]) => [q, o, 0, w, quote]) },
      { ...base("l4", "listening", "lmc", 8, l4), speakers: cast(s4), heads: Object.fromEntries(l4.items.map(([c], i) => [i, `${N[i]} · ${c}`])), script: s4, questions: l4.items.map(([, q, , o, w, quote]) => [q, o, 0, w, quote]) },
      { ...base("l5", "listening", "lmatch", 8, l5), speakers: voices(l5.speakers), script: [["Narrator", `Part Five. For each question, choose the correct answer. You will hear ${l5.about}. ${l5.ask} You now have fifteen seconds to look at Part Five. [pause 15]`], ...l5.lines],
        tasks: [{ ask: l5.ask, options: l5.options.map((o, i) => ["ABCDEFGH"[i], o]), items: l5.items }] }
    );
    Skills.mocks.a2.push({ n, topics: m.topics, s: m.s, parts: Object.fromEntries(["r1", "r2", "r3", "r4", "r5", "w6", "w7", "l1", "l2", "l3", "l4", "l5"].map(p => [p, id(p)])) });
  };
})();
