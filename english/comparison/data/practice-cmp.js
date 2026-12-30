/* Adjectives and Adverbs — practice for the comparison path (December 2026 rebuild).
   One grammatical objective per battery, in the order of the lessons; inside each lesson, by level and then by type.
   Formats: see english/basics/data/practice-1.js. Battery ids of earlier versions are kept, so saved results stay valid. */


/* ---------- Superiority with adjectives ---------- */
P({ id: "cmp-mc", lesson: "more-adj", type: "mc", belt: 1,
  items: [
    ["My sister is ___ than me.",["older","more old","oldest"],0,"One syllable: [older]."],
    ["This test is ___ than the last one.",["more difficult","difficulter","most difficult"],0,"Long adjective: [more difficult]."],
    ["Is London bigger ___ Paris?",["than","of","that"],0,"‘Più … di’ = [than]."],
    ["Your idea is ___ than mine.",["better","more good","gooder"],0,"good → [better]."],
    ["Dogs are ___ than cats, in my opinion.",["friendlier","more friendly than","friendliest"],0,"Friendly → [friendlier] (more friendly is also used, but not with a second than)."],
    ["The red dress is ___ than the blue one.",["cheaper","more cheap","cheapest"],0,"One syllable: [cheaper]."],
    ["My headache is ___ today.",["worse","badder","more bad"],0,"bad → [worse]."],
    ["Summer days are ___ than winter days.",["longer","more long","longest"],0,"One syllable: [longer]."],
    ["Tom is taller than ___.",["me","my","mine"],0,"After than in everyday English: object pronoun [me]."],
    ["This sofa is ___ than the old one.",["more comfortable","comfortabler","most comfortable"],0,"Long adjective: [more comfortable]."],
    ["Milan is ___ than Brescia.",["bigger","more big","biger"],0,"One syllable ending in vowel + consonant: double it, [bigger]."]
  ] });
P({ id: "cmp-sort", lesson: "more-adj", type: "sort", belt: 1, instr: "How do these adjectives form the comparative?", cats: ["+ -er / -r","double consonant + -er","y → -ier","more + adjective","irregular"],
  items: [
    ["cheap",0,"cheap → [cheaper]."],
    ["nice",0,"nice → [nicer]."],
    ["old",0,"old → [older]."],
    ["hot",1,"hot → [hotter]."],
    ["thin",1,"thin → [thinner]."],
    ["wet",1,"wet → [wetter]."],
    ["busy",2,"busy → [busier]."],
    ["funny",2,"funny → [funnier]."],
    ["early",2,"early → [earlier]."],
    ["famous",3,"famous → [more famous]."],
    ["modern",3,"modern → [more modern]."],
    ["dangerous",3,"dangerous → [more dangerous]."],
    ["good",4,"good → [better]."],
    ["bad",4,"bad → [worse]."],
    ["far",4,"far → [further / farther]."]
  ] });
P({ id: "cmp-form1", lesson: "more-adj", title: "-er or more? Adjectives on their own", type: "gap", belt: 1, instr: "Write the comparative of each adjective.",
  items: [
    ["tall → ___",[["taller"]],"One syllable: [+ -er]."],
    ["cheap → ___",[["cheaper"]],"One syllable: [+ -er]."],
    ["old → ___",[["older"]],"One syllable: [+ -er]."],
    ["young → ___",[["younger"]],"One syllable: [+ -er]."],
    ["interesting → ___",[["more interesting"]],"Three or more syllables: [more] + adjective."],
    ["small → ___",[["smaller"]],"One syllable: [+ -er]."],
    ["expensive → ___",[["more expensive"]],"Three or more syllables: [more] + adjective."],
    ["long → ___",[["longer"]],"One syllable: [+ -er]."],
    ["famous → ___",[["more famous"]],"Two syllables, not ending in -y: [more] + adjective."],
    ["short → ___",[["shorter"]],"One syllable: [+ -er]."],
    ["beautiful → ___",[["more beautiful"]],"Three or more syllables: [more] + adjective."],
    ["fast → ___",[["faster"]],"One syllable: [+ -er]."],
    ["dangerous → ___",[["more dangerous"]],"Three or more syllables: [more] + adjective."],
    ["slow → ___",[["slower"]],"One syllable: [+ -er]."],
    ["difficult → ___",[["more difficult"]],"Three or more syllables: [more] + adjective."],
    ["warm → ___",[["warmer"]],"One syllable: [+ -er]."]
  ] });
P({ id: "cmp-gap", lesson: "more-adj", type: "gap", belt: 1, instr: "Complete the sentences with the comparative of the adjective in brackets. Add than where it is needed.",
  items: [
    ["My brother is ___ (tall) me.",[["taller than"]],"One syllable: [-er] + than."],
    ["A plane is ___ (fast) a train.",[["faster than"]],"One syllable: [faster than]."],
    ["Today is ___ (hot) yesterday.",[["hotter than"]],"One vowel + one consonant: [hotter]."],
    ["This exercise is ___ (easy) the last one.",[["easier than"]],"-y → [-ier]: easier."],
    ["Gold is ___ (expensive) silver.",[["more expensive than"]],"Long adjective: [more] expensive."],
    ["Your marks are ___ (good) mine.",[["better than"]],"good → [better]."],
    ["The weather in November is ___ (bad) in October.",[["worse than"]],"bad → [worse]."],
    ["Elephants are ___ (big) horses.",[["bigger than"]],"Double the g: [bigger]."],
    ["This film is ___ (interesting) the book.",[["more interesting than"]],"Long adjective: [more] interesting."],
    ["My new phone is ___ (thin) my old one.",[["thinner than"]],"Double the n: [thinner]."],
    ["Milan is ___ (far) from here than Verona.",[["further","farther"]],"far → [further / farther]."],
    ["My grandma is ___ (happy) now that she lives with us.",[["happier"]],"-y → [-ier]: happier."]
  ] });
P({ id: "more-adj-order", lesson: "more-adj", type: "order", belt: 1,
  items: [
    ["taller / is / my / than / brother / me",["My brother is taller than me."],"Adjective + -er + [than]."],
    ["more / is / expensive / this / one / than / that / one",["This one is more expensive than that one.","That one is more expensive than this one."],"Long adjective: [more] + adjective + than."],
    ["better / your / is / mine / than / idea",["Your idea is better than mine."],"good → [better]."],
    ["hotter / today / yesterday / than / is / it",["It is hotter today than yesterday.","Today it is hotter than yesterday."],"Double the consonant: [hotter]."],
    ["easier / than / is / English / German",["English is easier than German.","German is easier than English."],"y → [-ier]."],
    ["worse / the / is / traffic / than / yesterday",["The traffic is worse than yesterday."],"bad → [worse]."],
    ["older / she / than / two / years / is / me",["She is two years older than me."],"The difference goes before the comparative: [two years older]."],
    ["more / comfortable / than / are / trains / buses",["Trains are more comfortable than buses.","Buses are more comfortable than trains."],"[more comfortable than]."]
  ] });
P({ id: "cmp-errors", lesson: "more-adj", type: "correct", belt: 1,
  items: [
    ["My sister is more tall than me.",["My sister is taller than me.","My sister is taller than I am."],"Short adjective: [taller]."],
    ["This book is more better than that one.",["This book is better than that one."],"Better is already comparative."],
    ["Milan is bigger of Brescia.",["Milan is bigger than Brescia."],"‘di’ = [than]."],
    ["It's more cheap in this shop.",["It's cheaper in this shop.","It is cheaper in this shop."],"One syllable: [cheaper]."],
    ["The weather is badder today.",["The weather is worse today."],"bad → [worse]."],
    ["This film is interestinger than that one.",["This film is more interesting than that one."],"Long adjective: [more interesting]."],
    ["My bag is biger than yours.",["My bag is bigger than yours."],"Double the consonant: [bigger]."],
    ["English is more easy than German.",["English is easier than German."],"-y → [-ier]."],
    ["She's more young than her husband.",["She's younger than her husband.","She is younger than her husband."],"One syllable: [younger]."],
    ["This exercise is difficulter than the first.",["This exercise is more difficult than the first.","This exercise is more difficult than the first one."],"Long adjective: [more difficult]."]
  ] });
P({ id: "cmp-translate", lesson: "more-adj", type: "translate", belt: 1,
  items: [
    ["Roma è più grande di Milano.","",["Rome is bigger than Milan.","Rome is larger than Milan."],"Rome is bigger than Milan.","One syllable, double the consonant: [bigger than]."],
    ["Mia sorella è più alta di me.","",["My sister is taller than me.","My sister is taller than I am."],"My sister is taller than me.","[taller than]."],
    ["Questo esercizio è più difficile.","",["This exercise is more difficult.","This exercise is harder."],"This exercise is more difficult.","Long adjective: [more difficult]."],
    ["Oggi mi sento meglio.","",["I feel better today.","Today I feel better."],"I feel better today.","Irregular: good / well → [better]."],
    ["Il tempo è peggio di ieri.","",["The weather is worse than yesterday.","The weather is worse than it was yesterday."],"The weather is worse than yesterday.","Irregular: bad → [worse]."],
    ["Il tuo telefono è più caro del mio.","",["Your phone is more expensive than mine."],"Your phone is more expensive than mine.","Long adjective: [more expensive than]."],
    ["Sei più felice adesso?","",["Are you happier now?"],"Are you happier now?","Consonant + y → -ier: [happier]."],
    ["Il treno è più comodo dell'aereo.","",["The train is more comfortable than the plane.","Trains are more comfortable than planes."],"The train is more comfortable than the plane.","[more comfortable than]."],
    ["La mia casa è più lontana della tua.","",["My house is further than yours.","My house is farther than yours.","My house is further away than yours.","My house is farther away than yours."],"My house is further than yours.","Irregular: far → [further / farther]."],
    ["Gli esami sono più facili quest'anno.","",["The exams are easier this year.","Exams are easier this year."],"The exams are easier this year.","[easier]."]
  ] });
P({ id: "cmp-ermore", lesson: "more-adj", title: "-er or more? Sort the adjectives", type: "sort", belt: 2, instr: "Do these adjectives form the comparative with -er or with more?", cats: ["-er / -ier","more + adjective"],
  items: [
    ["quick",0,"One syllable: [quicker]."],
    ["careful",1,"Two syllables, not in -y: [more careful]."],
    ["busy",0,"Two syllables in -y: [busier]."],
    ["boring",1,"Two syllables, not in -y: [more boring]."],
    ["cold",0,"One syllable: [colder]."],
    ["modern",1,"Two syllables, not in -y: [more modern]."],
    ["pretty",0,"Two syllables in -y: [prettier]."],
    ["tired",1,"Adjective in -ed: [more tired]."],
    ["rich",0,"One syllable: [richer]."],
    ["honest",1,"Two syllables, not in -y: [more honest]."],
    ["dark",0,"One syllable: [darker]."],
    ["useful",1,"Two syllables, not in -y: [more useful]."],
    ["lazy",0,"Two syllables in -y: [lazier]."],
    ["crowded",1,"Adjective in -ed: [more crowded]."],
    ["clean",0,"One syllable: [cleaner]."],
    ["famous",1,"Two syllables, not in -y: [more famous]."]
  ] });
P({ id: "cmp-form2", lesson: "more-adj", title: "-er or more? Spelling changes", type: "gap", belt: 2, instr: "Write the comparative of each adjective. Watch the spelling.",
  items: [
    ["big → ___",[["bigger"]],"One vowel + one consonant: double it + [-er]."],
    ["nice → ___",[["nicer"]],"Ending in -e: [+ -r]."],
    ["easy → ___",[["easier"]],"Two syllables in -y: y → [-ier]."],
    ["comfortable → ___",[["more comfortable"]],"Three or more syllables: [more] + adjective."],
    ["hot → ___",[["hotter"]],"One vowel + one consonant: double it + [-er]."],
    ["happy → ___",[["happier"]],"Two syllables in -y: y → [-ier]."],
    ["safe → ___",[["safer"]],"Ending in -e: [+ -r]."],
    ["boring → ___",[["more boring"]],"Two syllables, not ending in -y: [more] + adjective."],
    ["thin → ___",[["thinner"]],"One vowel + one consonant: double it + [-er]."],
    ["busy → ___",[["busier"]],"Two syllables in -y: y → [-ier]."],
    ["wide → ___",[["wider"]],"Ending in -e: [+ -r]."],
    ["popular → ___",[["more popular"]],"Three or more syllables: [more] + adjective."],
    ["wet → ___",[["wetter"]],"One vowel + one consonant: double it + [-er]."],
    ["heavy → ___",[["heavier"]],"Two syllables in -y: y → [-ier]."],
    ["careful → ___",[["more careful"]],"Two syllables, not ending in -y: [more] + adjective."],
    ["sad → ___",[["sadder"]],"One vowel + one consonant: double it + [-er]."],
    ["funny → ___",[["funnier"]],"Two syllables in -y: y → [-ier]."],
    ["modern → ___",[["more modern"]],"Two syllables, not ending in -y: [more] + adjective."],
    ["dirty → ___",[["dirtier"]],"Two syllables in -y: y → [-ier]."]
  ] });
P({ id: "cmp-sent1", lesson: "more-adj", title: "-er or more? In sentences", type: "gap", belt: 2, instr: "Complete the sentences with the comparative of the adjective in brackets.",
  items: [
    ["A mountain bike is ___ (heavy) than a racing bike.",[["heavier"]],"Two syllables in -y: y → [-ier]."],
    ["Your shoes look ___ (comfortable) than mine.",[["more comfortable"]],"Three or more syllables: [more] + adjective."],
    ["Our new teacher is ___ (strict) than the old one.",[["stricter"]],"One syllable: [+ -er]."],
    ["Is Spanish ___ (difficult) than French?",[["more difficult"]],"Three or more syllables: [more] + adjective."],
    ["This summer was ___ (hot) than last summer.",[["hotter"]],"One vowel + one consonant: double it + [-er]."],
    ["The weather is usually ___ (sunny) in the south.",[["sunnier"]],"Two syllables in -y: y → [-ier]."],
    ["Tickets are ___ (cheap) online than at the station.",[["cheaper"]],"One syllable: [+ -er]."],
    ["This road is ___ (dangerous) at night than during the day.",[["more dangerous"]],"Three or more syllables: [more] + adjective."],
    ["The river is ___ (wide) here than near the bridge.",[["wider"]],"Ending in -e: [+ -r]."],
    ["The second half of the match was ___ (exciting) than the first.",[["more exciting"]],"Three or more syllables: [more] + adjective."],
    ["Your handwriting is ___ (tidy) than mine.",[["tidier"]],"Two syllables in -y: y → [-ier]."],
    ["Cats are ___ (independent) than dogs.",[["more independent"]],"Three or more syllables: [more] + adjective."],
    ["My grandparents' village is ___ (quiet) than the city centre.",[["quieter","more quiet"]],"Both forms are possible: [-er] or [more]."],
    ["Is your new flat ___ (big) than the old one?",[["bigger"]],"One vowel + one consonant: double it + [-er]."]
  ] });
