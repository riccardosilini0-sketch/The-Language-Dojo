/* Comparatives and Superlatives — practice batteries (part 1).
   Formats (see english/basics/data/practice-1.js): mc, gap, correct, rewrite, order, translate, halves, text, sort.
   Contractions and full forms are accepted automatically. */
const P = x => GL.batteries.push(x);
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- comparatives ---------- */
P({ id: "cmp-gap", lesson: "comparatives", type: "gap", belt: 1, instr: "Complete the sentences with the comparative form of the adjectives in brackets and than.", items: [
  ["My brother is ___ (tall) me.", [["taller than"]], "One syllable: [-er] + than."],
  ["A plane is ___ (fast) a train.", [["faster than"]], "One syllable: [faster than]."],
  ["Today is ___ (hot) yesterday.", [["hotter than"]], "One vowel + one consonant: [hotter]."],
  ["This exercise is ___ (easy) the last one.", [["easier than"]], "-y → [-ier]: easier."],
  ["Gold is ___ (expensive) silver.", [["more expensive than"]], "Long adjective: [more] expensive."],
  ["Your marks are ___ (good) mine.", [["better than"]], "good → [better]."],
  ["The weather in November is ___ (bad) in October.", [["worse than"]], "bad → [worse]."],
  ["Elephants are ___ (big) horses.", [["bigger than"]], "Double the g: [bigger]."],
  ["This film is ___ (interesting) the book.", [["more interesting than"]], "Long adjective: [more] interesting."],
  ["My new phone is ___ (thin) my old one.", [["thinner than"]], "Double the n: [thinner]."],
  ["Milan is ___ (far) from here than Verona.", [["further", "farther"]], "far → [further / farther]."],
  ["My grandma is ___ (happy) now that she lives with us.", [["happier"]], "-y → [-ier]: happier."]
] });
P({ id: "cmp-mc", lesson: "comparatives", type: "mc", belt: 1, items: [
  ["My sister is ___ than me.", ["older", "more old", "oldest"], 0, "One syllable: [older]."],
  ["This test is ___ than the last one.", ["more difficult", "difficulter", "most difficult"], 0, "Long adjective: [more difficult]."],
  ["Is London bigger ___ Paris?", ["than", "of", "that"], 0, "‘Più … di’ = [than]."],
  ["Your idea is ___ than mine.", ["better", "more good", "gooder"], 0, "good → [better]."],
  ["Dogs are ___ than cats, in my opinion.", ["friendlier", "more friendly than", "friendliest"], 0, "Friendly → [friendlier] (more friendly is also used, but not with a second than)."],
  ["The red dress is ___ than the blue one.", ["cheaper", "more cheap", "cheapest"], 0, "One syllable: [cheaper]."],
  ["My headache is ___ today.", ["worse", "badder", "more bad"], 0, "bad → [worse]."],
  ["Summer days are ___ than winter days.", ["longer", "more long", "longest"], 0, "One syllable: [longer]."],
  ["Tom is taller than ___.", ["me", "my", "mine"], 0, "After than in everyday English: object pronoun [me]."],
  ["This sofa is ___ than the old one.", ["more comfortable", "comfortabler", "most comfortable"], 0, "Long adjective: [more comfortable]."]
] });
P({ id: "cmp-errors", lesson: "comparatives", type: "correct", belt: 1, items: [
  ["My sister is more tall than me.", ["My sister is taller than me.", "My sister is taller than I am."], "Short adjective: [taller]."],
  ["This book is more better than that one.", ["This book is better than that one."], "Better is already comparative."],
  ["Milan is bigger of Brescia.", ["Milan is bigger than Brescia."], "‘di’ = [than]."],
  ["It's more cheap in this shop.", ["It's cheaper in this shop.", "It is cheaper in this shop."], "One syllable: [cheaper]."],
  ["The weather is badder today.", ["The weather is worse today."], "bad → [worse]."],
  ["This film is interestinger than that one.", ["This film is more interesting than that one."], "Long adjective: [more interesting]."],
  ["My bag is biger than yours.", ["My bag is bigger than yours."], "Double the consonant: [bigger]."],
  ["English is more easy than German.", ["English is easier than German."], "-y → [-ier]."],
  ["She's more young than her husband.", ["She's younger than her husband.", "She is younger than her husband."], "One syllable: [younger]."],
  ["This exercise is difficulter than the first.", ["This exercise is more difficult than the first.", "This exercise is more difficult than the first one."], "Long adjective: [more difficult]."]
] });
P({ id: "cmp-check", lesson: "comparatives", type: "mc", belt: 2, title: "Comparative adjectives – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["Cars are ___ than bikes.", ["more expensive", "expensiver", "the most expensive"], 0, "Long adjective: [more expensive]."],
  ["My dad is ___ than my mum.", ["thinner", "thiner", "more thin"], 0, "Double the n: [thinner]."],
  ["This year's exams are ___ than last year's.", ["easier", "more easy", "easyer"], 0, "-y → [-ier]."],
  ["She speaks English ___ than me.", ["better", "more good", "more well"], 0, "Well (adverb) → [better]."],
  ["Is your house ___ from school than mine?", ["further", "more far", "farest"], 0, "far → [further]."],
  ["Rome is older ___ Milan.", ["than", "of", "as"], 0, "[than]."],
  ["The sea is ___ today than yesterday.", ["warmer", "more warm", "warmest"], 0, "One syllable: [warmer]."],
  ["Your room is ___ than mine.", ["tidier", "more tidy than", "tidyer"], 0, "-y → [-ier]."],
  ["My cold is ___ today. I'm going to stay at home.", ["worse", "badder", "more bad"], 0, "bad → [worse]."],
  ["Science is ___ than history for me.", ["more interesting", "interestinger", "most interesting"], 0, "Long adjective: [more interesting]."]
] });

