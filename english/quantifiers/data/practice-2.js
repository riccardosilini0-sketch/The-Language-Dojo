/* Nouns, Articles and Quantifiers — practice for the lessons added in December 2026 (lessons-2.js).
   Formats: see english/basics/data/practice-1.js. */

/* ---------- other, another ---------- */
P({ id: "ot-gap", lesson: "other", type: "gap", belt: 2, instr: "Complete the sentences with another, other, the other, others or the others.", items: [
  ["This cake is delicious. Can I have ___ piece?", [["another"]], "One more, singular: [another]."],
  ["I've got two cousins. One lives in Milan and ___ lives in London.", [["the other"]], "The second of two: [the other]."],
  ["Are there any ___ questions?", [["other"]], "Plural noun: [other] questions."],
  ["Some students walk to school; ___ come by bus.", [["others"]], "Pronoun, different ones: [others]."],
  ["Luca and Sara are here. Where are ___?", [["the others"]], "The rest of the group: [the others]."],
  ["This glass is dirty. Can you give me ___ one?", [["another"]], "A different one: [another]."],
  ["I can't find ___ sock. I've only got one.", [["the other"]], "The second of a pair: [the other]."],
  ["We need ___ two chairs for the guests.", [["another"]], "[another two] = two more."],
  ["Don't worry about what ___ people think.", [["other"]], "Plural noun: [other] people."],
  ["Only three students passed. All ___ have to take the test again.", [["the others"]], "The rest: [the others]."]
] });
P({ id: "ot-errors", lesson: "other", type: "correct", belt: 2, items: [
  ["Would you like an other drink?", ["Would you like another drink?"], "[another]: one word."],
  ["I've got others plans for tonight.", ["I've got other plans for tonight.", "I have got other plans for tonight."], "No -s before a noun: [other] plans."],
  ["She has two dogs: one is black and other is white.", ["She has two dogs: one is black and the other is white."], "The second of two: [the other]."],
  ["Can I see another shoes, please?", ["Can I see other shoes, please?", "Can I see another pair of shoes, please?"], "Plural: [other] shoes."],
  ["Paolo is here, but the other are still at school.", ["Paolo is here, but the others are still at school."], "Pronoun: [the others]."],
  ["Some people like summer, other prefer winter.", ["Some people like summer, others prefer winter."], "Pronoun: [others]."]
] });
P({ id: "ot-check", lesson: "other", type: "mc", belt: 3, title: "Other and another – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["Let's try ___ restaurant this time.", ["another", "other", "others"], 0, "Singular noun: [another]."],
  ["Where are ___ boys? They were here a minute ago.", ["the other", "another", "others"], 0, "The rest of a known group: [the other] boys."],
  ["I've read this book. Have you got any ___?", ["others", "other", "another"], 0, "Pronoun, plural: [others]."],
  ["We stayed ___ three days.", ["another", "other", "the others"], 0, "[another] + number = more."],
  ["She's always helping ___ people.", ["other", "others", "another"], 0, "Before a plural noun: [other]."],
  ["One of the twins is shy; ___ is very talkative.", ["the other", "another", "other"], 0, "The second of two: [the other]."],
  ["I don't like this colour. Have you got it in ___ colours?", ["other", "another", "others"], 0, "Plural noun: [other]."],
  ["Tom has arrived. ___ are on their way.", ["The others", "Others", "The other"], 0, "The rest of the group: [The others]."]
] });

