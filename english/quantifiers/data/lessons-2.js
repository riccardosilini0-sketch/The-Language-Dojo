/* Nouns, Articles and Quantifiers — more lessons (December 2026): the section, first called Articles and Quantifiers,
   now also covers the noun phrase (compound and collective nouns, the + adjective, other and another).
   Same lesson format as lessons.js. */
GL.config.intro = "Everything that goes around a noun: a / an, the or no article; countable and uncountable nouns; quantity with some, any, much, many, a few, a little, too and enough; all, both, either, neither, none and every; somebody, anything, nowhere; other and another; compound nouns, group nouns and the + adjective. Italian and English often work differently here, so every lesson shows the typical mistakes.";
GL.config.lessonsLead = "One question per lesson, from “A / an or the?” to compound and group nouns.";
GL.config.groups.push(["noun-phrase", "More about nouns"]);
GL.config.levels[2] = GL.config.levels[2] + "; other, another, the other, others";
GL.config.levels[3] = GL.config.levels[3] + "; compound nouns, group nouns, the + adjective";
GL.config.reviewTitle = "Mixed nouns, articles and quantifiers";

/* ============================== OTHER, ANOTHER ============================== */
L({ id: "other", group: "noun-phrase", belt: 2, title: "Other, another, the other, others", short: "Another coffee · the other shoe · some others · each other",
  intro: "[another], [other], [the other] and [others] all translate ‘altro’, but English chooses between them according to two questions: is the noun [singular or plural]? Is it [one of a known group] (the) or just any one?",
  pattern: { key: {"k": "other", "w": "noun"},
    rows: [
      ["one more, one different", "{k:another} {w:singular noun}", "Can I have {k:another} {w:biscuit}?"],
      ["different ones", "{k:other} {w:plural noun}", "There are {k:other} {w:ways} to do it."],
      ["the second of two", "{k:the other} {w:singular noun}", "I've lost {k:the other} {w:glove}."],
      ["the rest", "{k:the other} {w:plural noun}", "{k:The other} {w:students} have gone home."],
      ["without a noun", "{k:another · others · the other · the others}", "Tom's here. Where are {k:the others}?"]] },
  form: [
    "As pronouns, without a noun: [another] (one more), [others] (different ones), [the other] (the second one), [the others] (the rest).",
    "[other] never takes -s before a noun: ~~others people~~ → [other people].",
    "[each other / one another] = reciprocal: They love [each other] (see Basics, Reflexive pronouns).",
    "With numbers and few: [another two days] (= two more days), [a few other] ideas."
  ],
  table: [["Form", "With", "Example"],
    ["another", "singular noun / pronoun", "Would you like another one?"],
    ["other", "plural / uncountable noun", "Have you got other colours?"],
    ["the other", "singular: the second of two", "Where's the other sock?"],
    ["the other", "plural: the rest", "The other children are outside."],
    ["others", "pronoun: different ones", "Some like tea, others prefer coffee."],
    ["the others", "pronoun: the rest", "Tom's here. Where are the others?"]],
  uses: [
    ["One more or a different one", "", [["This pen doesn't work. Can I have [another] one?", "Questa penna non scrive. Posso averne un'altra?"], ["I'll wait [another] ten minutes.", "Aspetterò altri dieci minuti."]]],
    ["Different, not specific", "", [["Do you know any [other] languages?", "Conosci altre lingue?"], ["Some people love winter; [others] hate it.", "Ad alcuni piace l'inverno; altri lo detestano."]]],
    ["The second of two, the rest", "", [["I have two brothers: one is a doctor and [the other] is a chef.", "Ho due fratelli: uno è medico e l'altro è cuoco."], ["Anna arrived first. [The others] came later.", "Anna è arrivata per prima. Gli altri sono arrivati più tardi."]]]
  ],
  mistakes: [
    ["Can I have an other coffee?", "Can I have another coffee?", "[another] is one word."],
    ["There are others ways to say it.", "There are other ways to say it.", "Before a noun, other has no -s: [other ways]."],
    ["I need another shoes.", "I need other shoes.", "another + singular; with a plural: [other] shoes (or another pair of shoes)."],
    ["One of my sisters lives in Rome and other lives in Turin.", "One of my sisters lives in Rome and the other lives in Turin.", "The second of two: [the other]."],
    ["Marco is here, but where are other?", "Marco is here, but where are the others?", "The rest of a known group: [the others]."]
  ],
  contrasts: [
    ["Another or the other?", "", [["another", "Can I try [another] size?", "Posso provare un'altra taglia?", "any different one"], ["the other", "This shoe fits, but [the other] one doesn't.", "Questa scarpa va bene, ma l'altra no.", "the second of a pair"]]]
  ] });