/* ---------- superlatives ---------- */
P({ id: "sup-gap", lesson: "superlatives", type: "gap", belt: 2, instr: "Complete the sentences with the superlative form of the adjectives in brackets.", items: [
  ["The Nile is ___ (long) river in Africa.", [["the longest"]], "One syllable: [the -est]."],
  ["This is ___ (expensive) restaurant in town.", [["the most expensive"]], "Long adjective: [the most]."],
  ["August is ___ (hot) month of the year.", [["the hottest"]], "Double the t: [the hottest]."],
  ["She's ___ (good) player in the team.", [["the best"]], "good → [the best]."],
  ["That was ___ (bad) day of my life!", [["the worst"]], "bad → [the worst]."],
  ["Who is ___ (funny) person in your family?", [["the funniest"]], "-y → [the -iest]."],
  ["It's ___ (beautiful) beach I know.", [["the most beautiful"]], "Long adjective: [the most]."],
  ["Mount Everest is ___ (high) mountain in the world.", [["the highest"]], "One syllable: [the highest]."],
  ["This is ___ (easy) exercise in the book.", [["the easiest"]], "-y → [the easiest]."],
  ["Neptune is ___ (far) planet from the Sun.", [["the furthest", "the farthest"]], "far → [the furthest / farthest]."],
  ["Who's ___ (young) student in your class?", [["the youngest"]], "One syllable: [the youngest]."],
  ["It's ___ (popular) app among teenagers.", [["the most popular"]], "Long adjective: [the most]."]
] });
P({ id: "sup-mc", lesson: "superlatives", type: "mc", belt: 2, items: [
  ["It's the biggest city ___ Italy.", ["in", "of", "than"], 0, "A place: [in]."],
  ["It was the best day ___ the holiday.", ["of", "in", "than"], 0, "A period: [of]."],
  ["She's ___ girl in the class.", ["the tallest", "the most tall", "tallest"], 0, "[the tallest]."],
  ["That's ___ film I've ever seen!", ["the worst", "the baddest", "the most bad"], 0, "bad → [the worst]."],
  ["This is the ___ question in the test.", ["most difficult", "difficultest", "more difficult"], 0, "Long adjective: [most difficult]."],
  ["Which is the ___ planet?", ["biggest", "bigest", "most big"], 0, "Double the g: [biggest]."],
  ["Who's the best singer ___ all time?", ["of", "in", "from"], 0, "A period: [of all time]."],
  ["It's the ___ book I've ever read.", ["most boring", "boringest", "more boring"], 0, "Long adjective: [most boring]."],
  ["Anna is the oldest ___ the three sisters.", ["of", "in", "than"], 0, "A number of people: [of]."],
  ["This is the ___ pizza in town.", ["best", "goodest", "better"], 0, "good → [best]."]
] });
P({ id: "sup-sort", lesson: "superlatives", type: "sort", belt: 2, instr: "How do these adjectives form the comparative and the superlative?", cats: ["-er / -est", "double consonant", "-ier / -iest", "more / most", "irregular"], items: [
  ["small", 0, "small → smaller → the smallest."], ["fat", 1, "fat → fatter → the fattest."], ["pretty", 2, "pretty → prettier → the prettiest."], ["famous", 3, "famous → more famous → the most famous."], ["good", 4, "good → better → the best."],
  ["cold", 0, "cold → colder → the coldest."], ["wet", 1, "wet → wetter → the wettest."], ["lazy", 2, "lazy → lazier → the laziest."], ["dangerous", 3, "dangerous → more dangerous → the most dangerous."], ["bad", 4, "bad → worse → the worst."],
  ["short", 0, "short → shorter → the shortest."], ["sad", 1, "sad → sadder → the saddest."], ["heavy", 2, "heavy → heavier → the heaviest."], ["modern", 3, "modern → more modern → the most modern."], ["far", 4, "far → further → the furthest."]
] });
P({ id: "sup-check", lesson: "superlatives", type: "mc", belt: 2, title: "Superlative adjectives – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["Russia is ___ country in the world.", ["the biggest", "the bigger", "the most big"], 0, "[the biggest]."],
  ["He's the most intelligent student ___ the school.", ["in", "of", "than"], 0, "A place or group: [in]."],
  ["It was ___ storm in fifty years.", ["the worst", "the baddest", "the worse"], 0, "bad → [the worst]."],
  ["She's ___ person I know.", ["the kindest", "the most kind", "kindest"], 0, "One syllable: [the kindest]."],
  ["That's the ___ joke I've ever heard!", ["funniest", "most funny", "funnyest"], 0, "-y → [-iest]."],
  ["It's ___ museum in the city.", ["the most interesting", "the interestingest", "the more interesting"], 0, "Long adjective: [the most]."],
  ["January is the coldest month ___ the year.", ["of", "in", "from"], 0, "A period: [of]."],
  ["Who is ___ footballer in the world?", ["the best", "the better", "the most good"], 0, "good → [the best]."],
  ["Which is the ___ way to the station?", ["quickest", "most quick", "quicker"], 0, "One syllable: [quickest]."],
  ["Paolo is taller than Luca, but Marco is ___ of the three.", ["the tallest", "taller", "the taller"], 0, "One of three: superlative."]
] });

