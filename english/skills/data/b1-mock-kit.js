/* =====================================================================
   Skill Development — B1 Preliminary, mock examinations 4–10: the frame shared by data/b1-mock-4.js … b1-mock-10.js
   Skills.b1Mock(n, {…}) turns one compact file into the thirteen tasks of an examination (ids b1-m4-r1 … b1-m4-l4) in the formats of core.js
   and adds the examination to Skills.mocks.b1. Speaking: the set `s` of data/b1-speaking.js.
     r1  { voice, title, topic, items: [[kind, text, [right, wrong, wrong], why]] }              the options are shuffled on the page
     r2  { voice, title, topic, people, things, which, sections: [[letter, name, text] ×8], statements: [[who, letter, why] ×5] }
     r3  { voice, title, topic, text: [paragraphs], questions: [[question, [right, wrong ×3], why] ×5] }
     r4  { voice, title, topic, text: [paragraphs with [1]…[5]], sentences: [[sentence, gap or 0, why] ×8] } (written in the order of the gaps;
          ORDER mixes them for the page, in a different way for each examination)
     r5  { title, topic, text, gaps: [[[right, wrong ×3], why] ×6] }     r6  { title, topic, text, gaps: [[[accepted], why] ×6] }
     w1  { title, topic, from, lines: ["text [note]"], checklist, language, model }
     w2  [article { title, topic, lines, checklist, language, model }, story { title, sentence, checklist, language, model }]
     l1  { title, topic, items: [[question, [picture ×3], index of the right one, why, quote, [[speaker, line]…]] ×7] }
     l2  { title, topic, items: [[context, [[speaker, line]…], question, [right, wrong, wrong], why, quote] ×6] }
     l3  { title, topic, about, speaker: [name, voice], notes, lines, gaps: [[before, after, [accepted], why, quote] ×6] }
     l4  { title, topic, about, speakers: { Interviewer: voice, Name: voice }, lines, questions: [[question, [right, wrong, wrong], why, quote] ×6] }
   Part 1 of Listening uses only the pictures that are already in img/listen. All the texts are original; people and places are invented.
   ===================================================================== */