/* ============================== COMPOUND AND GROUP NOUNS ============================== */
L({ id: "noun-forms", group: "noun-phrase", belt: 3, title: "Compound nouns, group nouns and the + adjective", short: "A bus stop · the team is / are · the police · the rich",
  intro: "English often puts two nouns together where Italian uses ‘di’ or ‘da’ ([a bus stop] = una fermata dell'autobus). Some nouns refer to a group of people and can take a singular or plural verb; some are always plural; and [the + adjective] can mean a whole group of people.",
  pattern: { key: {"x": "first noun or adjective", "w": "main noun", "k": "verb"},
    rows: [
      ["noun + noun", "{x:noun} {w:noun}", "a {x:bus} {w:stop}"],
      ["number + noun", "{x:number-noun} {w:noun}", "a {x:two-hour} {w:film}"],
      ["group noun", "{w:team · family · class} {k:is · are}", "My {w:family} {k:is} great."],
      ["always plural", "{w:the police · people} {k:are}", "{w:The police} {k:are} coming."],
      ["plural form, singular verb", "{w:news · maths} {k:is}", "{w:Maths} {k:is} my favourite subject."],
      ["a group of people", "the {x:adjective} {k:are}", "The {x:elderly} {k:need} more help."]] },
  form: [
    "Compound noun: [noun + noun]. The [second] noun is the main one, the first works like an adjective: a [tennis ball] (una palla da tennis) is a kind of ball; a [ball game] is a kind of game.",
    "The first noun is usually [singular]: a [shoe] shop (not ~~shoes shop~~), a [ten-minute] walk, a [five-year-old] boy (with a hyphen, no -s).",
    "Some compounds are written as one word or with a hyphen: [toothbrush], [bedroom], [mother-in-law]. The plural goes on the main noun: [bus stops], [mothers-in-law].",
    "Noun + noun or 's? Use [’s] for people and animals that own something (my [sister's] room); use [noun + noun] for kinds and purposes (a [coffee] cup = for coffee) and for parts of things (the [car] door). [a cup of coffee] = the cup and its contents.",
    "Group nouns: [team, family, class, staff, government, band, company, audience]. In British English the verb can be [singular] (the group as one unit) or [plural] (the people in it): The team [is / are] playing well.",
    "Always plural: [the police], [people], [cattle]: The police [are] here. People [are] friendly.",
    "Plural form, singular verb: [news], [maths], [athletics], [the United States]: The news [is] good.",
    "Plural nouns with no singular: [trousers, jeans, glasses, scissors, clothes]: My jeans [are] new. One item: [a pair of] jeans.",
    "[the + adjective] = all the people of that kind, with a plural verb: [the rich], [the poor], [the young], [the elderly], [the homeless], [the unemployed]: [The young] [are] often optimistic. Nationalities in -ch, -sh, -ese: [the French], [the British], [the Japanese]."
  ],
  uses: [
    ["Compound nouns", "", [["Where's the nearest [bus stop]?", "Dov'è la fermata dell'autobus più vicina?"], ["It's a [ten-minute] walk from here.", "È a dieci minuti a piedi da qui."], ["I need some [running shoes].", "Ho bisogno di scarpe da corsa."]]],
    ["Group nouns", "", [["Our [class is] the biggest in the school.", "La nostra classe è la più numerosa della scuola."], ["The [staff are] all very friendly.", "Il personale è molto cordiale."]]],
    ["Always plural or always singular", "", [["[The police have] arrested two men.", "La polizia ha arrestato due uomini."], ["[The news was] a shock.", "La notizia è stata uno shock."]]],
    ["The + adjective", "", [["We should do more for [the homeless].", "Dovremmo fare di più per i senzatetto."], ["[The rich are] getting richer.", "I ricchi diventano sempre più ricchi."]], 4]
  ],
  mistakes: [
    ["I'm waiting at the stop of the bus.", "I'm waiting at the bus stop.", "Compound noun: [bus stop]."],
    ["She's a ten-years-old girl.", "She's a ten-year-old girl.", "A number + noun before a noun is singular: [ten-year-old]."],
    ["The police is coming.", "The police are coming.", "[the police] is always plural."],
    ["The news are terrible.", "The news is terrible.", "[news] is singular."],
    ["My trousers is too long.", "My trousers are too long.", "[trousers] is plural."],
    ["The richs don't pay enough taxes.", "The rich don't pay enough taxes.", "[the rich]: the adjective takes no -s."],
    ["We need to help the poors.", "We need to help the poor.", "[the poor]: no -s."]
  ],
  contrasts: [
    ["A coffee cup or a cup of coffee?", "", [["noun + noun", "a [coffee cup]", "una tazza da caffè", "the type of cup"], ["a … of", "a [cup of coffee]", "una tazza di caffè", "the cup with the coffee in it"]]]
  ] });
