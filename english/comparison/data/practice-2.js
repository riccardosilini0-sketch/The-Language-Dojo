/* Comparatives and Superlatives — practice for equality, inferiority, adverbs, verbs and nouns, the least, modifiers, and the review.
   Formats (see english/basics/data/practice-1.js): mc, gap, correct, rewrite, order, translate, halves, text, sort.
   Contractions and full forms are accepted automatically. */

/* ---------- equality ---------- */
P({ id: "eq-gap", lesson: "equality", type: "gap", belt: 1, instr: "Complete the sentences with as … as and the word in brackets.", items: [
  ["Marco is 1.70 m and Luca is 1.70 m. Marco is ___ (tall) Luca.", [["as tall as"]], "Equal: [as tall as]."],
  ["My bag is ___ (heavy) yours: they're both 6 kg.", [["as heavy as"]], "[as heavy as]."],
  ["Is your sister ___ (old) you? – Yes, we're twins!", [["as old as"]], "[as old as]."],
  ["Today's test was ___ (easy) yesterday's.", [["as easy as"]], "Adjective in -y: no change after as: [as easy as]."],
  ["The new cinema is ___ (big) the old one.", [["as big as"]], "No double consonant after as: [as big as]."],
  ["Tea is ___ (good) coffee in the morning.", [["as good as"]], "Base form after as: [as good as]."],
  ["Come home ___ (soon) you can.", [["as soon as"]], "[as soon as] you can = appena puoi."],
  ["My grandad is ___ (fit) a young man.", [["as fit as"]], "[as fit as]."],
  ["The museum is ___ (interesting) the guidebook says.", [["as interesting as"]], "Long adjective, same pattern: [as interesting as]."],
  ["I run ___ (fast) my dog!", [["as fast as"]], "Adverb: [as fast as]."]
] });
P({ id: "eq-mc", lesson: "equality", type: "mc", belt: 1, items: [
  ["Her dress is the same ___ mine!", ["as", "of", "than"], 0, "[the same as]."],
  ["My handwriting is similar ___ my brother's.", ["to", "as", "of"], 0, "[similar to]."],
  ["She's ___ tall as her mum.", ["as", "so", "more"], 0, "[as] tall as."],
  ["I've got as ___ books as you.", ["many", "much", "more"], 0, "Plural noun: [as many]."],
  ["He drinks as ___ water as an athlete.", ["much", "many", "more"], 0, "Uncountable noun: [as much]."],
  ["We're ___ age: we were both born in 2011.", ["the same", "as", "similar"], 0, "[the same] + noun."],
  ["She sings ___ an angel.", ["like", "as", "same"], 0, "Comparing with a noun: [like]."],
  ["Is Leeds as big ___ Manchester?", ["as", "than", "like"], 0, "As … [as]."],
  ["I study as much ___ my friends.", ["as", "than", "like"], 0, "Verb + [as much as]."],
  ["Your idea is ___ mine. Great minds think alike!", ["the same as", "the same than", "same as"], 0, "[the same as], with the."],
  ["My phone is the same ___ yours.", ["as", "of", "than"], 0, "[the same as]."],
  ["She's as clever ___ her sister.", ["as", "than", "like"], 0, "[as … as]."],
  ["Spanish is a bit ___ from Italian.", ["different", "same", "similar"], 0, "[different from]."],
  ["Your jacket is similar ___ mine.", ["to", "as", "than"], 0, "[similar to]."],
  ["Tom is ___ tall as his dad.", ["as", "so", "more"], 0, "Positive sentence: [as] … as (so … as only after not)."],
  ["My shoes are the same ___ yours.", ["as", "than", "like"], 0, "[the same as]."],
  ["Leo and Matteo are twins, but they aren't very similar ___ each other.", ["to", "as", "with"], 0, "[similar to]."]
] });
P({ id: "eq-errors", lesson: "equality", type: "correct", belt: 2, items: [
  ["He runs fast as his coach.", ["He runs as fast as his coach.", "He runs as fast as his coach does."], "Two [as]."],
  ["My car is as old than yours.", ["My car is as old as yours."], "As … [as]."],
  ["Our flat is the same of theirs.", ["Our flat is the same as theirs."], "[the same as]."],
  ["His accent is similar of yours.", ["His accent is similar to yours."], "[similar to]."],
  ["I've got as much friends as you.", ["I've got as many friends as you.", "I have as many friends as you."], "Plural noun: [as many]."],
  ["She has as many money as her brother.", ["She has as much money as her brother.", "She's got as much money as her brother."], "Uncountable noun: [as much]."],
  ["Paul is same age as me.", ["Paul is the same age as me.", "Paul's the same age as me."], "[the same] + noun + as."],
  ["He swims as a fish.", ["He swims like a fish."], "Comparing with a noun: [like]."],
  ["I don't study as more as you.", ["I don't study as much as you.", "I do not study as much as you."], "Verb + [as much as]."],
  ["Come as soon as possibly.", ["Come as soon as possible."], "Fixed expression: [as soon as possible]."],
  ["She's tall as her mother.", ["She's as tall as her mother.", "She is as tall as her mother."], "Two [as]."],
  ["He's as tall than me.", ["He's as tall as me.", "He is as tall as me."], "As … [as]."],
  ["My bike is the same of yours.", ["My bike is the same as yours."], "[the same as]."],
  ["Your shoes are similar of mine.", ["Your shoes are similar to mine."], "[similar to]."]
] });
P({ id: "eq-translate", lesson: "equality", type: "translate", belt: 2, items: [
  T("Mia sorella è alta come me.", "", ["My sister is as tall as me.", "My sister is as tall as I am.", "My sister is as tall as I."], "My sister is as tall as me.", "[as … as]."),
  T("La mia bici è uguale alla tua.", "", ["My bike is the same as yours.", "My bicycle is the same as yours."], "My bike is the same as yours.", "[the same as]."),
  T("Abbiamo la stessa età.", "", ["We're the same age.", "We are the same age."], "[the same] + noun."),
  T("Il tuo zaino è simile al mio.", "zaino = backpack", ["Your backpack is similar to mine.", "Your rucksack is similar to mine.", "Your bag is similar to mine."], "[similar to]."),
  T("Ho tanti libri quanti te.", "", ["I've got as many books as you.", "I have as many books as you.", "I've got as many books as you have.", "I have as many books as you do."], "[as many] + plural noun + as."),
  T("Lui mangia quanto suo fratello.", "", ["He eats as much as his brother.", "He eats as much as his brother does."], "Verb + [as much as]."),
  T("Vieni appena puoi.", "", ["Come as soon as you can."], "[as soon as] you can."),
  T("Lei balla come una professionista.", "", ["She dances like a professional."], "[like] + noun."),
  T("Sono alto come mio padre.", "", ["I'm as tall as my father.", "I'm as tall as my dad.", "I am as tall as my father.", "I am as tall as my dad."], "[as … as]."),
  T("Il mio telefono è uguale al tuo.", "", ["My phone is the same as yours.", "My mobile is the same as yours."], "[the same as]."),
  T("Il tedesco è diverso dall'inglese.", "", ["German is different from English.", "German is different to English."], "[different from]."),
  T("Mia sorella è intelligente come me.", "", ["My sister is as clever as me.", "My sister is as intelligent as me.", "My sister is as clever as I am.", "My sister is as intelligent as I am."], "[as … as].")
] });

