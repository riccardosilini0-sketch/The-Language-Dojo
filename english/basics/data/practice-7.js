/* English Basics — practice for the "Towards B1" lessons (November 2026). Same formats as practice-1.js. */

/* ---------- adjectives and adverbs ---------- */
P({ id: "aa-gap", lesson: "adj-adv", type: "gap", belt: 2, instr: "Complete the sentences with the adverb of the adjective in brackets.", items: [
  ["Please speak ___ (slow). I can't understand.", [["slowly"]], "[slowly]."],
  ["She plays the guitar very ___ (good).", [["well"]], "good → [well]."],
  ["He finished the test ___ (easy).", [["easily"]], "-y → [-ily]."],
  ["Don't drive so ___ (fast)!", [["fast"]], "[fast] has no -ly."],
  ["I worked ___ (hard) all weekend.", [["hard"]], "[hard]."],
  ["The children were playing ___ (happy) in the garden.", [["happily"]], "[happily]."],
  ["I sang ___ (terrible) at the concert.", [["terribly"]], "-le → [-ly]."],
  ["She opened the door ___ (quiet).", [["quietly"]], "[quietly]."],
  ["We got up ___ (late) on Sunday.", [["late"]], "[late]."],
  ["Hold the baby ___ (gentle).", [["gently"]], "-le → [-ly]: gently."]
] });
P({ id: "aa-mc", lesson: "adj-adv", type: "mc", belt: 2, items: [
  ["You look ___ today.", ["tired", "tiredly", "tiring"], 0, "After look: adjective."],
  ["He's a ___ driver.", ["careful", "carefully", "care"], 0, "Before a noun: adjective."],
  ["He drives ___.", ["carefully", "careful", "carefuly"], 0, "How he drives: adverb."],
  ["This pizza tastes ___!", ["great", "greatly", "well"], 0, "After taste: adjective."],
  ["I ___ know him: we've only met once.", ["hardly", "hard", "hardy"], 0, "[hardly] = quasi per niente."],
  ["She speaks ___.", ["English well", "well English", "English good"], 0, "Verb + object + adverb."],
  ["The team played ___ and lost 4–0.", ["badly", "bad", "worse"], 0, "Adverb: [badly]."],
  ["It's an ___ exercise.", ["easy", "easily", "easiest"], 0, "Before a noun: adjective."]
] });
P({ id: "aa-errors", lesson: "adj-adv", type: "correct", belt: 3, items: [
  ["She sings very good.", ["She sings very well."], "[well]."],
  ["He answered the question quick.", ["He answered the question quickly."], "[quickly]."],
  ["I studied hardly for the test.", ["I studied hard for the test."], "[hard]."],
  ["He speaks fluently Spanish.", ["He speaks Spanish fluently."], "Verb + object + adverb."],
  ["The flowers smell beautifully.", ["The flowers smell beautiful."], "After smell: adjective."],
  ["She runs very fastly.", ["She runs very fast."], "[fast]."]
] });

/* ---------- reflexive ---------- */
P({ id: "rf-gap", lesson: "reflexive", type: "gap", belt: 3, instr: "Complete the sentences with a reflexive pronoun or each other.", items: [
  ["Be careful with that knife! You'll cut ___.", [["yourself"]], "[yourself]."],
  ["We really enjoyed ___ at the party.", [["ourselves"]], "[ourselves]."],
  ["Did she make that dress ___? It's amazing!", [["herself"]], "Emphasis: [herself]."],
  ["Paolo and Giulia call ___ every evening.", [["each other", "one another"]], "Reciprocal: [each other]."],
  ["My grandad lives by ___.", [["himself"]], "[by himself] = alone."],
  ["The kids made breakfast ___ this morning.", [["themselves"]], "[themselves]."],
  ["Please help ___ to drinks, everyone!", [["yourselves"]], "Plural: [yourselves]."],
  ["I taught ___ to play the guitar.", [["myself"]], "[myself]."],
  ["The door closed by ___.", [["itself"]], "[itself]."],
  ["My sister and I look like ___, but we're not twins.", [["each other", "one another"]], "[each other]."]
] });
P({ id: "rf-errors", lesson: "reflexive", type: "correct", belt: 3, items: [
  ["I wake myself up at 6.30.", ["I wake up at 6.30."], "Not reflexive: [wake up]."],
  ["He dressed himself and went out.", ["He got dressed and went out.", "He dressed and went out."], "[get dressed]."],
  ["We met ourselves in the park.", ["We met in the park."], "[meet]."],
  ["Marco and Luca hate themselves. They always fight.", ["Marco and Luca hate each other. They always fight.", "Marco and Luca hate one another. They always fight."], "Reciprocal: [each other]."],
  ["I always relax myself after school.", ["I always relax after school."], "[relax]."],
  ["She lives by her own.", ["She lives by herself.", "She lives on her own."], "[by herself] / [on her own]."]
] });
P({ id: "rf-translate", lesson: "reflexive", type: "translate", belt: 3, items: [
  T("Mi alzo alle sette.", "", ["I get up at seven.", "I get up at 7."], "[get up], not reflexive."),
  T("Ci siamo divertiti molto.", "", ["We enjoyed ourselves a lot.", "We had a great time.", "We had a lot of fun.", "We really enjoyed ourselves."], "[enjoy ourselves]."),
  T("Si sono conosciuti a scuola.", "", ["They met at school."], "[meet]."),
  T("L'ho fatto da solo.", "", ["I did it by myself.", "I did it myself.", "I did it on my own."], "[by myself]."),
  T("Si scrivono ogni giorno.", "loro due", ["They write to each other every day.", "They text each other every day.", "They write to one another every day."], "[each other]."),
  T("Non preoccuparti!", "", ["Don't worry!"], "[worry], not reflexive.")
] });