/* ---------- as … as (inferiority) and mixed review ---------- */
P({ id: "as-gap", lesson: "inferiority", type: "gap", belt: 2, instr: "Complete the second sentence so that it means the same as the first. Use as … as or not as … as.", items: [
  ["Tom and Sam are both 1.80 m. → Tom is ___ Sam.", [["as tall as"]], "Equal: [as tall as]."],
  ["The train is faster than the bus. → The bus isn't ___ the train.", [["as fast as", "so fast as"]], "Less: [not as fast as]."],
  ["My bag is 5 kg and yours is 5 kg. → My bag is ___ yours.", [["as heavy as"]], "Equal: [as heavy as]."],
  ["The book is better than the film. → The film isn't ___ the book.", [["as good as", "so good as"]], "Less: [not as good as]."],
  ["Milan is more expensive than Brescia. → Brescia isn't ___ Milan.", [["as expensive as", "so expensive as"]], "Less: [not as expensive as]."],
  ["Anna and I are both 15. → Anna is ___ me.", [["as old as"]], "Equal: [as old as]."],
  ["Today is colder than yesterday. → Yesterday wasn't ___ today.", [["as cold as", "so cold as"]], "Less: [not as cold as]."],
  ["Maths is more difficult than English for me. → English isn't ___ maths for me.", [["as difficult as", "so difficult as"]], "Less: [not as difficult as]."],
  ["Your phone and my phone cost the same. → Your phone is ___ mine.", [["as expensive as", "as cheap as"]], "Equal: [as expensive as]."],
  ["My brother is taller than my dad. → My dad isn't ___ my brother.", [["as tall as", "so tall as"]], "Less: [not as tall as]."]
] });
P({ id: "as-mc", lesson: "review", type: "mc", belt: 3, items: [
  ["It's ___ colder today than yesterday.", ["much", "very", "more"], 0, "Before a comparative: [much]."],
  ["My phone is the same ___ yours.", ["as", "of", "than"], 0, "[the same as]."],
  ["She's as clever ___ her sister.", ["as", "than", "like"], 0, "[as … as]."],
  ["Spanish is a bit ___ from Italian.", ["different", "same", "similar"], 0, "[different from]."],
  ["The more you read, ___ you learn.", ["the more", "more", "the most"], 0, "[the more …, the more …]."],
  ["This hotel is ___ expensive than the other one.", ["less", "fewer", "as"], 0, "[less] + adjective + than."],
  ["Can you speak ___ more slowly, please?", ["a bit", "very", "too"], 0, "A small difference: [a bit] + comparative."],
  ["My new school is ___ bigger than my old one.", ["far", "very", "too"], 0, "A big difference: [far] + comparative."],
  ["Your jacket is similar ___ mine.", ["to", "as", "than"], 0, "[similar to]."],
  ["The film wasn't ___ good as the book.", ["as", "more", "than"], 0, "[not as … as]."]
] });
P({ id: "as-errors", lesson: "review", type: "correct", belt: 3, items: [
  ["She's tall as her mother.", ["She's as tall as her mother.", "She is as tall as her mother."], "Two [as]."],
  ["He's as tall than me.", ["He's as tall as me.", "He is as tall as me."], "As … [as]."],
  ["It's very more expensive.", ["It's much more expensive.", "It's far more expensive.", "It's a lot more expensive."], "[much / far / a lot] + comparative."],
  ["My bike is the same of yours.", ["My bike is the same as yours."], "[the same as]."],
  ["More you study, more you learn.", ["The more you study, the more you learn."], "[The more …, the more …]."],
  ["Your shoes are similar of mine.", ["Your shoes are similar to mine."], "[similar to]."],
  ["This test isn't as easy like the last one.", ["This test isn't as easy as the last one."], "As … [as]."],
  ["Today is a bit more cold.", ["Today is a bit colder.", "It's a bit colder today.", "Today is a little colder.", "It's a little colder today."], "One syllable: [colder]."],
  ["This phone is less cheaper than that one.", ["This phone is less expensive than that one.", "This phone is cheaper than that one."], "Less + base adjective, or just the comparative."],
  ["Bigger it is, better it is.", ["The bigger it is, the better it is.", "The bigger, the better."], "[The …-er, the …-er]."]
] });
P({ id: "as-translate", lesson: "review", type: "translate", belt: 3, items: [
  T("Sono alto come mio padre.", "", ["I'm as tall as my father.", "I'm as tall as my dad.", "I am as tall as my father.", "I am as tall as my dad."], "[as … as]."),
  T("Il film non è bello come il libro.", "", ["The film isn't as good as the book.", "The film is not as good as the book.", "The movie isn't as good as the book.", "The film isn't so good as the book."], "[not as … as]."),
  T("Oggi fa molto più freddo.", "", ["It's much colder today.", "Today it's much colder.", "It's a lot colder today.", "It's far colder today."], "[much] + comparative."),
  T("Il mio telefono è uguale al tuo.", "", ["My phone is the same as yours.", "My mobile is the same as yours."], "[the same as]."),
  T("Puoi parlare un po' più piano?", "più lentamente", ["Can you speak a bit more slowly?", "Can you speak a little more slowly?", "Could you speak a bit more slowly?", "Could you speak a little more slowly?"], "[a bit] + comparative."),
  T("Più studi, più impari.", "", ["The more you study, the more you learn."], "[The more …, the more …]."),
  T("Questo hotel è meno caro.", "", ["This hotel is less expensive.", "This hotel is cheaper."], "[less] + adjective, or cheaper."),
  T("Il tedesco è diverso dall'inglese.", "", ["German is different from English.", "German is different to English."], "[different from]."),
  T("Mia sorella è intelligente come me.", "", ["My sister is as clever as me.", "My sister is as intelligent as me.", "My sister is as clever as I am.", "My sister is as intelligent as I am."], "[as … as]."),
  T("Il treno è molto più veloce dell'autobus.", "", ["The train is much faster than the bus.", "The train is far faster than the bus.", "The train is a lot faster than the bus."], "[much] + comparative + than.")
] });