/* ---------- superiority: one more battery ---------- */
P({ id: "cmp-sort", lesson: "comparatives", type: "sort", belt: 1, instr: "How do these adjectives form the comparative?", cats: ["+ -er / -r", "double consonant + -er", "y → -ier", "more + adjective", "irregular"], items: [
  ["cheap", 0, "cheap → [cheaper]."], ["nice", 0, "nice → [nicer]."], ["old", 0, "old → [older]."],
  ["hot", 1, "hot → [hotter]."], ["thin", 1, "thin → [thinner]."], ["wet", 1, "wet → [wetter]."],
  ["busy", 2, "busy → [busier]."], ["funny", 2, "funny → [funnier]."], ["early", 2, "early → [earlier]."],
  ["famous", 3, "famous → [more famous]."], ["modern", 3, "modern → [more modern]."], ["dangerous", 3, "dangerous → [more dangerous]."],
  ["good", 4, "good → [better]."], ["bad", 4, "bad → [worse]."], ["far", 4, "far → [further / farther]."]
] });

/* ---------- inferiority ---------- */
P({ id: "inf-gap", lesson: "inferiority", type: "gap", belt: 2, instr: "Complete the sentences with less, fewer or not as … as.", items: [
  ["I have ___ free time than last year.", [["less"]], "Uncountable: [less] time."],
  ["There are ___ students in my class this year.", [["fewer"]], "Plural noun: [fewer] students."],
  ["This sofa is ___ comfortable than the old one.", [["less"]], "Long adjective: [less] comfortable."],
  ["The bus ___ fast as the train. (not)", [["isn't as", "is not as"]], "[isn't as] fast as."],
  ["I made ___ mistakes than in the last test.", [["fewer"]], "Plural noun: [fewer] mistakes."],
  ["You should eat ___ sugar.", [["less"]], "Uncountable: [less] sugar."],
  ["Brescia ___ big as Milan. (not)", [["isn't as", "is not as", "isn't so", "is not so"]], "Short adjective: [isn't as] big as."],
  ["Hiking is ___ dangerous than climbing.", [["less"]], "Long adjective: [less] dangerous."],
  ["My new phone was ___ expensive than I expected.", [["less"]], "[less] expensive."],
  ["We've had ___ rainy days this month.", [["fewer"]], "Plural noun: [fewer] days."]
] });
P({ id: "inf-mc", lesson: "inferiority", type: "mc", belt: 2, items: [
  ["This phone is ___ expensive than that one.", ["less", "fewer", "least"], 0, "[less] + long adjective."],
  ["There were ___ people than yesterday.", ["fewer", "less", "least"], 0, "Plural noun: [fewer]."],
  ["Today isn't ___ cold as yesterday.", ["as", "less", "so much"], 0, "[not as … as]."],
  ["I spend less money ___ my brother.", ["than", "as", "of"], 0, "less … [than]."],
  ["My room is ___ than yours.", ["smaller", "more small", "less bigger"], 0, "Short adjective: use the opposite: [smaller]."],
  ["I don't read ___ my sister.", ["as much as", "less than", "as many as"], 0, "Verb: [not … as much as]."],
  ["We have ___ homework this week.", ["less", "fewer", "few"], 0, "Uncountable: [less] homework."],
  ["The film wasn't as good ___ the book.", ["as", "than", "like"], 0, "Not as … [as]."],
  ["She works ___ than she used to.", ["less", "fewer", "lesser"], 0, "Verb + [less]."],
  ["This test was ___ than the last one.", ["less difficult", "less more difficult", "less difficulter"], 0, "[less] + base adjective."],
  ["This hotel is ___ expensive than the other one.", ["less", "fewer", "as"], 0, "[less] + adjective + than."],
  ["The film wasn't ___ good as the book.", ["as", "more", "than"], 0, "[not as … as]."],
  ["The bus isn't ___ fast as the train.", ["as", "than", "more"], 0, "[not as … as]."],
  ["This hotel is less ___ than the one by the sea.", ["expensive", "expensiver", "more expensive"], 0, "[less] + the base adjective."],
  ["Matteo isn't as ___ as Leo: he never does any sport.", ["active", "more active", "most active"], 0, "[not as] + base adjective + [as]."]
] });
P({ id: "inf-errors", lesson: "inferiority", type: "correct", belt: 2, items: [
  ["This bag is less heavier than that one.", ["This bag is less heavy than that one.", "This bag is lighter than that one."], "[less] + base adjective, never a comparative."],
  ["There were less people than last year.", ["There were fewer people than last year."], "Plural noun: [fewer]."],
  ["I have fewer time than you.", ["I have less time than you.", "I've got less time than you."], "Uncountable: [less]."],
  ["The bus isn't as fast than the train.", ["The bus isn't as fast as the train.", "The bus is not as fast as the train."], "Not as … [as]."],
  ["I less study than my brother.", ["I study less than my brother."], "[less] after the verb."],
  ["This hotel is less expensive of that one.", ["This hotel is less expensive than that one."], "less … [than]."],
  ["My house is less big than yours.", ["My house isn't as big as yours.", "My house is smaller than yours.", "My house is not as big as yours."], "Short adjective: [not as big as] or [smaller]."],
  ["We had fewer rain this summer.", ["We had less rain this summer."], "Uncountable: [less] rain."],
  ["He doesn't work as much than me.", ["He doesn't work as much as me.", "He does not work as much as me.", "He doesn't work as much as I do."], "As much [as]."],
  ["Today is not so hot that yesterday.", ["Today is not so hot as yesterday.", "Today is not as hot as yesterday.", "Today isn't as hot as yesterday."], "Not as / so … [as]."],
  ["This test isn't as easy like the last one.", ["This test isn't as easy as the last one."], "As … [as]."],
  ["This phone is less cheaper than that one.", ["This phone is less expensive than that one.", "This phone is cheaper than that one."], "Less + base adjective, or just the comparative."]
] });
P({ id: "inf-rewrite", lesson: "inferiority", type: "rewrite", belt: 3, instr: "Rewrite each sentence so that it means the same. Use the word in capitals.", items: [
  ["The train is faster than the bus. (AS)", ["The bus isn't as fast as the train.", "The bus is not as fast as the train."], "[not as fast as]."],
  ["This chair is more comfortable than that one. (LESS)", ["That chair is less comfortable than this one.", "That one is less comfortable than this one."], "[less comfortable than]."],
  ["My brother has more friends than me. (FEWER)", ["I have fewer friends than my brother.", "I've got fewer friends than my brother."], "Plural: [fewer]."],
  ["You have more free time than me. (LESS)", ["I have less free time than you.", "I've got less free time than you."], "Uncountable: [less]."],
  ["Maths is more difficult than English for me. (AS)", ["English isn't as difficult as maths for me.", "For me English isn't as difficult as maths.", "English is not as difficult as maths for me."], "[not as difficult as]."],
  ["She works more than her husband. (AS MUCH)", ["Her husband doesn't work as much as her.", "Her husband doesn't work as much as she does.", "Her husband does not work as much as her."], "[not … as much as]."],
  ["Milan is bigger than Brescia. (AS)", ["Brescia isn't as big as Milan.", "Brescia is not as big as Milan."], "[not as big as]."],
  ["This shop is cheaper than that one. (LESS)", ["This shop is less expensive than that one.", "That shop is less cheap than this one."], "This shop costs less: [less expensive]."]
] });

