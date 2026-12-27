/* Reported Speech — practice batteries (3): more exercise types for each topic.
   Every battery practises one topic only. "A phone call from Grandma" keeps its title and now practises the tense
   changes; its other gaps and the items of the mixed translation are in the battery of their own topic.
   Formats: see english/basics/data/practice-1.js. */

/* ---------- tense changes ---------- */
P({ id: "review-text", lesson: "tenses", type: "text", belt: 3, title: "A phone call from Grandma", instr: "Read what Grandma said first, then complete the report with the correct form of the verbs in brackets. Change the tense.",
  parts: [
    ["", "Grandma: “I'm feeling much better. I'll come and visit you next weekend. I've bought you a present, and I can't wait to see you! Your grandad is painting the kitchen, so he won't come.”"],
    ["", "Yesterday my grandma phoned. She told me that she {1} (feel) much better and that she {2} (come) to visit us the following weekend. She said she {3} (buy) me a present and that she {4} (wait) to see me. She also told me that Grandad {5} (paint) the kitchen, so he {6} (not / come)."]
  ],
  gaps: [
    [["was feeling"], "Present continuous → past continuous: [was feeling]."], [["would come"], "will → [would]."], [["had bought"], "Present perfect → past perfect: [had bought]."],
    [["couldn't wait", "could not wait"], "can't → [couldn't]."], [["was painting"], "Present continuous → past continuous: [was painting]."], [["wouldn't come", "would not come"], "won't → [wouldn't]."]
  ] });
P({ id: "ts-translate", lesson: "tenses", type: "translate", belt: 3, items: [
  T("Ha detto che non poteva venire.", "lui", ["He said he couldn't come.", "He said that he couldn't come.", "He said he could not come."], "can → [could]."),
  T("Ha detto che era stanca.", "", ["She said she was tired.", "She said that she was tired."], "Present → past: [was]."),
  T("Mi hanno detto che si sarebbero sposati.", "", ["They told me they would get married.", "They told me that they would get married.", "They told me they were going to get married."], "will → [would]."),
  T("Ha detto che aveva perso le chiavi.", "lui", ["He said he had lost his keys.", "He said that he had lost his keys.", "He said he'd lost his keys."], "Past / present perfect → [had lost]."),
  T("Ha detto che stava piovendo.", "", ["She said it was raining.", "She said that it was raining.", "He said it was raining.", "He said that it was raining."], "Continuous → [was raining]."),
  T("Mi ha detto che mi avrebbe chiamato.", "lei", ["She told me she would call me.", "She told me that she would call me.", "She told me she'd call me.", "She said she would call me."], "will → [would]."),
  T("Hanno detto che dovevano partire.", "", ["They said they had to leave.", "They said that they had to leave.", "They said they had to go."], "must / have to → [had to]."),
  T("Ha detto che non aveva mai visto il mare.", "lui", ["He said he had never seen the sea.", "He said that he had never seen the sea.", "He said he'd never seen the sea."], "Present perfect → [had never seen].")
] });

