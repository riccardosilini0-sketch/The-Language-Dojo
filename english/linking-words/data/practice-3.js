/* Linking Words — practice batteries (3): more exercise types for each topic.
   Every battery practises one topic only. The linkers of the former mixed sorting (clause or noun after the
   linker) are in the sorting battery of their own topic. Formats: see english/basics/data/practice-1.js. */

/* ---------- and, but, or, so, because ---------- */
P({ id: "b-mc", lesson: "basic", type: "mc", belt: 1, items: [
  ["I was hungry, ___ I made a sandwich.", ["so", "because", "but"], 0, "A result: [so]."],
  ["I made a sandwich ___ I was hungry.", ["because", "so", "or"], 0, "A reason: [because]."],
  ["I like tea, ___ I don't like coffee.", ["but", "and", "so"], 0, "A contrast: [but]."],
  ["Do you want pasta ___ pizza?", ["or", "and", "but"], 0, "A choice: [or]."],
  ["She plays the piano ___ the guitar.", ["and", "but", "so"], 0, "Adding: [and]."],
  ["It was raining, ___ we went for a walk.", ["but", "so", "because"], 0, "Something unexpected: [but]."],
  ["We stayed at home ___ it was raining.", ["because", "so", "or"], 0, "A reason: [because]."],
  ["Hurry up, ___ we'll miss the bus!", ["or", "and", "because"], 0, "or = otherwise: [or]."],
  ["The film was long ___ boring.", ["and", "or", "so"], 0, "Adding: [and]."],
  ["I'm tired, ___ I'm going to bed.", ["so", "because", "or"], 0, "A result: [so]."]
] });
P({ id: "b-errors", lesson: "basic", type: "correct", belt: 1, items: [
  ["I stayed at home so I was ill.", ["I stayed at home because I was ill."], "A reason: [because]."],
  ["I was ill, because I stayed at home.", ["I was ill, so I stayed at home.", "I was ill so I stayed at home."], "A result: [so]."],
  ["Do you want tea and coffee?", ["Do you want tea or coffee?"], "A choice: [or]."],
  ["She's rich, so she isn't happy.", ["She's rich, but she isn't happy.", "She is rich, but she isn't happy."], "Something unexpected: [but]."],
  ["Because it was cold, so I wore a coat.", ["Because it was cold, I wore a coat.", "It was cold, so I wore a coat."], "Not because and so together."],
  ["I like swimming but running.", ["I like swimming and running."], "Adding: [and]."],
  ["Be quick, and you'll be late!", ["Be quick, or you'll be late!"], "or = otherwise: [or]."],
  ["I didn't go out but I was tired.", ["I didn't go out because I was tired."], "A reason: [because]."]
] });
P({ id: "b-translate", lesson: "basic", type: "translate", belt: 1, items: [
  T("Ero stanco, quindi sono andato a letto.", "", ["I was tired, so I went to bed.", "I was tired so I went to bed."], "A result: [so]."),
  T("Sono andato a letto perché ero stanco.", "", ["I went to bed because I was tired."], "A reason: [because]."),
  T("Mi piace il calcio, ma non mi piace il tennis.", "", ["I like football, but I don't like tennis.", "I like football but I don't like tennis."], "A contrast: [but]."),
  T("Vuoi un tè o un caffè?", "", ["Do you want a tea or a coffee?", "Would you like a tea or a coffee?", "Do you want tea or coffee?", "Would you like tea or coffee?"], "A choice: [or]."),
  T("Ho un cane e due gatti.", "", ["I've got a dog and two cats.", "I have a dog and two cats.", "I have got a dog and two cats."], "Adding: [and]."),
  T("Sbrigati o perderai il treno!", "", ["Hurry up or you'll miss the train!", "Hurry or you'll miss the train!", "Hurry up, or you'll miss the train!", "Hurry up or you will miss the train!"], "or = otherwise: [or]."),
  T("Faceva caldo, così siamo andati al mare.", "", ["It was hot, so we went to the seaside.", "It was hot, so we went to the beach.", "It was hot so we went to the beach."], "A result: [so]."),
  T("È simpatico ma un po' timido.", "lui", ["He's nice but a bit shy.", "He is nice but a bit shy.", "He's nice, but a bit shy.", "He's friendly but a bit shy."], "A contrast: [but].")
] });
P({ id: "b-text", lesson: "basic", type: "text", belt: 1, title: "A rainy Saturday", instr: "Read the whole text first, then complete each gap with and, but, or, so or because.",
  parts: [
    ["", "On Saturday I wanted to go to the park {1} play football with my friends, {2} it was raining. We didn't know what to do: watch a film {3} play video games? We chose a film {4} my friend Luca had a new one. It was funny {5} a bit long, {6} we had a break in the middle. Later the rain stopped, {7} we went outside {8} played football after all!"]
  ],
  gaps: [
    [["and"], "Adding: [and]."], [["but"], "Something that stopped the plan: [but]."], [["or"], "A choice: [or]."], [["because"], "A reason: [because]."],
    [["but"], "A contrast: [but]."], [["so"], "A result: [so]."], [["so"], "A result: [so]."], [["and"], "Adding: [and]."]
  ] });