P({ id: "cmp-check", lesson: "more-adj", type: "mc", belt: 2, title: "Comparative adjectives – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.",
  items: [
    ["Cars are ___ than bikes.",["more expensive","expensiver","the most expensive"],0,"Long adjective: [more expensive]."],
    ["My dad is ___ than my mum.",["thinner","thiner","more thin"],0,"Double the n: [thinner]."],
    ["This year's exams are ___ than last year's.",["easier","more easy","easyer"],0,"-y → [-ier]."],
    ["Is your house ___ from school than mine?",["further","more far","farest"],0,"far → [further]."],
    ["Rome is older ___ Milan.",["than","of","as"],0,"[than]."],
    ["The sea is ___ today than yesterday.",["warmer","more warm","warmest"],0,"One syllable: [warmer]."],
    ["Your room is ___ than mine.",["tidier","more tidy than","tidyer"],0,"-y → [-ier]."],
    ["My cold is ___ today. I'm going to stay at home.",["worse","badder","more bad"],0,"bad → [worse]."],
    ["Science is ___ than history for me.",["more interesting","interestinger","most interesting"],0,"Long adjective: [more interesting]."]
  ] });
P({ id: "rev-text2", lesson: "more-adj", type: "text", belt: 2, title: "Two very different brothers", instr: "Read the whole text first, then complete each gap with the comparative of the adjective in brackets, or with than.",
  parts: [
    ["","My brothers, Leo and Matteo, are twins, so they are the same age, but they are very different. Leo is two centimetres {1} (tall) than Matteo, and he's much {2} (sporty): he plays football, basketball and tennis."],
    ["","Matteo is {3} (quiet) and {4} (serious) than Leo. His marks at school are {5} (good) than his brother's, but his handwriting is {6} (bad)! Leo's room is always {7} (messy) {8} Matteo's. And me? I'm the youngest, so I'm {9} (short) than both of them – for now!"]
  ],
  gaps: [
    [["taller"],"One syllable: [taller]."],
    [["sportier","more sporty"],"Two syllables in -y: [sportier] (more sporty is also used)."],
    [["quieter","more quiet"],"[quieter] (more quiet is also possible)."],
    [["more serious"],"Long adjective: [more serious]."],
    [["better"],"Irregular: good → [better]."],
    [["worse"],"Irregular: bad → [worse]."],
    [["messier"],"Consonant + y → -ier: [messier]."],
    [["than"],"Comparative + [than]."],
    [["shorter"],"One syllable: [shorter]."]
  ] });
P({ id: "cmp-form3", lesson: "more-adj", title: "-er or more? Less common adjectives", type: "gap", belt: 3, instr: "Write the comparative of each adjective. Where both forms are possible, either is accepted.",
  items: [
    ["brave → ___",[["braver"]],"Ending in -e: [+ -r]."],
    ["tired → ___",[["more tired"]],"Adjectives in -ed take [more], even when they are short."],
    ["strict → ___",[["stricter"]],"One syllable: [+ -er]."],
    ["lucky → ___",[["luckier"]],"Two syllables in -y: y → [-ier]."],
    ["honest → ___",[["more honest"]],"Two syllables, not ending in -y: [more] + adjective."],
    ["quiet → ___",[["quieter","more quiet"]],"Both forms are possible: [-er] or [more]."],
    ["rude → ___",[["ruder"]],"Ending in -e: [+ -r]."],
    ["crowded → ___",[["more crowded"]],"Adjectives in -ed take [more], even when they are short."],
    ["fit → ___",[["fitter"]],"One vowel + one consonant: double it + [-er]."],
    ["useful → ___",[["more useful"]],"Two syllables, not ending in -y: [more] + adjective."],
    ["noisy → ___",[["noisier"]],"Two syllables in -y: y → [-ier]."],
    ["simple → ___",[["simpler","more simple"]],"Both forms are possible: [-er] or [more]."],
    ["bright → ___",[["brighter"]],"One syllable: [+ -er]."],
    ["bored → ___",[["more bored"]],"Adjectives in -ed take [more], even when they are short."],
    ["healthy → ___",[["healthier"]],"Two syllables in -y: y → [-ier]."],
    ["generous → ___",[["more generous"]],"Three or more syllables: [more] + adjective."],
    ["narrow → ___",[["narrower","more narrow"]],"Both forms are possible: [-er] or [more]."],
    ["fun → ___",[["more fun"]],"Fun is special: [more fun] (funner is very informal)."],
    ["clever → ___",[["cleverer","more clever"]],"Both forms are possible: [-er] or [more]."],
    ["polite → ___",[["more polite","politer"]],"Both forms are possible: [more polite] is more common."]
  ] });
P({ id: "cmp-sent2", lesson: "more-adj", title: "-er or more? In sentences (less common adjectives)", type: "gap", belt: 3, instr: "Complete the sentences with the comparative of the adjective in brackets. Where both forms are possible, either is accepted.",
  items: [
    ["The train was ___ (crowded) than usual this morning.",[["more crowded"]],"Adjectives in -ed take [more], even when they are short."],
    ["I'm ___ (tired) today than yesterday – I only slept five hours.",[["more tired"]],"Adjectives in -ed take [more], even when they are short."],
    ["Cycling to school is ___ (healthy) than going by car.",[["healthier"]],"Two syllables in -y: y → [-ier]."],
    ["Life in the country is ___ (peaceful) than life in the city.",[["more peaceful"]],"Three or more syllables: [more] + adjective."],
    ["Online shopping is ___ (convenient) than going to the shops.",[["more convenient"]],"Three or more syllables: [more] + adjective."],
    ["My brother is ___ (lucky) than me: he always wins!",[["luckier"]],"Two syllables in -y: y → [-ier]."],
    ["The new rules are ___ (simple) than the old ones.",[["simpler","more simple"]],"Both forms are possible: [-er] or [more]."],
    ["She's ___ (polite) than her brother.",[["more polite","politer"]],"Both forms are possible: [more polite] is more common."],
    ["The film was ___ (fun) than I expected.",[["more fun"]],"Fun is special: [more fun]."],
    ["The path gets ___ (narrow) near the top of the hill.",[["narrower","more narrow"]],"Both forms are possible: [-er] or [more]."],
    ["This exam is ___ (demanding) than the last one.",[["more demanding"]],"Three or more syllables: [more] + adjective."],
    ["My new flatmate is ___ (organised) than my old one.",[["more organised","more organized"]],"Adjective in -ed: [more organised]."]
  ] });

/* ---------- Superiority with adverbs ---------- */
P({ id: "adv-mc", lesson: "more-adv", type: "mc", belt: 2,
  items: [
    ["She plays the piano ___ than me.",["better","more well","gooder"],0,"well → [better]."],
    ["Can you talk ___, please? I can't hear you.",["more loudly","loudlier","most loudly"],0,"[more loudly]."],
    ["My grandma walks ___ than she used to.",["more slowly","slowlier","more slow"],0,"[more slowly]."],
    ["He did ___ in the test than he expected.",["worse","badder","worst"],0,"badly → [worse]."],
    ["The train left ___ than we thought.",["earlier","more early","earliest"],0,"[earlier]."],
    ["She's a better singer – she sings ___.",["better","more good","best"],0,"Adverb comparative of well: [better]."],
    ["We should meet ___ often than we do.",["more","much","very"],0,"[more] often."],
    ["He works ___ than me, but he earns less!",["harder","more hardly","hardlier"],0,"hard → [harder]. Hardly = quasi per niente."],
    ["My dad drives ___ than my mum: he always goes over the speed limit.",["faster","more fast","fastest"],0,"Same form as the adjective: [faster]."],
    ["She speaks English ___ than me.",["better","more good","more well"],0,"Well (adverb) → [better]."]
  ] });
P({ id: "adv-gap", lesson: "more-adv", type: "gap", belt: 2, instr: "Complete the sentences with the comparative form of the adverbs in brackets.",
  items: [
    ["Can you drive ___ (slowly), please? I feel sick.",[["more slowly"]],"-ly adverb: [more slowly]."],
    ["My sister runs ___ (fast) than me.",[["faster"]],"[faster]."],
    ["You need to study ___ (hard) if you want to pass.",[["harder"]],"[harder]."],
    ["I sing ___ (badly) than my brother.",[["worse"]],"badly → [worse]."],
    ["She speaks English ___ (well) than her friends.",[["better"]],"well → [better]."],
    ["Could we start ___ (early) tomorrow?",[["earlier"]],"early → [earlier]."],
    ["Please drive ___ (carefully) – the road is wet.",[["more carefully"]],"[more carefully]."],
    ["He answered ___ (quickly) than anybody else.",[["more quickly","quicker"]],"[more quickly] (quicker is informal)."],
    ["We go to the cinema ___ (often) than before.",[["more often","less often"]],"[more often]."],
    ["The bus arrived ten minutes ___ (late) than usual.",[["later"]],"late → [later]."]
  ] });
P({ id: "adv-errors", lesson: "more-adv", type: "correct", belt: 2,
  items: [
    ["Can you speak more slow?",["Can you speak more slowly?"],"Adverb: [more slowly]."],
    ["She runs more fast than me.",["She runs faster than me.","She runs faster than I do."],"[faster]."],
    ["He plays tennis more well than me.",["He plays tennis better than me.","He plays tennis better than I do."],"[better]."],
    ["I arrived more early than you.",["I arrived earlier than you.","I arrived earlier than you did."],"[earlier]."],
    ["She drives more careful than her husband.",["She drives more carefully than her husband.","She drives more carefully than her husband does."],"Adverb: [more carefully]."],
    ["He works more hardly than me.",["He works harder than me.","He works harder than I do."],"[harder]."],
    ["I did more bad than last time.",["I did worse than last time.","I did more badly than last time."],"badly → [worse]."],
    ["She speaks English better as me.",["She speaks English better than me.","She speaks English better than I do."],"Comparative + [than]."]
  ] });
P({ id: "adv-order", lesson: "more-adv", type: "order", belt: 3,
  items: [
    ["faster / runs / than / me / she",["She runs faster than me."],"Adverb comparative: [faster than]."],
    ["more / carefully / drive / please",["Please drive more carefully.","Drive more carefully, please."],"Long adverb: [more carefully]."],
    ["better / he / English / speaks / than / I / do",["He speaks English better than I do."],"well → [better]; the object before the adverb."],
    ["earlier / we / got / up / than / usual",["We got up earlier than usual."],"early → [earlier]."],
    ["more / slowly / you / speak / could",["Could you speak more slowly?"],"[more slowly]."],
    ["worse / I / did / than / last / time",["I did worse than last time."],"badly → [worse]."],
    ["harder / try / you / must",["You must try harder.","Must you try harder?"],"hard → [harder]."]
  ] });
P({ id: "adv-translate", lesson: "more-adv", type: "translate", belt: 3,
  items: [
    ["Puoi parlare più lentamente?","",["Can you speak more slowly?","Could you speak more slowly?","Can you talk more slowly?","Could you talk more slowly?"],"Can you speak more slowly?","[more slowly]."],
    ["Mio fratello corre più veloce di me.","",["My brother runs faster than me.","My brother runs faster than I do."],"My brother runs faster than me.","[faster than]."],
    ["Lei parla inglese meglio di me.","",["She speaks English better than me.","She speaks English better than I do."],"She speaks English better than me.","well → [better]."],
    ["Domani dobbiamo partire prima.","",["We have to leave earlier tomorrow.","We must leave earlier tomorrow.","Tomorrow we have to leave earlier.","We need to leave earlier tomorrow."],"We have to leave earlier tomorrow.","[earlier]."],
    ["Guida con più attenzione!","",["Drive more carefully!"],"Drive more carefully!","[more carefully]."],
    ["Ho fatto peggio nella seconda verifica.","",["I did worse in the second test.","I did worse on the second test."],"I did worse in the second test.","badly → [worse]."]
  ] });

/* ---------- Superiority with nouns and verbs ---------- */
P({ id: "vn-mc", lesson: "more-nv", type: "mc", belt: 2,
  items: [
    ["I like football ___ tennis.",["more than","more of","most than"],0,"Verb + object + [more than]."],
    ["She has ___ money than her friends.",["more","much","many"],0,"[more] money."],
    ["Who reads ___, you or your sister?",["more","most","much"],0,"Two people: [more]."],
    ["I have ___ homework than you.",["more","much","most"],0,"[more] + noun + than."],
    ["Matteo reads more books ___ anyone I know.",["than","as","of"],0,"[more] + noun + [than]."]
  ] });
P({ id: "vn-gap", lesson: "more-nv", type: "gap", belt: 2, instr: "Complete the sentences with more and the word in brackets, if there is one. Add than where it is needed.",
  items: [
    ["We need ___ chairs: ten people are coming and we've only got six!",[["more"]],"[more] chairs."],
    ["I like summer ___ than winter.",[["more"]],"Verb + object + [more than]."],
    ["My new school has ___ students than my old one: 1,200 instead of 800.",[["more"]],"[more] students."],
    ["I have ___ (homework) than my brother – he's still in primary school.",[["more homework"]],"[more] + uncountable noun + than."],
    ["My sister reads ___ (books) than me: about two a week!",[["more books"]],"[more] + plural noun + than."],
    ["He talks ___ his friends – he never stops!",[["more than"]],"Verb + [more than]."]
  ] });