/* ---------- adverbs ---------- */
P({ id: "adv-gap", lesson: "adverbs", type: "gap", belt: 2, instr: "Complete the sentences with the comparative form of the adverbs in brackets.", items: [
  ["Can you drive ___ (slowly), please? I feel sick.", [["more slowly"]], "-ly adverb: [more slowly]."],
  ["My sister runs ___ (fast) than me.", [["faster"]], "[faster]."],
  ["You need to study ___ (hard) if you want to pass.", [["harder"]], "[harder]."],
  ["I sing ___ (badly) than my brother.", [["worse"]], "badly → [worse]."],
  ["She speaks English ___ (well) than her friends.", [["better"]], "well → [better]."],
  ["Could we start ___ (early) tomorrow?", [["earlier"]], "early → [earlier]."],
  ["Please drive ___ (carefully) – the road is wet.", [["more carefully"]], "[more carefully]."],
  ["He answered ___ (quickly) than anybody else.", [["more quickly", "quicker"]], "[more quickly] (quicker is informal)."],
  ["We go to the cinema ___ (often) than before.", [["more often", "less often"]], "[more often]."],
  ["The bus arrived ten minutes ___ (late) than usual.", [["later"]], "late → [later]."]
] });
P({ id: "adv-mc", lesson: "adverbs", type: "mc", belt: 2, items: [
  ["She plays the piano ___ than me.", ["better", "more well", "gooder"], 0, "well → [better]."],
  ["Can you talk ___, please? I can't hear you.", ["more loudly", "loudlier", "most loudly"], 0, "[more loudly]."],
  ["Who works ___ in your family?", ["the hardest", "the most hard", "the most hardly"], 0, "[the hardest]."],
  ["I can't swim as ___ as you.", ["well", "good", "better"], 0, "Adverb: as [well] as."],
  ["My grandma walks ___ than she used to.", ["more slowly", "slowlier", "more slow"], 0, "[more slowly]."],
  ["He did ___ in the test than he expected.", ["worse", "badder", "worst"], 0, "badly → [worse]."],
  ["The train left ___ than we thought.", ["earlier", "more early", "earliest"], 0, "[earlier]."],
  ["She's a better singer – she sings ___.", ["better", "more good", "best"], 0, "Adverb comparative of well: [better]."],
  ["We should meet ___ often.", ["more", "much", "very"], 0, "[more] often."],
  ["He works ___ than me, but he earns less!", ["harder", "more hardly", "hardlier"], 0, "hard → [harder]. Hardly = quasi per niente."],
  ["He works ___ than me.", ["harder", "more hard", "more hardly"], 0, "hard is also the adverb: [harder] (hardly means almost not)."]
] });
P({ id: "adv-errors", lesson: "adverbs", type: "correct", belt: 2, items: [
  ["Can you speak more slow?", ["Can you speak more slowly?"], "Adverb: [more slowly]."],
  ["She runs more fast than me.", ["She runs faster than me.", "She runs faster than I do."], "[faster]."],
  ["He plays tennis more well than me.", ["He plays tennis better than me.", "He plays tennis better than I do."], "[better]."],
  ["I arrived more early than you.", ["I arrived earlier than you.", "I arrived earlier than you did."], "[earlier]."],
  ["She drives more careful than her husband.", ["She drives more carefully than her husband.", "She drives more carefully than her husband does."], "Adverb: [more carefully]."],
  ["He works more hardly than me.", ["He works harder than me.", "He works harder than I do."], "[harder]."],
  ["I did more bad than last time.", ["I did worse than last time.", "I did more badly than last time."], "badly → [worse]."],
  ["She speaks English better as me.", ["She speaks English better than me.", "She speaks English better than I do."], "Comparative + [than]."]
] });
P({ id: "adv-translate", lesson: "adverbs", type: "translate", belt: 3, items: [
  T("Puoi parlare più lentamente?", "", ["Can you speak more slowly?", "Could you speak more slowly?", "Can you talk more slowly?", "Could you talk more slowly?"], "[more slowly]."),
  T("Mio fratello corre più veloce di me.", "", ["My brother runs faster than me.", "My brother runs faster than I do."], "[faster than]."),
  T("Lei parla inglese meglio di me.", "", ["She speaks English better than me.", "She speaks English better than I do."], "well → [better]."),
  T("Non so cucinare bene come te.", "", ["I can't cook as well as you.", "I can't cook as well as you can.", "I cannot cook as well as you."], "[as well as]."),
  T("Domani dobbiamo partire prima.", "", ["We have to leave earlier tomorrow.", "We must leave earlier tomorrow.", "Tomorrow we have to leave earlier.", "We need to leave earlier tomorrow."], "[earlier]."),
  T("Adesso ci vediamo meno spesso.", "", ["We see each other less often now.", "Now we see each other less often.", "We see each other less now."], "[less often]."),
  T("Guida con più attenzione!", "", ["Drive more carefully!"], "[more carefully]."),
  T("Ho fatto peggio nella seconda verifica.", "", ["I did worse in the second test.", "I did worse on the second test."], "badly → [worse].")
] });

