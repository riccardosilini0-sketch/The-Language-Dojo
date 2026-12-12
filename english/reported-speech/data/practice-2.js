/* Reported Speech — more practice (November 2026). Same formats as practice-1.js. */
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- say / tell ---------- */
P({ id: "st-translate", lesson: "say-tell", type: "translate", belt: 3, items: [
  T("Mi ha detto che era stanca.", "", ["She told me she was tired.", "She told me that she was tired.", "She said she was tired.", "She said that she was tired."], "[told me] / [said]."),
  T("Ha detto che sarebbe arrivato il giorno dopo.", "lui", ["He said he would arrive the next day.", "He said that he would arrive the next day.", "He said he would arrive the following day.", "He said he'd arrive the next day."], "tomorrow → [the next day]."),
  T("Ci ha detto che non le piaceva il suo lavoro.", "", ["She told us she didn't like her job.", "She told us that she didn't like her job.", "She told us she did not like her job."], "[told us] + backshift."),
  T("Ha detto che il giorno prima aveva perso il treno.", "lei", ["She said she had missed the train the day before.", "She said that she had missed the train the day before.", "She said she had missed the train the previous day.", "She said she'd missed the train the day before."], "yesterday → [the day before]."),
  T("Gli ho detto che lo avrei aiutato.", "", ["I told him I would help him.", "I told him that I would help him.", "I told him I'd help him."], "[told him] + would.")
] });

/* ---------- tense changes ---------- */
P({ id: "tn-text", lesson: "tenses", type: "text", belt: 3, title: "An interview with a young chef", instr: "Read the report of an interview. Complete each gap with one verb form (one or two words).",
  parts: [
    ["#", "An interview with a young chef"],
    ["", "Last week I interviewed Luca, a nineteen-year-old chef. He told me that he {1} (work) in a restaurant in Bergamo and that he {2} (love) his job. He said he {3} (start) cooking when he was eight, with his grandmother."],
    ["", "He explained that he {4} (be) working fourteen hours a day at the moment, because the restaurant {5} (just / open). He said that he {6} (open) his own restaurant one day, and that he {7} (can) already cook more than two hundred dishes."],
    ["", "Finally, he said that young people {8} (must) be patient, because success {9} (not / come) quickly."]
  ],
  gaps: [
    [["worked", "works"], "present simple → [worked]."],
    [["loved", "loves"], "[loved]."],
    [["had started", "started"], "past simple → [had started] (optional)."],
    [["was", "is"], "present continuous → [was working]."],
    [["had just opened", "has just opened"], "present perfect → [had just opened]."],
    [["would open", "'d open"], "will → [would]."],
    [["could", "can"], "can → [could]."],
    [["had to", "must"], "must → [had to]."],
    [["didn't come", "doesn't come", "did not come", "does not come"], "General truth: backshift optional."]
  ] });

/* ---------- questions ---------- */
P({ id: "rq-gap", lesson: "questions", type: "gap", belt: 4, instr: "Complete the reported questions.", items: [
  ["‘Where do you live?’ → She asked me where ___.", [["I lived"]], "[I lived]."],
  ["‘Are you hungry?’ → He asked me ___ I was hungry.", [["if", "whether"]], "[if]."],
  ["‘What did you do yesterday?’ → She asked me what I ___ the day before.", [["had done"]], "past → [had done]."],
  ["‘Can you swim?’ → He asked if I ___ swim.", [["could"]], "can → [could]."],
  ["‘Why are you crying?’ → She asked me why ___.", [["I was crying"]], "[I was crying]."],
  ["‘Will you be at home tonight?’ → He asked if I ___ at home that night.", [["would be"]], "[would be]."],
  ["‘How long have you known her?’ → She asked how long I ___ her.", [["had known"]], "[had known]."],
  ["‘Who broke the vase?’ → Mum asked who ___ the vase.", [["had broken", "broke"]], "Subject question: [who had broken]."]
] });
P({ id: "rq-translate", lesson: "questions", type: "translate", belt: 4, items: [
  T("Mi ha chiesto dove abitavo.", "lei", ["She asked me where I lived.", "She asked where I lived."], "[where I lived]."),
  T("Gli ho chiesto se era pronto.", "", ["I asked him if he was ready.", "I asked him whether he was ready."], "[if he was ready]."),
  T("Ci hanno chiesto cosa avevamo comprato.", "", ["They asked us what we had bought.", "They asked what we had bought.", "They asked us what we'd bought."], "[what we had bought]."),
  T("Mi ha chiesto perché ero in ritardo.", "lui", ["He asked me why I was late.", "He asked why I was late."], "[why I was late]."),
  T("Le ho chiesto se poteva aiutarmi.", "", ["I asked her if she could help me.", "I asked her whether she could help me."], "[if she could help me].")
] });