P({ id: "vn-order", lesson: "more-nv", type: "order", belt: 2,
  items: [
    ["more / I / pasta / pizza / like / than",["I like pizza more than pasta.","I like pasta more than pizza."],"Verb + object + [more than]."],
    ["more / need / we / time",["We need more time."],"[more] + noun."],
    ["than / more / students / there / last year / are",["There are more students than last year."],"[more] + noun + than."],
    ["more / than / I / you / sleep",["I sleep more than you.","You sleep more than I."],"Verb + [more than]."],
    ["more / she / than / earns / her / husband",["She earns more than her husband."],"Verb + [more than]."],
    ["more / there / are / tourists / summer / in",["There are more tourists in summer."],"[more] + plural noun."]
  ] });
P({ id: "vn-translate", lesson: "more-nv", type: "translate", belt: 2,
  items: [
    ["Mi piace il tè più del caffè.","",["I like tea more than coffee.","I like tea better than coffee.","I prefer tea to coffee."],"I like tea more than coffee.","Verb + object + [more than]."],
    ["Lei ha più amici di me.","",["She has more friends than me.","She's got more friends than me.","She has got more friends than me.","She has more friends than I do."],"She has more friends than me.","[more] + noun + than."],
    ["Studio più di mio fratello.","",["I study more than my brother.","I study more than my brother does."],"I study more than my brother.","Verb + [more than]."],
    ["Spendo più soldi in vestiti che in libri.","",["I spend more money on clothes than on books.","I spend more on clothes than on books."],"I spend more money on clothes than on books.","[more money] … [than]."],
    ["Ho più tempo libero quest'anno.","",["I have more free time this year.","I've got more free time this year.","This year I have more free time."],"I have more free time this year.","[more] + noun."],
    ["Lavora più di me.","lui",["He works more than me.","He works more than I do.","He works harder than me."],"He works more than me.","Verb + [more than]."]
  ] });
P({ id: "vn-errors", lesson: "more-nv", type: "correct", belt: 3,
  items: [
    ["I more like football than tennis.",["I like football more than tennis."],"[more] after the verb and the object."],
    ["He studies more of me.",["He studies more than me.","He studies more than I do."],"[more than]."],
    ["I have more money of you.",["I have more money than you.","I've got more money than you."],"[than]."],
    ["I like much more this song.",["I like this song much more.","I like this song a lot more."],"Verb + object + [much more]."],
    ["There is more traffics than yesterday.",["There is more traffic than yesterday.","There's more traffic than yesterday."],"Traffic is uncountable: no -s."],
    ["She more reads than her brother.",["She reads more than her brother.","She reads more than her brother does."],"[more] goes after the verb."]
  ] });

/* ---------- Equality with adjectives ---------- */
P({ id: "as-adj-mc", lesson: "as-adj", type: "mc", belt: 1,
  items: [
    ["She's ___ tall as her mum.",["as","so","more"],0,"[as] tall as."],
    ["Is Leeds as big ___ Manchester?",["as","than","like"],0,"As … [as]."],
    ["She's as clever ___ her sister.",["as","than","like"],0,"[as … as]."],
    ["Tom is ___ tall as his dad.",["as","so","more"],0,"Positive sentence: [as] … as (so … as only after not)."],
    ["This hotel is as ___ as the one we had last year.",["expensive","more expensive","expensiver"],0,"Base form between the two as: [as expensive as]."],
    ["My new phone is as ___ as my old one.",["good","better","well"],0,"Phone is a noun, so the adjective: [as good as]."],
    ["The second film is as good ___ the first one.",["as","than","that"],0,"as good [as]."]
  ] });
P({ id: "eq-gap", lesson: "as-adj", type: "gap", belt: 1, instr: "Complete the sentences with as + adjective + as. Use the word in brackets where there is one.",
  items: [
    ["Marco is 1.70 m and Luca is 1.70 m. Marco is ___ (tall) Luca.",[["as tall as"]],"Equal: [as tall as]."],
    ["My bag is ___ (heavy) yours: they're both 6 kg.",[["as heavy as"]],"[as heavy as]."],
    ["Is your sister ___ (old) you? – Yes, we're twins!",[["as old as"]],"[as old as]."],
    ["Today's test was ___ (easy) yesterday's.",[["as easy as"]],"Adjective in -y: no change after as: [as easy as]."],
    ["The new cinema is ___ (big) the old one.",[["as big as"]],"No double consonant after as: [as big as]."],
    ["Tea is ___ (good) coffee in the morning.",[["as good as"]],"Base form after as: [as good as]."],
    ["My grandad is ___ (fit) a young man.",[["as fit as"]],"[as fit as]."],
    ["The museum is ___ (interesting) the guidebook says.",[["as interesting as"]],"Long adjective, same pattern: [as interesting as]."],
    ["Tom and Sam are both 1.80 m. → Tom is ___ Sam.",[["as tall as"]],"Equal: [as tall as]."],
    ["My bag is 5 kg and yours is 5 kg. → My bag is ___ yours.",[["as heavy as"]],"Equal: [as heavy as]."],
    ["Anna and I are both 15. → Anna is ___ me.",[["as old as"]],"Equal: [as old as]."],
    ["Your phone and my phone cost the same. → Your phone is ___ mine.",[["as expensive as","as cheap as"]],"Equal: [as expensive as]."]
  ] });
P({ id: "as-adj-order", lesson: "as-adj", type: "order", belt: 1,
  items: [
    ["as / tall / is / she / as / her / brother",["She is as tall as her brother.","Is she as tall as her brother?"],"[as] + adjective + [as]."],
    ["as / old / as / my / grandmother / is / this / house",["This house is as old as my grandmother.","My grandmother is as old as this house.","Is this house as old as my grandmother?"],"[as old as]."],
    ["as / old / is / he / as / me",["He is as old as me.","Is he as old as me?"],"[as] + adjective + [as]."],
    ["as / good / as / is / tea / coffee",["Tea is as good as coffee.","Coffee is as good as tea."],"[as good as]."],
    ["as / expensive / is / it / as / it / looks",["It is as expensive as it looks.","Is it as expensive as it looks?"],"as + adjective + as + clause."],
    ["as / tall / my / brother / as / is / my / dad",["My brother is as tall as my dad.","My dad is as tall as my brother."],"[as tall as]."]
  ] });
P({ id: "as-adj-correct", lesson: "as-adj", type: "correct", belt: 1,
  items: [
    ["My car is as old than yours.",["My car is as old as yours."],"As … [as]."],
    ["She's tall as her mother.",["She's as tall as her mother.","She is as tall as her mother."],"Two [as]."],
    ["He's as tall than me.",["He's as tall as me.","He is as tall as me."],"As … [as]."],
    ["My room is big as yours.",["My room is as big as yours."],"Two [as]: as big as."],
    ["This test is as easier as the last one.",["This test is as easy as the last one."],"Base adjective between the two as: [as easy as]."]
  ] });
P({ id: "as-adj-translate", lesson: "as-adj", type: "translate", belt: 1,
  items: [
    ["Mia sorella è alta come me.","",["My sister is as tall as me.","My sister is as tall as I am.","My sister is as tall as I."],"My sister is as tall as me.","My sister is as tall as me."],
    ["Sono alto come mio padre.","",["I'm as tall as my father.","I'm as tall as my dad.","I am as tall as my father.","I am as tall as my dad."],"I'm as tall as my father.","[as … as]."],
    ["Mia sorella è intelligente come me.","",["My sister is as clever as me.","My sister is as intelligent as me.","My sister is as clever as I am.","My sister is as intelligent as I am."],"My sister is as clever as me.","[as … as]."],
    ["Il mio telefono è vecchio come il tuo.","",["My phone is as old as yours."],"My phone is as old as yours.","[as old as]."],
    ["Oggi fa caldo come ieri.","",["It's as hot today as yesterday.","Today it's as hot as yesterday.","It is as hot today as yesterday.","Today is as hot as yesterday."],"It's as hot today as yesterday.","[as hot as]."],
    ["Questo libro è interessante come il film.","",["This book is as interesting as the film.","This book is as interesting as the movie."],"This book is as interesting as the film.","Long adjectives too: [as interesting as]."]
  ] });

/* ---------- Equality with adverbs ---------- */
P({ id: "as-adv-mc", lesson: "as-adv", type: "mc", belt: 2,
  items: [
    ["I can't swim as ___ as you.",["well","good","better"],0,"Adverb: as [well] as."],
    ["He swims as ___ as a fish.",["well","good","better"],0,"How he swims: adverb [well]."],
    ["She sings ___ beautifully as her mother.",["as","so","more"],0,"[as] + adverb + as."],
    ["Please answer as ___ as possible.",["quickly","quick","quicker"],0,"Adverb: [as quickly as possible]."],
    ["I don't run as fast ___ you.",["as","than","like"],0,"as … [as]."],
    ["They play tennis as well ___ professionals.",["as","like","than"],0,"as well [as]."],
    ["Drive as ___ as you can – the road is icy.",["slowly","slow","slower"],0,"Adverb: [as slowly as]."]
  ] });
P({ id: "as-adv-gap", lesson: "as-adv", type: "gap", belt: 2, instr: "Complete the sentences with as + the adverb in brackets + as.",
  items: [
    ["I run ___ (fast) my dog!",[["as fast as"]],"Adverb: [as fast as]."],
    ["She runs ___ (fast) her brother.",[["as fast as"]],"Adverb: [as fast as]."],
    ["I can't speak English ___ (well) you.",[["as well as"]],"well: [as well as]."],
    ["He drives ___ (carefully) his dad.",[["as carefully as"]],"-ly adverb: [as carefully as]."],
    ["Come ___ (quickly) you can!",[["as quickly as"]],"[as quickly as] you can."],
    ["We got up ___ (early) usual.",[["as early as"]],"[as early as] usual."],
    ["She works ___ (hard) anyone in the office.",[["as hard as"]],"[as hard as]."],
    ["I visit my grandparents ___ (often) I can.",[["as often as"]],"[as often as] I can."],
    ["Come home ___ (soon) you can.",[["as soon as"]],"[as soon as] you can = appena puoi."]
  ] });
P({ id: "as-adv-order", lesson: "as-adv", type: "order", belt: 2,
  items: [
    ["fast / run / as / can / I / as / you",["I can run as fast as you.","Can I run as fast as you?"],"Adverb: [as fast as]."],
    ["as / quickly / possible / as / come",["Come as quickly as possible."],"[as … as possible]."],
    ["as / well / can't / I / cook / as / you",["I can't cook as well as you."],"[as well as]."],
    ["as / well / she / sings / as / her / sister",["She sings as well as her sister."],"[as well as]."],
    ["as / fast / I / can / you / as / swim",["I can swim as fast as you.","Can I swim as fast as you?"],"[as fast as]."],
    ["as / often / as / we / possible / meet",["We meet as often as possible."],"[as often as possible]."]
  ] });
P({ id: "as-adv-correct", lesson: "as-adv", type: "correct", belt: 2,
  items: [
    ["He runs fast as his coach.",["He runs as fast as his coach.","He runs as fast as his coach does."],"Two [as]."],
    ["Come as soon as possibly.",["Come as soon as possible."],"Fixed expression: [as soon as possible]."],
    ["She speaks French as good as her teacher.",["She speaks French as well as her teacher."],"How she speaks: adverb [well]."],
    ["He runs as faster as me.",["He runs as fast as me.","He runs as fast as I do."],"Base form: [as fast as]."],
    ["Come as soon than you can.",["Come as soon as you can."],"as soon [as]."],
    ["She works as careful as her colleague.",["She works as carefully as her colleague."],"Adverb: [carefully]."],
    ["I can cook as well like you.",["I can cook as well as you."],"as well [as]."]
  ] });
P({ id: "as-adv-translate", lesson: "as-adv", type: "translate", belt: 2,
  items: [
    ["Vieni appena puoi.","",["Come as soon as you can."],"Come as soon as you can.","[as soon as] you can."],
    ["Non so cucinare bene come te.","",["I can't cook as well as you.","I can't cook as well as you can.","I cannot cook as well as you."],"I can't cook as well as you.","[as well as]."],
    ["Corre veloce come suo fratello.","lei",["She runs as fast as her brother."],"She runs as fast as her brother.","[as fast as]."],
    ["Parla inglese bene come un madrelingua.","lui",["He speaks English as well as a native speaker."],"He speaks English as well as a native speaker.","[as well as]."],
    ["Rispondi il più presto possibile.","",["Answer as soon as possible.","Reply as soon as possible.","Answer as quickly as possible."],"Answer as soon as possible.","[as soon as possible]."],
    ["Lavora sodo come me.","lei",["She works as hard as me.","She works as hard as I do."],"She works as hard as me.","[as hard as]."],
    ["Guida con la stessa prudenza di suo padre.","lui",["He drives as carefully as his father.","He drives as carefully as his dad."],"He drives as carefully as his father.","[as carefully as]."]
  ] });

/* ---------- Equality with nouns and verbs ---------- */
P({ id: "as-nv-mc", lesson: "as-nv", type: "mc", belt: 2,
  items: [
    ["I've got as ___ books as you.",["many","much","more"],0,"Plural noun: [as many]."],
    ["He drinks as ___ water as an athlete.",["much","many","more"],0,"Uncountable noun: [as much]."],
    ["I study as much ___ my friends.",["as","than","like"],0,"Verb + [as much as]."],
    ["He doesn't study ___ his brother.",["as much as","as many as","more than"],0,"Verb, equal: [as much as]."],
    ["There isn't ___ snow as last winter.",["as much","as many","less"],0,"Uncountable: [as much]."],
    ["They've got ___ children as we have.",["as many","as much","more"],0,"Plural: [as many]."],
    ["She reads as ___ books as me.",["many","much","more"],0,"Countable plural: [as many] … as."]
  ] });