/* ---------- when the tenses don't change ---------- */
P({ id: "nc-gap", lesson: "no-change", type: "gap", belt: 4, instr: "Complete the reported sentences. Keep the tense where it doesn't need to change.", items: [
  ["“Water boils at 100 °C.” → The teacher told us that water ___ at 100 °C.", [["boils", "boiled"]], "A general truth: the tense can stay, [boils]."],
  ["“I'm tired.” (said a minute ago) → She says she ___ tired.", [["is", "'s"]], "Present reporting verb (says): [is]."],
  ["“The shop opens at nine.” → He told me the shop ___ at nine.", [["opens", "opened"]], "Still true: [opens] is possible."],
  ["“I would help you if I could.” → She said she ___ help me if she could.", [["would"]], "would doesn't change: [would]."],
  ["“You should see a doctor.” → He said I ___ see a doctor.", [["should"]], "should doesn't change: [should]."],
  ["“I had already left.” → She said she ___ already ___.", [["had"], ["left"]], "Past perfect doesn't change: [had already left]."],
  ["“We might be late.” → They said they ___ be late.", [["might"]], "might doesn't change: [might]."],
  ["“I love this song!” (said just now) → She's just said she ___ this song.", [["loves"]], "Reporting verb in the present perfect: [loves]."]
] });
P({ id: "nc-translate", lesson: "no-change", type: "translate", belt: 4, items: [
  T("Dice che è stanca.", "", ["She says she's tired.", "She says she is tired.", "She says that she's tired."], "Present reporting verb: no change, [is]."),
  T("Il professore ha detto che la Terra gira intorno al Sole.", "", ["The teacher said that the Earth goes round the Sun.", "The teacher said the Earth goes round the Sun.", "The teacher said that the Earth goes around the Sun.", "The teacher said that the Earth moves around the Sun.", "The teacher said that the Earth went round the Sun."], "A general truth: the tense can stay."),
  T("Ha detto che avrei dovuto studiare di più.", "lei", ["She said I should have studied more.", "She said that I should have studied more."], "should doesn't change."),
  T("Mi ha detto che potrebbe piovere.", "", ["He told me it might rain.", "She told me it might rain.", "He told me that it might rain.", "She told me that it might rain."], "might doesn't change."),
  T("Dice sempre che odia il lunedì.", "lui", ["He always says he hates Mondays.", "He always says that he hates Mondays."], "Present reporting verb: [hates]."),
  T("Ha appena detto che arriva tra un'ora.", "lei", ["She's just said she'll arrive in an hour.", "She has just said she will arrive in an hour.", "She's just said she's arriving in an hour.", "She has just said she's arriving in an hour."], "Present perfect reporting verb: no change.")
] });
P({ id: "nc-sort", lesson: "no-change", type: "sort", belt: 4, instr: "In reported speech, must the tense change, or can it stay the same?", cats: ["it must change", "it can stay the same"], items: [
  ["“I'm hungry.” – she said yesterday", 0, "A past, finished situation: [was hungry]."], ["“The sun rises in the east.” – he said", 1, "A general truth: [rises] can stay."],
  ["“I'm hungry.” – she says", 1, "Present reporting verb: no change."], ["“You should rest.” – the doctor said", 1, "should never changes."],
  ["“I'll call you tomorrow.” – he said last week", 0, "The time has passed: [would call] the next day."], ["“I'd love to come.” – she said", 1, "would doesn't change."],
  ["“I've finished.” – he said an hour ago", 0, "Present perfect → [had finished]."], ["“I live in Rome.” – she said, and she still does", 1, "Still true: [lives] is possible."],
  ["“We had already eaten.” – they said", 1, "Past perfect doesn't change."], ["“I can't swim.” – he told me last year", 0, "Usually [couldn't]; it can stay only if it is still clearly true."]
] });

/* ---------- orders, requests and reporting verbs ---------- */
P({ id: "ov-translate", lesson: "orders-verbs", type: "translate", belt: 4, items: [
  T("Ci ha detto di non fare rumore.", "lui", ["He told us not to make any noise.", "He told us not to make noise.", "He told us not to make a noise."], "Negative order: [told us not to]."),
  T("Mi ha consigliato di studiare di più.", "lei", ["She advised me to study more.", "She advised me to study harder."], "[advise sb to]."),
  T("Mi ha chiesto di aiutarla.", "", ["She asked me to help her."], "Request: [asked me to]."),
  T("Il medico mi ha detto di riposare.", "", ["The doctor told me to rest.", "The doctor told me to get some rest."], "Order: [told me to]."),
  T("Ha promesso di chiamarmi.", "lui", ["He promised to call me.", "He promised to phone me.", "He promised he would call me."], "[promise to]."),
  T("Si è offerta di accompagnarmi.", "", ["She offered to take me.", "She offered to come with me.", "She offered to drive me.", "She offered to give me a lift."], "[offer to]."),
  T("Mi ha ricordato di comprare il pane.", "", ["She reminded me to buy bread.", "He reminded me to buy bread.", "She reminded me to buy some bread.", "He reminded me to buy some bread."], "[remind sb to]."),
  T("Si è rifiutato di rispondere.", "", ["He refused to answer.", "He refused to reply."], "[refuse to].")
] });

