/* Conditionals — more lessons (B1–C1), added November 2026. Same format as lessons.js. */
GL.config.levels[5] = "Formal conditionals: should you…, were I…, had I known…; but for, otherwise, supposing";

L({ id: "first-second", group: "unreal", belt: 3, title: "First or second conditional?", short: "If I win… (possible) / If I won… (imaginary)",
  intro: "The first and the second conditional can talk about the same future event. The choice depends on how [likely] the speaker thinks it is: first conditional for a real possibility, second for something imaginary or unlikely.",
  pattern: { key: {"l": "if", "k": "if-clause verb", "w": "main-clause verb"},
    rows: [
      ["first: real, possible", "{l:If} + {k:present}, {w:will}", "{l:If} I {k:pass} the exam, I{w:'ll have} a party."],
      ["second: imaginary, unlikely", "{l:If} + {k:past}, {w:would}", "{l:If} I {k:won} the lottery, I{w:'d buy} a house."],
      ["second: not true now", "{l:If} + {k:past}, {w:would}", "{l:If} I {k:lived} by the sea, I{w:'d swim} every day."]] },
  form: [
    "Present situations that are not true: only the second: If I [lived] by the sea, I['d swim] every day. (I don't live by the sea.)",
    "The same event, two attitudes: If he [calls], I['ll tell] him. (I expect he might.) · If he [called], I['d tell] him. (I don't think he will.)",
    "Politeness: the second conditional sounds more tentative: It [would be] great if you [could] help me."
  ],
  table: [["", "First", "Second"],
    ["form", "if + present, will", "if + past, would"],
    ["meaning", "real, possible", "imaginary, unlikely"],
    ["example", "If it's sunny tomorrow, we'll go to the beach.", "If I were a bird, I'd fly to Australia."],
    ["Italian", "se + presente / futuro, futuro", "se + congiuntivo imperfetto, condizionale"]],
  uses: [
    ["Possible", "", [["If you [come] early, we['ll have] time for a coffee.", "Se vieni presto, avremo tempo per un caffè."]]],
    ["Imaginary", "", [["If I [had] wings, I['d fly] to school.", "Se avessi le ali, volerei a scuola."]]],
    ["Two attitudes", "", [["If I [get] the job, I['ll move] to Milan. (I've had a good interview.)", "Se ottengo il lavoro, mi trasferisco a Milano."], ["If I [got] the job, I['d move] to Milan. (I don't think I'll get it.)", "Se ottenessi il lavoro, mi trasferirei a Milano."]]]
  ],
  mistakes: [
    ["If I would win the lottery, I'd buy a boat.", "If I won the lottery, I'd buy a boat.", "Never would after if: [won]."],
    ["If I live in London, I'd go to the theatre every week. (I don't)", "If I lived in London, I'd go to the theatre every week.", "Not true now: second conditional."],
    ["If it will rain, we'll stay in.", "If it rains, we'll stay in.", "Never will after if."],
    ["If I had time, I will help you.", "If I had time, I would help you. / If I have time, I will help you.", "Don't mix the two forms."],
    ["If I am you, I would apologise.", "If I were you, I would apologise.", "Advice: [If I were you]."]
  ],
  contrasts: [
    ["Will or would?", "", [["first", "If I [find] your keys, I['ll call] you.", "Se trovo le tue chiavi, ti chiamo.", "possible"], ["second", "If I [found] a million euros, I['d give] it to the police.", "Se trovassi un milione di euro, lo darei alla polizia.", "imaginary"]]]
  ],
  task: ["Write five sentences about your future: two with the first conditional (things that may really happen) and three with the second (things you only imagine).",
    ["If I pass my exams, I'll go to Ireland this summer.", "If it doesn't rain on Saturday, we'll have a barbecue.", "If I were rich, I'd travel around the world.", "If I could speak Chinese, I'd work in Shanghai.", "If I had a superpower, I'd choose to be invisible."]] });