P({ id: "as-nv-gap", lesson: "as-nv", type: "gap", belt: 2, instr: "Complete the sentences with as much, as many or as much as.",
  items: [
    ["She has ___ friends as her sister: about ten each.",[["as many"]],"Plural noun, equal: [as many]."],
    ["I don't earn ___ as my dad.",[["as much"]],"Verb, equal: [as much] as."],
    ["Is there ___ traffic in Rome as in Milan?",[["as much"]],"Uncountable, equal: [as much]."],
    ["I drink ___ water as an athlete!",[["as much"]],"Uncountable noun: [as much … as]."],
    ["I work ___ my husband: we both work forty hours a week.",[["as much as"]],"Verb + [as much as]."]
  ] });
P({ id: "as-nv-order", lesson: "as-nv", type: "order", belt: 2,
  items: [
    ["as / study / I / as / much / you / don't",["I don't study as much as you."],"[not … as much as]."],
    ["many / as / she / books / me / has / as",["She has as many books as me."],"[as many] + noun + as."],
    ["as / money / much / as / you / I / haven't got",["I haven't got as much money as you."],"[as much] + uncountable noun + as."],
    ["as / many / I / books / as / you / read",["I read as many books as you."],"Countable: [as many] + noun + as."],
    ["as / much / he / eats / as / me",["He eats as much as me."],"With a verb: [as much as]."]
  ] });
P({ id: "as-nv-correct", lesson: "as-nv", type: "correct", belt: 2,
  items: [
    ["I've got as much friends as you.",["I've got as many friends as you.","I have as many friends as you."],"Plural noun: [as many]."],
    ["She has as many money as her brother.",["She has as much money as her brother.","She's got as much money as her brother."],"Uncountable noun: [as much]."],
    ["I don't study as more as you.",["I don't study as much as you.","I do not study as much as you."],"Verb + [as much as]."],
    ["She has as much friends as me.",["She has as many friends as me.","She has as many friends as I do."],"Plural: [as many]."],
    ["He eats as much than his dad.",["He eats as much as his dad.","He eats as much as his dad does."],"As much [as]."]
  ] });
P({ id: "as-nv-translate", lesson: "as-nv", type: "translate", belt: 2,
  items: [
    ["Ho tanti libri quanti te.","",["I've got as many books as you.","I have as many books as you.","I've got as many books as you have.","I have as many books as you do."],"I've got as many books as you.","[as many] + plural noun + as."],
    ["Lui mangia quanto suo fratello.","",["He eats as much as his brother.","He eats as much as his brother does."],"He eats as much as his brother.","Verb + [as much as]."],
    ["Mangia quanto me.","lui",["He eats as much as me.","He eats as much as I do."],"He eats as much as me.","[as much as] with a verb."],
    ["Non ho tanto tempo quanto vorrei.","",["I haven't got as much time as I'd like.","I don't have as much time as I'd like.","I haven't got as much time as I would like.","I don't have as much time as I would like."],"I haven't got as much time as I'd like.","Uncountable: [as much] time as."],
    ["Ha tanti soldi quanto suo padre.","lui",["He has as much money as his father.","He's got as much money as his father.","He has as much money as his dad."],"He has as much money as his father.","Uncountable: [as much money as]."]
  ] });

/* ---------- The same as, similar to, different from, like ---------- */
P({ id: "eq-mc", lesson: "same-like", type: "mc", belt: 2,
  items: [
    ["Her dress is the same ___ mine!",["as","of","than"],0,"[the same as]."],
    ["My handwriting is similar ___ my brother's.",["to","as","of"],0,"[similar to]."],
    ["We're ___ age: we were both born in 2011.",["the same","as","similar"],0,"[the same] + noun."],
    ["She sings ___ an angel.",["like","as","same"],0,"Comparing with a noun: [like]."],
    ["Your idea is ___ mine. Great minds think alike!",["the same as","the same than","same as"],0,"[the same as], with the."],
    ["My phone is the same ___ yours.",["as","of","than"],0,"[the same as]."],
    ["Spanish is a bit ___ from Italian.",["different","same","similar"],0,"[different from]."],
    ["Your jacket is similar ___ mine.",["to","as","than"],0,"[similar to]."],
    ["My shoes are the same ___ yours.",["as","than","like"],0,"[the same as]."],
    ["Leo and Matteo are twins, but they aren't very similar ___ each other.",["to","as","with"],0,"[similar to]."]
  ] });
P({ id: "same-like-gap", lesson: "same-like", type: "gap", belt: 2, instr: "Complete the sentences with one word: as, to, from, the or like.",
  items: [
    ["My bag is the same ___ yours.",[["as"]],"[the same as]."],
    ["Your idea is similar ___ mine.",[["to"]],"[similar to]."],
    ["English is very different ___ Italian.",[["from"]],"[different from]."],
    ["We're ___ same age: we were both born in 2011.",[["the"]],"[the same] + noun."],
    ["She swims ___ a fish.",[["like"]],"Comparing with a noun: [like] = come."],
    ["Your phone looks ___ mine – are you sure it's yours?",[["like"]],"look [like] + noun."],
    ["Is your new school very different ___ the old one?",[["from"]],"[different from]."],
    ["Our flat is on ___ same floor as theirs.",[["the"]],"[the same] + noun + as."]
  ] });
P({ id: "eq-order", lesson: "same-like", type: "order", belt: 2,
  items: [
    ["same / my / is / phone / the / as / yours",["My phone is the same as yours."],"[the same as]."],
    ["similar / is / to / your / jacket / mine",["Your jacket is similar to mine."],"[similar to]."],
    ["the / age / same / we / are",["We are the same age."],"[the same] + noun."],
    ["different / Spanish / from / is / Italian",["Spanish is different from Italian."],"[different from]."]
  ] });
P({ id: "eq-errors", lesson: "same-like", type: "correct", belt: 2,
  items: [
    ["Our flat is the same of theirs.",["Our flat is the same as theirs."],"[the same as]."],
    ["His accent is similar of yours.",["His accent is similar to yours."],"[similar to]."],
    ["Paul is same age as me.",["Paul is the same age as me.","Paul's the same age as me."],"[the same] + noun + as."],
    ["He swims as a fish.",["He swims like a fish."],"Comparing with a noun: [like]."],
    ["My bike is the same of yours.",["My bike is the same as yours."],"[the same as]."],
    ["Your shoes are similar of mine.",["Your shoes are similar to mine."],"[similar to]."]
  ] });
P({ id: "eq-translate", lesson: "same-like", type: "translate", belt: 2,
  items: [
    ["La mia bici è uguale alla tua.","",["My bike is the same as yours.","My bicycle is the same as yours."],"My bike is the same as yours.","My bike is the same as yours."],
    ["Abbiamo la stessa età.","",["We're the same age.","We are the same age."],"We're the same age.","[the same] + noun."],
    ["Il tuo zaino è simile al mio.","zaino = backpack",["Your backpack is similar to mine.","Your rucksack is similar to mine.","Your bag is similar to mine."],"Your backpack is similar to mine.","[similar to]."],
    ["Lei balla come una professionista.","",["She dances like a professional."],"She dances like a professional.","[like] + noun."],
    ["Il mio telefono è uguale al tuo.","",["My phone is the same as yours.","My mobile is the same as yours."],"My phone is the same as yours.","[the same as]."],
    ["Il tedesco è diverso dall'inglese.","",["German is different from English.","German is different to English."],"German is different from English.","[different from]."]
  ] });

/* ---------- Inferiority with adjectives ---------- */
P({ id: "inf-mc", lesson: "less-adj", type: "mc", belt: 2,
  items: [
    ["This phone is ___ expensive than that one.",["less","fewer","least"],0,"[less] + long adjective."],
    ["Today isn't ___ cold as yesterday.",["as","less","so much"],0,"[not as … as]."],
    ["My room is ___ than yours.",["smaller","more small","less bigger"],0,"Short adjective: use the opposite: [smaller]."],
    ["The film wasn't as good ___ the book.",["as","than","like"],0,"Not as … [as]."],
    ["This test was ___ than the last one.",["less difficult","less more difficult","less difficulter"],0,"[less] + base adjective."],
    ["This hotel is ___ expensive than the other one.",["less","fewer","as"],0,"[less] + adjective + than."],
    ["The film wasn't ___ good as the book.",["as","more","than"],0,"[not as … as]."],
    ["The bus isn't ___ fast as the train.",["as","than","more"],0,"[not as … as]."],
    ["This hotel is less ___ than the one by the sea.",["expensive","expensiver","more expensive"],0,"[less] + the base adjective."],
    ["Matteo isn't as ___ as Leo: he never does any sport.",["active","more active","most active"],0,"[not as] + base adjective + [as]."]
  ] });
P({ id: "as-gap", lesson: "less-adj", title: "Same meaning with not as … as", type: "gap", belt: 2, instr: "Complete the second sentence so that it means the same as the first. Use as … as or not as … as.",
  items: [
    ["The train is faster than the bus. → The bus isn't ___ the train.",[["as fast as","so fast as"]],"Less: [not as fast as]."],
    ["The book is better than the film. → The film isn't ___ the book.",[["as good as","so good as"]],"Less: [not as good as]."],
    ["Milan is more expensive than Brescia. → Brescia isn't ___ Milan.",[["as expensive as","so expensive as"]],"Less: [not as expensive as]."],
    ["Today is colder than yesterday. → Yesterday wasn't ___ today.",[["as cold as","so cold as"]],"Less: [not as cold as]."],
    ["Maths is more difficult than English for me. → English isn't ___ maths for me.",[["as difficult as","so difficult as"]],"Less: [not as difficult as]."],
    ["My brother is taller than my dad. → My dad isn't ___ my brother.",[["as tall as","so tall as"]],"Less: [not as tall as]."]
  ] });
P({ id: "inf-gap", lesson: "less-adj", title: "Less or not as … as", type: "gap", belt: 2, instr: "Complete the sentences with less, or with not as … as and the right form of be.",
  items: [
    ["This sofa is ___ comfortable than the old one.",[["less"]],"Long adjective: [less] comfortable."],
    ["The bus ___ fast as the train. (not)",[["isn't as","is not as"]],"[isn't as] fast as."],
    ["Brescia ___ big as Milan. (not)",[["isn't as","is not as","isn't so","is not so"]],"Short adjective: [isn't as] big as."],
    ["Hiking is ___ dangerous than climbing.",[["less"]],"Long adjective: [less] dangerous."],
    ["My new phone was ___ expensive than I expected.",[["less"]],"[less] expensive."]
  ] });
P({ id: "inf-errors", lesson: "less-adj", type: "correct", belt: 2,
  items: [
    ["This bag is less heavier than that one.",["This bag isn't as heavy as that one.","This bag is lighter than that one.","This bag is not as heavy as that one."],"Short adjective: [not as heavy as], or the opposite, [lighter]."],
    ["The bus isn't as fast than the train.",["The bus isn't as fast as the train.","The bus is not as fast as the train."],"Not as … [as]."],
    ["This hotel is less expensive of that one.",["This hotel is less expensive than that one."],"less … [than]."],
    ["My house is less big than yours.",["My house isn't as big as yours.","My house is smaller than yours.","My house is not as big as yours."],"Short adjective: [not as big as] or [smaller]."],
    ["Today is not so hot that yesterday.",["Today is not so hot as yesterday.","Today is not as hot as yesterday.","Today isn't as hot as yesterday."],"Not as / so … [as]."],
    ["This test isn't as easy like the last one.",["This test isn't as easy as the last one."],"As … [as]."],
    ["This phone is less cheaper than that one.",["This phone is less expensive than that one.","This phone is cheaper than that one."],"Less + base adjective, or just the comparative."]
  ] });
P({ id: "inf-translate", lesson: "less-adj", type: "translate", belt: 2,
  items: [
    ["Il film non è bello come il libro.","",["The film isn't as good as the book.","The film is not as good as the book.","The movie isn't as good as the book.","The film isn't so good as the book."],"The film isn't as good as the book.","[not as … as]."],
    ["Questo hotel è meno caro.","",["This hotel is less expensive.","This hotel is cheaper."],"This hotel is less expensive.","[less] + adjective, or cheaper."],
    ["Questo libro è meno interessante dell'altro.","",["This book is less interesting than the other one.","This book isn't as interesting as the other one.","This book is less interesting than the other."],"This book is less interesting than the other one.","[less] + long adjective + than."],
    ["Non sono alto come te.","",["I'm not as tall as you.","I am not as tall as you.","I'm shorter than you."],"I'm not as tall as you.","Short adjectives: [not as … as] is more natural than less tall."],
    ["Oggi fa meno freddo.","",["It's less cold today.","It isn't as cold today.","It's not as cold today.","It's warmer today."],"It's less cold today.","[less cold] / not as cold / warmer."],
    ["La seconda parte era meno difficile.","",["The second part was less difficult.","The second part was easier.","The second part wasn't as difficult."],"The second part was less difficult.","[less difficult]."],
    ["Il mio zaino non è pesante come il tuo.","",["My backpack isn't as heavy as yours.","My bag isn't as heavy as yours.","My rucksack isn't as heavy as yours.","My schoolbag isn't as heavy as yours."],"My backpack isn't as heavy as yours.","[not as heavy as]."],
    ["Questa strada è meno pericolosa.","",["This road is less dangerous.","This road is safer."],"This road is less dangerous.","[less dangerous]."],
    ["Non è intelligente come pensa.","lui",["He isn't as clever as he thinks.","He is not as clever as he thinks.","He's not as clever as he thinks.","He isn't as intelligent as he thinks.","He's not as intelligent as he thinks."],"He isn't as clever as he thinks.","[not as … as] + clause."],
    ["Il pullman è meno comodo del treno.","",["The coach is less comfortable than the train.","The bus is less comfortable than the train.","The coach isn't as comfortable as the train.","The bus isn't as comfortable as the train."],"The coach is less comfortable than the train.","[less comfortable than]."]
  ] });