/* ---------- verbs and nouns ---------- */
P({ id: "vn-gap", lesson: "verbs-nouns", type: "gap", belt: 2, instr: "Complete the sentences with more, less, fewer, as much or as many.", items: [
  ["I sleep ___ than my brother: he goes to bed at 9 and I go to bed at 11.", [["less"]], "Verb + [less]."],
  ["There are ___ cars in the centre now, because it's a pedestrian zone.", [["fewer"]], "Plural noun: [fewer]."],
  ["She has ___ friends as her sister: about ten each.", [["as many"]], "Plural noun, equal: [as many]."],
  ["I don't earn ___ as my dad.", [["as much"]], "Verb, equal: [as much] as."],
  ["We need ___ chairs: ten people are coming and we've only got six!", [["more"]], "[more] chairs."],
  ["You should drink ___ coffee and ___ water.", [["less"], ["more"]], "[less] coffee, [more] water."],
  ["He made ___ mistakes than last time, so his mark was better.", [["fewer"]], "Plural noun: [fewer]."],
  ["I like summer ___ than winter.", [["more"]], "Verb + object + [more than]."],
  ["Is there ___ traffic in Rome as in Milan?", [["as much"]], "Uncountable, equal: [as much]."],
  ["My new school has ___ students than my old one: 1,200 instead of 800.", [["more"]], "[more] students."]
] });
P({ id: "vn-mc", lesson: "verbs-nouns", type: "mc", belt: 2, items: [
  ["I like football ___ tennis.", ["more than", "more of", "most than"], 0, "Verb + object + [more than]."],
  ["She has ___ money than her friends.", ["more", "much", "many"], 0, "[more] money."],
  ["We had ___ problems this time.", ["fewer", "less", "least"], 0, "Plural: [fewer]."],
  ["He doesn't study ___ his brother.", ["as much as", "as many as", "more than"], 0, "Verb, equal: [as much as]."],
  ["There isn't ___ snow as last winter.", ["as much", "as many", "less"], 0, "Uncountable: [as much]."],
  ["I like this song ___ than the other one.", ["much more", "more much", "much"], 0, "Verb + object + [much more]."],
  ["They've got ___ children as we have.", ["as many", "as much", "more"], 0, "Plural: [as many]."],
  ["You should spend ___ time on your phone.", ["less", "fewer", "least"], 0, "Uncountable: [less] time."],
  ["Who reads ___, you or your sister?", ["more", "most", "much"], 0, "Two people: [more]."],
  ["Prices are high: we buy ___ things than before.", ["fewer", "less", "lesser"], 0, "Plural: [fewer] things."],
  ["She reads as ___ books as me.", ["many", "much", "more"], 0, "Countable plural: [as many] … as."],
  ["I have ___ homework than you.", ["more", "much", "most"], 0, "[more] + noun + than."],
  ["I have ___ lessons on Friday than on Monday.", ["fewer", "less", "least"], 0, "Countable plural: [fewer] lessons."],
  ["Matteo reads more books ___ anyone I know.", ["than", "as", "of"], 0, "[more] + noun + [than]."],
  ["Leo reads ___ books than anyone I know – maybe one a year!", ["fewer", "less", "least"], 0, "Countable plural: [fewer] books (less is common in speech, but fewer is correct)."]
] });
P({ id: "vn-order", lesson: "verbs-nouns", type: "order", belt: 2, items: [
  ["more / I / pasta / pizza / like / than", ["I like pizza more than pasta.", "I like pasta more than pizza."], "Verb + object + [more than]."],
  ["as / study / I / as / much / you / don't", ["I don't study as much as you."], "[not … as much as]."],
  ["mistakes / made / fewer / I / this time", ["I made fewer mistakes this time.", "This time I made fewer mistakes."], "[fewer] + plural noun."],
  ["than / works / he / less / used to / he", ["He works less than he used to."], "Verb + [less than]."],
  ["many / as / she / books / me / has / as", ["She has as many books as me."], "[as many] + noun + as."],
  ["more / need / we / time", ["We need more time."], "[more] + noun."],
  ["than / more / students / there / last year / are", ["There are more students than last year."], "[more] + noun + than."],
  ["as / money / much / as / you / I / haven't got", ["I haven't got as much money as you."], "[as much] + uncountable noun + as."]
] });
P({ id: "vn-errors", lesson: "verbs-nouns", type: "correct", belt: 3, items: [
  ["I more like football than tennis.", ["I like football more than tennis."], "[more] after the verb and the object."],
  ["He studies more of me.", ["He studies more than me.", "He studies more than I do."], "[more than]."],
  ["I have more money of you.", ["I have more money than you.", "I've got more money than you."], "[than]."],
  ["She has as much friends as me.", ["She has as many friends as me.", "She has as many friends as I do."], "Plural: [as many]."],
  ["We had less problems this time.", ["We had fewer problems this time."], "Plural: [fewer]."],
  ["I like much more this song.", ["I like this song much more.", "I like this song a lot more."], "Verb + object + [much more]."],
  ["There is more traffics than yesterday.", ["There is more traffic than yesterday.", "There's more traffic than yesterday."], "Traffic is uncountable: no -s."],
  ["He eats as much than his dad.", ["He eats as much as his dad.", "He eats as much as his dad does."], "As much [as]."]
] });
P({ id: "vn-text", lesson: "verbs-nouns", type: "text", belt: 3, title: "Then and now", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "Then and now"],
    ["", "My grandma often tells me about her life when she was fifteen. Families had {1} money than today, so she had {2} clothes than me – just two dresses for school! She didn't watch TV {3} much as we do, because her family didn't have one."],
    ["", "But in some ways her life was richer. She spent {4} time outside than I do, and she had as {5} friends in the village as I have at school. Children worked {6} at home – she cooked and cleaned every day – but they also played more."],
    ["", "Today I have {7} free time than she had, but I spend most of it on my phone. Maybe I should copy her a little: {8} screens, more walks!"]
  ],
  gaps: [
    [["less"], "Uncountable: [less] money."],
    [["fewer"], "Plural: [fewer] clothes."],
    [["as", "so"], "[as] much as."],
    [["more"], "[more] time … than."],
    [["many"], "Plural: as [many] friends as."],
    [["more", "harder"], "Verb + [more]."],
    [["more"], "[more] free time than."],
    [["fewer", "less"], "Plural: [fewer] screens (less is informal)."]
  ] });

