/* Linking Words — practice batteries.
   Formats (see english/basics/data/practice-1.js): mc, gap, correct, rewrite, order, translate, halves, text, sort.
   Contractions and full forms are accepted automatically. */
const P = x => GL.batteries.push(x);
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- basic ---------- */
P({ id: "b-gap", lesson: "basic", type: "gap", belt: 2, instr: "Complete the sentences with and, but, or, so or because.", items: [
  ["I was tired, ___ I went to bed early.", [["so"]], "Result: [so]."],
  ["I went to bed early ___ I was tired.", [["because"]], "Reason: [because]."],
  ["Would you like water ___ juice?", [["or"]], "Alternative: [or]."],
  ["The hotel was small, ___ it was very clean.", [["but"]], "Contrast: [but]."],
  ["I've got a brother ___ a sister.", [["and"]], "Addition: [and]."],
  ["She didn't call ___ write.", [["or"]], "Negative: [or]."],
  ["It started to rain, ___ we went inside.", [["so"]], "Result: [so]."],
  ["I'm learning Spanish ___ I want to live in Madrid.", [["because"]], "Reason: [because]."],
  ["He's very clever, ___ he's lazy.", [["but"]], "Contrast: [but]."],
  ["The shop was closed, ___ I couldn't buy any milk.", [["so"]], "Result: [so]."]
] });
P({ id: "b-halves", lesson: "basic", type: "halves", belt: 2, instr: "Match the two halves of each sentence.",
  left: ["I missed the bus,", "I was late", "I like dogs,", "We can go to the cinema", "I don't eat meat", "She studied a lot,", "I'm saving money", "He was ill,"],
  right: ["because I want to buy a bike.", "so he didn't go to school.", "or we can stay at home.", "so I was late.", "because I missed the bus.", "or fish.", "but I'm afraid of big ones.", "and she passed all her exams."],
  answers: ["d", "e", "g", "c", "f", "h", "a", "b"],
  why: ["Result: [so].", "Reason: [because].", "Contrast: [but].", "Alternative: [or].", "Negative list: [or].", "Addition: [and].", "Reason: [because].", "Result: [so]."] });

/* ---------- sequence ---------- */
P({ id: "sq-gap", lesson: "sequence", type: "gap", belt: 2, instr: "Complete the sentences with when, as soon as, until, while, before or after.", items: [
  ["I'll call you ___ I get home.", [["when", "as soon as"]], "[when / as soon as] + present."],
  ["Wait here ___ I come back.", [["until", "till"]], "[until] = finché non."],
  ["___ I was having a shower, the phone rang.", [["While", "When"]], "Longer action: [While]."],
  ["Wash your hands ___ eating.", [["before"]], "[before] + -ing."],
  ["___ finishing school, she went to university.", [["After"]], "[After] + -ing."],
  ["Text me ___ the film ends. I'll pick you up.", [["when", "as soon as"]], "[as soon as]."],
  ["Don't open your presents ___ everyone is here.", [["until", "till"]], "[until]."],
  ["We stayed at the beach ___ the sun went down.", [["until", "till"]], "[until]."],
  ["Think carefully ___ you answer.", [["before"]], "[before]."],
  ["___ I was walking home, I met an old friend.", [["While", "As", "When"]], "[While] + continuous."]
] });
P({ id: "sq-errors", lesson: "sequence", type: "correct", belt: 3, items: [
  ["I'll tell you when I will know.", ["I'll tell you when I know."], "Future after when: [present]."],
  ["After, we went to the cinema.", ["After that, we went to the cinema.", "Afterwards, we went to the cinema.", "Then we went to the cinema."], "[After that]."],
  ["Wait until the light doesn't turn green.", ["Wait until the light turns green."], "[until] without a negative."],
  ["After to eat, we went for a walk.", ["After eating, we went for a walk.", "After we ate, we went for a walk.", "After we had eaten, we went for a walk."], "[after] + -ing."],
  ["As soon as she will arrive, we'll start.", ["As soon as she arrives, we'll start."], "[as soon as] + present."],
  ["While I watched TV, the lights went off.", ["While I was watching TV, the lights went off."], "Longer action: past continuous."]
] });
P({ id: "sq-text", lesson: "sequence", type: "text", belt: 2, title: "A disastrous morning", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A disastrous morning"],
    ["", "Yesterday everything went wrong. {1} of all, my alarm didn't go off, so I woke up at 7.45. {2} I was getting dressed, I spilled coffee on my shirt and had to change."],
    ["", "{3} that, I ran to the bus stop, but the bus left {4} as I arrived. I waited {5} the next one came – twenty minutes later! {6} I got to school, the first lesson had already started."],
    ["", "{7}, the teacher wasn't angry: she was late too! Tonight I'll check my alarm {8} I go to bed."]
  ],
  gaps: [
    [["First"], "[First of all]."],
    [["While", "As", "When"], "[While] + continuous."],
    [["After"], "[After that]."],
    [["just"], "[just as] = proprio mentre."],
    [["until", "till"], "[until]."],
    [["When", "By the time"], "[When]."],
    [["Luckily", "Fortunately", "Finally"], "Result: [Luckily]."],
    [["before", "when"], "[before]."]
  ] });

