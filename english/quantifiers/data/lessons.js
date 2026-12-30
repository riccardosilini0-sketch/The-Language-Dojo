/* Articles and Quantifiers — configuration and lessons (A1–B1).
   Lesson format: see english/basics/data/lessons.js (form, table, uses, mistakes, contrasts, task).
   [words] in square brackets are highlighted; ~~text~~ marks a wrong form. Reference variety: British English.
   These lessons were part of "Comparatives and Quantifiers" until November 2026; comparison now has its own section (english/comparison). */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "How to choose between a / an, the and no article, and how to talk about quantity in English: countable and uncountable nouns, some and any, much, many, a lot of, a few, a little, too and enough, all, both, either, neither, none and every, and the compounds somebody, anything, nowhere. Italian often uses an article where English has none, so the lessons point out those mistakes as they come up.",
  lessonsLead: "One question per lesson, from “A / an or the?” to all, both, either and neither.",
  groups: [["articles", "Articles"], ["nouns", "Countable and uncountable"], ["quantity", "How much, how many"], ["groups", "All, both, none, every"]],
  levels: { 1: "Countable and uncountable nouns, some and any", 2: "A / an or the; much, many, a few, a little, too, enough; somebody, anything, nowhere", 3: "The or no article; all, both, either, neither, none, every" },
  reviewTitle: "Mixed articles and quantifiers",
  instr: {
    gap: "Complete the sentences with the correct form.",
    mc: "Choose the correct option to complete each sentence.",
    correct: "Each sentence contains a mistake. Write the correct sentence.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

/* ============================== ARTICLES ============================== */
L({ id: "a-the", group: "articles", belt: 2, title: "A / an or the?", short: "First and second mention, unique things, jobs, what a…!",
  intro: "Basics introduces a, an and the. This lesson shows how to choose between them: [a / an] introduces something new or one of many; [the] refers to something specific that the listener can identify.",
  pattern: { key: {"k": "article", "w": "noun"},
    rows: [
      ["first mention", "{k:a · an} {w:noun}", "I've got {k:a} {w:new bike}."],
      ["second mention", "{k:the} {w:noun}", "{k:The} {w:bike} is red."],
      ["only one in the context", "{k:the} {w:noun}", "Can you close {k:the} {w:door}?"],
      ["superlative, ordinal, only", "{k:the} {w:best · first · last · only}", "It's {k:the} {w:best} pizza in town."],
      ["jobs and descriptions", "be {k:a · an} {w:noun}", "She's {k:a} {w:doctor}."],
      ["per", "number + {k:a · an} {w:time · weight}", "three times {k:a} {w:day}"],
      ["exclamations", "{k:What a · What} {w:noun}!", "{k:What a} {w:mess}!"]] },
  form: [
    "[the] + adjective for groups of people: [the] rich, [the] poor, [the] young, [the] elderly."
  ],
  uses: [
    ["First and second mention", "", [["There's [a] cat in the garden. [The] cat is eating a bird!", "C'è un gatto in giardino. Il gatto sta mangiando un uccello!"]]],
    ["Jobs", "", [["My sister is [an] architect.", "Mia sorella è architetto."]]],
    ["Per", "", [["I go swimming twice [a] week.", "Vado a nuotare due volte alla settimana."], ["Tomatoes are €2 [a] kilo.", "I pomodori costano 2 € al chilo."]]],
    ["Exclamations", "", [["[What a] great idea!", "Che bella idea!"], ["[What] terrible weather!", "Che tempo orribile!"]]]
  ],
  mistakes: [
    ["My father is engineer.", "My father is an engineer.", "Jobs: [a / an]."],
    ["I go to the gym three times at week.", "I go to the gym three times a week.", "Per = [a]."],
    ["What beautiful day!", "What a beautiful day!", "Singular countable: [What a]."],
    ["What a lovely weather!", "What lovely weather!", "Uncountable: [What] without a."],
    ["Close a door, please.", "Close the door, please.", "Only one in the room: [the]."],
    ["She's best student in the class.", "She's the best student in the class.", "Superlative: [the]."]
  ],
  contrasts: [
    ["A or the?", "", [["a", "I need [a] pen.", "Mi serve una penna.", "any pen"], ["the", "Where's [the] pen I lent you?", "Dov'è la penna che ti ho prestato?", "a specific pen"]]]
  ],
  task: ["Describe something that happened to you yesterday in five sentences. Use a / an for new things and the when you mention them again.",
    ["Yesterday I found a wallet in the park.", "The wallet had a photo and an ID card inside.", "The man in the photo looked familiar: he was a teacher at my old school!", "I took the wallet to the police station near my house.", "What a surprise when he called me in the evening to say thank you!"]] });

L({ id: "zero", group: "articles", belt: 3, title: "The or no article?", short: "Dogs are loyal / the dogs next door; go to school; the UK",
  intro: "Italian uses the article much more than English. In English we use [no article] for things in general, and with many places and fixed expressions. We use [the] only when we mean something specific.",
  pattern: { key: {"k": "article", "w": "noun"},
    rows: [
      ["in general", "{k:no article} + {w:plural or uncountable noun}", "{w:Dogs} are loyal."],
      ["something specific", "{k:the} {w:noun}", "{k:The} {w:dogs} next door bark all night."],
      ["meals, sports, languages, subjects", "{k:no article} + {w:noun}", "We play {w:football} after {w:lunch}."],
      ["institutions, for their purpose", "go to · be in + {w:noun}", "She's in {w:hospital}."],
      ["places with the", "{k:the} {w:plural names, rivers, seas, mountain ranges}", "{k:the} {w:Alps} · {k:the} {w:Thames}"],
      ["musical instruments", "play {k:the} {w:instrument}", "I play {k:the} {w:piano}."]] },
  form: [
    "In general: [no article] + plural or uncountable noun: [Dogs] are loyal. · I love [music]. · [Life] is short.",
    "Specific: [the]: [The dogs] next door bark all night. · [The music] at the party was terrible.",
    "Meals, sports, languages, subjects: no article: have [lunch], play [football], speak [English], study [history].",
    "Institutions for their main purpose: no article: go to [school], be in [hospital], go to [church], be in [prison], go to [bed], go to [work], be at [home]. But: I went to [the school] to talk to the teacher.",
    "Transport: by [bus], by [car], on [foot]. Time: [next] week, [last] year, at [night], on [Monday].",
    "Places: no article with most countries, cities, lakes, single mountains, streets: Italy, Lake Garda, Mount Etna, Oxford Street. [the] with plural or ‘union’ names, rivers, seas, oceans, mountain ranges: [the] UK, [the] USA, [the] Netherlands, [the] Thames, [the] Alps, [the] Atlantic.",
    "Musical instruments: [the]: play [the] piano, [the] guitar."
  ],
  table: [["No article", "The"],
    ["Cats are independent. (in general)", "The cats in my street are friendly. (specific)"],
    ["I go to school by bus.", "I went to the school for a meeting."],
    ["She's in hospital. (a patient)", "I'm going to the hospital to visit her."],
    ["Italy, France, London, Lake Como", "the UK, the USA, the Netherlands"],
    ["Mount Everest, Mont Blanc", "the Alps, the Himalayas"],
    ["play tennis, speak French", "play the piano, the French (people)"],
    ["next week, at night, on Monday", "the next day, in the night (specific), the Monday after"]],
  uses: [
    ["General or specific", "", [["[Children] need a lot of sleep.", "I bambini hanno bisogno di dormire molto."], ["[The children] in my class are noisy.", "I bambini della mia classe sono rumorosi."]]],
    ["Institutions", "", [["My grandad is [in hospital].", "Mio nonno è in ospedale."], ["It's late: go to [bed]!", "È tardi: vai a letto!"]]],
    ["Places", "", [["We crossed [the] Alps and arrived in Switzerland.", "Abbiamo attraversato le Alpi e siamo arrivati in Svizzera."], ["[The] Thames flows through London.", "Il Tamigi attraversa Londra."]]],
    ["Fixed expressions", "", [["I play [the] guitar and [tennis].", "Suono la chitarra e gioco a tennis."]]]
  ],
  mistakes: [
    ["The life is beautiful.", "Life is beautiful.", "In general: no article."],
    ["I like the football.", "I like football.", "Sports in general: no article."],
    ["She speaks the English very well.", "She speaks English very well.", "Languages: no article."],
    ["We had the lunch at one.", "We had lunch at one.", "Meals: no article."],
    ["I go to the school by the bus.", "I go to school by bus.", "Institution + transport: no article."],
    ["I've been to United States.", "I've been to the United States.", "Union names: [the] United States."],
    ["She plays piano and the tennis.", "She plays the piano and tennis.", "Instruments [the]; sports no article."]
  ],
  contrasts: [
    ["In general or specific?", "", [["general", "[People] are friendly here.", "La gente qui è cordiale.", "no article"], ["specific", "[The people] at the party were friendly.", "Le persone alla festa erano cordiali.", "the"]]],
    ["School or the school?", "", [["purpose", "Marco is at [school].", "Marco è a scuola (studente).", "for its main purpose"], ["building", "His mum went to [the school] to see the head.", "Sua mamma è andata a scuola (edificio).", "for another reason"]]]
  ],
  task: ["Write five sentences about your country and your habits. Use the article only where it's necessary.",
    ["Italy is famous for food, art and fashion.", "The Alps are in the north, and the Mediterranean is all around the coast.", "I go to school by bus, and I have lunch at home.", "In the afternoon I play the guitar or basketball.", "In general, Italians love football, but I prefer volleyball."]] });

L({ id: "countable", group: "nouns", belt: 1, title: "Countable and uncountable nouns", short: "A / an, some, any, a piece of, how much / how many",
  intro: "Countable nouns can be counted (one apple, two apples). Uncountable nouns can't: they have no plural and no a / an (water, money, information). The difference decides which words of quantity we can use.",
  pattern: { key: {"k": "quantity word", "w": "noun"},
    rows: [
      ["countable, singular", "{k:a · an} {w:noun}", "{k:an} {w:egg}"],
      ["countable, plural", "{k:some · any} {w:noun}{k:-s}", "{k:some} {w:egg}{k:s}"],
      ["uncountable", "{k:some · any} {w:noun}", "{k:some} {w:milk}"],
      ["counting an uncountable", "{k:a piece of · a bottle of · a cup of} {w:noun}", "{k:a piece of} {w:advice}"],
      ["asking how much", "{k:How many} {w:plural noun} · {k:How much} {w:uncountable noun}", "{k:How much} {w:milk} do we need?"]] },
  form: [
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
  pattern: { key: {"k": "quantifier", "w": "noun", "x": "adjective"},
    rows: [
      ["a large quantity", "{k:a lot of · lots of} {w:noun}", "She's got {k:a lot of} {w:friends}."],
      ["negatives and questions", "{k:many} {w:plural} · {k:much} {w:uncountable}", "There isn't {k:much} {w:time}."],
      ["a small quantity, positive", "{k:a few} {w:plural} · {k:a little} {w:uncountable}", "I've got {k:a little} {w:money}."],
      ["a small quantity, negative", "{k:few} {w:plural} · {k:little} {w:uncountable}", "{k:Few} {w:people} came."],
      ["more than is right", "{k:too many · too much} {w:noun} · {k:too} {x:adjective}", "There are {k:too many} {w:cars}."],
      ["the right quantity", "{k:enough} {w:noun} · {x:adjective} {k:enough}", "We haven't got {k:enough} {w:chairs}."]] },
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
  pattern: { key: {"k": "some- / any- / no- / every-", "w": "-body / -thing / -where"},
    rows: [
      ["positive sentences, offers", "{k:some}{w:body · thing · where}", "There's {k:some}{w:body} at the door."],
      ["questions and negatives", "{k:any}{w:body · thing · where}", "I didn't see {k:any}{w:body}."],
      ["positive verb, negative meaning", "{k:no}{w:body · thing · where}", "I saw {k:no}{w:body}."],
      ["all", "{k:every}{w:body · thing · where}", "{k:Every}{w:body} is here."],
      ["+ adjective or else", "{k:some}{w:thing} + adjective", "Let's do {k:some}{w:thing} new."]] },
  form: [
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
  pattern: { key: {"k": "word for the group", "w": "noun", "l": "linking word"},
    rows: [
      ["the whole group", "{k:all (of) the} {w:plural noun}", "{k:All the} {w:students} are here."],
      ["each one", "{k:every · each} {w:singular noun}", "{k:Every} {w:student} has a tablet."],
      ["two: both, one or none", "{k:both · either · neither} {w:singular / plural noun}", "{k:Neither} {w:answer} is right."],
      ["two, with pairs", "{k:both} … {l:and} · {k:either} … {l:or} · {k:neither} … {l:nor}", "{k:Both} Anna {l:and} Luca are here."],
      ["three or more: not one", "{k:none of} {w:plural noun} · {k:no} {w:noun}", "{k:None of} {w:my friends} play chess."]] },
  form: [
    "[all (of) the] + plural / uncountable: [All the] students are here. [All of us] like music.",
    "[every / each] + singular noun, singular verb: [Every] student [has] a tablet.",
    "[both … and], [either … or], [neither … nor]: [Both] Anna [and] Luca are here.",
    "[neither / either + of + plural], usually singular verb: [Neither of] my parents [speaks] English."
  ],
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