/* ---------- more reporting verbs ---------- */
P({ id: "vc-translate", lesson: "verbs-c1", type: "translate", belt: 5, items: [
  T("Si è scusata per il ritardo.", "", ["She apologised for being late.", "She apologized for being late.", "She apologised for the delay."], "[apologise for] + -ing."),
  T("Ha negato di aver preso i soldi.", "lui", ["He denied taking the money.", "He denied having taken the money.", "He denied that he had taken the money."], "[deny] + -ing."),
  T("Mi ha accusato di aver mentito.", "lei", ["She accused me of lying.", "She accused me of having lied."], "[accuse sb of] + -ing."),
  T("Ha ammesso di aver rotto il vaso.", "lui", ["He admitted breaking the vase.", "He admitted having broken the vase.", "He admitted that he had broken the vase.", "He admitted to breaking the vase."], "[admit] + -ing."),
  T("Mi ha avvertito di non toccarlo.", "", ["He warned me not to touch it.", "She warned me not to touch it."], "[warn sb not to]."),
  T("Ha insistito per pagare.", "lei", ["She insisted on paying."], "[insist on] + -ing."),
  T("Mi ha suggerito di prendere il treno.", "", ["He suggested taking the train.", "She suggested taking the train.", "He suggested that I take the train.", "She suggested that I take the train.", "He suggested that I should take the train.", "She suggested that I should take the train."], "[suggest] + -ing / that I (should) take."),
  T("Mi ha congratulato per aver vinto.", "", ["He congratulated me on winning.", "She congratulated me on winning."], "[congratulate sb on] + -ing.")
] });
P({ id: "vc-mc", lesson: "verbs-c1", type: "mc", belt: 5, items: [
  ["She apologised ___ late.", ["for being", "to be", "being"], 0, "[apologise for] + -ing."],
  ["He denied ___ the window.", ["breaking", "to break", "for breaking"], 0, "[deny] + -ing."],
  ["They accused him ___ the money.", ["of stealing", "to steal", "for stealing"], 0, "[accuse sb of] + -ing."],
  ["She suggested ___ a taxi.", ["taking", "to take", "us to take"], 0, "[suggest] + -ing (not suggest sb to)."],
  ["He insisted ___ for the meal.", ["on paying", "to pay", "paying"], 0, "[insist on] + -ing."],
  ["I congratulated her ___ the exam.", ["on passing", "for passing", "to pass"], 0, "[congratulate sb on] + -ing."],
  ["She warned us ___ swim in the river.", ["not to", "to not", "don't"], 0, "[warn sb not to]."],
  ["He admitted ___ the answers.", ["copying", "to copy", "of copying"], 0, "[admit] + -ing."],
  ["They blamed me ___ the accident.", ["for", "of", "about"], 0, "[blame sb for]."],
  ["She threatened ___ the police.", ["to call", "calling", "on calling"], 0, "[threaten to] + base form."]
] });
P({ id: "vc-errors", lesson: "verbs-c1", type: "correct", belt: 5, items: [
  ["She suggested me to take the bus.", ["She suggested that I take the bus.", "She suggested that I should take the bus.", "She suggested taking the bus.", "She suggested I take the bus."], "suggest never takes sb + to: [suggested taking] / that I take."],
  ["He apologised to be late.", ["He apologised for being late.", "He apologized for being late."], "[apologise for] + -ing."],
  ["They accused me to lie.", ["They accused me of lying."], "[accuse sb of] + -ing."],
  ["She denied to have stolen it.", ["She denied having stolen it.", "She denied stealing it."], "[deny] + -ing."],
  ["He insisted to pay.", ["He insisted on paying."], "[insist on] + -ing."],
  ["I congratulated him for his promotion.", ["I congratulated him on his promotion."], "[congratulate sb on]."],
  ["She warned me to not go out.", ["She warned me not to go out."], "Word order: [not to go]."],
  ["He admitted to have cheated.", ["He admitted cheating.", "He admitted having cheated.", "He admitted to cheating.", "He admitted to having cheated."], "[admit] + -ing (or admit to + -ing)."]
] });
