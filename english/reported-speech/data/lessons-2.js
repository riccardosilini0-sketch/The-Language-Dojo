/* Reported Speech — more lessons (B2–C1), added November 2026. Same format as lessons.js. */
GL.config.levels[5] = "More reporting verbs and their patterns: blame for, warn against, insist that, recommend that";

L({ id: "no-change", group: "statements", belt: 4, title: "When the tenses don't change", short: "She says she's tired · He said the Earth goes round the Sun",
  intro: "Backshift is not automatic. The tense [doesn't need to change] when the reporting verb is in the present, when the information is still true, and with some modal verbs. Knowing when you can keep the tense makes your reports more natural.",
  pattern: { key: {"k": "reporting verb", "w": "reported verb"},
    rows: [
      ["reporting verb in the present", "{k:says · tells} … {w:same tense}", "She {k:says} she {w:is} tired."],
      ["still true", "{k:said} … {w:same tense or backshift}", "He {k:said} he {w:lives} in Rome."],
      ["general truths", "{k:said} … {w:present}", "The teacher {k:said} that water {w:boils} at 100°C."],
      ["modals and past perfect", "{k:said} … {w:would · could · might · had done}", "She {k:said} she {w:might} come."]] },
  form: [
    "Reporting verb in the present (says, tells, thinks, has said): no change: ‘I'm tired.’ → She [says] she [is] tired.",
    "Still true now: the change is optional: ‘I live in Rome.’ → He said he [lives / lived] in Rome (he still lives there).",
    "General truths and facts: usually no change: The teacher said that water [boils] at 100°C.",
    "Would, could, should, might, ought to and the past perfect never change: ‘I [might] come.’ → She said she [might] come.",
    "Must: [had to] for obligation, or no change: ‘I must go.’ → He said he [had to] go / he [must] go. For deduction must stays: She said it [must] be true.",
    "Past simple → past perfect is optional when the order of events is clear: She said she [was born / had been born] in 2010."
  ],
  table: [["Situation", "Change?", "Example"],
    ["reporting verb in the present", "no", "He says he's hungry."],
    ["still true", "optional", "She said her brother lives / lived in Paris."],
    ["general truth", "usually no", "He said that the Earth goes round the Sun."],
    ["would, could, should, might", "no", "She said she would help."],
    ["must (obligation)", "had to / must", "He said he had to leave."],
    ["past perfect", "no", "She said she had already eaten."]],
  uses: [
    ["Reporting now", "", [["Mum [says] dinner [is] ready.", "La mamma dice che la cena è pronta."], ["The weather forecast [says] it[’ll] rain tomorrow.", "Le previsioni dicono che domani pioverà."]]],
    ["Still true", "", [["She told me she [has] two brothers.", "Mi ha detto che ha due fratelli."], ["Our teacher said that Shakespeare [was] born in 1564.", "Il professore ha detto che Shakespeare è nato nel 1564."]]],
    ["Modals", "", [["He said he [would] call me later.", "Ha detto che mi avrebbe chiamato più tardi."], ["She said I [should] see a doctor.", "Ha detto che avrei dovuto vedere un medico."]]]
  ],
  mistakes: [
    ["She says she was tired. (now)", "She says she is tired.", "Reporting verb in the present: no backshift."],
    ["He said he would have come. (‘I would come.’)", "He said he would come.", "would does not change."],
    ["The teacher said that water boiled at 100°C. (always true)", "The teacher said that water boils at 100°C.", "General truth: [boils] is better."],
    ["She said she must to leave.", "She said she had to leave. / She said she must leave.", "[had to] or [must] + base form."],
    ["He said he could came.", "He said he could come.", "After could: base form."]
  ],
  contrasts: [
    ["Says or said?", "", [["present", "She [says] she [likes] it.", "Dice che le piace.", "no change"], ["past", "She [said] she [liked] it.", "Ha detto che le piaceva.", "backshift"]]]
  ],
  task: ["Report five things people have told you recently. Decide for each one whether the tense needs to change.",
    ["My sister says she's going to study medicine.", "My teacher said that the test will be on Friday.", "My dad told me he had to work late yesterday.", "My friend said she might come to the party.", "The guide said that Venice has more than 400 bridges."]] });