/* ---------- sequence and time ---------- */
P({ id: "sq-sort", lesson: "sequence", type: "sort", belt: 2, instr: "What follows each linker: a clause (subject + verb), a noun, or both?", cats: ["+ clause", "+ noun", "both"], items: [
  ["as soon as", 0, "[as soon as] + clause: as soon as I arrive."], ["while", 0, "[while] + clause: while I was cooking."], ["during", 1, "[during] + noun: during the film."],
  ["until", 2, "[until] + clause or noun: until I come / until Monday."], ["after", 2, "[after] + clause or noun: after we ate / after lunch."], ["when", 0, "[when] + clause."],
  ["before", 2, "[before] + clause or noun."], ["by the time", 0, "[by the time] + clause."], ["at the end of", 1, "[at the end of] + noun."], ["once", 0, "[once] + clause: once you've finished."]
] });
P({ id: "sq-translate", lesson: "sequence", type: "translate", belt: 2, items: [
  T("Ti chiamo appena arrivo.", "", ["I'll call you as soon as I arrive.", "I'll phone you as soon as I arrive.", "I'll call you as soon as I get there.", "I will call you as soon as I arrive."], "[as soon as] + present simple for the future."),
  T("Durante il film ho dormito.", "", ["I slept during the film.", "During the film I slept.", "I fell asleep during the film."], "[during] + noun."),
  T("Mentre cucinavo, è suonato il telefono.", "", ["While I was cooking, the phone rang.", "The phone rang while I was cooking."], "[while] + past continuous."),
  T("Aspetta finché non torno.", "", ["Wait until I come back.", "Wait until I get back.", "Wait till I come back."], "[until] + present simple."),
  T("Dopo pranzo siamo usciti.", "", ["After lunch we went out.", "We went out after lunch."], "[after] + noun."),
  T("Prima di uscire, ho chiuso le finestre.", "", ["Before going out, I closed the windows.", "Before I went out, I closed the windows.", "I closed the windows before going out.", "I closed the windows before I went out."], "[before] + -ing / clause."),
  T("Quando sono arrivato, la festa era finita.", "", ["When I arrived, the party had finished.", "When I got there, the party had finished.", "When I arrived, the party was over.", "By the time I arrived, the party had finished."], "[When] + past simple."),
  T("Alla fine abbiamo trovato l'albergo.", "", ["In the end we found the hotel.", "Finally we found the hotel.", "We finally found the hotel.", "Eventually we found the hotel.", "We eventually found the hotel."], "After a long time: [In the end] / eventually (not at the end).")
] });

/* ---------- contrast ---------- */
P({ id: "ct-sort", lesson: "contrast", type: "sort", belt: 3, instr: "What follows each linker: a clause (subject + verb), or a noun / -ing form?", cats: ["+ clause", "+ noun / -ing"], items: [
  ["although", 0, "[although] + clause."], ["even though", 0, "[even though] + clause."], ["whereas", 0, "[whereas] + clause."],
  ["despite", 1, "[despite] + noun / -ing."], ["in spite of", 1, "[in spite of] + noun / -ing."], ["though", 0, "[though] + clause."],
  ["despite the fact that", 0, "[despite the fact that] + clause."], ["while (= although)", 0, "[while] + clause."], ["in spite of the fact that", 0, "+ clause."],
  ["regardless of", 1, "[regardless of] + noun / -ing."]
] });
P({ id: "ct-text", lesson: "contrast", type: "text", belt: 3, title: "My first marathon", instr: "Read the whole text first, then complete each gap with although, even though, however, despite, in spite of or whereas.",
  parts: [
    ["", "Last April I ran my first marathon. {1} I had trained for months, I was very nervous at the start. My brother, {2}, was completely calm – he has run ten marathons! {3} the rain, thousands of people came to watch."],
    ["", "After thirty kilometres my legs hurt terribly. I kept going, {4} feeling sick. My brother finished in three hours, {5} I took almost five. {6} it was the hardest thing I've ever done, I want to do it again next year!"]
  ],
  gaps: [
    [["Although", "Even though", "Though"], "+ clause: [Although] I had trained."], [["however"], "Between commas, a contrast with the previous sentence: [however]."],
    [["Despite", "In spite of"], "+ noun: [Despite] the rain."], [["despite", "in spite of"], "+ -ing: [despite] feeling sick."],
    [["whereas", "while"], "Comparing two facts: [whereas] I took almost five."], [["Although", "Even though", "Though"], "+ clause: [Although] it was …"]
  ] });