/* ---------- review ---------- */
P({ id: "review-test", lesson: "review", type: "mc", belt: 3, test: true, title: "Comparatives and Superlatives – Final test",
  instr: "20 questions, 5 points each: 100 points in all. The pass mark is 60 / 100 (6 / 10); the mark is the score divided by ten, rounded to the nearest half.", items: [
  ["Rome is older ___ Paris.", ["than", "of", "as"], 0, "Comparative + [than]."],
  ["This is ___ day of the year.", ["the shortest", "the most short", "shortest"], 0, "[the shortest]."],
  ["My marks are ___ than last year.", ["better", "more good", "best"], 0, "good → [better]."],
  ["She's the cleverest student ___ the class.", ["in", "of", "than"], 0, "A group: [in]."],
  ["The film isn't as good ___ the book.", ["as", "than", "like"], 0, "[not as … as]."],
  ["It's ___ hotter today than yesterday.", ["much", "very", "more"], 0, "[much] + comparative."],
  ["Your bag is the same ___ mine.", ["as", "of", "than"], 0, "[the same as]."],
  ["The ___ you practise, the better you get.", ["more", "most", "much"], 0, "[The more …]."],
  ["It was ___ concert of my life!", ["the worst", "the baddest", "the worse"], 0, "bad → [the worst]."],
  ["This new chair is ___ than the old one.", ["more comfortable", "comfortabler", "most comfortable"], 0, "Long adjective: [more]."],
  ["I can't run as fast ___ you.", ["as", "than", "like"], 0, "As … [as]."],
  ["Your bag is similar ___ mine.", ["to", "as", "of"], 0, "[similar to]."],
  ["There were ___ people at the concert than last year.", ["fewer", "less", "least"], 0, "Plural: [fewer]."],
  ["This restaurant is ___ expensive than the one in the square.", ["less", "fewer", "least"], 0, "[less] + long adjective."],
  ["Can you drive ___, please?", ["more slowly", "more slow", "slowlier"], 0, "Adverb: [more slowly]."],
  ["She speaks French ___ than me.", ["better", "more well", "gooder"], 0, "well → [better]."],
  ["I like tea ___ coffee.", ["more than", "more of", "most than"], 0, "Verb + object + [more than]."],
  ["She has as ___ friends as her sister.", ["many", "much", "more"], 0, "Plural: [as many]."],
  ["It's the ___ expensive phone in the shop: only 90 euros.", ["least", "less", "fewest"], 0, "Lowest degree: [the least]."],
  ["Rome is one of the ___ in the world.", ["most beautiful cities", "most beautiful city", "more beautiful cities"], 0, "[one of the] + superlative + plural noun."]
] });