/* ---------- contrast ---------- */
P({ id: "ct-mc", lesson: "contrast", type: "mc", belt: 3, items: [
  ["___ it was raining, we went for a walk.", ["Although", "Despite", "However"], 0, "+ clause: [Although]."],
  ["___ the rain, we went for a walk.", ["Despite", "Although", "However"], 0, "+ noun: [Despite]."],
  ["It was raining. ___, we went for a walk.", ["However", "Although", "Despite"], 0, "New sentence: [However]."],
  ["In spite ___ being tired, she kept working.", ["of", "the", "that"], 0, "[in spite of]."],
  ["I like the mountains, ___ my sister prefers the sea.", ["whereas", "despite", "however"], 0, "Comparison: [whereas]."],
  ["___ the fact that he's rich, he's not happy.", ["Despite", "Although", "However"], 0, "[Despite the fact that] + clause."],
  ["She went to work ___ she had a temperature.", ["even though", "despite", "in spite of"], 0, "+ clause: [even though]."],
  ["___ having a map, we got lost.", ["Despite", "Although", "But"], 0, "+ -ing: [Despite]."],
  ["The film was long. It was, ___, very interesting.", ["however", "although", "despite"], 0, "[however] can go in the middle, between commas."],
  ["___ it's late, I'm not tired.", ["Though", "Despite", "In spite"], 0, "+ clause: [Though]."]
] });
P({ id: "ct-rewrite", lesson: "contrast", type: "rewrite", belt: 4, instr: "Rewrite each sentence using the word in capitals. Keep the same meaning.", items: [
  ["It was cold, but we went swimming. (ALTHOUGH)", ["Although it was cold, we went swimming.", "We went swimming although it was cold."], "[Although] + clause."],
  ["It was cold, but we went swimming. (DESPITE)", ["Despite the cold, we went swimming.", "We went swimming despite the cold.", "Despite the fact that it was cold, we went swimming.", "Despite it being cold, we went swimming.", "We went swimming despite the fact that it was cold.", "Despite the cold weather, we went swimming.", "We went swimming despite the cold weather."], "[Despite] + noun."],
  ["She was tired, but she finished the race. (IN SPITE OF)", ["In spite of being tired, she finished the race.", "She finished the race in spite of being tired.", "In spite of her tiredness, she finished the race.", "In spite of the fact that she was tired, she finished the race.", "She finished the race in spite of her tiredness.", "She finished the race in spite of the fact that she was tired."], "[In spite of] + -ing."],
  ["The hotel was cheap, but it was dirty. (HOWEVER)", ["The hotel was cheap. However, it was dirty.", "The hotel was cheap; however, it was dirty.", "The hotel was cheap. It was, however, dirty.", "The hotel was cheap, however, it was dirty."], "New sentence: [However],"],
  ["He's rich, but he isn't happy. (EVEN THOUGH)", ["Even though he's rich, he isn't happy.", "He isn't happy even though he's rich.", "Even though he is rich, he is not happy.", "He isn't happy even though he is rich."], "[Even though] + clause."],
  ["I love maths, but my brother hates it. (WHEREAS)", ["I love maths, whereas my brother hates it.", "Whereas I love maths, my brother hates it."], "[whereas]."]
] });
P({ id: "ct-errors", lesson: "contrast", type: "correct", belt: 4, items: [
  ["Although it was late but we stayed.", ["Although it was late, we stayed.", "It was late, but we stayed."], "One linker only."],
  ["Despite it was raining, we played.", ["Although it was raining, we played.", "Despite the rain, we played.", "Even though it was raining, we played.", "Despite the fact that it was raining, we played.", "In spite of the rain, we played."], "[despite] + noun."],
  ["Despite of the noise, I slept well.", ["Despite the noise, I slept well.", "In spite of the noise, I slept well."], "[despite] without of."],
  ["In spite the problems, we finished.", ["In spite of the problems, we finished."], "[in spite of]."],
  ["It was expensive, however I bought it.", ["It was expensive. However, I bought it.", "It was expensive; however, I bought it."], "[However] starts a new sentence."],
  ["Even if he was ill, he came to school.", ["Even though he was ill, he came to school.", "Although he was ill, he came to school.", "He came to school even though he was ill."], "A fact: [even though]."]
] });
P({ id: "ct-translate", lesson: "contrast", type: "translate", belt: 4, items: [
  T("Anche se era stanco, ha continuato a studiare.", "", ["Although he was tired, he kept studying.", "Although he was tired, he continued studying.", "Even though he was tired, he kept studying.", "Although he was tired, he went on studying.", "Even though he was tired, he continued to study."], "[Although] + clause."),
  T("Nonostante la pioggia, siamo usciti.", "", ["Despite the rain, we went out.", "In spite of the rain, we went out."], "[Despite] + noun."),
  T("L'albergo era bello. Tuttavia, era caro.", "", ["The hotel was nice. However, it was expensive.", "The hotel was beautiful. However, it was expensive."], "[However],"),
  T("A me piace il mare, mentre a lei piace la montagna.", "", ["I like the sea, whereas she likes the mountains.", "I like the sea, while she likes the mountains."], "[whereas]."),
  T("Nonostante abbia studiato, non ha passato l'esame.", "lui", ["Despite studying, he didn't pass the exam.", "In spite of studying, he didn't pass the exam.", "Although he studied, he didn't pass the exam.", "Despite having studied, he didn't pass the exam.", "Although he studied, he failed the exam."], "[Despite] + -ing / [Although] + clause.")
] });