/* ---------- reason and result ---------- */
P({ id: "rr-sort", lesson: "reason", type: "sort", belt: 3, instr: "What follows each linker: a clause (subject + verb), or a noun / -ing form?", cats: ["+ clause", "+ noun / -ing"], items: [
  ["because", 0, "[because] + clause."], ["because of", 1, "[because of] + noun."], ["due to", 1, "[due to] + noun."],
  ["as (= because)", 0, "[as] + clause."], ["since (= because)", 0, "[since] + clause."], ["owing to", 1, "[owing to] + noun."],
  ["as a result of", 1, "[as a result of] + noun."], ["so", 0, "[so] + clause: …, so we left."], ["thanks to", 1, "[thanks to] + noun."], ["that's why", 0, "[That's why] + clause."]
] });
P({ id: "rr-errors", lesson: "reason", type: "correct", belt: 3, items: [
  ["The match was cancelled because the rain.", ["The match was cancelled because of the rain.", "The match was cancelled due to the rain."], "+ noun: [because of]."],
  ["We stayed inside because of it was cold.", ["We stayed inside because it was cold.", "We stayed inside as it was cold."], "+ clause: [because]."],
  ["It was so a good film that I saw it twice.", ["It was such a good film that I saw it twice.", "The film was so good that I saw it twice."], "With a noun: [such a] good film."],
  ["She was such tired that she fell asleep.", ["She was so tired that she fell asleep.", "She was so tired she fell asleep."], "Adjective alone: [so] tired."],
  ["Due to he was ill, he missed the exam.", ["Because he was ill, he missed the exam.", "As he was ill, he missed the exam.", "Due to his illness, he missed the exam."], "+ clause: [Because]."],
  ["I missed the bus. As a result of, I was late.", ["I missed the bus. As a result, I was late."], "At the start of a sentence: [As a result], without of."],
  ["Thanks to the traffic, we arrived late.", ["Because of the traffic, we arrived late.", "Due to the traffic, we arrived late."], "A bad result: [because of] (thanks to is for good results)."],
  ["It rained, that's because we stayed at home.", ["It rained, so we stayed at home.", "It rained. That's why we stayed at home."], "A result: [so] / That's why."]
] });
P({ id: "rr-translate", lesson: "reason", type: "translate", belt: 3, items: [
  T("Il volo è stato cancellato a causa della nebbia.", "", ["The flight was cancelled because of the fog.", "The flight was cancelled due to the fog.", "The flight was cancelled due to fog.", "The flight was cancelled because of fog."], "+ noun: [because of] / due to."),
  T("Dato che era tardi, abbiamo preso un taxi.", "", ["As it was late, we took a taxi.", "Since it was late, we took a taxi.", "Because it was late, we took a taxi.", "As it was late, we got a taxi."], "+ clause: [As] / since."),
  T("Era così stanco che si è addormentato.", "", ["He was so tired that he fell asleep.", "He was so tired he fell asleep."], "[so] + adjective + that."),
  T("Era una giornata così bella che siamo andati al mare.", "", ["It was such a beautiful day that we went to the seaside.", "It was such a lovely day that we went to the beach.", "It was such a beautiful day that we went to the beach.", "It was such a nice day that we went to the beach."], "[such a] + adjective + noun + that."),
  T("Grazie al tuo aiuto, ho superato l'esame.", "", ["Thanks to your help, I passed the exam."], "A good result: [Thanks to]."),
  T("Non ho studiato. Di conseguenza, sono stato bocciato.", "", ["I didn't study. As a result, I failed.", "I didn't study. As a result, I failed the exam.", "I didn't study. Consequently, I failed."], "[As a result] / consequently."),
  T("Ecco perché sono in ritardo.", "", ["That's why I'm late.", "That is why I'm late.", "That's why I am late."], "[That's why]."),
  T("Ha perso il lavoro a causa della crisi.", "lui", ["He lost his job because of the crisis.", "He lost his job due to the crisis.", "He lost his job as a result of the crisis."], "+ noun: [because of].")
] });

