/* Linking Words — configuration and lessons (A2–B2).
   Lesson format: see english/basics/data/lessons.js (form, table, uses, mistakes, contrasts, task).
   [words] in square brackets are highlighted; ~~text~~ marks a wrong form. Reference variety: British English. */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "Linking words join ideas: and, but, so, because at the beginning, then although, however, despite, so that, as soon as, therefore and the connectors for writing. For each group you'll see what follows the linker (a clause, a noun or an -ing form), where it goes in the sentence and how it is punctuated – the three things that cause most mistakes.",
  lessonsLead: "Linkers with the same meaning are taught together. A table shows what follows each one and where it goes in the sentence.",
  groups: [["basic", "The basics"], ["meaning", "Linkers by meaning"], ["writing", "Linkers for writing"]],
  levels: { 2: "And, but, or, so, because; first, then, after that; when, before, after", 3: "Although, however; because of, as, so … that; to, so that; as soon as, until, while", 4: "Despite, in spite of, whereas; therefore, as a result, due to; moreover, in addition; linkers for essays" },
  reviewTitle: "Mixed linking words",
  instr: {
    gap: "Complete the sentences with the correct linking word.",
    mc: "Choose the correct linking word.",
    correct: "Each sentence contains a mistake with a linking word. Write the correct sentence.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

/* ============================== THE BASICS ============================== */
L({ id: "basic", group: "basic", belt: 2, title: "And, but, or, so, because", short: "The five linkers you use every day",
  intro: "These five words join two parts of a sentence. Each one adds a different meaning: addition, contrast, alternative, result or reason.",
  pattern: { key: {"x": "clause", "k": "linker"},
    rows: [
      ["addition", "{x:clause} {k:and} {x:clause}", "I have a dog {k:and} a cat."],
      ["contrast", "{x:clause}, {k:but} {x:clause}", "It's small, {k:but} it's cosy."],
      ["alternative", "{x:A} {k:or} {x:B}", "Do you want tea {k:or} coffee?"],
      ["result", "{x:cause}, {k:so} {x:result}", "I was tired, {k:so} I went to bed."],
      ["reason", "{x:result} {k:because} {x:cause}", "I went to bed {k:because} I was tired."]] },
  form: [
    "[so] introduces the result; [because] introduces the reason. They look at the same event from two sides.",
    "Commas: usually a comma before [but] and [so]; no comma before [because]."
  ],
  uses: [
    ["Result and reason", "", [["I missed the bus, [so] I was late.", "Ho perso l'autobus, quindi sono arrivato in ritardo."], ["I was late [because] I missed the bus.", "Sono arrivato in ritardo perché ho perso l'autobus."]]],
    ["Contrast", "", [["The test was long, [but] it wasn't difficult.", "La verifica era lunga, ma non difficile."]]],
    ["In negative sentences: or", "", [["I don't like tea [or] coffee.", "Non mi piace né il tè né il caffè."]]]
  ],
  mistakes: [
    ["I was hungry, because I ate a sandwich.", "I was hungry, so I ate a sandwich.", "The result: [so]."],
    ["I don't like tea and coffee.", "I don't like tea or coffee.", "Negative sentence: [or]."],
    ["Because it was late. We went home.", "Because it was late, we went home.", "A because clause is not a complete sentence: join it to the main clause."],
    ["She's nice, so she's a bit shy.", "She's nice, but she's a bit shy.", "Contrast: [but]."],
    ["I study English why I want to travel.", "I study English because I want to travel.", "Perché (answer) = [because]; why = question."]
  ],
  contrasts: [
    ["So or because?", "", [["so", "It was cold, [so] I wore a coat.", "Faceva freddo, quindi ho messo il cappotto.", "→ result"], ["because", "I wore a coat [because] it was cold.", "Ho messo il cappotto perché faceva freddo.", "← reason"]]],
    ["Why or because?", "Italian perché has two translations.", [["question", "[Why] are you late?", "Perché sei in ritardo?", "why"], ["answer", "[Because] I missed the bus.", "Perché ho perso l'autobus.", "because"]]]
  ],
  task: ["Write five sentences about your weekend. Use and, but, or, so and because at least once each.",
    ["On Saturday I wanted to go to the beach, but it was raining.", "I stayed at home and watched a film with my brother.", "In the evening I was bored, so I called my friends.", "We went for a pizza because it was Marta's birthday.", "On Sunday I didn't study or go out: I just relaxed!"]] });

L({ id: "sequence", group: "basic", belt: 2, title: "Sequence and time", short: "First, then, after that, when, before, after, as soon as, until",
  intro: "To tell a story or explain a process, we use sequence words (first, then, finally) and time conjunctions (when, before, after, as soon as, until, while). With time conjunctions about the future, we use the [present], not will.",
  pattern: { key: {"k": "linker", "x": "clause", "w": "verb"},
    rows: [
      ["steps in order", "{k:First} … {k:Then} … {k:After that} … {k:Finally} …", "{k:First} boil the water, {k:then} add the pasta."],
      ["future: present after the linker", "{k:when · as soon as · until} + {w:present}, {x:will …}", "I'll call you {k:when} I {w:arrive}."],
      ["before, after + -ing", "{k:before · after} + {w:-ing}", "Wash your hands {k:before} {w:eating}."],
      ["a longer action", "{k:While} + {w:past continuous}, {x:past simple}", "{k:While} I {w:was cooking}, {x:the phone rang}."],
      ["after as an adverb", "{k:After that · Afterwards}, {x:clause}", "{k:After that}, {x:we ate}."]] },
  form: [
    "Sequence: [First] / [First of all], [Then], [Next], [After that], [Finally] / [In the end].",
    "[after] alone is not used as an adverb at the start: not ~~After, we ate~~ but [After that, we ate] / [Afterwards, we ate].",
    "[while] + continuous for a longer action: [While] I was cooking, the phone rang."
  ],
  table: [["Linker", "Italian", "Example"],
    ["first / then / after that / finally", "prima / poi / dopo / infine", "First boil the water, then add the pasta."],
    ["when", "quando", "Call me when you get home."],
    ["as soon as", "(non) appena", "I'll tell you as soon as I know."],
    ["until", "finché (non)", "Wait here until I come back."],
    ["while", "mentre", "While I was walking, it started to rain."],
    ["before / after + -ing", "prima di / dopo aver", "Wash your hands before eating."]],
  uses: [
    ["Telling a story", "", [["[First] we went to the museum. [After that] we had lunch, and [finally] we took the train home.", "Prima siamo andati al museo. Poi abbiamo pranzato e infine abbiamo preso il treno per tornare a casa."]]],
    ["Talking about the future", "", [["I'll text you [as soon as] I [get] to the station.", "Ti scrivo appena arrivo in stazione."], ["Don't start [until] everybody [is] ready.", "Non cominciate finché non sono tutti pronti."]]],
    ["Before and after + -ing", "", [["[Before leaving], check that you have your keys.", "Prima di uscire, controlla di avere le chiavi."]], 3]
  ],
  mistakes: [
    ["I'll call you when I will arrive.", "I'll call you when I arrive.", "Future after when: [present simple]."],
    ["After, we went home.", "After that, we went home.", "[After that] / [Afterwards]."],
    ["Wait here until I don't come back.", "Wait here until I come back.", "[until] is already ‘finché non’: no negative."],
    ["Before to go out, close the window.", "Before going out, close the window.", "[before] + -ing."],
    ["As soon as I will know, I'll tell you.", "As soon as I know, I'll tell you.", "[as soon as] + present."]
  ],
  contrasts: [
    ["After or after that?", "", [["conjunction", "[After] we ate, we went out.", "Dopo che abbiamo mangiato…", "+ clause"], ["adverb", "We ate. [After that], we went out.", "Abbiamo mangiato. Dopo…", "starts a new sentence"]]]
  ],
  task: ["Explain how to make your favourite dish in five sentences. Use first, then, after that, when / as soon as and finally.",
    ["First, put a pan of water on the cooker.", "When the water is boiling, add some salt and the spaghetti.", "While the pasta is cooking, fry some garlic in olive oil.", "As soon as the pasta is ready, drain it and add it to the pan.", "Finally, add some chilli and parsley, and serve it immediately."]] });

/* ============================== LINKERS BY MEANING ============================== */
L({ id: "contrast", group: "meaning", belt: 3, title: "Contrast: although, however, despite", short: "Although it rained… / Despite the rain… / However, …",
  intro: "English has several ways to express contrast. The meaning is similar; what changes is [what follows] the linker and [where it goes]: a clause (subject + verb), a noun or -ing form, or a new sentence.",
  pattern: { key: {"k": "linker", "x": "clause", "w": "noun or -ing"},
    rows: [
      ["in the middle", "{x:clause}, {k:but} {x:clause}", "It was cold, {k:but} {x:we went out}."],
      ["+ clause", "{k:Although · Even though} {x:clause}, {x:clause}", "{k:Although} {x:it was cold}, we went out."],
      ["new sentence", "{x:Sentence}. {k:However}, {x:sentence}.", "{x:It was cold}. {k:However}, {x:we went out}."],
      ["+ noun or -ing", "{k:Despite · In spite of} {w:noun · -ing}", "{k:Despite} {w:the cold}, we went out."],
      ["+ clause after despite", "{k:Despite the fact that} {x:clause}", "{k:Despite the fact that} {x:it was cold}, we went out."],
      ["comparing two facts", "{x:clause}, {k:whereas · while} {x:clause}", "I'm tall, {k:whereas} {x:my sister is short}."]] },
  form: [

  ],
  uses: [
    ["Although", "", [["[Although] he's only fifteen, he's very mature.", "Anche se ha solo quindici anni, è molto maturo."], ["I went to school [even though] I felt ill.", "Sono andato a scuola anche se stavo male."]]],
    ["However", "", [["The hotel was cheap. [However], it was very far from the centre.", "L'albergo era economico. Tuttavia, era molto lontano dal centro."]]],
    ["Despite", "", [["[Despite the rain], the match went ahead.", "Nonostante la pioggia, la partita si è giocata."], ["[In spite of studying] hard, he failed.", "Nonostante avesse studiato molto, è stato bocciato."]], 4],
    ["Whereas", "", [["My dad loves football, [whereas] my mum hates it.", "Mio papà adora il calcio, mentre mia mamma lo odia."]], 4]
  ],
  mistakes: [
    ["Although it was late but we went out.", "Although it was late, we went out.", "Only one linker: [although] or [but], not both."],
    ["Despite it was raining, we played.", "Although it was raining, we played. / Despite the rain, we played.", "[despite] + noun / -ing; [although] + clause."],
    ["In spite the traffic, we arrived on time.", "In spite of the traffic, we arrived on time.", "[in spite of], with of."],
    ["Despite of the rain, we went out.", "Despite the rain, we went out.", "[despite] without of."],
    ["It was expensive, however I bought it.", "It was expensive. However, I bought it.", "[however] starts a new sentence (or follows a semicolon)."],
    ["Even if she was tired, she finished the race.", "Even though she was tired, she finished the race.", "A real fact: [even though]; even if = anche nel caso in cui."]
  ],
  contrasts: [
    ["Although or despite?", "Same meaning, different grammar.", [["clause", "[Although] it rained, …", "Anche se pioveva, …", "subject + verb"], ["noun / -ing", "[Despite] the rain, …", "Nonostante la pioggia, …", "no verb"]]],
    ["Even though or even if?", "", [["even though", "[Even though] it's raining, I'll go.", "Anche se piove (e piove), vado.", "a fact"], ["even if", "[Even if] it rains, I'll go.", "Anche nel caso piova, vado.", "a possibility"]]]
  ],
  task: ["Write five sentences about a difficult experience that went well in the end. Use although, however, despite, in spite of and whereas.",
    ["Although I was very nervous, I sang in the school concert.", "Despite all the practice, I forgot the words for a second.", "However, nobody noticed, and I went on.", "In spite of being shy, I really enjoyed it.", "My friend was calm the whole time, whereas I was shaking!"]] });

L({ id: "reason", group: "meaning", belt: 3, title: "Reason and result", short: "Because of, as, since, so … that, therefore, due to",
  intro: "Reason linkers answer the question why?; result linkers say what happened next. Again, the key is what follows: a clause, a noun, or a new sentence.",
  pattern: { key: {"k": "linker", "x": "clause", "w": "noun"},
    rows: [
      ["reason + clause", "{k:because · as · since} {x:clause}", "{k:As} {x:it was raining}, we stayed in."],
      ["reason + noun", "{k:because of · due to · owing to} {w:noun}", "The flight was late {k:because of} {w:the fog}."],
      ["result, same sentence", "{x:clause}, {k:so} {x:clause}", "It was raining, {k:so} {x:we stayed in}."],
      ["result, new sentence", "{x:Sentence}. {k:Therefore · As a result}, {x:sentence}.", "Prices rose. {k:As a result}, {x:sales fell}."],
      ["so … that", "{k:so} + adjective + {k:that} {x:clause}", "It was {k:so} hot {k:that} {x:we couldn't sleep}."],
      ["such … that", "{k:such a} + adjective + {w:noun} + {k:that} {x:clause}", "It was {k:such a} hot {w:night} {k:that} {x:we couldn't sleep}."]] },
  form: [

  ],
  uses: [
    ["Reason", "", [["[Since] you're here, can you help me?", "Visto che sei qui, puoi aiutarmi?"], ["The school was closed [due to] the snow.", "La scuola era chiusa a causa della neve."]]],
    ["Result", "", [["The company lost money. [As a result], fifty people lost their jobs.", "L'azienda ha perso soldi. Di conseguenza, cinquanta persone hanno perso il lavoro."]]],
    ["So … that, such … that", "", [["The film was [so] boring [that] I fell asleep.", "Il film era così noioso che mi sono addormentato."], ["She's [such a] good teacher [that] everybody loves her.", "È un'insegnante così brava che tutti la adorano."]], 4]
  ],
  mistakes: [
    ["We stayed at home because the rain.", "We stayed at home because of the rain.", "Noun: [because of]."],
    ["Because of it was late, we left.", "Because it was late, we left.", "Clause: [because]."],
    ["It was so a good film that I saw it twice.", "It was such a good film that I saw it twice.", "Adjective + noun: [such a]."],
    ["It was such cold that we stayed in.", "It was so cold that we stayed in.", "Adjective alone: [so]."],
    ["Prices went up, therefore people bought less.", "Prices went up. Therefore, people bought less.", "[therefore] is formal and usually starts a new sentence or follows a semicolon."]
  ],
  contrasts: [
    ["Because or because of?", "", [["clause", "[because] it was raining", "perché pioveva", "subject + verb"], ["noun", "[because of] the rain", "a causa della pioggia", "noun"]]],
    ["So or such?", "", [["so", "[so] hot", "così caldo", "+ adjective"], ["such", "[such a] hot day", "una giornata così calda", "+ (adjective +) noun"]]]
  ],
  task: ["Write five sentences about a problem in your town and its consequences. Use as, because of, so … that, such … that and as a result.",
    ["As there aren't enough buses, many people use their cars.", "Because of the traffic, the air is often polluted.", "In the morning the roads are so busy that it takes an hour to cross the town.", "It's such a big problem that the council has started a new project.", "As a result, there will be three new bus lines next year."]] });

L({ id: "purpose", group: "meaning", belt: 3, title: "Purpose: to, in order to, so that", short: "I went out to buy bread / so that I could…",
  intro: "To say why we do something (the purpose), English normally uses [to] + infinitive. With a different subject, or with a modal, we use [so that]. Italian ‘per’ + infinitive is never ~~for~~ + infinitive.",
  pattern: { key: {"k": "linker", "w": "what follows"},
    rows: [
      ["infinitive", "{k:to} {w:base form}", "I'm saving {k:to} {w:buy} a bike."],
      ["formal", "{k:in order to · so as to} {w:base form}", "We left early {k:in order to} {w:avoid} the traffic."],
      ["negative", "{k:in order not to · so as not to} {w:base form}", "I whispered {k:so as not to} {w:wake} the baby."],
      ["another subject, a modal", "{k:so that} {w:subject + can · could · would}", "Speak louder {k:so that} {w:everybody can hear}."],
      ["noun", "{k:for} {w:noun}", "Let's go out {k:for} {w:a pizza}."],
      ["the use of a thing", "{k:for} {w:-ing}", "A knife is {k:for} {w:cutting}."]] },
  form: [

  ],
  uses: [
    ["To + infinitive", "", [["She went to London [to study] English.", "È andata a Londra per studiare l'inglese."], ["I called [to ask] about the tickets.", "Ho chiamato per chiedere dei biglietti."]]],
    ["So that", "", [["I'll send you the address [so that] you [can] find us.", "Ti mando l'indirizzo così ci trovi."], ["We spoke quietly [so that] nobody [would] hear us.", "Abbiamo parlato piano perché nessuno ci sentisse."]]],
    ["For + noun", "", [["We stopped [for] a coffee.", "Ci siamo fermati a prendere un caffè."]]]
  ],
  mistakes: [
    ["I came here for learn English.", "I came here to learn English.", "Per + infinitive = [to] + infinitive."],
    ["I went out for buying bread.", "I went out to buy bread.", "Purpose of a person: [to buy]."],
    ["I study hard for to pass the exam.", "I study hard to pass the exam.", "Just [to]."],
    ["She left early for not missing the train.", "She left early so as not to miss the train.", "Negative purpose: [so as not to] / [in order not to]."],
    ["Speak slowly so that I understand you can.", "Speak slowly so that I can understand you.", "[so that] + subject + can + verb."]
  ],
  contrasts: [
    ["To or so that?", "", [["same subject", "I left early [to catch] the bus.", "Sono uscito presto per prendere l'autobus.", "infinitive"], ["different subject", "I left early [so that my brother could] sleep.", "Sono uscito presto perché mio fratello potesse dormire.", "clause"]]]
  ],
  task: ["Explain why you do five things in your daily life. Use to, in order to, so as not to, so that and for.",
    ["I get up at 6.30 to have time for breakfast.", "I take the early bus so as not to be late.", "I study with a friend so that we can help each other.", "I go to the gym three times a week in order to stay fit.", "On Saturdays I go out with my friends for a pizza."]] });

/* ============================== LINKERS FOR WRITING ============================== */
L({ id: "addition", group: "writing", belt: 3, title: "Adding ideas: also, too, as well, moreover", short: "Also, too, as well, besides, in addition, what's more",
  intro: "To add information we use [also], [too] and [as well] in everyday English, and [in addition], [moreover], [furthermore] in formal writing. Their position in the sentence is different.",
  pattern: { key: {"k": "linker", "x": "verb"},
    rows: [
      ["in the middle", "{k:also} + {x:main verb} · be + {k:also}", "I {k:also} {x:speak} French."],
      ["at the end", "… {k:too · as well}", "I speak French {k:too}."],
      ["negative, at the end", "… not … {k:either}", "I don't speak French {k:either}."],
      ["formal, at the start", "{k:In addition · Moreover · Furthermore}, + sentence", "{k:Moreover}, it is cheap."],
      ["+ noun or -ing", "{k:As well as · In addition to} + {x:-ing · noun}", "{k:As well as} {x:being} cheap, it's fast."]] },
  form: [

  ],
  uses: [
    ["Everyday English", "", [["Marta speaks Spanish, and she [also] speaks German.", "Marta parla spagnolo, e parla anche tedesco."], ["I'm hungry. – I'm hungry [too]!", "Ho fame. – Anch'io!"]]],
    ["Formal writing", "", [["Public transport reduces pollution. [Moreover], it is cheaper than driving.", "I mezzi pubblici riducono l'inquinamento. Inoltre, costano meno dell'auto."]], 4],
    ["As well as + -ing", "", [["[As well as studying], he works in a café.", "Oltre a studiare, lavora in un bar."]], 4]
  ],
  mistakes: [
    ["I play also the guitar.", "I also play the guitar.", "[also] before the main verb."],
    ["I don't like fish too.", "I don't like fish either.", "Negative: [either]."],
    ["Also I like football.", "I also like football. / I like football too.", "In everyday English [also] rarely starts the sentence."],
    ["Moreover it is cheap.", "Moreover, it is cheap.", "Comma after [moreover]."],
    ["As well as study, he works.", "As well as studying, he works.", "[as well as] + -ing."]
  ],
  contrasts: [
    ["Too or either?", "", [["positive", "I like it [too].", "Piace anche a me.", "too"], ["negative", "I don't like it [either].", "Non piace neanche a me.", "either"]]]
  ],
  task: ["Write five sentences about the advantages of learning a foreign language. Use also, too, as well as, in addition and moreover.",
    ["Learning a language helps you to communicate with people from other countries.", "It also makes it easier to find a good job.", "As well as being useful, it's fun.", "In addition, it can help you understand your own language better.", "Moreover, studies show that it keeps your brain young."]] });

L({ id: "essay", group: "writing", belt: 4, title: "Linkers for essays and opinions", short: "In my opinion, on the one hand, for example, in conclusion",
  intro: "An opinion essay needs linkers to introduce the topic, give opinions, list arguments, give examples, show the other side and conclude. Using a variety of them is part of the marking criteria in Cambridge exams.",
  pattern: { key: {"k": "linker", "x": "sentence"},
    rows: [
      ["opinion", "{k:In my opinion · Personally}, {x:…}", "{k:In my opinion}, {x:school should start later}."],
      ["listing", "{k:Firstly} … {k:Secondly} … {k:Finally} …", "{k:Firstly}, {x:it is cheaper}."],
      ["examples", "{k:For example · For instance}, {x:…} · {k:such as} + noun", "sports {k:such as} tennis"],
      ["two sides", "{k:On the one hand} … {k:On the other hand} …", "{k:On the other hand}, {x:it is expensive}."],
      ["conclusion", "{k:In conclusion · To sum up}, {x:…}", "{k:To sum up}, {x:the advantages are clear}."]] },
  form: [
    "Opinions: [In my opinion], [I believe that], [Personally], [As far as I'm concerned], [I strongly agree / disagree that].",
    "Listing: [Firstly], [Secondly], [Another point is that], [Finally], [Last but not least].",
    "Examples: [For example], [For instance], [such as] + noun: sports [such as] tennis.",
    "Two sides: [On the one hand] … [On the other hand] …, [Some people think …, while others …].",
    "Clarifying: [In other words], [That is to say], [In fact], [Actually].",
    "Concluding: [In conclusion], [To sum up], [All in all], [Overall]."
  ],
  table: [["Function", "Linkers", "Italian"],
    ["opinion", "In my opinion, Personally, I believe", "secondo me, personalmente"],
    ["listing", "Firstly, Secondly, Finally", "in primo luogo, in secondo luogo, infine"],
    ["example", "For example, For instance, such as", "per esempio, come"],
    ["two sides", "On the one hand … On the other hand", "da un lato … dall'altro"],
    ["clarifying", "In other words, In fact", "in altre parole, infatti"],
    ["conclusion", "In conclusion, To sum up, All in all", "in conclusione, per riassumere"]],
  uses: [
    ["Giving an opinion", "", [["[In my opinion], homework should be shorter.", "Secondo me, i compiti dovrebbero essere più brevi."]]],
    ["Two sides", "", [["[On the one hand], social media connect people. [On the other hand], they can be addictive.", "Da un lato, i social mettono in contatto le persone. Dall'altro, possono creare dipendenza."]]],
    ["Examples and conclusion", "", [["Many sports, [such as] swimming and cycling, are cheap.", "Molti sport, come il nuoto e il ciclismo, costano poco."], ["[To sum up], the advantages are greater than the disadvantages.", "Per riassumere, i vantaggi sono maggiori degli svantaggi."]]]
  ],
  mistakes: [
    ["According to me, it's a good idea.", "In my opinion, it's a good idea.", "Secondo me = [In my opinion]; according to + another person."],
    ["On one side… on the other side…", "On the one hand… on the other hand…", "[On the one hand / On the other hand]."],
    ["Many sports, for example, tennis, are expensive. (list)", "Many sports, such as tennis, are expensive.", "Inside the sentence + noun: [such as]."],
    ["In conclusion I think that…", "In conclusion, I think that…", "Comma after the linker."],
    ["At the end, I think it's positive.", "In conclusion, I think it's positive. / In the end, …", "To conclude an essay: [In conclusion] / [To sum up]."]
  ],
  contrasts: [
    ["For example or such as?", "", [["for example", "Some sports are expensive. [For example], skiing costs a lot.", "Per esempio, …", "starts a sentence or clause"], ["such as", "Sports [such as] skiing are expensive.", "Sport come lo sci…", "+ noun, inside the sentence"]]]
  ],
  task: ["Write a short opinion paragraph (five sentences): ‘Should students wear a school uniform?’ Use at least five essay linkers.",
    ["Some people think that school uniforms are old-fashioned, while others believe they are useful.", "On the one hand, uniforms save time and money in the morning.", "On the other hand, they stop students from expressing their personality, for example through their clothes.", "Personally, I believe that a simple dress code is the best solution.", "In conclusion, uniforms have some advantages, but I don't think they are necessary."]] });