/* ---------- reason / result ---------- */
P({ id: "rr-gap", lesson: "reason", type: "gap", belt: 3, instr: "Complete the sentences with because, because of, so, such or as a result.", items: [
  ["The match was cancelled ___ the snow.", [["because of", "due to", "owing to"]], "+ noun: [because of]."],
  ["The match was cancelled ___ it was snowing.", [["because", "as", "since"]], "+ clause: [because]."],
  ["It was snowing, ___ the match was cancelled.", [["so"]], "Result: [so]."],
  ["It was ___ a cold day that the lake froze.", [["such"]], "[such a] + adjective + noun."],
  ["It was ___ cold that the lake froze.", [["so"]], "[so] + adjective."],
  ["The factory closed. ___, 200 people lost their jobs.", [["As a result", "Consequently", "Therefore", "As a consequence", "Because of this"]], "New sentence: [As a result],"],
  ["We couldn't hear him ___ the noise.", [["because of", "due to", "over", "owing to"]], "+ noun: [because of]."],
  ["She's ___ a good singer that she won the competition.", [["such"]], "[such a]."],
  ["___ it was late, we took a taxi.", [["As", "Since", "Because"]], "[As] + clause at the start."],
  ["He spoke ___ fast that nobody understood him.", [["so"]], "[so] + adverb."]
] });
P({ id: "rr-mc", lesson: "reason", type: "mc", belt: 4, items: [
  ["The flight was delayed ___ fog.", ["due to", "because", "since"], 0, "+ noun: [due to]."],
  ["___ you're here, could you help me?", ["Since", "Because of", "Due to"], 0, "+ clause: [Since]."],
  ["It was ___ an interesting book that I read it in one day.", ["such", "so", "very"], 0, "[such an]."],
  ["The streets were ___ crowded that we couldn't walk.", ["so", "such", "too"], 0, "[so] + adjective + that."],
  ["Sales fell. ___, the company closed two shops.", ["Therefore", "Because", "Since"], 0, "New sentence: [Therefore],"],
  ["I couldn't sleep ___ the heat.", ["because of", "because", "as"], 0, "+ noun: [because of]."],
  ["They were ___ nice people that we invited them again.", ["such", "so", "such a"], 0, "Plural noun: [such] (no a)."],
  ["___ it was raining, we stayed in.", ["As", "Due to", "Because of"], 0, "+ clause: [As]."]
] });

