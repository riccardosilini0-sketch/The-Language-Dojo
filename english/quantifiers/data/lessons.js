/* Quantifiers — configuration and lessons (A1–B1).
   Lesson format: see english/basics/data/lessons.js (form, table, uses, mistakes, contrasts, task).
   [words] in square brackets are highlighted; ~~text~~ marks a wrong form. Reference variety: British English.
   These lessons were part of "Comparatives and Quantifiers" until November 2026; comparison now has its own section (english/comparison). */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "How to talk about quantity in English: countable and uncountable nouns, some and any, much, many, a lot of, a few, a little, too and enough, all, both, either, neither, none and every, and the compounds somebody, anything, nowhere. Each lesson shows the forms, the uses with examples and Italian translations, the typical mistakes of Italian speakers, and practice of increasing difficulty.",
  lessonsLead: "Each lesson covers one topic: form and structure, main uses with examples, common mistakes, comparisons and a short writing task.",
  groups: [["nouns", "Countable and uncountable"], ["quantity", "How much, how many"], ["groups", "All, both, none, every"]],
  levels: { 1: "Countable and uncountable nouns, some and any", 2: "Much, many, a few, a little, too, enough; somebody, anything, nowhere", 3: "All, both, either, neither, none, every" },
  reviewTitle: "Mixed quantifiers",
  instr: {
    gap: "Complete the sentences with the correct form.",
    mc: "Choose the correct option to complete each sentence.",
    correct: "Each sentence contains a mistake. Write the correct sentence.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

L({ id: "countable", group: "nouns", belt: 1, title: "Countable and uncountable nouns", short: "A / an, some, any, a piece of, how much / how many",
  intro: "Countable nouns can be counted (one apple, two apples). Uncountable nouns can't: they have no plural and no a / an (water, money, information). The difference decides which words of quantity we can use.",
  form: [
    "Countable: singular with [a / an], plural with [-s]: an egg, three eggs.",
    "Uncountable: no a / an, no plural, singular verb: [Water is] important. [Money isn't] everything.",
    "[some] in affirmative sentences, [any] in negatives and questions, with plurals and uncountables: some eggs, some milk · any eggs, any milk.",
    "[some] in questions for offers and requests: Would you like [some] tea?",
    "To count uncountables: [a piece of] advice, [a slice of] bread, [a bottle of] water, [a cup of] tea, [a kilo of] rice.",
    "[How many] + plural countable; [How much] + uncountable: [How many] eggs? [How much] milk?"
  ],
  table: [["Countable", "Uncountable", "Italian (uncountable in English)"],
    ["a chair, two chairs", "furniture", "i mobili"], ["a suggestion, suggestions", "advice", "i consigli"], ["a job", "work", "il lavoro"],
    ["an exercise, exercises", "homework", "i compiti"], ["a fact", "information", "le informazioni"], ["a coin, a note", "money", "i soldi"], ["a suitcase, a bag", "luggage", "i bagagli"]],
  uses: [
    ["Some and any", "", [["There's [some] cheese in the fridge, but there aren't [any] eggs.", "C'è del formaggio in frigo, ma non ci sono uova."], ["Have you got [any] money?", "Hai dei soldi?"]]],
    ["Offers and requests with some", "", [["Would you like [some] coffee?", "Vuoi del caffè?"], ["Can I have [some] water, please?", "Posso avere dell'acqua, per favore?"]], 2],
    ["Counting uncountable nouns", "", [["Let me give you [a piece of] advice.", "Lascia che ti dia un consiglio."], ["I'd like [two slices of] bread.", "Vorrei due fette di pane."], ["Buy [a bottle of] water, please.", "Compra una bottiglia d'acqua, per favore."]]],
    ["How much, how many", "", [["[How many] students are there in your class?", "Quanti studenti ci sono nella tua classe?"], ["[How much] time have we got?", "Quanto tempo abbiamo?"]]]
  ],
  mistakes: [
    ["Can you give me an advice?", "Can you give me some advice?", "Advice is uncountable: [some advice] or [a piece of advice]."],
    ["The informations are wrong.", "The information is wrong.", "Information: no plural, singular verb."],
    ["We've got a lot of homeworks.", "We've got a lot of homework.", "Homework is uncountable."],
    ["How many money have you got?", "How much money have you got?", "Uncountable: [how much]."],
    ["I need a new furniture.", "I need some new furniture.", "Furniture is uncountable: no a."],
    ["There isn't some milk.", "There isn't any milk.", "Negative: [any]."]
  ],
  contrasts: [
    ["A job or work?", "Some pairs mean nearly the same, but one is countable and the other isn't.", [["Countable", "I've got [a new job].", "Ho un nuovo lavoro.", "a job, two jobs"], ["Uncountable", "I've got [a lot of work] today.", "Oggi ho molto lavoro.", "no a, no plural"]]]
  ],
  task: ["Write a shopping list for a party and five sentences about it. Use some, any, a bottle of, a packet of and how much / how many.",
    ["We need some crisps and two bottles of orange juice.", "There isn't any bread, so let's buy a loaf.", "How many people are coming? About fifteen.", "How much money have we got? Thirty euros.", "Let's buy a packet of balloons too!"]] });

L({ id: "quantifiers", group: "quantity", belt: 2, title: "Much, many, a lot of, a few, a little, too, enough", short: "How much there is, and whether it's the right amount",
  intro: "Quantifiers say how much or how many. Some go only with countable nouns, some only with uncountable nouns, and some with both.",
  form: [
    "[a lot of / lots of] + countable or uncountable, mostly in affirmative sentences: a lot of friends, a lot of time.",
    "[many] + plural countable, [much] + uncountable, mostly in negatives and questions: not many people, not much time · How many…? How much…?",
    "[a few] + plural countable, [a little] + uncountable: some, a small number / amount (positive): a few friends, a little money.",
    "[few] / [little] without a: not many / not much, not enough (negative): Few people came. There's little hope.",
    "[too much / too many] + noun: more than is right: too much sugar, too many cars.",
    "[too] + adjective: [too] hot, [too] expensive. [adjective + enough]: old [enough], warm [enough]. [enough + noun]: [enough] money, [enough] chairs.",
    "[not enough] = less than we need: There are[n't enough] chairs."
  ],
  table: [["", "Countable (plural)", "Uncountable"],
    ["a large quantity", "a lot of, lots of, many", "a lot of, lots of, much"],
    ["a small quantity (positive)", "a few", "a little"],
    ["a small quantity (negative)", "few, not many", "little, not much"],
    ["more than is right", "too many", "too much"],
    ["the right quantity", "enough", "enough"]],
  uses: [
    ["A lot of, many, much", "", [["She's got [a lot of] friends.", "Ha molti amici."], ["There aren't [many] cafés in my village.", "Nel mio paese non ci sono molti bar."], ["Have you got [much] homework today?", "Hai molti compiti oggi?"]]],
    ["A few, a little", "", [["I've got [a few] questions.", "Ho qualche domanda."], ["Add [a little] salt.", "Aggiungi un po' di sale."]]],
    ["Few and little: not enough", "", [["[Few] people know this place.", "Poche persone conoscono questo posto."], ["We've got very [little] time.", "Abbiamo pochissimo tempo."]], 3],
    ["Too much, too many, too", "", [["There are [too many] cars in the city centre.", "Ci sono troppe macchine in centro."], ["You put [too much] sugar in my coffee!", "Mi hai messo troppo zucchero nel caffè!"], ["This jacket is [too expensive].", "Questa giacca è troppo cara."]]],
    ["Enough", "After an adjective, before a noun.", [["Is the water [warm enough] for a swim?", "L'acqua è abbastanza calda per fare il bagno?"], ["We haven't got [enough] chairs.", "Non abbiamo abbastanza sedie."]]]
  ],
  mistakes: [
    ["There are much people here.", "There are a lot of people here.", "People is plural countable: [a lot of] or many."],
    ["I haven't got many time.", "I haven't got much time.", "Time is uncountable: [much]."],
    ["I've got a little friends.", "I've got a few friends.", "Countable plural: [a few]."],
    ["It's enough big.", "It's big enough.", "Adjective + [enough]."],
    ["There's too much cars.", "There are too many cars.", "Countable plural: [too many]."],
    ["It's too much expensive.", "It's too expensive.", "Too + adjective, without much."],
    ["I have a lot of works.", "I have a lot of work.", "Work (uncountable) has no plural."]
  ],
  contrasts: [
    ["A few or few?", "With a: positive (some). Without a: negative (not many, not enough).", [["a few", "I've got [a few] friends here. I'm happy.", "Ho qualche amico qui. Sono contento.", "Some: positive."], ["few", "I've got [few] friends here. I feel lonely.", "Ho pochi amici qui. Mi sento solo.", "Not many: negative."]]],
    ["Too or very?", "[Too] means more than is acceptable; [very] just makes the adjective stronger.", [["very", "It's [very] expensive, but I can buy it.", "È molto caro, ma posso comprarlo.", "Strong, but possible."], ["too", "It's [too] expensive. I can't buy it.", "È troppo caro. Non posso comprarlo.", "A problem."]]]
  ],
  task: ["Describe your town or your school: what is there a lot of, not much of, too much of, not enough of? Write five sentences.",
    ["There are a lot of shops in the centre, but there aren't many parks.", "There's too much traffic in the morning.", "There aren't enough buses after nine p.m.", "There are a few good restaurants near the station.", "The library is nice, but it's too small."]] });

L({ id: "compounds", group: "quantity", belt: 2, title: "Somebody, anything, nowhere, everyone", short: "Compounds of some, any, no and every",
  intro: "Some, any, no and every combine with [-body / -one] (people), [-thing] (things) and [-where] (places). They follow the same rules as some, any and no: some- in positive sentences and offers, any- in questions and negatives, no- with a positive verb.",
  form: [
    "People: [somebody / someone], [anybody / anyone], [nobody / no one], [everybody / everyone]. -body and -one mean the same.",
    "Things: [something], [anything], [nothing], [everything].",
    "Places: [somewhere], [anywhere], [nowhere], [everywhere].",
    "Positive sentences, offers and requests: [some-]: There's [somebody] at the door. · Would you like [something] to drink?",
    "Questions and negatives: [any-]: Is there [anything] in the fridge? · I didn't see [anybody].",
    "Only one negative in English: [nobody], [nothing], [nowhere] + a positive verb: I saw [nobody] = I didn't see [anybody]. Never ~~I didn't see nobody~~.",
    "All of them take a singular verb: [Everybody is] here. · [Nobody knows] the answer.",
    "Adjectives and else go after them: [something new], [somewhere quiet], [anybody else]."
  ],
  table: [["", "People", "Things", "Places"],
    ["some-", "somebody / someone", "something", "somewhere"],
    ["any-", "anybody / anyone", "anything", "anywhere"],
    ["no-", "nobody / no one", "nothing", "nowhere"],
    ["every-", "everybody / everyone", "everything", "everywhere"]],
  uses: [
    ["Some- in positive sentences and offers", "", [["[Somebody] called you this morning.", "Qualcuno ti ha chiamato stamattina."], ["Would you like [something] to eat?", "Vuoi qualcosa da mangiare?"]]],
    ["Any- in questions and negatives", "", [["Did you go [anywhere] last weekend?", "Sei andato da qualche parte lo scorso fine settimana?"], ["I don't know [anybody] here.", "Qui non conosco nessuno."]]],
    ["No- with a positive verb", "", [["[Nobody] understood the joke.", "Nessuno ha capito la battuta."], ["There's [nothing] on TV tonight.", "Stasera non c'è niente in TV."]]],
    ["Every-", "", [["[Everybody] loves pizza.", "Tutti amano la pizza."], ["I looked [everywhere] for my keys.", "Ho cercato le chiavi dappertutto."]]],
    ["Any- = it doesn't matter which", "", [["Sit [anywhere] you like.", "Siediti dove vuoi."], ["[Anybody] can learn to swim.", "Chiunque può imparare a nuotare."]], 3]
  ],
  mistakes: [
    ["I didn't see nobody.", "I didn't see anybody.", "Only one negative: [didn't … anybody] or [saw nobody]."],
    ["Everybody are happy.", "Everybody is happy.", "Singular verb: [Everybody is]."],
    ["Is there somebody at home?", "Is there anybody at home?", "Question: usually [any-]."],
    ["I want to go in a quiet somewhere.", "I want to go somewhere quiet.", "Adjective after the compound: [somewhere quiet]."],
    ["Nobody don't know the answer.", "Nobody knows the answer.", "Nobody + positive, singular verb: [knows]."],
    ["I have nothing to do nothing.", "I have nothing to do.", "One negative only."]
  ],
  contrasts: [
    ["Not … anything or nothing?", "Same meaning; nothing is a bit stronger and goes with a positive verb.", [["not … any-", "I [didn't buy anything].", "Non ho comprato niente.", "negative verb"], ["no-", "I [bought nothing].", "Non ho comprato niente.", "positive verb"]]],
    ["Everybody or all?", "Everybody is singular and stands alone; all is used with a noun or of.", [["everybody", "[Everybody is] ready.", "Sono tutti pronti.", "singular verb"], ["all", "[All the students are] ready.", "Tutti gli studenti sono pronti.", "plural noun"]]]
  ],
  task: ["Describe a party or a trip that went wrong in five sentences. Use at least five different compounds (somebody, nothing, everywhere …).",
    ["Last Saturday I organised a party, but nothing went right.", "Somebody forgot the music, so everybody was bored.", "There wasn't anything to eat, because I forgot to go shopping.", "We looked everywhere for a pizzeria, but nowhere was open.", "In the end everyone went home early!"]] });

L({ id: "all-none", group: "groups", belt: 3, title: "All, both, either, neither, none, every", short: "Talking about every part of a group, or about none of it",
  intro: "These words talk about a whole group or about none of it. [Both], [either] and [neither] are for two people or things; [all] and [none] for three or more.",
  form: [
    "[all (of) the] + plural / uncountable: [All the] students are here. [All of us] like music.",
    "[every / each] + singular noun, singular verb: [Every] student [has] a tablet.",
    "Two: [both] (= all two), [either] (= one or the other), [neither] (= not one and not the other).",
    "[both … and], [either … or], [neither … nor]: [Both] Anna [and] Luca are here.",
    "[neither / either + of + plural], usually singular verb: [Neither of] my parents [speaks] English.",
    "Three or more: [none of] + plural or uncountable: [None of] my friends play chess.",
    "[no] + noun: [no] time, [no] friends (= not any)."
  ],
  table: [["", "Two", "Three or more"],
    ["the whole group", "both", "all, every, each"],
    ["one of them, it doesn't matter which", "either", "any"],
    ["not one", "neither", "none, no"]],
  uses: [
    ["All and every", "", [["[All] my friends are coming.", "Vengono tutti i miei amici."], ["[Every] room has a balcony.", "Ogni stanza ha un balcone."]]],
    ["Both, either, neither", "", [["[Both] my brothers play football.", "Entrambi i miei fratelli giocano a calcio."], ["You can sit on [either] chair.", "Puoi sederti su una qualsiasi delle due sedie."], ["[Neither] answer is correct.", "Nessuna delle due risposte è corretta."]]],
    ["None and no", "", [["[None of] the shops are open on Sunday.", "Nessuno dei negozi è aperto la domenica."], ["There's [no] milk left.", "Non c'è più latte."]]]
  ],
  mistakes: [
    ["Every students have a book.", "Every student has a book.", "Every + singular noun and singular verb."],
    ["Both of them doesn't like fish.", "Neither of them likes fish.", "‘Nessuno dei due’ = [neither]."],
    ["All the two films are good.", "Both films are good.", "Two: [both]."],
    ["None of my two sisters are here.", "Neither of my two sisters is here.", "Two: [neither]."],
    ["I haven't got no money.", "I haven't got any money.", "One negative only: not … [any] or [no] money."],
    ["The all students are here.", "All the students are here.", "[All the], not the all."]
  ],
  contrasts: [
    ["Neither or none?", "", [["neither", "[Neither of] my parents is Italian.", "Nessuno dei miei genitori è italiano.", "Two people."], ["none", "[None of] my cousins live in Italy.", "Nessuno dei miei cugini vive in Italia.", "Three or more."]]]
  ],
  task: ["Write five sentences about your family or your class. Use all, every, both, neither and none.",
    ["All the students in my class have a tablet.", "Every Friday we have a test.", "Both my parents work in a hospital.", "Neither of my grandparents speaks English.", "None of my friends like getting up early!"]] });