/* ---------- orders and verbs ---------- */
P({ id: "ov-text", lesson: "orders-verbs", type: "text", belt: 4, title: "A difficult evening", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A difficult evening"],
    ["", "When I got home at midnight, my dad was waiting for me. He asked me {1} I had been, and he told me {2} to sit down. I apologised {3} being late and explained that I had missed the last bus."],
    ["", "He accused me {4} lying, but my sister, who was listening, offered {5} call my friend to check. My dad refused {6} listen at first, but in the end he agreed. My friend confirmed the story, so my dad apologised {7} not believing me."],
    ["", "He then reminded me {8} take my phone charger next time, and suggested {9} a taxi app on my phone. I promised {10} be more careful."]
  ],
  gaps: [
    [["where"], "Reported question: [where]."],
    [["me"], "[told me] to."],
    [["for"], "[apologise for]."],
    [["of"], "[accuse sb of]."],
    [["to"], "[offer to]."],
    [["to"], "[refuse to]."],
    [["for"], "[apologise for]."],
    [["to"], "[remind sb to]."],
    [["installing", "downloading", "getting", "putting"], "[suggest] + -ing."],
    [["to"], "[promise to]."]
  ] });

/* ---------- no change ---------- */
P({ id: "nc-mc", lesson: "no-change", type: "mc", belt: 4, items: [
  ["‘I'm hungry.’ → My brother says he ___ hungry.", ["is", "was", "had been"], 0, "Reporting verb in the present: [is]."],
  ["‘I might be late.’ → She said she ___ be late.", ["might", "mights", "might have"], 0, "might doesn't change."],
  ["‘Water freezes at 0°C.’ → The teacher said that water ___ at 0°C.", ["freezes", "had frozen", "froze up"], 0, "General truth: [freezes] (froze is also possible)."],
  ["‘I would love to come.’ → He said he ___ love to come.", ["would", "would have", "will"], 0, "would doesn't change."],
  ["‘You should rest.’ → The doctor said I ___ rest.", ["should", "should have", "shall"], 0, "should doesn't change."],
  ["‘I had already left.’ → She said she ___ already left.", ["had", "has", "had had"], 0, "Past perfect doesn't change."],
  ["‘I must finish this tonight.’ → He said he ___ finish it that night.", ["had to", "must to", "musted"], 0, "must → [had to] (or must)."],
  ["The forecast ___ it will be sunny tomorrow.", ["says", "said that it", "tells"], 0, "Present: [says] + no change."]
] });
P({ id: "nc-errors", lesson: "no-change", type: "correct", belt: 4, items: [
  ["My mum says she was busy now.", ["My mum says she is busy now.", "My mum says she's busy now."], "Present reporting verb: [is]."],
  ["He said he would have helped us. (‘I'll help you.’)", ["He said he would help us."], "will → [would]."],
  ["She said she must to go home.", ["She said she had to go home.", "She said she must go home."], "[had to] / [must go]."],
  ["He said he could came tomorrow.", ["He said he could come the next day.", "He said he could come tomorrow."], "could + base form."],
  ["The teacher tells that the test is on Monday.", ["The teacher says that the test is on Monday.", "The teacher says the test is on Monday."], "No person: [says]."]
] });