/* ---------- purpose ---------- */
P({ id: "pu-gap", lesson: "purpose", type: "gap", belt: 3, instr: "Complete the sentences with to, so that, so as not to or for.", items: [
  ["I went to the chemist's ___ buy some aspirin.", [["to", "in order to"]], "[to] + infinitive."],
  ["I'll write the address down ___ you don't forget it.", [["so that", "so"]], "Different subject: [so that]."],
  ["We left at six ___ miss the train.", [["so as not to", "in order not to"]], "Negative purpose: [so as not to]."],
  ["Let's go out ___ a pizza tonight.", [["for"]], "+ noun: [for]."],
  ["She's saving money ___ buy a car.", [["to", "in order to"]], "[to]."],
  ["Speak louder ___ everyone can hear you.", [["so that", "so"]], "[so that] + can."],
  ["What's this button ___?", [["for"]], "[What … for]?"],
  ["I whispered ___ wake the baby.", [["so as not to", "in order not to"]], "[so as not to]."],
  ["He went to Dublin ___ improve his English.", [["to", "in order to"]], "[to]."],
  ["I'm telling you now ___ you can plan your weekend.", [["so that", "so"]], "[so that] + can."]
] });
P({ id: "pu-errors", lesson: "purpose", type: "correct", belt: 3, items: [
  ["I came to London for study English.", ["I came to London to study English.", "I came to London in order to study English."], "[to] + infinitive."],
  ["She went out for buying some bread.", ["She went out to buy some bread.", "She went out in order to buy some bread."], "[to buy]."],
  ["We left early for not to miss the bus.", ["We left early so as not to miss the bus.", "We left early in order not to miss the bus.", "We left early so that we wouldn't miss the bus.", "We left early so we wouldn't miss the bus."], "[so as not to]."],
  ["I study hard for to pass.", ["I study hard to pass.", "I study hard in order to pass."], "[to]."],
  ["Turn it up so that I hear can it.", ["Turn it up so that I can hear it."], "[so that I can hear]."],
  ["I phoned her for to ask about the party.", ["I phoned her to ask about the party.", "I phoned her in order to ask about the party."], "[to ask]."]
] });

/* ---------- addition ---------- */
P({ id: "ad-mc", lesson: "addition", type: "mc", belt: 3, items: [
  ["I ___ play the guitar.", ["also", "too", "as well"], 0, "Before the verb: [also]."],
  ["I play the guitar ___.", ["too", "also", "either"], 0, "End: [too]."],
  ["I don't like horror films ___.", ["either", "too", "also"], 0, "Negative: [either]."],
  ["She's ___ a very good dancer.", ["also", "too", "as well"], 0, "After be: [also]."],
  ["___ being cheap, the course is very good.", ["As well as", "Also", "Too"], 0, "+ -ing: [As well as]."],
  ["The plan is cheap. ___, it is easy to organise.", ["Moreover", "Too", "Either"], 0, "Formal, start: [Moreover],"],
  ["I've ___ been to Berlin.", ["also", "too", "either"], 0, "After the auxiliary: [also]."],
  ["It's a great phone. ___, it's on sale!", ["What's more", "Also too", "Either"], 0, "Informal: [What's more],"]
] });
P({ id: "ad-errors", lesson: "addition", type: "correct", belt: 3, items: [
  ["I play also volleyball.", ["I also play volleyball.", "I play volleyball too.", "I play volleyball as well."], "[also] before the verb."],
  ["I don't eat meat too.", ["I don't eat meat either."], "[either]."],
  ["She is too a teacher.", ["She is also a teacher.", "She is a teacher too.", "She's also a teacher."], "[also] after be."],
  ["Moreover it saves time.", ["Moreover, it saves time."], "Comma after [Moreover]."],
  ["As well as work, he studies.", ["As well as working, he studies."], "[as well as] + -ing."]
] });

/* ---------- essay ---------- */
P({ id: "es-mc", lesson: "essay", type: "mc", belt: 4, items: [
  ["___, I think homework is useful. (= secondo me)", ["In my opinion", "According to me", "For me opinion"], 0, "[In my opinion]."],
  ["On the one hand, cities are exciting. On the ___, they are noisy.", ["other hand", "other side", "another hand"], 0, "[On the other hand]."],
  ["Some sports, ___ rugby, can be dangerous.", ["such as", "for example of", "like as"], 0, "+ noun: [such as]."],
  ["___, there are more advantages than disadvantages.", ["To sum up", "At the end", "Finishing"], 0, "Conclusion: [To sum up]."],
  ["___, it saves time. Secondly, it saves money.", ["Firstly", "At first", "First time"], 0, "Listing: [Firstly]."],
  ["Many teenagers spend hours online. ___, some spend over six hours a day.", ["In fact", "In conclusion", "Such as"], 0, "Adding detail: [In fact]."],
  ["___ I'm concerned, the law should change.", ["As far as", "As long as", "As soon as"], 0, "[As far as I'm concerned]."],
  ["It's expensive. ___, it costs more than I earn in a month.", ["In other words", "On the other hand", "Such as"], 0, "Clarifying: [In other words]."]
] });
P({ id: "es-text", lesson: "essay", type: "text", belt: 4, title: "Should mobile phones be banned at school?", instr: "Read the whole essay first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "Should mobile phones be banned at school?"],
    ["", "Some people think that phones should be banned at school, {1} others believe students should be free to use them. On the {2} hand, phones can be useful: students can look up words, check timetables or take photos of the board, {3} example."],
    ["", "On the other {4}, phones are a big distraction. {5}, many students use social media during lessons instead of listening. {6}, cyberbullying often happens through phones at school."],
    ["", "{7} my opinion, the best solution is a compromise: phones should be switched off during lessons, but allowed during breaks. In {8}, a total ban is not necessary if there are clear rules."]
  ],
  gaps: [
    [["while", "whereas"], "Two sides: [while]."],
    [["one"], "[On the one hand]."],
    [["for"], "[for example]."],
    [["hand"], "[On the other hand]."],
    [["Firstly", "First", "Indeed", "Unfortunately"], "Listing: [Firstly]."],
    [["Moreover", "Furthermore", "Secondly", "Additionally", "Also", "Besides"], "Adding: [Moreover]."],
    [["In"], "[In my opinion]."],
    [["conclusion"], "[In conclusion]."]
  ] });