P({ id: "inf-rewrite", lesson: "less-adj", type: "rewrite", belt: 3, instr: "Rewrite each sentence so that it means the same. Use the word in capitals.",
  items: [
    ["The train is faster than the bus. (AS)",["The bus isn't as fast as the train.","The bus is not as fast as the train."],"[not as fast as]."],
    ["This chair is more comfortable than that one. (LESS)",["That chair is less comfortable than this one.","That one is less comfortable than this one."],"[less comfortable than]."],
    ["Maths is more difficult than English for me. (AS)",["English isn't as difficult as maths for me.","For me English isn't as difficult as maths.","English is not as difficult as maths for me."],"[not as difficult as]."],
    ["Milan is bigger than Brescia. (AS)",["Brescia isn't as big as Milan.","Brescia is not as big as Milan."],"[not as big as]."],
    ["This shop is cheaper than that one. (LESS)",["This shop is less expensive than that one."],"This shop costs less: [less expensive]."]
  ] });

/* ---------- Inferiority with adverbs ---------- */
P({ id: "less-adv-mc", lesson: "less-adv", type: "mc", belt: 3,
  items: [
    ["I don't sing ___ well as my brother.",["as","less","more"],0,"[not as well as]."],
    ["We go to the cinema ___ often than we used to.",["less","fewer","least"],0,"Adverb: [less often]."],
    ["She doesn't type as fast ___ me.",["as","than","of"],0,"not as … [as]."],
    ["He drives less ___ than his wife.",["carefully","careful","care"],0,"Adverb after less: [carefully]."],
    ["I can't cook ___ as you.",["as well","so good","less well"],0,"[as well as]."],
    ["They visit us ___ frequently now that they live in Spain.",["less","fewer","not as"],0,"[less frequently]."],
    ["My new laptop doesn't work as ___ as the old one.",["well","good","better"],0,"How it works: adverb [well]."],
    ["He answered less ___ than usual.",["politely","polite","politer"],0,"Adverb: [politely]."]
  ] });
P({ id: "less-adv-gap", lesson: "less-adv", type: "gap", belt: 3, instr: "Complete the sentences with the adverb in brackets. Use the structure given at the end: less, or not as … as.",
  items: [
    ["Please talk ___ (loudly) – we're in a library! (less)",[["less loudly"]],"-ly adverb: [less loudly]."],
    ["I don't swim ___ (well) my sister. (not as … as)",[["as well as"]],"[not as well as]."],
    ["We see each other ___ (often) than before. (less)",[["less often"]],"[less often]."],
    ["He doesn't drive ___ (carefully) his wife. (not as … as)",[["as carefully as"]],"[not as carefully as]."],
    ["She speaks ___ (clearly) than her colleague. (less)",[["less clearly"]],"-ly adverb: [less clearly]."],
    ["I can't run ___ (fast) I used to. (not as … as)",[["as fast as"]],"[not as fast as]."],
    ["He answered ___ (politely) than usual. (less)",[["less politely"]],"-ly adverb: [less politely]."],
    ["You don't speak ___ (loudly) your sister. (not as … as)",[["as loudly as"]],"[not as loudly as]."]
  ] });
P({ id: "less-adv-order", lesson: "less-adv", type: "order", belt: 3,
  items: [
    ["less / often / we / now / meet",["We meet less often now.","Now we meet less often."],"[less often]."],
    ["as / well / I / don't / dance / as / you",["I don't dance as well as you."],"[not as well as]."],
    ["less / often / they / now / call / us",["They call us less often now.","Now they call us less often."],"[less often]."],
    ["as / fast / doesn't / he / run / as / me",["He doesn't run as fast as me."],"[not as fast as]."],
    ["less / clearly / speaks / she / than / him",["She speaks less clearly than him."],"[less clearly than]."],
    ["as / often / as / don't / we / meet / before",["We don't meet as often as before."],"[not as often as]."]
  ] });
P({ id: "less-adv-correct", lesson: "less-adv", type: "correct", belt: 3,
  items: [
    ["I don't swim as good as you.",["I don't swim as well as you."],"Adverb: [as well as]."],
    ["We meet fewer often now.",["We meet less often now."],"Adverb: [less often] (fewer + plural noun)."],
    ["She doesn't run as fast than me.",["She doesn't run as fast as me.","She doesn't run as fast as I do."],"not as fast [as]."],
    ["He speaks less clear than his teacher.",["He speaks less clearly than his teacher."],"Adverb: [less clearly]."],
    ["I less often go out now.",["I go out less often now.","Now I go out less often."],"[less often] after the verb."],
    ["She doesn't drive as careful as her husband.",["She doesn't drive as carefully as her husband."],"Adverb: [carefully]."]
  ] });
P({ id: "less-adv-translate", lesson: "less-adv", type: "translate", belt: 3,
  items: [
    ["Adesso ci vediamo meno spesso.","",["We see each other less often now.","Now we see each other less often.","We see each other less now."],"We see each other less often now.","[less often]."],
    ["Non nuoto bene come te.","",["I don't swim as well as you.","I can't swim as well as you.","I don't swim as well as you do."],"I don't swim as well as you.","[not as well as]."],
    ["Guida meno velocemente di prima.","lei",["She drives more slowly than before.","She doesn't drive as fast as before."],"She drives more slowly than before.","[more slowly] / not as fast as."],
    ["Non parla chiaramente come il professore.","lui",["He doesn't speak as clearly as the teacher.","He doesn't speak as clearly as the professor."],"He doesn't speak as clearly as the teacher.","[not as clearly as]."],
    ["Esco meno spesso adesso.","",["I go out less often now.","Now I go out less often.","I don't go out as often now."],"I go out less often now.","[less often]."],
    ["Non lavora sodo come sua sorella.","lui",["He doesn't work as hard as his sister."],"He doesn't work as hard as his sister.","[not as hard as]."]
  ] });

/* ---------- Inferiority with nouns and verbs ---------- */
P({ id: "less-nv-mc", lesson: "less-nv", type: "mc", belt: 2,
  items: [
    ["There were ___ people than yesterday.",["fewer","less","least"],0,"Plural noun: [fewer]."],
    ["I spend less money ___ my brother.",["than","as","of"],0,"less … [than]."],
    ["I don't read ___ my sister.",["as much as","as more as","as many as"],0,"Verb: [not … as much as]."],
    ["We have ___ homework this week.",["less","fewer","few"],0,"Uncountable: [less] homework."],
    ["She works ___ than she used to.",["less","fewer","lesser"],0,"Verb + [less]."],
    ["We had ___ problems this time.",["fewer","less","least"],0,"Plural: [fewer]."],
    ["You should spend ___ time on your phone.",["less","fewer","least"],0,"Uncountable: [less] time."],
    ["Prices are high: we buy ___ things than before.",["fewer","less","lesser"],0,"Plural: [fewer] things."],
    ["I have ___ lessons on Friday than on Monday.",["fewer","less","least"],0,"Countable plural: [fewer] lessons."],
    ["Leo reads ___ books than anyone I know – maybe one a year!",["fewer","less","least"],0,"Countable plural: [fewer] books (less is common in speech, but fewer is correct)."]
  ] });
P({ id: "less-nv-gap", lesson: "less-nv", type: "gap", belt: 2, instr: "Complete the sentences with less or fewer.",
  items: [
    ["I have ___ free time than last year.",[["less"]],"Uncountable: [less] time."],
    ["There are ___ students in my class this year.",[["fewer"]],"Plural noun: [fewer] students."],
    ["I made ___ mistakes than in the last test.",[["fewer"]],"Plural noun: [fewer] mistakes."],
    ["You should eat ___ sugar.",[["less"]],"Uncountable: [less] sugar."],
    ["We've had ___ rainy days this month.",[["fewer"]],"Plural noun: [fewer] days."],
    ["I sleep ___ than my brother: he goes to bed at 9 and I go to bed at 11.",[["less"]],"Verb + [less]."],
    ["There are ___ cars in the centre now, because it's a pedestrian zone.",[["fewer"]],"Plural noun: [fewer]."],
    ["He made ___ mistakes than last time, so his mark was better.",[["fewer"]],"Plural noun: [fewer]."],
    ["You should drink ___ coffee: five cups a day is too much!",[["less"]],"Uncountable noun: [less]."]
  ] });
P({ id: "less-nv-order", lesson: "less-nv", type: "order", belt: 2,
  items: [
    ["mistakes / made / fewer / I / this time",["I made fewer mistakes this time.","This time I made fewer mistakes."],"[fewer] + plural noun."],
    ["than / works / he / less / used to / he",["He works less than he used to."],"Verb + [less than]."],
    ["less / than / I / sleep / my / sister",["I sleep less than my sister."],"Verb + [less than]."],
    ["fewer / there / cars / are / now",["There are fewer cars now.","Now there are fewer cars."],"[fewer] + plural noun."],
    ["less / you / should / sugar / eat",["You should eat less sugar."],"[less] + uncountable noun."],
    ["as / much / I / don't / as / earn / you",["I don't earn as much as you."],"[not as much as]."]
  ] });
P({ id: "less-nv-correct", lesson: "less-nv", type: "correct", belt: 2,
  items: [
    ["There were less people than last year.",["There were fewer people than last year."],"Plural noun: [fewer]."],
    ["I have fewer time than you.",["I have less time than you.","I've got less time than you."],"Uncountable: [less]."],
    ["I less study than my brother.",["I study less than my brother."],"[less] after the verb."],
    ["We had fewer rain this summer.",["We had less rain this summer."],"Uncountable: [less] rain."],
    ["He doesn't work as much than me.",["He doesn't work as much as me.","He does not work as much as me.","He doesn't work as much as I do."],"As much [as]."],
    ["We had less problems this time.",["We had fewer problems this time."],"Plural: [fewer]."]
  ] });
P({ id: "less-nv-rewrite", lesson: "less-nv", type: "rewrite", belt: 2, instr: "Rewrite each sentence so that it means the same. Use the word in capitals.",
  items: [
    ["My brother has more friends than me. (FEWER)",["I have fewer friends than my brother.","I've got fewer friends than my brother."],"Plural: [fewer]."],
    ["You have more free time than me. (LESS)",["I have less free time than you.","I've got less free time than you."],"Uncountable: [less]."],
    ["She works more than her husband. (AS MUCH)",["Her husband doesn't work as much as her.","Her husband doesn't work as much as she does.","Her husband does not work as much as her."],"[not … as much as]."],
    ["There were more people at the concert this year. (FEWER)",["There were fewer people at the concert last year.","Last year there were fewer people at the concert."],"Plural: [fewer] people."],
    ["You make more mistakes than me. (FEWER)",["I make fewer mistakes than you.","I make fewer mistakes than you do."],"Plural: [fewer] mistakes."],
    ["She reads more than her brother. (LESS)",["Her brother reads less than her.","Her brother reads less than she does."],"Verb + [less than]."]
  ] });
P({ id: "less-nv-translate", lesson: "less-nv", type: "translate", belt: 2,
  items: [
    ["Abbiamo meno compiti oggi.","",["We have less homework today.","We've got less homework today.","We have got less homework today."],"We have less homework today.","Uncountable: [less] homework."],
    ["C'erano meno persone dell'anno scorso.","",["There were fewer people than last year."],"There were fewer people than last year.","Countable: [fewer] people."],
    ["Dorme meno di prima.","lei",["She sleeps less than before.","She sleeps less than she used to."],"She sleeps less than before.","Verb + [less than]."],
    ["Ho meno compiti di mio fratello.","",["I have less homework than my brother.","I've got less homework than my brother."],"I have less homework than my brother.","Uncountable: [less homework]."],
    ["Ci sono meno studenti quest'anno.","",["There are fewer students this year.","This year there are fewer students."],"There are fewer students this year.","Plural: [fewer students]."],
    ["Non guadagna quanto suo marito.","lei",["She doesn't earn as much as her husband.","She earns less than her husband."],"She doesn't earn as much as her husband.","[not as much as] / less than."]
  ] });
P({ id: "vn-text", lesson: "less-nv", type: "text", belt: 3, title: "Then and now", instr: "Read the whole text first, then complete each gap with one word: less, fewer, much or many.",
  parts: [
    ["#","Then and now"],
    ["","My grandma often tells me about her life when she was fifteen. Families had {1} money than today, so she had {2} clothes than me – just two dresses for school! She didn't watch TV as {3} as we do, because her family didn't have one."],
    ["","Life was slower, too. There were {4} cars on the roads, so people travelled {5} than we do, and they didn't eat out as {6} as we do: a pizza was a treat for birthdays."],
    ["","But don't think she was unhappy. She had {7} homework than me, she spent {8} time indoors, and she didn't have as {9} worries as teenagers today. Maybe I should copy her a little: {10} screen time, more walks!"]
  ],
  gaps: [
    [["less"],"Uncountable: [less] money."],
    [["fewer"],"Plural: [fewer] clothes."],
    [["much"],"Verb: not … as [much] as."],
    [["fewer"],"Plural: [fewer] cars."],
    [["less"],"Verb + [less] than."],
    [["much"],"Verb: not … as [much] as."],
    [["less"],"Uncountable: [less] homework."],
    [["less"],"Uncountable: [less] time."],
    [["many"],"Plural: not as [many] worries as."],
    [["less"],"Uncountable: [less] screen time."]
  ] });

/* ---------- The superlative with adjectives ---------- */
P({ id: "sup-mc", lesson: "most-adj", type: "mc", belt: 2,
  items: [
    ["It's the biggest city ___ Italy.",["in","of","than"],0,"A place: [in]."],
    ["It was the best day ___ the holiday.",["of","in","than"],0,"A period: [of]."],
    ["She's ___ girl in the class.",["the tallest","the most tall","tallest"],0,"[the tallest]."],
    ["That's ___ film I've ever seen!",["the worst","the baddest","the most bad"],0,"bad → [the worst]."],
    ["This is the ___ question in the test.",["most difficult","difficultest","more difficult"],0,"Long adjective: [most difficult]."],
    ["Which is the ___ planet?",["biggest","bigest","most big"],0,"Double the g: [biggest]."],
    ["Who's the best singer ___ all time?",["of","in","from"],0,"A period: [of all time]."],
    ["It's the ___ book I've ever read.",["most boring","boringest","more boring"],0,"Long adjective: [most boring]."],
    ["Anna is the oldest ___ the three sisters.",["of","in","than"],0,"A number of people: [of]."],
    ["This is the ___ pizza in town.",["best","goodest","better"],0,"good → [best]."],
    ["It's the ___ hotel in town: always clean, and the staff are very friendly.",["best","better","goodest"],0,"Irregular: good → [the best]."],
    ["It's the ___ difficult exercise in the book.",["least","less","fewest"],0,"The lowest degree: [the least]."],
    ["Rome is one of the oldest ___ in Europe.",["cities","city","city's"],0,"one of the + superlative + plural noun: [cities]."],
    ["Matteo is the ___ intelligent person in our family.",["most","more","much"],0,"Long adjective: [the most]."],
    ["Matteo is the ___ organised of the three of us: his room is the tidiest in the house.",["most","more","best"],0,"Long adjective, three people: [the most] organised."]
  ] });