/* ---------- purpose ---------- */
P({ id: "pu-sort", lesson: "purpose", type: "sort", belt: 3, instr: "What follows each linker of purpose?", cats: ["+ base form", "+ clause (subject + verb)", "+ noun / -ing"], items: [
  ["to", 0, "[to] + base form: to learn."], ["in order to", 0, "[in order to] + base form."], ["so as to", 0, "[so as to] + base form."],
  ["so that", 1, "[so that] + clause: so that we can talk."], ["in case", 1, "[in case] + clause: in case it rains."], ["for", 2, "[for] + noun / -ing: for a coffee, for cutting."],
  ["so as not to", 0, "[so as not to] + base form."], ["in order not to", 0, "[in order not to] + base form."], ["in order that", 1, "[in order that] + clause (formal)."], ["for the purpose of", 2, "+ -ing (formal): for the purpose of studying."]
] });
P({ id: "pu-translate", lesson: "purpose", type: "translate", belt: 3, items: [
  T("Sono andato a Londra per imparare l'inglese.", "", ["I went to London to learn English.", "I went to London in order to learn English."], "[to] + base form (not for to)."),
  T("Parla piano così il bambino non si sveglia.", "", ["Speak quietly so that the baby doesn't wake up.", "Speak quietly so the baby doesn't wake up.", "Speak softly so that the baby doesn't wake up.", "Talk quietly so that the baby doesn't wake up."], "Different subject: [so that] + clause."),
  T("Sono uscita per un caffè.", "", ["I went out for a coffee."], "+ noun: [for] a coffee."),
  T("Questo coltello serve per tagliare il pane.", "", ["This knife is for cutting bread.", "This knife is used for cutting bread.", "This knife is used to cut bread."], "Function: [for] + -ing."),
  T("Mi sono alzato presto per non perdere il treno.", "", ["I got up early so as not to miss the train.", "I got up early in order not to miss the train.", "I got up early so that I wouldn't miss the train.", "I got up early so I wouldn't miss the train.", "I got up early so that I didn't miss the train."], "Negative purpose: [so as not to] (not to not)."),
  T("Ti do il mio numero così puoi chiamarmi.", "", ["I'll give you my number so that you can call me.", "I'll give you my number so you can call me.", "I'll give you my number so that you can phone me."], "[so that] + can."),
  T("Studio per diventare medico.", "", ["I'm studying to become a doctor.", "I am studying to become a doctor.", "I study to become a doctor.", "I'm studying in order to become a doctor."], "[to] + base form."),
  T("Prendi l'ombrello nel caso piova.", "", ["Take your umbrella in case it rains.", "Take an umbrella in case it rains."], "[in case] + present simple.")
] });
P({ id: "pu-mc", lesson: "purpose", type: "mc", belt: 3, items: [
  ["I'm saving money ___ buy a car.", ["to", "for", "so that"], 0, "+ base form: [to]."],
  ["She left early ___ she could catch the last bus.", ["so that", "to", "for"], 0, "+ clause with could: [so that]."],
  ["We went to the shop ___ some bread.", ["for", "to", "so that"], 0, "+ noun: [for] some bread."],
  ["He whispered ___ wake the baby.", ["so as not to", "not to", "for not"], 0, "Negative purpose: [so as not to]."],
  ["Take a map ___ you get lost.", ["in case", "so that", "to"], 0, "A precaution: [in case] + present."],
  ["This button is ___ turning the machine off.", ["for", "to", "so that"], 0, "Function: [for] + -ing."],
  ["They moved to the city ___ find work.", ["in order to", "in order that", "for"], 0, "+ base form: [in order to]."],
  ["I'll write it down ___ I don't forget.", ["so that", "to", "for"], 0, "+ clause: [so that]."]
] });