L({ id: "formal", group: "beyond", belt: 5, title: "Formal and alternative conditionals", short: "Should you need help… · Had I known… · But for your help…",
  intro: "In formal English, letters and C1 exams, the if-clause can be replaced by an [inversion] (Should you…, Were I…, Had I…) or by other expressions: [but for], [otherwise], [supposing], [even if], [if it weren't for].",
  pattern: { key: {"k": "inversion or linking word", "x": "subject", "w": "verb"},
    rows: [
      ["first conditional", "{k:Should} {x:subject} {w:base form}, …", "{k:Should} {x:you} {w:need} anything, call me."],
      ["second conditional", "{k:Were} {x:subject} {w:adjective · to + verb}, …", "{k:Were} {x:I} {w:in your position}, I'd accept."],
      ["third conditional", "{k:Had} {x:subject} {w:past participle}, …", "{k:Had} {x:I} {w:known}, I would have come."],
      ["negative inversion", "{k:Had} {x:subject} not {w:past participle}, …", "{k:Had} {x:we} not {w:left}, we'd have missed it."],
      ["without a clause", "{k:But for · If it hadn't been for} + noun", "{k:But for} your help, I would have failed."]] },
  form: [
    "Negative inversion: [Had I not] / [Should you not]: never ~~Hadn't I known~~.",
    "[If it weren't for] / [If it hadn't been for] + noun: [If it hadn't been for] the rain, we'd have won.",
    "[otherwise] (= if not): Hurry up, [otherwise] we'll be late. · [supposing / suppose] (= imagine if): [Supposing] you lost your job, what would you do?",
    "[even if] = whether or not: I'll go [even if] it rains."
  ],
  table: [["Normal", "Formal / alternative"],
    ["If you need anything, …", "Should you need anything, …"],
    ["If I were you, …", "Were I you, … / Were I in your position, …"],
    ["If I had known, …", "Had I known, …"],
    ["If it hadn't been for your help, …", "But for your help, …"],
    ["If we don't hurry, we'll be late.", "Let's hurry, otherwise we'll be late."],
    ["What would you do if you lost your job?", "Supposing you lost your job, what would you do?"]],
  uses: [
    ["Formal letters and emails", "", [["[Should] you have any questions, please do not hesitate to contact us.", "Qualora avesse domande, non esiti a contattarci."]]],
    ["Regrets and hypotheses", "", [["[Had] we left earlier, we wouldn't have missed the flight.", "Se fossimo partiti prima, non avremmo perso il volo."], ["[Were] I to win, I would donate the money.", "Se dovessi vincere, donerei i soldi."]]],
    ["But for, otherwise", "", [["[But for] the goalkeeper, we would have lost 5–0.", "Se non fosse stato per il portiere, avremmo perso 5–0."], ["Write it down, [otherwise] you'll forget.", "Scrivilo, altrimenti te lo dimentichi."]]]
  ],
  mistakes: [
    ["Hadn't I seen the sign, I would have crashed.", "Had I not seen the sign, I would have crashed.", "Negative inversion: [Had I not]."],
    ["Should you will need help, call me.", "Should you need help, call me.", "[Should] + base form."],
    ["Were I know, I would tell you.", "If I knew, I would tell you. / Were I to know, I would tell you.", "[Were] + to-infinitive or adjective / noun."],
    ["But for you helped me, I would have failed.", "But for your help, I would have failed.", "[But for] + noun."],
    ["Hurry up, if not we'll miss the train.", "Hurry up, otherwise we'll miss the train.", "In a new clause: [otherwise]."]
  ],
  contrasts: [
    ["If or even if?", "", [["if", "I'll go [if] it's sunny.", "Vado se c'è il sole.", "only in that case"], ["even if", "I'll go [even if] it rains.", "Vado anche se piove.", "in any case"]]]
  ],
  task: ["Write a short formal email (five sentences) to a hotel or a school, using at least three formal conditionals.",
    ["Dear Sir or Madam, I am writing about my stay at your hotel last week.", "Had I known that the pool would be closed, I would have booked a different hotel.", "Were you to offer a partial refund, I would consider staying with you again.", "But for the friendly staff, the stay would have been a complete disappointment.", "Should you require any further information, please do not hesitate to contact me."]] });

/* show "First or second conditional?" right after the second conditional */
(() => { const ls = GL.lessons, i = ls.findIndex(l => l.id === "first-second"), x = ls.splice(i, 1)[0]; ls.splice(ls.findIndex(l => l.id === "second") + 1, 0, x); })();