(() => {
  const hd = x => `en-${x}:DragonHDLatestNeural`;
  const V = Skills.b1Voices = { ryan: hd("GB-Ryan"), ada: hd("GB-Ada"), sonia: hd("GB-Sonia"), ollie: hd("GB-Ollie"), ava: hd("US-Ava"), emma: hd("US-Emma"), jenny: hd("US-Jenny"), aria: hd("US-Aria"), nova: hd("US-Nova"), phoebe: hd("US-Phoebe"),
    andrew: hd("US-Andrew"), brian: hd("US-Brian"), davis: hd("US-Davis"), steffan: hd("US-Steffan"), adam: hd("US-Adam") };
  // the voices of the short conversations: British and American in turn
  const CAST = { Girl: V.ada, "Girl#2": V.jenny, "Girl#3": V.sonia, "Girl#4": V.phoebe, "Girl#5": V.aria, Boy: V.ollie, "Boy#2": V.adam, "Boy#3": V.steffan, "Boy#4": V.davis,
    Woman: V.sonia, "Woman#2": V.ava, "Woman#3": V.emma, Man: V.andrew, "Man#2": V.ollie, "Man#3": V.brian };
  const N = ["One", "Two", "Three", "Four", "Five", "Six", "Seven"];
  const HOUR = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const DAY = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  const ALT = { backpack: "A backpack", basketball: "A basketball", beach: "A beach", bike: "A bike", boat: "A boat", book: "A book", bottle: "A bottle of water", burger: "A burger", bus: "A bus", cake: "A birthday cake", calculator: "A calculator",
    camera: "A camera", cap: "A cap", car: "A car", card: "A birthday card", castle: "A castle", cloudy: "Clouds: cloudy weather", flask: "A science flask: science", flowers: "Some flowers", football: "A football", glasses: "A pair of glasses", guitar: "A guitar: music",
    headphones: "Headphones", hotel: "A hotel", keys: "Some keys", lamp: "A lamp", laptop: "A laptop", lunchbox: "A lunchbox", magazine: "A magazine", mountain: "Mountains", painting: "A painting on an easel: art", pasta: "A bowl of pasta",
    "phone-car": "A phone in a car", "phone-desk": "A phone on a desk", "phone-sofa": "A phone on a sofa", pizza: "A pizza", plane: "A plane", purse: "A handbag", rainy: "A cloud and rain: rainy weather", salad: "A bowl of salad", sandwich: "A sandwich",
    skateboard: "A skateboard", snowy: "A cloud and snow: snowy weather", soup: "A bowl of hot soup", sunglasses: "Sunglasses", sunny: "The sun: sunny weather", swimming: "Someone swimming", tennis: "A tennis racket and ball", tent: "A tent", train: "A train",
    trainers: "A pair of trainers", umbrella: "An umbrella", watch: "A watch", windy: "Wind: windy weather" };
  const alt = k => { let m;
    if ((m = /^clock-(\d\d)(\d\d)$/.exec(k))) { const h = +m[1], t = +m[2]; return `A clock showing ${t === 0 ? `${HOUR[h]} o'clock` : t === 15 ? `quarter past ${HOUR[h]}` : t === 30 ? `half past ${HOUR[h]}` : t === 45 ? `quarter to ${HOUR[h % 12 + 1]}` : t < 30 ? `${t} minutes past ${HOUR[h]}` : `${60 - t} minutes to ${HOUR[h % 12 + 1]}`}`; }
    if ((m = /^price-(\d+)$/.exec(k))) return `A price tag: £${m[1]}`;
    if ((m = /^day-(\w+)$/.exec(k))) return `A calendar page: ${DAY[m[1]]}`;
    if (!ALT[k]) throw new Error("picture " + k); return ALT[k]; };
  const cast = script => Object.fromEntries([["Narrator", V.ryan], ...[...new Set(script.map(l => l[0]))].filter(s => s !== "Narrator").map(s => { if (!CAST[s]) throw new Error("speaker " + s); return [s, CAST[s]]; })]);
  const pause = (lines, sec, last) => lines.map((l, i) => i === lines.length - 1 && !last ? [l[0], `${l[1]} [pause ${sec}]`] : l);
  Skills.mockTools = { cast, pause, alt }; // also used by a2-mock-kit.js and c1-mock-kit.js
  const words = "about 100 words";

  const ORDER = [[4, 5, 1, 0, 6, 3, 7, 2], [2, 6, 4, 0, 5, 7, 3, 1], [5, 3, 0, 4, 7, 1, 2, 6], [1, 4, 7, 2, 5, 0, 6, 3], [6, 2, 3, 5, 0, 7, 1, 4], [3, 0, 5, 6, 2, 4, 7, 1], [7, 1, 6, 4, 3, 2, 5, 0]];
  Skills.b1Mock = (n, m) => {
    const id = p => `b1-m${n}-${p}`, base = (p, skill, type, time, x) => ({ id: id(p), skill, level: 3, type, time, exam: "b1", part: p.slice(0, 2), title: x.title, topic: x.topic });
    const { r1, r2, r3, r4, r5, r6, w1, w2: [art, story], l1, l2, l3, l4 } = m;
    const s1 = [["Narrator", "Part One. There are seven questions in this part. For each question, choose the correct answer. Look at question one. [pause 4]"]];
    l1.items.forEach(([q, , , , , lines], i) => s1.push(["Narrator", `${N[i]}. ${q} [pause 4]`], ...pause(lines, 3, i === 6)));
    const s2 = [["Narrator", "Part Two. For each question, choose the correct answer. [pause 4]"]];
    l2.items.forEach(([c, lines], i) => s2.push(["Narrator", `${N[i]}. ${c} [pause 5]`], ...pause(lines, 4, i === 5)));
    Skills.add(
      { ...base("r1", "reading", "notices", 10, r1), voice: V[r1.voice], items: r1.items.map(([k, t, o, w]) => [k, t, o, 0, w]) },
      { ...base("r2", "reading", "match", 15, r2), voice: V[r2.voice], instr: [`The people below ${r2.people}. There are eight ${r2.things}.`, r2.decide], which: r2.which, sections: r2.sections, statements: r2.statements },
      { ...base("r3", "reading", "rmc", 15, r3), voice: V[r3.voice], text: r3.text, questions: r3.questions.map(([q, o, w]) => [q, o, 0, w]) },
      { ...base("r4", "reading", "gapped", 15, r4), voice: V[r4.voice], instr: ["Five sentences have been removed from the text below. For each question, choose the correct answer.", "There are three extra sentences which you do not need to use."], text: r4.text, sentences: ORDER[n % ORDER.length].map(i => r4.sentences[i]) },
      { ...base("r5", "use", "mcc", 10, r5), intro: "For each question, choose the correct answer.", text: r5.text, gaps: r5.gaps.map(([o, w]) => [o, 0, w]) },
      { ...base("r6", "use", "open", 10, r6), intro: "For each question, write the correct answer. Write one word for each gap.", text: r6.text, gaps: r6.gaps },
      { ...base("w1", "writing", "write", 25, w1), genre: "Email", words, prompt: [`Read this email from your English friend ${w1.from} and the notes you have made.`, `Write your email to ${w1.from} using all the notes. Write about 100 words.`],
        input: { title: `From: ${w1.from}`, lines: w1.lines }, notes: w1.lines.map(l => (/\[(.+)\]/.exec(l) || [])[1]).filter(Boolean), checklist: w1.checklist, language: w1.language, model: w1.model },
      { ...base("w2-article", "writing", "write", 25, art), part: "w2", genre: "Article", words, prompt: [art.where || "You see this announcement on an English-language website for teenagers.", "Write your article in about 100 words."], input: { title: "Articles wanted!", lines: art.lines }, checklist: art.checklist, language: art.language, model: art.model },
      { ...base("w2-story", "writing", "write", 25, { title: story.title, topic: "Stories" }), part: "w2", genre: "Story", words, prompt: ["Your English teacher has asked you to write a story.", "Your story must begin with this sentence:", "Write your story in about 100 words."], input: { title: "First sentence", lines: [story.sentence] }, checklist: story.checklist, language: story.language, model: story.model },
      { ...base("l1", "listening", "lpic", 10, l1), speakers: cast(s1), script: s1, questions: l1.items.map(([q, ks, a, w, quote]) => [q, ks.map(k => [`img/listen/${k}.svg`, alt(k)]), a, w, quote]) },
      { ...base("l2", "listening", "lmc", 10, l2), speakers: cast(s2), heads: Object.fromEntries(l2.items.map(([c], i) => [i, `${N[i]} · ${c}`])), script: s2, questions: l2.items.map(([, , q, o, w, quote]) => [q, o, 0, w, quote]) },
      { ...base("l3", "listening", "complete", 8, l3), instr: ["For each question, write the correct answer in the gap.", "Write one or two words or a number or a date or a time.", "You can listen twice."], notesTitle: l3.notes, speakers: { Narrator: V.ryan, [l3.speaker[0]]: V[l3.speaker[1]] },
        script: [["Narrator", `Part Three. You will hear ${l3.about}. For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time. You now have twenty seconds to look at Part Three. [pause 20]`], ...l3.lines.map(t => [l3.speaker[0], t])], sentences: l3.gaps },
      { ...base("l4", "listening", "lmc", 10, l4), speakers: { Narrator: V.ryan, ...Object.fromEntries(Object.entries(l4.speakers).map(([k, v]) => [k, V[v]])) },
        script: [["Narrator", `Part Four. You will hear ${l4.about}. For each question, choose the correct answer. You now have forty-five seconds to look at Part Four. [pause 45]`], ...l4.lines], questions: l4.questions.map(([q, o, w, quote]) => [q, o, 0, w, quote]) }
    );
    Skills.mocks.b1.push({ n, topics: m.topics, s: m.s, parts: Object.fromEntries(["r1", "r2", "r3", "r4", "r5", "r6", "l1", "l2", "l3", "l4"].map(p => [p, id(p)])), w1: id("w1"), w2: [id("w2-article"), id("w2-story")] });
  };
})();