/* ---------- movement ---------- */
P({ id: "mv-gap", lesson: "movement", type: "gap", belt: 2, instr: "Complete the sentences with into, out of, off, across, through, along, past, over or towards.", items: [
  ["She jumped ___ the swimming pool.", [["into"]], "[into]."],
  ["Get ___ the car – we're here!", [["out of"]], "[out of]."],
  ["Be careful not to fall ___ your bike.", [["off"]], "[off]."],
  ["We walked ___ the bridge to the other side of the river.", [["across", "over"]], "[across]."],
  ["The train goes ___ a long tunnel under the mountains.", [["through"]], "[through]."],
  ["Let's walk ___ the beach.", [["along"]], "[along]."],
  ["Go ___ the post office and the school is on the right.", [["past"]], "[past]."],
  ["The horse jumped ___ the fence.", [["over"]], "[over]."],
  ["A big dog was running ___ me! I was terrified.", [["towards", "toward", "at"]], "[towards]."],
  ["The thief came in ___ the kitchen window.", [["through"]], "[through]."]
] });
P({ id: "mv-mc", lesson: "movement", type: "mc", belt: 2, items: [
  ["She walked ___ the room and sat down.", ["into", "in", "inside of"], 0, "Movement: [into]."],
  ["We swam ___ the lake.", ["across", "through", "along"], 0, "Flat surface: [across]."],
  ["We drove ___ the forest.", ["through", "across", "over"], 0, "Space with sides: [through]."],
  ["The cat jumped ___ the table.", ["onto", "into", "through"], 0, "Onto a surface: [onto]."],
  ["He fell ___ the ladder.", ["off", "from of", "out"], 0, "[off]."],
  ["We cycled ___ the canal for 20 km.", ["along", "across", "through"], 0, "[along]."],
  ["Walk ___ the hill to see the view.", ["up", "on", "over of"], 0, "[up]."],
  ["Take the keys ___ your pocket.", ["out of", "off", "from out"], 0, "[out of]."]
] });

/* ---------- adjective order ---------- */
P({ id: "ao-order", lesson: "adj-order", type: "order", belt: 3, items: [
  ["car / a / red / fast", ["a fast red car"], "Opinion / quality → colour."],
  ["old / a / house / beautiful", ["a beautiful old house"], "Opinion → age."],
  ["leather / black / a / bag / small", ["a small black leather bag"], "Size → colour → material."],
  ["Italian / delicious / food", ["delicious Italian food"], "Opinion → origin."],
  ["wooden / table / a / round / big", ["a big round wooden table"], "Size → shape → material."],
  ["new / white / trainers / some", ["some new white trainers"], "Age → colour."],
  ["cat / black and white / a / lovely", ["a lovely black and white cat"], "Opinion → colours."],
  ["cotton / a / T-shirt / blue / nice", ["a nice blue cotton T-shirt"], "Opinion → colour → material."]
] });
P({ id: "ao-gap", lesson: "adj-order", type: "gap", belt: 3, instr: "Complete the sentences with one or ones.", items: [
  ["I don't like this shirt. Can I see the blue ___?", [["one"]], "Singular: [one]."],
  ["These shoes are too small. Have you got bigger ___?", [["ones"]], "Plural: [ones]."],
  ["Which cake would you like? – The chocolate ___, please.", [["one"]], "[one]."],
  ["My old headphones broke, so I bought new ___.", [["ones"]], "[ones]."],
  ["This phone is expensive. Is there a cheaper ___?", [["one"]], "[one]."],
  ["The red apples are sweeter than the green ___.", [["ones"]], "[ones]."]
] });
P({ id: "ao-errors", lesson: "adj-order", type: "correct", belt: 3, items: [
  ["I bought a jacket black.", ["I bought a black jacket."], "Adjective before the noun."],
  ["They are greats players.", ["They are great players."], "No plural for adjectives."],
  ["She has a leather small bag.", ["She has a small leather bag."], "Size → material."],
  ["I prefer the green.", ["I prefer the green one.", "I prefer the green ones."], "[one / ones]."],
  ["We stayed in an old lovely hotel.", ["We stayed in a lovely old hotel."], "Opinion first."]
] });

/* ---------- bridge review ---------- */
P({ id: "br-text", lesson: "review", type: "text", belt: 3, title: "A walk in the mountains", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A walk in the mountains"],
    ["", "Last Sunday my brother and I went for a walk in the mountains by {1}. We left {2} – at six in the morning – and walked {3} a narrow path {4} the river. Then we went {5} a dark forest and {6} a small wooden bridge."],
    ["", "My brother walks very {7}, so I had to walk {8} to stay with him. At the top we sat down and looked at {9} other: we were tired but happy. We really enjoyed {10}!"],
    ["", "On the way back we stopped at a {11} old mountain hut and had some {12} hot chocolate. It was the best I've ever had."]
  ],
  gaps: [
    [["ourselves"], "[by ourselves]."], [["early"], "[early]."], [["along", "up", "on", "down"], "[along] a path."], [["beside", "by", "near", "along"], "[beside] the river."],
    [["through", "into"], "[through] a forest."], [["across", "over"], "[across] a bridge."], [["fast", "quickly"], "Adverb: [fast]."], [["quickly", "fast", "faster"], "Adverb: [quickly]."],
    [["each"], "[each other]."], [["ourselves"], "[enjoyed ourselves]."], [["lovely", "nice", "beautiful", "small", "little", "charming"], "Opinion → age."], [["delicious", "lovely", "nice", "good"], "Opinion adjective."]
  ] });