/* ---------- adding ideas ---------- */
P({ id: "ad-sort", lesson: "addition", type: "sort", belt: 3, instr: "How is each linker used? Does it take a noun / -ing form, or does it start or join a new sentence?", cats: ["+ noun / -ing", "starts or joins a new clause"], items: [
  ["as well as", 0, "[as well as] + noun / -ing: as well as swimming."], ["in addition to", 0, "[in addition to] + noun / -ing."], ["besides", 0, "[besides] + noun / -ing (or alone, at the start)."],
  ["such as", 0, "[such as] + noun: examples."], ["moreover", 1, "[Moreover], + new sentence."], ["furthermore", 1, "[Furthermore], + new sentence."],
  ["in addition", 1, "[In addition], + new sentence."], ["what's more", 1, "[What's more], + new sentence."], ["not only … but also", 1, "Joins two clauses or phrases."], ["also", 1, "Before the main verb: she also plays."]
] });
P({ id: "ad-gap", lesson: "addition", type: "gap", belt: 3, instr: "Complete the sentences with also, too, as well, as well as, in addition or moreover.", items: [
  ["She speaks French and Spanish. She ___ speaks a little Chinese.", [["also"]], "Before the main verb: [also]."],
  ["I like jazz, and I like rock ___.", [["too", "as well"]], "At the end: [too] / as well."],
  ["___ being a great singer, she's an excellent actress.", [["As well as"]], "+ -ing: [As well as]."],
  ["The hotel was cheap. ___, it was very close to the beach.", [["Moreover", "In addition", "Furthermore", "What's more"]], "Starting a new sentence: [Moreover]."],
  ["Tom is coming, and his sister is coming ___.", [["too", "as well"]], "At the end: [too]."],
  ["He's ___ been to Japan twice.", [["also"]], "After the auxiliary: has [also] been."],
  ["The job is well paid. ___, the working hours are flexible.", [["In addition", "Moreover", "Furthermore", "What's more"]], "[In addition], + new sentence."],
  ["We visited the castle ___ the museum.", [["as well as"]], "+ noun: [as well as]."]
] });
P({ id: "ad-translate", lesson: "addition", type: "translate", belt: 3, items: [
  T("Anche io sono stanco.", "", ["I'm tired too.", "I'm tired as well.", "I am tired too.", "I'm also tired."], "[too] / as well at the end."),
  T("Suona anche il violino.", "lei", ["She also plays the violin.", "She plays the violin too.", "She plays the violin as well."], "[also] before the main verb."),
  T("Oltre a studiare, lavora in un bar.", "lui", ["As well as studying, he works in a bar.", "In addition to studying, he works in a bar.", "Besides studying, he works in a bar."], "[As well as] + -ing."),
  T("L'appartamento è grande. Inoltre, è vicino al centro.", "", ["The flat is big. Moreover, it's near the centre.", "The flat is big. In addition, it's close to the centre.", "The flat is big. What's more, it's near the centre.", "The flat is big. Furthermore, it is close to the centre.", "The flat is big. Moreover, it is close to the centre.", "The apartment is big. Moreover, it's near the centre."], "[Moreover] / in addition, + new sentence."),
  T("Non solo è intelligente, ma anche molto gentile.", "lei", ["She's not only intelligent but also very kind.", "She is not only intelligent but also very kind.", "Not only is she intelligent, but she's also very kind.", "She's not only clever but also very kind."], "[not only … but also]."),
  T("Ho visitato Roma e anche Firenze.", "", ["I visited Rome and Florence too.", "I visited Rome and also Florence.", "I visited Rome as well as Florence.", "I visited Rome and Florence as well."], "[too] / as well as."),
  T("Mi piacciono gli sport come il nuoto e il tennis.", "", ["I like sports such as swimming and tennis.", "I like sports like swimming and tennis."], "Examples: [such as]."),
  T("Anche lui è venuto.", "", ["He came too.", "He came as well.", "He also came."], "[too] / also.")
] });

/* ---------- linkers for essays ---------- */
P({ id: "es-match", lesson: "essay", type: "halves", belt: 4, instr: "Match each linker with its use in an essay.",
  left: ["Firstly, …", "In my opinion, …", "On the other hand, …", "For example, …", "In conclusion, …", "Furthermore, …", "As a result, …", "Nevertheless, …"],
  right: ["to give an example", "to add a point", "to introduce the first point", "to present a contrasting point", "to give a result", "to give your view", "to sum up at the end", "to show a contrast with what you have just said"],
  answers: ["c", "f", "d", "a", "g", "b", "e", "h"],
  why: ["[Firstly]: the first point.", "[In my opinion]: your view.", "[On the other hand]: the other side of the argument.", "[For example]: an example.", "[In conclusion]: the final paragraph.", "[Furthermore]: one more point.", "[As a result]: a consequence.", "[Nevertheless] = however, despite that."] });