/* ---------- compound nouns, group nouns, the + adjective ---------- */
P({ id: "nf-gap", lesson: "noun-forms", type: "gap", belt: 3, instr: "Rewrite the words in brackets as a compound noun.", items: [
  ["Let's meet at the ___ (stop for the bus).", [["bus stop"]], "[bus stop]."],
  ["I need a new ___ (brush for my teeth).", [["toothbrush", "tooth brush"]], "[toothbrush], one word."],
  ["It's a ___ (walk of ten minutes) from the station.", [["ten-minute walk", "ten minute walk", "10-minute walk"]], "Number + singular noun: [ten-minute] walk."],
  ["My brother is a ___ (driver of a taxi).", [["taxi driver"]], "[taxi driver]."],
  ["We stayed in a ___ (hotel with five stars).", [["five-star hotel", "five star hotel", "5-star hotel"]], "[five-star] hotel, singular."],
  ["Have you seen the ___ (keys of the car)?", [["car keys"]], "Parts or things for a car: [car keys]."],
  ["She bought a ___ (bag for school).", [["school bag", "schoolbag"]], "[school bag]."],
  ["He has a ___ (daughter who is six years old).", [["six-year-old daughter", "six year old daughter", "6-year-old daughter"]], "[six-year-old], no -s."]
] });
P({ id: "nf-mc", lesson: "noun-forms", type: "mc", belt: 3, items: [
  ["The police ___ looking for the thief.", ["are", "is", "be"], 0, "[the police] + plural verb."],
  ["The news ___ on at eight o'clock.", ["is", "are", "were"], 0, "[news] + singular verb."],
  ["My jeans ___ too tight.", ["are", "is", "has"], 0, "[jeans] is plural."],
  ["Maths ___ my favourite subject.", ["is", "are", "were"], 0, "[maths] + singular verb."],
  ["___ often have new ideas.", ["The young", "The youngs", "Young"], 0, "[the young] = young people."],
  ["We bought a ___ flat.", ["three-bedroom", "three-bedrooms", "three bedrooms"], 0, "Number + singular noun before a noun: [three-bedroom]."],
  ["Can you pass me ___, please?", ["the scissors", "the scissor", "a scissors"], 0, "[scissors] is plural (or a pair of scissors)."],
  ["The government ___ announced new taxes.", ["has", "have", "Both are possible"], 2, "Group noun: singular or plural verb in British English."],
  ["I'd like ___, please.", ["a cup of tea", "a tea cup of", "a cup tea"], 0, "The cup with tea in it: [a cup of tea]."],
  ["We should do more to help ___.", ["the homeless", "the homelesses", "homeless"], 0, "[the homeless] = homeless people."]
] });
P({ id: "nf-errors", lesson: "noun-forms", type: "correct", belt: 4, items: [
  ["The police is investigating the case.", ["The police are investigating the case."], "[the police are]."],
  ["I bought a new pair of shoe.", ["I bought a new pair of shoes."], "[a pair of shoes]."],
  ["It was a two-hours meeting.", ["It was a two-hour meeting."], "[two-hour], singular."],
  ["The news are on Channel 4.", ["The news is on Channel 4."], "[news is]."],
  ["We must protect the elderlies.", ["We must protect the elderly."], "[the elderly], no -s."],
  ["I'll wait for you at the station of the train.", ["I'll wait for you at the train station.", "I will wait for you at the train station."], "[train station]."],
  ["He works in a shoes shop.", ["He works in a shoe shop."], "The first noun is singular: [shoe shop]."],
  ["My glasses is broken.", ["My glasses are broken."], "[glasses] is plural."]
] });

/* ---------- review ---------- */
P({ id: "np-text", lesson: "review", type: "text", belt: 3, title: "Our school trip", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "Our school trip"],
    ["", "Last month our class went on a three-{1} trip to London. On the first day we took the train from the airport to the city centre: it was a forty-{2} journey. Some students wanted to visit the museums; {3} preferred to go shopping, so the teachers split us into two groups."],
    ["", "One group went to the British Museum and the {4} group went to Oxford Street. On the second day we saw {5} museum, the Science Museum. The news {6} that the weather would be terrible, but it was sunny! The only problem was that my jeans {7} too thin for the cold evenings, so I had to buy {8} pair."]
  ],
  gaps: [
    [["day"], "Number + singular noun: [three-day] trip."], [["minute"], "[forty-minute] journey."], [["others"], "Pronoun: [others]."], [["other"], "The second of two: [the other] group."],
    [["another"], "One more: [another] museum."], [["was"], "[news] is singular."], [["were"], "[jeans] is plural."], [["another"], "[another] pair."]
  ] });