L({ id: "verbs-c1", group: "questions", belt: 5, title: "More reporting verbs and their patterns", short: "Blame for, warn against, insist that, recommend that",
  intro: "At B2–C1 level, a good report uses the verb that best describes what the person did (complained, admitted, warned) instead of always said. Each verb has its own [pattern], which must be learnt with the verb.",
  pattern: { key: {"k": "reporting verb", "w": "person", "l": "what follows"},
    rows: [
      ["verb + that", "{k:complain · explain · point out} {l:that + clause}", "She {k:complained} {l:that the food was cold}."],
      ["verb + person + preposition + -ing", "{k:blame · accuse · congratulate} {w:person} {l:for · of · on + -ing}", "They {k:blamed} {w:him} {l:for losing} the match."],
      ["verb + preposition + -ing", "{k:apologise · insist · object} {l:for · on · to + -ing}", "He {k:insisted} {l:on paying}."],
      ["verb + -ing or that", "{k:admit · deny} {l:-ing · that + clause}", "She {k:denied} {l:breaking} it."],
      ["verb + that + base form", "{k:suggest · recommend · insist} {l:that + subject + base form}", "I {k:suggest} {l:that he apply} now."],
      ["verb + person + to", "{k:urge · beg · persuade} {w:person} {l:to + verb}", "They {k:urged} {w:us} {l:to leave}."]] },
  form: [
    "Verb + that + clause: [admit, complain, explain, insist, point out, claim, boast]: He [complained that] the room was cold.",
    "Verb + (somebody) + preposition + -ing: [blame sb for], [accuse sb of], [congratulate sb on], [thank sb for], [warn sb against], [apologise for], [insist on], [object to].",
    "Verb + -ing or that: [admit], [deny], [suggest], [recommend]: She [admitted taking] / [admitted that she had taken] the money.",
    "[suggest / recommend / insist] + that + subject + base form (or should): The doctor [recommended that I rest]. · He [insisted that she (should) stay].",
    "Verb + object + to-infinitive: [urge], [beg], [encourage], [forbid], [order], [persuade]: She [begged me to stay].",
    "Never: ~~suggest somebody to do~~: He suggested [that we go] / He suggested [going]."
  ],
  table: [["Pattern", "Verbs", "Example"],
    ["+ that", "complain, explain, point out, claim, boast", "She complained that the food was cold."],
    ["+ sb + prep + -ing", "blame for, accuse of, congratulate on, thank for, warn against", "They blamed him for losing the match."],
    ["+ prep + -ing", "apologise for, insist on, object to", "He insisted on paying."],
    ["+ -ing / that", "admit, deny, suggest, recommend", "She denied breaking it."],
    ["+ that + base form", "suggest, recommend, insist, demand", "I suggest that he apply now."],
    ["+ sb + to", "urge, beg, encourage, forbid, persuade", "They urged us to leave."]],
  uses: [
    ["Criticising and blaming", "", [["The coach [blamed] the goalkeeper [for losing] the match.", "L'allenatore ha dato la colpa al portiere per aver perso la partita."], ["She [accused] me [of reading] her diary.", "Mi ha accusato di aver letto il suo diario."]]],
    ["Advising and warning", "", [["The doctor [recommended that] I [rest] for a week.", "Il medico mi ha consigliato di riposare per una settimana."], ["They [warned] us [against swimming] there.", "Ci hanno sconsigliato di nuotare lì."]]],
    ["Reporting attitudes", "", [["He [boasted that] he had never lost a game.", "Si è vantato di non aver mai perso una partita."], ["She [pointed out that] the shop was closed on Mondays.", "Ha fatto notare che il negozio era chiuso il lunedì."]]]
  ],
  mistakes: [
    ["He suggested me to take a taxi.", "He suggested (that) I take a taxi. / He suggested taking a taxi.", "Never suggest + person + to."],
    ["They accused him to steal the car.", "They accused him of stealing the car.", "[accuse sb of] + -ing."],
    ["She apologised to be late.", "She apologised for being late.", "[apologise for] + -ing."],
    ["He insisted to pay the bill.", "He insisted on paying the bill.", "[insist on] + -ing."],
    ["My parents congratulated me for passing.", "My parents congratulated me on passing.", "[congratulate sb on]."],
    ["She explained me the problem.", "She explained the problem to me.", "[explain sth to sb]."]
  ],
  contrasts: [
    ["Admit or deny?", "", [["admit", "He [admitted] breaking the window.", "Ha ammesso di aver rotto la finestra.", "yes, I did it"], ["deny", "He [denied] breaking the window.", "Ha negato di aver rotto la finestra.", "no, I didn't"]]]
  ],
  task: ["Report a discussion between two people (a parent and a teenager, or two friends) in five sentences. Use five different reporting verbs.",
    ["My mum complained that I spent too much time on my phone.", "I pointed out that I had finished all my homework.", "She warned me against staying up late before the exam.", "I promised to go to bed by eleven.", "In the end she suggested that we turn off our phones during dinner."]] });