/* ---------- superlatives: the least, one of the ---------- */
P({ id: "sup-least", lesson: "superlatives", type: "gap", belt: 3, instr: "Complete the sentences with the least, one of the or a superlative form.", items: [
  ["This is ___ (expensive) restaurant in town: a pizza costs only five euros! (lowest degree)", [["the least expensive"]], "[the least] + adjective."],
  ["Rome is ___ (old) cities in Europe. (one of)", [["one of the oldest"]], "[one of the] + superlative + plural noun."],
  ["For me, geography is ___ (interesting) subject of all. (lowest degree)", [["the least interesting"]], "[the least interesting]."],
  ["She's ___ (good) players in the team. (one of)", [["one of the best"]], "[one of the best] + plural."],
  ["It was ___ (bad) day of my life.", [["the worst"]], "[the worst]."],
  ["That's ___ (funny) joke I've ever heard.", [["the funniest"]], "[the funniest] + I've ever heard."],
  ["Walking is ___ (dangerous) way to travel. (lowest degree)", [["the least dangerous"]], "[the least dangerous]."],
  ["Venice is ___ (beautiful) cities in the world. (one of)", [["one of the most beautiful"]], "[one of the most] + adjective + plural noun."]
] });

/* ---------- modifiers ---------- */
P({ id: "mod-gap", lesson: "modifiers", type: "gap", belt: 3, instr: "Complete the sentences. Use the words in brackets.", items: [
  ["It's ___ (much / cold) today than yesterday.", [["much colder"]], "[much] + comparative."],
  ["The days are getting ___ (long / and / long).", [["longer and longer"]], "Comparative [and] comparative."],
  ["The ___ (soon) we leave, the ___ (good).", [["sooner"], ["better"]], "[The sooner, the better]."],
  ["Your new flat is ___ (a bit / big) than the old one.", [["a bit bigger"]], "Small difference: [a bit bigger]."],
  ["The second test was ___ (even / difficult) than the first.", [["even more difficult"]], "[even more difficult]."],
  ["Phones are getting ___ (expensive / and / expensive).", [["more and more expensive"]], "Long adjective: [more and more expensive]."],
  ["The ___ (much) you practise, the ___ (good) you get.", [["more"], ["better"]], "[The more …, the better …]."],
  ["She's ___ (by far / good) player in the team.", [["by far the best"]], "[by far the best]."],
  ["This hotel is ___ (far / comfortable) than the other one.", [["far more comfortable"]], "[far] + comparative."],
  ["It's ___ (slightly / cheap) online.", [["slightly cheaper"]], "[slightly] + comparative."]
] });
P({ id: "mod-mc", lesson: "modifiers", type: "mc", belt: 3, items: [
  ["The test was ___ harder than I expected.", ["much", "very", "too"], 0, "[much] + comparative."],
  ["The more I sleep, ___ I feel.", ["the more tired", "more tired", "the most tired"], 0, "[the more …, the more …]."],
  ["Prices are getting ___.", ["higher and higher", "more and more high", "highest and highest"], 0, "Short adjective: [higher and higher]."],
  ["She's ___ the best student in the class.", ["by far", "much", "very"], 0, "[by far] + superlative."],
  ["Could you walk ___ more slowly? I can't keep up.", ["a bit", "very", "too"], 0, "Small difference: [a bit]."],
  ["The film was good, but the book was ___ better.", ["even", "very", "more"], 0, "[even] better = ancora meglio."],
  ["The sooner you start, ___.", ["the better", "the best", "better"], 0, "[the better]."],
  ["English is ___ important for finding a job.", ["more and more", "most and most", "much and much"], 0, "[more and more] + long adjective."],
  ["It's ___ colder today than yesterday.", ["much", "very", "more"], 0, "Before a comparative: [much]."],
  ["The more you read, ___ you learn.", ["the more", "more", "the most"], 0, "[the more …, the more …]."],
  ["Can you speak ___ more slowly, please?", ["a bit", "very", "too"], 0, "A small difference: [a bit] + comparative."],
  ["My new school is ___ bigger than my old one.", ["far", "very", "too"], 0, "A big difference: [far] + comparative."],
  ["The ___ I think about it, the more I like being in the middle!", ["more", "most", "much"], 0, "[The more …, the more …]."]
] });

/* ---------- review ---------- */