P({ id: "sup-check", lesson: "most-adj", type: "mc", belt: 2, title: "Superlative adjectives – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.",
  items: [
    ["Russia is ___ country in the world.",["the biggest","the bigger","the most big"],0,"[the biggest]."],
    ["He's the most intelligent student ___ the school.",["in","of","than"],0,"A place or group: [in]."],
    ["It was ___ storm in fifty years.",["the worst","the baddest","the worse"],0,"bad → [the worst]."],
    ["She's ___ person I know.",["the kindest","the most kind","kindest"],0,"One syllable: [the kindest]."],
    ["That's the ___ joke I've ever heard!",["funniest","most funny","funnyest"],0,"-y → [-iest]."],
    ["It's ___ museum in the city.",["the most interesting","the interestingest","the more interesting"],0,"Long adjective: [the most]."],
    ["January is the coldest month ___ the year.",["of","in","from"],0,"A period: [of]."],
    ["Who is ___ footballer in the world?",["the best","the better","the most good"],0,"good → [the best]."],
    ["Which is the ___ way to the station?",["quickest","most quick","quicker"],0,"One syllable: [quickest]."],
    ["Paolo is taller than Luca, but Marco is ___ of the three.",["the tallest","taller","the taller"],0,"One of three: superlative."]
  ] });
P({ id: "sup-sort", lesson: "most-adj", type: "sort", belt: 2, instr: "How do these adjectives form the comparative and the superlative?", cats: ["-er / -est","double consonant","-ier / -iest","more / most","irregular"],
  items: [
    ["small",0,"small → smaller → the smallest."],
    ["fat",1,"fat → fatter → the fattest."],
    ["pretty",2,"pretty → prettier → the prettiest."],
    ["famous",3,"famous → more famous → the most famous."],
    ["good",4,"good → better → the best."],
    ["cold",0,"cold → colder → the coldest."],
    ["wet",1,"wet → wetter → the wettest."],
    ["lazy",2,"lazy → lazier → the laziest."],
    ["dangerous",3,"dangerous → more dangerous → the most dangerous."],
    ["bad",4,"bad → worse → the worst."],
    ["short",0,"short → shorter → the shortest."],
    ["sad",1,"sad → sadder → the saddest."],
    ["heavy",2,"heavy → heavier → the heaviest."],
    ["modern",3,"modern → more modern → the most modern."],
    ["far",4,"far → further → the furthest."]
  ] });
P({ id: "sup-forms", lesson: "most-adj", title: "Comparative and superlative side by side", type: "gap", belt: 2, instr: "Write the comparative and the superlative of each adjective.",
  items: [
    ["short → ___ → ___",[["shorter"],["the shortest","shortest"]],"One syllable: [shorter], [the shortest]."],
    ["safe → ___ → ___",[["safer"],["the safest","safest"]],"Ending in -e: [safer], [the safest]."],
    ["fat → ___ → ___",[["fatter"],["the fattest","fattest"]],"Double the consonant: [fatter], [the fattest]."],
    ["dry → ___ → ___",[["drier"],["the driest","driest"]],"Consonant + y → i: [drier], [the driest]."],
    ["busy → ___ → ___",[["busier"],["the busiest","busiest"]],"y → i: [busier], [the busiest]."],
    ["early → ___ → ___",[["earlier"],["the earliest","earliest"]],"y → i: [earlier], [the earliest]."],
    ["modern → ___ → ___",[["more modern"],["the most modern","most modern"]],"Two syllables, not in -y: [more modern], [the most modern]."],
    ["careful → ___ → ___",[["more careful"],["the most careful","most careful"]],"Two syllables, not in -y: [more careful], [the most careful]."],
    ["beautiful → ___ → ___",[["more beautiful"],["the most beautiful","most beautiful"]],"Long adjective: [more beautiful], [the most beautiful]."],
    ["good → ___ → ___",[["better"],["the best","best"]],"Irregular: [better], [the best]."],
    ["bad → ___ → ___",[["worse"],["the worst","worst"]],"Irregular: [worse], [the worst]."],
    ["far → ___ → ___",[["further","farther"],["the furthest","furthest","the farthest","farthest"]],"Irregular: [further], [the furthest] (or farther, farthest)."]
  ] });
P({ id: "sup-form1", lesson: "most-adj", title: "-est or the most? Adjectives on their own", type: "gap", belt: 2, instr: "Write the superlative of each adjective, with the.",
  items: [
    ["cold → ___",[["the coldest","coldest"]],"One syllable: [the -est]."],
    ["expensive → ___",[["the most expensive","most expensive"]],"Long adjective: [the most] + adjective."],
    ["big → ___",[["the biggest","biggest"]],"One vowel + one consonant: double it + [-est]."],
    ["easy → ___",[["the easiest","easiest"]],"Two syllables in -y: y → [-iest]."],
    ["tall → ___",[["the tallest","tallest"]],"One syllable: [the -est]."],
    ["famous → ___",[["the most famous","most famous"]],"Two syllables, not in -y: [the most famous]."],
    ["nice → ___",[["the nicest","nicest"]],"Ending in -e: [+ -st]."],
    ["hot → ___",[["the hottest","hottest"]],"One vowel + one consonant: double it + [-est]."],
    ["interesting → ___",[["the most interesting","most interesting"]],"Long adjective: [the most] + adjective."],
    ["happy → ___",[["the happiest","happiest"]],"Two syllables in -y: y → [-iest]."],
    ["cheap → ___",[["the cheapest","cheapest"]],"One syllable: [the -est]."],
    ["large → ___",[["the largest","largest"]],"Ending in -e: [+ -st]."],
    ["important → ___",[["the most important","most important"]],"Long adjective: [the most] + adjective."],
    ["thin → ___",[["the thinnest","thinnest"]],"One vowel + one consonant: double it + [-est]."],
    ["pretty → ___",[["the prettiest","prettiest"]],"Two syllables in -y: y → [-iest]."],
    ["young → ___",[["the youngest","youngest"]],"One syllable: [the -est]."],
    ["good → ___",[["the best","best"]],"Irregular: [the best]."],
    ["bad → ___",[["the worst","worst"]],"Irregular: [the worst]."],
    ["far → ___",[["the furthest","furthest","the farthest","farthest"]],"Irregular: [the furthest] or [the farthest]."]
  ] });
P({ id: "sup-sent1", lesson: "most-adj", title: "-est or the most? In sentences", type: "gap", belt: 2, instr: "Complete the sentences with the superlative of the adjective in brackets.",
  items: [
    ["Russia is ___ (large) country in the world.",[["the largest"]],"Ending in -e: [+ -st]."],
    ["This is ___ (comfortable) chair in the house.",[["the most comfortable"]],"Long adjective: [the most] + adjective."],
    ["Friday is ___ (busy) day of the week in our shop.",[["the busiest"]],"Two syllables in -y: y → [-iest]."],
    ["That was ___ (exciting) match of the season.",[["the most exciting"]],"Long adjective: [the most] + adjective."],
    ["My grandad is ___ (old) person in our street.",[["the oldest"]],"One syllable: [the -est]."],
    ["It's ___ (cheap) way to travel to London.",[["the cheapest"]],"One syllable: [the -est]."],
    ["Who's ___ (popular) singer in your country?",[["the most popular"]],"Long adjective: [the most] + adjective."],
    ["December is ___ (dark) month of the year.",[["the darkest"]],"One syllable: [the -est]."],
    ["This is ___ (heavy) suitcase I've ever carried.",[["the heaviest"]],"Two syllables in -y: y → [-iest]."],
    ["Sicily is ___ (big) island in the Mediterranean.",[["the biggest","the largest"]],"One vowel + one consonant: double it + [-est]."],
    ["For me, maths is ___ (important) subject at school.",[["the most important"]],"Long adjective: [the most] + adjective."],
    ["Yesterday was ___ (wet) day of the month.",[["the wettest"]],"One vowel + one consonant: double it + [-est]."],
    ["Our flat is on ___ (high) floor of the building.",[["the highest"]],"One syllable: [the -est]."]
  ] });
P({ id: "sup-gap", lesson: "most-adj", type: "gap", belt: 2, instr: "Complete the sentences with the superlative form of the adjectives in brackets.",
  items: [
    ["The Nile is ___ (long) river in Africa.",[["the longest"]],"One syllable: [the -est]."],
    ["This is ___ (expensive) restaurant in town.",[["the most expensive"]],"Long adjective: [the most]."],
    ["August is ___ (hot) month of the year.",[["the hottest"]],"Double the t: [the hottest]."],
    ["She's ___ (good) player in the team.",[["the best"]],"good → [the best]."],
    ["That was ___ (bad) day of my life!",[["the worst"]],"bad → [the worst]."],
    ["Who is ___ (funny) person in your family?",[["the funniest"]],"-y → [the -iest]."],
    ["It's ___ (beautiful) beach I know.",[["the most beautiful"]],"Long adjective: [the most]."],
    ["Mount Everest is ___ (high) mountain in the world.",[["the highest"]],"One syllable: [the highest]."],
    ["This is ___ (easy) exercise in the book.",[["the easiest"]],"-y → [the easiest]."],
    ["Neptune is ___ (far) planet from the Sun.",[["the furthest","the farthest"]],"far → [the furthest / farthest]."],
    ["Who's ___ (young) student in your class?",[["the youngest"]],"One syllable: [the youngest]."],
    ["It's ___ (popular) app among teenagers.",[["the most popular"]],"Long adjective: [the most]."]
  ] });
P({ id: "sup-errors", lesson: "most-adj", type: "correct", belt: 2,
  items: [
    ["It's the most big city in Italy.",["It's the biggest city in Italy.","It is the biggest city in Italy."],"One syllable: [the biggest]."],
    ["She's the cleverest student of the class.",["She's the cleverest student in the class.","She is the cleverest student in the class."],"Places and groups: [in] the class."],
    ["This is the most good pizza I've ever had.",["This is the best pizza I've ever had.","This is the best pizza I have ever had."],"Irregular: good → [the best]."],
    ["Everest is highest mountain in the world.",["Everest is the highest mountain in the world."],"A superlative needs [the]."],
    ["It was the worse day of my life.",["It was the worst day of my life."],"bad → worse → [the worst]."],
    ["He's the more intelligent person I know.",["He's the most intelligent person I know.","He is the most intelligent person I know."],"Long adjective: [the most]."],
    ["It's one of the oldest city in Europe.",["It's one of the oldest cities in Europe.","It is one of the oldest cities in Europe."],"one of the + superlative + plural noun: [cities]."],
    ["This is the most easiest exercise.",["This is the easiest exercise."],"Not both: [the easiest]."],
    ["She's the happyest girl in the world.",["She's the happiest girl in the world.","She is the happiest girl in the world."],"Consonant + y → [-iest]."],
    ["It's the less expensive phone in the shop.",["It's the least expensive phone in the shop.","It is the least expensive phone in the shop."],"Superlative of less: [the least]."]
  ] });
P({ id: "sup-translate", lesson: "most-adj", type: "translate", belt: 2,
  items: [
    ["È il giorno più bello della mia vita.","",["It's the best day of my life.","It is the best day of my life.","It's the most beautiful day of my life.","This is the best day of my life."],"It's the best day of my life.","[the best] … of my life."],
    ["È la ragazza più alta della classe.","",["She's the tallest girl in the class.","She is the tallest girl in the class.","She's the tallest girl in her class."],"She's the tallest girl in the class.","[the tallest] … [in] the class."],
    ["È il film più noioso che abbia mai visto.","",["It's the most boring film I've ever seen.","It is the most boring film I have ever seen.","It's the most boring movie I've ever seen.","That's the most boring film I've ever seen."],"It's the most boring film I've ever seen.","[the most boring] + present perfect with ever."],
    ["Roma è una delle città più antiche d'Europa.","",["Rome is one of the oldest cities in Europe."],"Rome is one of the oldest cities in Europe.","[one of the oldest] + plural noun + in."],
    ["Qual è il modo più veloce per arrivarci?","",["What's the quickest way to get there?","What is the quickest way to get there?","What's the fastest way to get there?","What is the fastest way to get there?"],"What's the quickest way to get there?","[the quickest / fastest]."],
    ["È stato il peggior esame dell'anno.","",["It was the worst exam of the year.","That was the worst exam of the year."],"It was the worst exam of the year.","bad → [the worst]."],
    ["Questo è il telefono meno caro.","",["This is the least expensive phone.","This is the cheapest phone."],"This is the least expensive phone.","[the least expensive] / the cheapest."],
    ["Chi è la persona più divertente che conosci?","",["Who's the funniest person you know?","Who is the funniest person you know?"],"Who's the funniest person you know?","funny → [the funniest]."],
    ["È il negozio più vicino.","",["It's the nearest shop.","It is the nearest shop.","It's the closest shop.","It is the closest shop."],"It's the nearest shop.","[the nearest / closest]."],
    ["Agosto è il mese più caldo.","",["August is the hottest month.","August is the hottest month of the year."],"August is the hottest month.","hot → [the hottest] (double t)."]
  ] });