/* ---------- reporting verbs C1 ---------- */
P({ id: "vc-gap", lesson: "verbs-c1", type: "gap", belt: 5, instr: "Complete the sentences with the correct preposition or form.", items: [
  ["They blamed the referee ___ the defeat.", [["for"]], "[blame sb for]."],
  ["She accused her brother ___ taking her charger.", [["of"]], "[accuse sb of]."],
  ["We congratulated her ___ winning the prize.", [["on"]], "[congratulate sb on]."],
  ["The guide warned us ___ going near the edge.", [["against"]], "[warn sb against]."],
  ["He insisted ___ paying for everyone.", [["on"]], "[insist on]."],
  ["She denied ___ (break) the window.", [["breaking", "having broken"]], "[deny] + -ing."],
  ["The doctor recommended that he ___ (stop) smoking.", [["stop", "should stop"]], "[recommend that] + base form."],
  ["My friends persuaded me ___ (join) the team.", [["to join"]], "[persuade sb to]."],
  ["He suggested ___ (go) to the cinema.", [["going"]], "[suggest] + -ing."],
  ["I object ___ being treated like a child!", [["to"]], "[object to] + -ing."]
] });
P({ id: "vc-rewrite", lesson: "verbs-c1", type: "rewrite", belt: 5, instr: "Report each sentence using the verb in capitals.", items: [
  ["‘It was me. I ate the last biscuit.’ (ADMIT)", ["He admitted eating the last biscuit.", "He admitted that he had eaten the last biscuit.", "She admitted eating the last biscuit.", "She admitted that she had eaten the last biscuit.", "He admitted having eaten the last biscuit.", "He admitted that he ate the last biscuit.", "She admitted that she ate the last biscuit.", "She admitted having eaten the last biscuit."], "[admit] + -ing / that."],
  ["‘You broke my phone!’ she said to Tom. (ACCUSE)", ["She accused Tom of breaking her phone.", "She accused Tom of having broken her phone."], "[accuse sb of] + -ing."],
  ["‘Don't swim after lunch,’ my grandma told me. (WARN)", ["My grandma warned me not to swim after lunch.", "My grandma warned me against swimming after lunch."], "[warn sb not to] / [against]."],
  ["‘Well done, you passed your exam!’ (CONGRATULATE)", ["She congratulated me on passing my exam.", "He congratulated me on passing my exam.", "They congratulated me on passing my exam."], "[congratulate sb on]."],
  ["‘Why don't we take the train?’ said Anna. (SUGGEST)", ["Anna suggested taking the train.", "Anna suggested that we take the train.", "Anna suggested that we should take the train.", "Anna suggested that they take the train.", "Anna suggested we take the train.", "Anna suggested we should take the train.", "Anna suggested that we took the train."], "[suggest] + -ing / that."],
  ["‘The room is dirty and too small,’ said the guest. (COMPLAIN)", ["The guest complained that the room was dirty and too small."], "[complain that]."],
  ["‘I'll pay, and I won't take no for an answer!’ said Marco. (INSIST)", ["Marco insisted on paying.", "Marco insisted that he would pay.", "Marco insisted that he pay."], "[insist on] + -ing."],
  ["‘Please, please don't leave!’ she said to him. (BEG)", ["She begged him not to leave."], "[beg sb not to]."]
] });

/* ---------- review ---------- */
P({ id: "rev-translate", lesson: "review", type: "translate", belt: 4, title: "Reported speech – Translation", items: [
  T("Ha detto che non poteva venire.", "lui", ["He said he couldn't come.", "He said that he couldn't come.", "He said he could not come."], "can → [could]."),
  T("Mi ha chiesto se avevo finito.", "lei", ["She asked me if I had finished.", "She asked me whether I had finished.", "She asked if I had finished."], "[if I had finished]."),
  T("Ci ha detto di non fare rumore.", "lui", ["He told us not to make any noise.", "He told us not to make noise.", "He told us not to make a noise."], "[told us not to]."),
  T("Si è scusata per il ritardo.", "", ["She apologised for being late.", "She apologized for being late.", "She apologised for the delay."], "[apologise for]."),
  T("Ha negato di aver preso i soldi.", "lui", ["He denied taking the money.", "He denied having taken the money.", "He denied that he had taken the money."], "[deny] + -ing."),
  T("Mi ha consigliato di studiare di più.", "lei", ["She advised me to study more.", "She advised me to study harder."], "[advise sb to].")
] });