/* ---------- review ---------- */
P({ id: "rev-sort", lesson: "review", type: "sort", belt: 3, instr: "What follows each linker: a clause (subject + verb), or a noun / -ing form?", cats: ["+ clause", "+ noun / -ing"], items: [
  ["although", 0, "[although] + clause."], ["because", 0, "[because] + clause."], ["even though", 0, "[even though] + clause."], ["so that", 0, "[so that] + clause."], ["as soon as", 0, "[as soon as] + clause."], ["whereas", 0, "[whereas] + clause."],
  ["despite", 1, "[despite] + noun / -ing."], ["in spite of", 1, "[in spite of] + noun / -ing."], ["because of", 1, "[because of] + noun."], ["due to", 1, "[due to] + noun."], ["as well as", 1, "[as well as] + noun / -ing."], ["such as", 1, "[such as] + noun."]
] });
P({ id: "rev-test", lesson: "review", type: "mc", belt: 3, test: true, title: "Linking Words – Final test",
  instr: "20 questions, 5 points each: 100 points in all. The pass mark is 60 / 100 (6 / 10); the mark is the score divided by ten, rounded to the nearest half.", items: [
  ["I was hungry, ___ I made a sandwich.", ["so", "because", "but"], 0, "[so]."],
  ["I made a sandwich ___ I was hungry.", ["because", "so", "or"], 0, "[because]."],
  ["I don't like tea ___ coffee.", ["or", "and", "but"], 0, "Negative: [or]."],
  ["I'll text you as soon as I ___ at the station.", ["arrive", "will arrive", "arrived"], 0, "Present after as soon as."],
  ["Keep stirring the sauce ___ it gets thick.", ["until", "while", "since"], 0, "[until]."],
  ["We ate. ___, we went for a walk.", ["After that", "After", "Before"], 0, "[After that]."],
  ["___ it was cold, we swam.", ["Although", "Despite", "However"], 0, "[Although] + clause."],
  ["___ the cold, we swam.", ["Despite", "Although", "Even though"], 0, "[Despite] + noun."],
  ["It was cold. ___, we swam.", ["However", "Although", "Despite"], 0, "[However]."],
  ["In spite ___ the rain, the match started.", ["of", "the", "that"], 0, "[in spite of]."],
  ["The game was cancelled ___ the storm.", ["because of", "because", "so"], 0, "[because of]."],
  ["It was ___ a good film that I saw it twice.", ["such", "so", "very"], 0, "[such a]."],
  ["It was ___ hot that we couldn't sleep.", ["so", "such", "such a"], 0, "[so]."],
  ["I went to the bank ___ get some money.", ["to", "for", "for to"], 0, "[to]."],
  ["Write it down ___ you don't forget.", ["so that", "to", "for"], 0, "[so that]."],
  ["I ___ speak German.", ["also", "too", "either"], 0, "[also]."],
  ["I can't swim ___.", ["either", "too", "also"], 0, "[either]."],
  ["___ being fun, it's good exercise.", ["As well as", "Also", "Moreover"], 0, "[As well as] + -ing."],
  ["Sports ___ tennis and golf are popular.", ["such as", "for example", "in fact"], 0, "[such as]."],
  ["___, I think the benefits are greater.", ["In conclusion", "At the end", "Finally of all"], 0, "[In conclusion]."]
] });