P({ id: "sup-text", lesson: "most-adj", type: "text", belt: 2, title: "A record-breaking country", instr: "Read the whole text first, then complete each gap with the superlative of the adjective in brackets.",
  parts: [
    ["","Canada is one of {1} (large) countries in the world, but it has one of {2} (small) populations for its size. Its {3} (long) river, the Mackenzie, is over 4,000 kilometres long, and {4} (high) mountain, Mount Logan, is almost 6,000 metres high."],
    ["","Many people think Toronto is {5} (beautiful) city, but for others Vancouver is {6} (good) place to live. Winter is {7} (bad) time to visit the north: it's {8} (cold) season, and the nights are {9} (dark) of the year. Summer is probably {10} (easy) time to travel around."]
  ],
  gaps: [
    [["the largest","the biggest"],"[the largest]."],
    [["the smallest"],"[the smallest]."],
    [["longest"],"After a possessive, no the: its [longest] river."],
    [["the highest","its highest"],"[the highest] mountain."],
    [["the most beautiful"],"Long adjective: [the most beautiful]."],
    [["the best"],"Irregular: good → [the best]."],
    [["the worst"],"Irregular: bad → [the worst]."],
    [["the coldest"],"[the coldest]."],
    [["the darkest"],"[the darkest]."],
    [["the easiest"],"Consonant + y → [the easiest]."]
  ] });
P({ id: "sup-form2", lesson: "most-adj", title: "-est or the most? Less common adjectives", type: "gap", belt: 3, instr: "Write the superlative of each adjective, with the. Where both forms are possible, either is accepted.",
  items: [
    ["brave → ___",[["the bravest","bravest"]],"Ending in -e: [+ -st]."],
    ["crowded → ___",[["the most crowded","most crowded"]],"Adjectives in -ed take [the most]."],
    ["strict → ___",[["the strictest","strictest"]],"One syllable: [the -est]."],
    ["healthy → ___",[["the healthiest","healthiest"]],"Two syllables in -y: y → [-iest]."],
    ["honest → ___",[["the most honest","most honest"]],"Two syllables, not in -y: [the most honest]."],
    ["wet → ___",[["the wettest","wettest"]],"One vowel + one consonant: double it + [-est]."],
    ["generous → ___",[["the most generous","most generous"]],"Long adjective: [the most] + adjective."],
    ["noisy → ___",[["the noisiest","noisiest"]],"Two syllables in -y: y → [-iest]."],
    ["tired → ___",[["the most tired","most tired"]],"Adjectives in -ed take [the most]."],
    ["quiet → ___",[["the quietest","quietest","the most quiet","most quiet"]],"Both forms are possible: [-est] or [the most]."],
    ["unusual → ___",[["the most unusual","most unusual"]],"Long adjective: [the most] + adjective."],
    ["lucky → ___",[["the luckiest","luckiest"]],"Two syllables in -y: y → [-iest]."],
    ["fun → ___",[["the most fun","most fun"]],"Fun is special: [the most fun]."],
    ["simple → ___",[["the simplest","simplest","the most simple","most simple"]],"Both forms are possible: [-est] or [the most]."],
    ["delicious → ___",[["the most delicious","most delicious"]],"Long adjective: [the most] + adjective."],
    ["narrow → ___",[["the narrowest","narrowest","the most narrow","most narrow"]],"Both forms are possible: [-est] or [the most]."],
    ["clever → ___",[["the cleverest","cleverest","the most clever","most clever"]],"Both forms are possible: [-est] or [the most]."],
    ["polite → ___",[["the most polite","most polite","the politest","politest"]],"Both forms are possible: [the most polite] is more common."]
  ] });
P({ id: "sup-least", lesson: "most-adj", title: "The least and one of the", type: "gap", belt: 3, instr: "Complete the sentences with the least, one of the or a superlative form.",
  items: [
    ["This is ___ (expensive) restaurant in town: a pizza costs only five euros! (lowest degree)",[["the least expensive"]],"[the least] + adjective."],
    ["Rome is ___ (old) cities in Europe. (one of)",[["one of the oldest"]],"[one of the] + superlative + plural noun."],
    ["For me, geography is ___ (interesting) subject of all. (lowest degree)",[["the least interesting"]],"[the least interesting]."],
    ["She's ___ (good) players in the team. (one of)",[["one of the best"]],"[one of the best] + plural."],
    ["It was ___ (bad) day of my life.",[["the worst"]],"[the worst]."],
    ["That's ___ (funny) joke I've ever heard.",[["the funniest"]],"[the funniest] + I've ever heard."],
    ["Walking is ___ (dangerous) way to travel. (lowest degree)",[["the least dangerous"]],"[the least dangerous]."],
    ["Venice is ___ (beautiful) cities in the world. (one of)",[["one of the most beautiful"]],"[one of the most] + adjective + plural noun."]
  ] });
P({ id: "sup-sent2", lesson: "most-adj", title: "-est or the most? In sentences (less common adjectives)", type: "gap", belt: 3, instr: "Complete the sentences with the superlative of the adjective in brackets. Where both forms are possible, either is accepted.",
  items: [
    ["In August this is ___ (crowded) beach on the coast.",[["the most crowded"]],"Adjectives in -ed take [the most]."],
    ["Of all my friends, Luca is ___ (generous).",[["the most generous"]],"Long adjective: [the most] + adjective."],
    ["Swimming is one of ___ (healthy) sports you can do.",[["the healthiest"]],"Two syllables in -y: y → [-iest]."],
    ["That was ___ (fun) holiday I've ever had!",[["the most fun"]],"Fun is special: [the most fun]."],
    ["She's ___ (honest) person I know: she never lies.",[["the most honest"]],"Two syllables, not in -y: [the most honest]."],
    ["___ (simple) solution is often the best one.",[["the simplest","the most simple"]],"Both forms are possible: [-est] or [the most]."],
    ["It's ___ (narrow) street in the old town: you can touch both walls!",[["the narrowest","the most narrow"]],"Both forms are possible: [-est] or [the most]."],
    ["After the walk, I was ___ (tired) person in the group.",[["the most tired"]],"Adjectives in -ed take [the most]."],
    ["My brother is ___ (lucky) person in our family: he always wins at cards.",[["the luckiest"]],"Two syllables in -y: y → [-iest]."],
    ["That's ___ (unusual) pet I've ever seen – a snake in a flat!",[["the most unusual"]],"Long adjective: [the most] + adjective."],
    ["Tuesday is ___ (quiet) day at the gym.",[["the quietest","the most quiet"]],"Both forms are possible: [-est] or [the most]."],
    ["This is ___ (delicious) cake I've ever tasted.",[["the most delicious"]],"Long adjective: [the most] + adjective."]
  ] });

/* ---------- The superlative with adverbs ---------- */
P({ id: "most-adv-mc", lesson: "most-adv", type: "mc", belt: 3,
  items: [
    ["Who works ___ in your family?",["the hardest","the most hard","the most hardly"],0,"[the hardest]."],
    ["Who can jump ___ highest?",["the","more","most"],0,"Superlative adverb: [the highest]."],
    ["Of all the players, she plays ___.",["the best","the better","the most well"],0,"well → [the best]."],
    ["He arrived ___ of all the guests.",["the latest","the most late","later"],0,"late → [the latest]."],
    ["Which student answered ___?",["the most correctly","the correctliest","more correctly"],0,"-ly: [the most correctly]."],
    ["Who lives ___ from school?",["the furthest","the most far","further"],0,"far → [the furthest]."],
    ["Who speaks ___ in your class? We can never hear her.",["the most quietly","the quietliest","the most quiet"],0,"-ly adverb: [the most quietly]."]
  ] });
P({ id: "most-adv-gap", lesson: "most-adv", type: "gap", belt: 3, instr: "Complete the sentences with the superlative of the adverb in brackets.",
  items: [
    ["Who runs ___ (fast) in your class?",[["the fastest","fastest"]],"Short adverb: [the fastest]."],
    ["Of all the students, Marta speaks English ___ (well).",[["the best","best"]],"well → [the best]."],
    ["Which of you gets up ___ (early)?",[["the earliest","earliest"]],"early → [the earliest]."],
    ["He answered ___ (quickly) of all.",[["the most quickly","most quickly"]],"-ly adverb: [the most quickly]."],
    ["Who works ___ (hard) in your family?",[["the hardest","hardest"]],"[the hardest]."],
    ["Of the three cars, this one goes ___ (far) on one litre of petrol.",[["the furthest","the farthest","furthest","farthest"]],"far → [the furthest]."],
    ["She drives ___ (carefully) of all my friends.",[["the most carefully","most carefully"]],"[the most carefully]."],
    ["Who sang ___ (badly) at the karaoke?",[["the worst","worst"]],"badly → [the worst]."]
  ] });
P({ id: "most-adv-order", lesson: "most-adv", type: "order", belt: 3,
  items: [
    ["the / hardest / works / in / she / the / class",["She works the hardest in the class."],"Superlative adverb: [the hardest]."],
    ["fastest / who / the / swims",["Who swims the fastest?"],"[the fastest]."],
    ["best / she / of / all / dances / the",["She dances the best of all."],"[the best of all]."],
    ["earliest / the / arrived / he",["He arrived the earliest."],"[the earliest]."],
    ["most / carefully / the / drives / my / mum",["My mum drives the most carefully."],"[the most carefully]."],
    ["hardest / who / the / studies / in / your / class",["Who studies the hardest in your class?"],"[the hardest]."]
  ] });
P({ id: "most-adv-correct", lesson: "most-adv", type: "correct", belt: 3,
  items: [
    ["Who runs the most fast in your family?",["Who runs the fastest in your family?"],"Short adverb: [the fastest]."],
    ["She speaks English the most well of all.",["She speaks English the best of all."],"well → [the best]."],
    ["He drives the most careful of my friends.",["He drives the most carefully of my friends."],"Adverb: [the most carefully]."],
    ["Who got up the most early?",["Who got up the earliest?","Who got up earliest?"],"early → [the earliest]."],
    ["Of the three, Leo sang the baddest.",["Of the three, Leo sang the worst."],"badly → [the worst]."],
    ["Who lives the most far from here?",["Who lives the furthest from here?","Who lives the farthest from here?"],"far → [the furthest]."]
  ] });
P({ id: "most-adv-translate", lesson: "most-adv", type: "translate", belt: 3,
  items: [
    ["Chi corre più veloce di tutti?","",["Who runs the fastest?","Who runs fastest?","Who runs the fastest of all?"],"Who runs the fastest?","[the fastest]."],
    ["Lei canta meglio di tutti.","",["She sings the best.","She sings best of all.","She sings the best of all."],"She sings the best.","well → [the best]."],
    ["Chi si è alzato prima di tutti?","",["Who got up the earliest?","Who got up earliest?","Who got up first?"],"Who got up the earliest?","[the earliest]."],
    ["Lui ha lavorato più duramente di tutti.","",["He worked the hardest.","He worked the hardest of all.","He worked hardest of all."],"He worked the hardest.","[the hardest]."],
    ["Chi abita più lontano?","",["Who lives the furthest away?","Who lives the farthest away?","Who lives furthest away?","Who lives the furthest?"],"Who lives the furthest away?","[the furthest]."],
    ["Ha risposto più gentilmente di tutti.","lei",["She answered the most politely of all.","She answered the most kindly of all.","She replied the most politely of all."],"She answered the most politely of all.","[the most politely]."]
  ] });

/* ---------- The superlative with nouns and verbs ---------- */
P({ id: "most-nv-mc", lesson: "most-nv", type: "mc", belt: 3,
  items: [
    ["Who reads ___ in your class?",["the most","the more","most of"],0,"Verb + [the most]."],
    ["This city has ___ traffic in Italy.",["the most","the more","the many"],0,"[the most] + noun."],
    ["She got ___ votes and lost the election.",["the fewest","the less","the fewer"],0,"Plural noun: [the fewest]."],
    ["Which car uses ___ petrol?",["the least","the fewest","the less"],0,"Uncountable: [the least]."],
    ["I like summer ___.",["the most","the more","most of"],0,"Verb + [the most]."],
    ["He has ___ experience of all the candidates.",["the most","the more","the many"],0,"[the most] + uncountable noun."],
    ["Which of you watches TV ___?",["the least","the less","the fewest"],0,"Verb + [the least]."],
    ["Who made ___ mistakes in the test?",["the fewest","the less","the most few"],0,"Plural noun: [the fewest]."]
  ] });
P({ id: "most-nv-gap", lesson: "most-nv", type: "gap", belt: 3, instr: "Complete the sentences with the most, the least or the fewest, and the noun in brackets if there is one. + means the largest amount, – the smallest.",
  items: [
    ["Who has ___ (+ money) in your family?",[["the most money"]],"[the most] + noun."],
    ["Marco made ___ (– mistakes) in the class: only one!",[["the fewest mistakes"]],"Plural noun, lowest number: [the fewest]."],
    ["Which country has ___ (+ people) in the world?",[["the most people"]],"[the most] + plural noun."],
    ["I spent ___ (– money) of all of us: just two euros.",[["the least money"]],"Uncountable noun, lowest amount: [the least]."],
    ["Who sleeps ___ (+) in your family?",[["the most"]],"Verb + [the most]."],
    ["Which team scored ___ (+ goals) this season?",[["the most goals"]],"[the most] + plural noun."],
    ["She works ___ (–) of all my friends, but she earns the most!",[["the least"]],"Verb + [the least]."],
    ["Our school has ___ (– students) in the town: only two hundred.",[["the fewest students"]],"[the fewest] + plural noun."]
  ] });
P({ id: "most-nv-order", lesson: "most-nv", type: "order", belt: 3,
  items: [
    ["most / who / the / reads",["Who reads the most?"],"Verb + [the most]."],
    ["the / fewest / she / mistakes / made",["She made the fewest mistakes."],"[the fewest] + plural noun."],
    ["the / most / has / he / money",["He has the most money."],"[the most] + noun."],
    ["least / I / the / of / slept / all",["I slept the least of all."],"Verb + [the least]."],
    ["this / like / song / I / the / most",["I like this song the most."],"Verb + object + [the most]."]
  ] });
