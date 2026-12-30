/* Adjectives and Adverbs — shared helpers and the final test. The comparison path is in practice-cmp.js.
   Formats (see english/basics/data/practice-1.js): mc, gap, correct, rewrite, order, translate, halves, text, sort.
   Contractions and full forms are accepted automatically. */
const P = x => GL.batteries.push(x);
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];


/* ---------- final test ---------- */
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