P({ id: "es-errors", lesson: "essay", type: "correct", belt: 4, items: [
  ["In my opinion, I think that school uniforms are a good idea.", ["In my opinion, school uniforms are a good idea.", "I think that school uniforms are a good idea."], "Don't repeat the opinion: [In my opinion] or I think."],
  ["On the one side, phones are useful.", ["On the one hand, phones are useful."], "Fixed phrase: [On the one hand]."],
  ["At the end, I believe the advantages are greater.", ["In the end, I believe the advantages are greater.", "In conclusion, I believe the advantages are greater.", "To sum up, I believe the advantages are greater."], "To conclude: [In conclusion] (at the end = at the final point in time or place)."],
  ["For example, such as cars and buses.", ["For example, cars and buses."], "Don't use both: [For example] or such as."],
  ["According to me, the law is unfair.", ["In my opinion, the law is unfair.", "In my view, the law is unfair."], "Your own view: [In my opinion] (according to is for other people)."],
  ["Moreover of this, it is expensive.", ["Moreover, it is expensive.", "In addition to this, it is expensive.", "Besides this, it is expensive."], "[Moreover], without of."],
  ["Firstable, let's consider the costs.", ["First of all, let's consider the costs.", "Firstly, let's consider the costs."], "[First of all] / Firstly (firstable doesn't exist)."],
  ["To conclude with, I agree with the statement.", ["To conclude, I agree with the statement.", "In conclusion, I agree with the statement."], "[To conclude], without with."]
] });

/* ---------- whatever, however, no matter how ---------- */
P({ id: "we-translate", lesson: "whatever", type: "translate", belt: 5, items: [
  T("Qualunque cosa succeda, ti chiamo.", "", ["Whatever happens, I'll call you.", "Whatever happens, I will call you.", "No matter what happens, I'll call you."], "[Whatever] / no matter what."),
  T("Puoi sederti dove vuoi.", "", ["You can sit wherever you want.", "You can sit wherever you like."], "[wherever]."),
  T("Per quanto ci provi, non ci riesco.", "", ["However hard I try, I can't do it.", "No matter how hard I try, I can't do it.", "However hard I try, I can't manage it."], "[However hard] / no matter how hard."),
  T("Chiunque sia, digli che sono occupato.", "", ["Whoever it is, tell them I'm busy.", "Whoever it is, tell him I'm busy.", "Whoever it is, say I'm busy."], "[Whoever]."),
  T("Vieni quando vuoi.", "", ["Come whenever you want.", "Come whenever you like.", "Come whenever you want to."], "[whenever]."),
  T("Non importa quanto costa, lo compro.", "", ["No matter how much it costs, I'll buy it.", "However much it costs, I'll buy it.", "Whatever it costs, I'll buy it."], "[No matter how much] / however much."),
  T("Prendi quello che vuoi.", "", ["Take whatever you want.", "Take whatever you like.", "Take what you want."], "[whatever]."),
  T("Per quanto sia stanca, finisce sempre i compiti.", "", ["However tired she is, she always finishes her homework.", "No matter how tired she is, she always finishes her homework."], "[However] + adjective.")
] });
P({ id: "we-errors", lesson: "whatever", type: "correct", belt: 5, items: [
  ["However I try hard, I can't open it.", ["However hard I try, I can't open it.", "No matter how hard I try, I can't open it."], "Word order: [However hard] I try."],
  ["Whatever you will do, don't tell her.", ["Whatever you do, don't tell her."], "Present simple, not will: [Whatever you do]."],
  ["No matter what it costs, I buy it.", ["No matter what it costs, I'll buy it.", "No matter what it costs, I will buy it."], "Future result: [I'll buy]."],
  ["Wherever you will go, I'll follow you.", ["Wherever you go, I'll follow you.", "Wherever you go, I will follow you."], "Present simple after wherever: [you go]."],
  ["Who ever calls, say I'm out.", ["Whoever calls, say I'm out."], "One word: [Whoever]."],
  ["No matter how is it difficult, keep going.", ["No matter how difficult it is, keep going.", "However difficult it is, keep going."], "[No matter how] + adjective + subject + verb."],
  ["However much money he has it, he's never happy.", ["However much money he has, he's never happy.", "No matter how much money he has, he's never happy."], "No extra object."],
  ["Whenever I will see him, he's smiling.", ["Whenever I see him, he's smiling.", "Whenever I see him, he is smiling."], "[Whenever I see]."]
] });