P({ id: "most-nv-correct", lesson: "most-nv", type: "correct", belt: 3,
  items: [
    ["Who has the more money in your family?",["Who has the most money in your family?"],"Superlative: [the most]."],
    ["She made the less mistakes.",["She made the fewest mistakes."],"Plural noun: [the fewest]."],
    ["I like the most this song.",["I like this song the most.","I like this song most."],"Verb + object + [the most]."],
    ["Which country has the more inhabitants?",["Which country has the most inhabitants?"],"[the most] + plural noun."],
    ["He spends the fewest money of us all.",["He spends the least money of us all."],"Uncountable: [the least]."],
    ["Who sleeps the more in your family?",["Who sleeps the most in your family?","Who sleeps most in your family?"],"Superlative: [the most]."]
  ] });
P({ id: "most-nv-translate", lesson: "most-nv", type: "translate", belt: 3,
  items: [
    ["Chi ha più amici?","fra tutti",["Who has the most friends?","Who's got the most friends?"],"Who has the most friends?","[the most] + plural noun."],
    ["Questa è la squadra che ha segnato più gol.","",["This is the team that scored the most goals.","This is the team which scored the most goals.","This team scored the most goals."],"This is the team that scored the most goals.","[the most goals]."],
    ["Chi dorme di più nella tua famiglia?","",["Who sleeps the most in your family?","Who sleeps most in your family?"],"Who sleeps the most in your family?","Verb + [the most]."],
    ["Ho speso meno di tutti.","",["I spent the least.","I spent the least of all.","I spent the least money of all.","I spent the least of everyone."],"I spent the least.","[the least]."],
    ["Chi ha fatto meno errori?","",["Who made the fewest mistakes?"],"Who made the fewest mistakes?","[the fewest] + plural noun."],
    ["Quale stagione ti piace di più?","",["Which season do you like the most?","Which season do you like best?","Which season do you like most?","Which season do you like the best?"],"Which season do you like the most?","Verb + [the most / best]."]
  ] });

/* ---------- How big is the difference? ---------- */
P({ id: "mod-mc", lesson: "how-much", type: "mc", belt: 3,
  items: [
    ["The test was ___ harder than I expected.",["much","very","too"],0,"[much] + comparative."],
    ["She's ___ the best student in the class.",["by far","much","very"],0,"[by far] + superlative."],
    ["Could you walk ___ more slowly? I can't keep up.",["a bit","very","too"],0,"Small difference: [a bit]."],
    ["The film was good, but the book was ___ better.",["even","very","more"],0,"[even] better = ancora meglio."],
    ["It's ___ colder today than yesterday.",["much","very","more"],0,"Before a comparative: [much]."],
    ["Can you speak ___ more slowly, please?",["a bit","very","too"],0,"A small difference: [a bit] + comparative."],
    ["My new school is ___ bigger than my old one.",["far","very","too"],0,"A big difference: [far] + comparative."],
    ["Their house is ___ as ours: 200 square metres against 100.",["twice as big","twice bigger","two times bigger"],0,"Multiplied: [twice as big as]."],
    ["My brother is ___ as tall as my dad – just one centimetre shorter.",["nearly","much","far"],0,"Almost equal: [nearly as tall as]."],
    ["The film isn't ___ as good as the book: the book is much better.",["nearly","even","by far"],0,"Far from equal: [not nearly as good as]."],
    ["Turin is the fourth ___ city in Italy.",["biggest","bigger","big"],0,"Rank + superlative: [the fourth biggest]."],
    ["Don't worry – you're ___ clever as your sister.",["just as","just","as just"],0,"Exactly equal: [just as clever as]."],
    ["I like this song ___ than the other one.",["much more","more much","much"],0,"Verb + object + [much more]."]
  ] });
P({ id: "mod-gap", lesson: "how-much", type: "gap", belt: 3, instr: "Complete the sentences. Use the words in brackets.",
  items: [
    ["It's ___ (much / cold) today than yesterday.",[["much colder"]],"[much] + comparative."],
    ["Your new flat is ___ (a bit / big) than the old one.",[["a bit bigger"]],"Small difference: [a bit bigger]."],
    ["The second test was ___ (even / difficult) than the first.",[["even more difficult"]],"[even more difficult]."],
    ["She's ___ (by far / good) player in the team.",[["by far the best"]],"[by far the best]."],
    ["This hotel is ___ (far / comfortable) than the other one.",[["far more comfortable"]],"[far] + comparative."],
    ["It's ___ (slightly / cheap) online.",[["slightly cheaper"]],"[slightly] + comparative."],
    ["The new phone is ___ (three times / expensive) my old one.",[["three times as expensive as"]],"Multiplied: [three times as expensive as]."],
    ["Your test was ___ (nearly / good) mine: just one point less.",[["nearly as good as","almost as good as"]],"Almost equal: [nearly as good as]."],
    ["This flat is ___ (nowhere near / big) the old one: it's tiny!",[["nowhere near as big as"]],"Far from equal: [nowhere near as big as]."],
    ["Milan is ___ (second / big) city in Italy.",[["the second biggest","the second largest"]],"Rank + superlative: [the second biggest]."],
    ["You're ___ (just / clever) your sister.",[["just as clever as"]],"Exactly equal: [just as clever as]."]
  ] });
P({ id: "mod-order", lesson: "how-much", type: "order", belt: 3,
  items: [
    ["much / is / better / this / one",["This one is much better.","Is this one much better?"],"[much] + comparative."],
    ["far / is / expensive / more / it",["It is far more expensive.","Is it far more expensive?"],"[far] + comparative."],
    ["bit / a / taller / I'm / now",["I'm a bit taller now."],"[a bit] + comparative."],
    ["lot / a / this / is / easier / test",["This test is a lot easier.","Is this test a lot easier?"],"[a lot] + comparative."],
    ["slightly / it's / cheaper / online",["It's slightly cheaper online."],"[slightly] + comparative."],
    ["even / is / worse / the / second / film",["The second film is even worse.","Is the second film even worse?"],"[even] + comparative: worse than you expected."],
    ["as / twice / is / big / as / ours / their / garden",["Their garden is twice as big as ours."],"[twice as big as]."],
    ["nearly / as / good / isn't / it / as / the / book",["It isn't nearly as good as the book."],"[not nearly as good as]."]
  ] });
P({ id: "mod-errors", lesson: "how-much", type: "correct", belt: 3,
  items: [
    ["It's very more expensive.",["It's much more expensive.","It's far more expensive.","It's a lot more expensive."],"[much / far / a lot] + comparative."],
    ["My new school is very bigger than my old one.",["My new school is much bigger than my old one.","My new school is far bigger than my old one.","My new school is a lot bigger than my old one."],"Not very: [much] + comparative."],
    ["Can you speak a bit more slow?",["Can you speak a bit more slowly?"],"Adverb: a bit [more slowly]."],
    ["This test is a lot of easier.",["This test is a lot easier."],"[a lot] + comparative, without of."],
    ["Today is a bit more cold.",["Today is a bit colder.","It's a bit colder today.","Today is a little colder.","It's a little colder today."],"One syllable: [colder]."],
    ["Their garden is twice bigger than ours.",["Their garden is twice as big as ours."],"Multiplied: [twice as big as]."],
    ["He's nearly tall as his dad.",["He's nearly as tall as his dad.","He is nearly as tall as his dad."],"[nearly as tall as]."],
    ["Naples is the third bigger city in Italy.",["Naples is the third biggest city in Italy.","Naples is the third largest city in Italy."],"Rank + superlative: [the third biggest]."]
  ] });
P({ id: "mod-translate", lesson: "how-much", type: "translate", belt: 3,
  items: [
    ["Oggi fa molto più freddo.","",["It's much colder today.","Today it's much colder.","It's a lot colder today.","It's far colder today."],"It's much colder today.","[much] + comparative."],
    ["Puoi parlare un po' più piano?","più lentamente",["Can you speak a bit more slowly?","Can you speak a little more slowly?","Could you speak a bit more slowly?","Could you speak a little more slowly?"],"Can you speak a bit more slowly?","[a bit] + comparative."],
    ["Il treno è molto più veloce dell'autobus.","",["The train is much faster than the bus.","The train is far faster than the bus.","The train is a lot faster than the bus."],"The train is much faster than the bus.","[much] + comparative + than."],
    ["Questo è leggermente più caro.","",["This is slightly more expensive.","This one is slightly more expensive.","This is a bit more expensive.","This is a little more expensive."],"This is slightly more expensive.","[slightly] + comparative."],
    ["Il secondo esame era molto meno difficile.","",["The second exam was much less difficult.","The second exam was far less difficult.","The second exam was a lot less difficult.","The second exam was much easier."],"The second exam was much less difficult.","[much less] + adjective."],
    ["Casa loro è grande il doppio della nostra.","",["Their house is twice as big as ours.","Their house is twice the size of ours."],"Their house is twice as big as ours.","[twice as big as]."],
    ["Milano è la seconda città più grande d'Italia.","",["Milan is the second biggest city in Italy.","Milan is the second largest city in Italy.","Milan is Italy's second biggest city.","Milan is Italy's second largest city."],"Milan is the second biggest city in Italy.","[the second biggest]."],
    ["Il film non è neanche lontanamente bello come il libro.","",["The film isn't nearly as good as the book.","The film is nowhere near as good as the book.","The film is not nearly as good as the book.","The movie isn't nearly as good as the book.","The movie is nowhere near as good as the book."],"The film isn't nearly as good as the book.","[not nearly as good as]."]
  ] });

/* ---------- More and more, the more … the better ---------- */
P({ id: "change-mc", lesson: "change", type: "mc", belt: 3,
  items: [
    ["The more I sleep, ___ I feel.",["the more tired","more tired","the most tired"],0,"[the more …, the more …]."],
    ["Prices are getting ___.",["higher and higher","more and more high","highest and highest"],0,"Short adjective: [higher and higher]."],
    ["The sooner you start, ___.",["the better","the best","better"],0,"[the better]."],
    ["English is ___ important for finding a job.",["more and more","most and most","much and much"],0,"[more and more] + long adjective."],
    ["The more you read, ___ you learn.",["the more","more","the most"],0,"[the more …, the more …]."],
    ["The ___ I think about it, the more I like the idea.",["more","most","much"],0,"[The more …, the more …]."],
    ["I go to the cinema ___ these days: tickets are so expensive.",["less and less","fewer and fewer","less and fewer"],0,"Verb + [less and less]."]
  ] });
P({ id: "change-gap", lesson: "change", type: "gap", belt: 3, instr: "Complete the sentences with the words in brackets.",
  items: [
    ["The days are getting ___ (long / and / long).",[["longer and longer"]],"Comparative [and] comparative."],
    ["The ___ (soon) we leave, the ___ (good).",[["sooner"],["better"]],"[The sooner, the better]."],
    ["Phones are getting ___ (expensive / and / expensive).",[["more and more expensive"]],"Long adjective: [more and more expensive]."],
    ["The ___ (much) you practise, the ___ (good) you get.",[["more"],["better"]],"[The more …, the better …]."],
    ["I see my old school friends ___ (little / and / little).",[["less and less"]],"Verb + [less and less]."],
    ["___ (many / and / many) people work from home these days.",[["More and more"]],"[More and more] + plural noun."],
    ["The ___ (old) I get, the ___ (wise) I become.",[["older"],["wiser"]],"[The + comparative …, the + comparative …]."],
    ["It's getting ___ (dark) and ___ (dark).",[["darker"],["darker"]],"[darker and darker]."]
  ] });
P({ id: "change-order", lesson: "change", type: "order", belt: 3,
  items: [
    ["more / the / the / merrier",["The more, the merrier."],"Fixed phrase: [The more, the merrier]."],
    ["and / colder / getting / it's / colder",["It's getting colder and colder."],"[colder and colder]."],
    ["sooner / the / better / the",["The sooner the better."],"[The sooner, the better]."],
    ["more / and / more / popular / becoming / it's",["It's becoming more and more popular."],"[more and more] + long adjective."],
    ["harder / and / harder / is / it / getting",["It is getting harder and harder."],"[harder and harder]."],
    ["the / more / the / better",["The more the better.","The more, the better."],"[The more, the better]."]
  ] });
P({ id: "change-correct", lesson: "change", type: "correct", belt: 3,
  items: [
    ["More you study, more you learn.",["The more you study, the more you learn."],"[The more …, the more …]."],
    ["Bigger it is, better it is.",["The bigger it is, the better it is.","The bigger, the better."],"[The …-er, the …-er]."],
    ["The sooner we leave, the early we arrive.",["The sooner we leave, the earlier we arrive.","The sooner we leave, the earlier we'll arrive."],"Both parts need a comparative: [the earlier]."],
    ["It's getting more and more cold.",["It's getting colder and colder.","It is getting colder and colder."],"Short adjective: [colder and colder]."],
    ["He's more and more tall every year.",["He's taller and taller every year.","He is taller and taller every year.","He gets taller every year."],"[taller and taller]."],
    ["The more I practise, the more good I get.",["The more I practise, the better I get.","The more I practice, the better I get."],"good → [better]."]
  ] });
P({ id: "change-translate", lesson: "change", type: "translate", belt: 3,
  items: [
    ["Più studi, più impari.","",["The more you study, the more you learn."],"The more you study, the more you learn.","[The more …, the more …]."],
    ["Prima è, meglio è.","",["The sooner, the better."],"The sooner, the better.","[The sooner, the better]."],
    ["Fa sempre più caldo.","",["It's getting hotter and hotter.","It is getting hotter and hotter.","It's getting warmer and warmer."],"It's getting hotter and hotter.","[hotter and hotter]."],
    ["Diventa sempre più difficile.","",["It's getting more and more difficult.","It is getting more and more difficult.","It's getting harder and harder."],"It's getting more and more difficult.","Long adjective: [more and more difficult]."],
    ["Più dormo, più sono stanco.","",["The more I sleep, the more tired I am.","The more I sleep, the more tired I feel.","The more I sleep, the more tired I get."],"The more I sleep, the more tired I am.","[The more …, the more tired …]."],
    ["Più leggo, più imparo.","",["The more I read, the more I learn."],"The more I read, the more I learn.","[The more …, the more …]."],
    ["Ci sono sempre meno negozi in centro.","",["There are fewer and fewer shops in the centre.","There are fewer and fewer shops in the city centre.","There are fewer and fewer shops in the town centre."],"There are fewer and fewer shops in the centre.","Plural noun: [fewer and fewer]."]
  ] });
