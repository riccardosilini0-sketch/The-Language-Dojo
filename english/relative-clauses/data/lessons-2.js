/* Relative Clauses — more lessons (B2–C1), added November 2026. Same format as lessons.js. */
GL.config.levels[5] = "Participle clauses (the man sitting there), all of which, some of whom";

L({ id: "participle", group: "more", belt: 5, title: "Shortened relative clauses", short: "The girl sitting next to me · a book written in 1850 · the first to arrive",
  intro: "In written English and in exams, a defining relative clause can often be shortened with a [participle] or an [infinitive]: we leave out the pronoun and the auxiliary. The result is more concise and more formal.",
  pattern: { key: {"w": "noun", "k": "participle or infinitive", "x": "rest"},
    rows: [
      ["active meaning", "{w:noun} {k:-ing} {x:…}", "the {w:man} {k:waiting} {x:outside}"],
      ["passive meaning", "{w:noun} {k:past participle} {x:…}", "the {w:photos} {k:taken} {x:in Paris}"],
      ["after the first, the last, the only, next", "{w:the first + noun} {k:to + verb} {x:…}", "{w:the first woman} {k:to fly} {x:alone}"],
      ["passive infinitive", "{w:noun} {k:to be + past participle}", "the next {w:match} {k:to be played}"]] },
  form: [
    "Passive infinitive: the next match [to be played] · the last decision [to be taken].",
    "Not possible with a different subject or with a single past action: The man [who called] yesterday was my uncle (not ~~the man calling yesterday~~)."
  ],
  table: [["Full clause", "Shortened", "Meaning"],
    ["the man who is waiting outside", "the man waiting outside", "active, -ing"],
    ["students who want to join", "students wanting to join", "active, -ing"],
    ["the photos which were taken in Paris", "the photos taken in Paris", "passive, past participle"],
    ["a law that was passed in 2020", "a law passed in 2020", "passive, past participle"],
    ["the first woman who flew alone", "the first woman to fly alone", "the first / last / only + to"],
    ["the next train that leaves", "the next train to leave", "next + to"]],
  uses: [
    ["-ing", "", [["Who's the boy [talking] to Marta?", "Chi è il ragazzo che sta parlando con Marta?"], ["Anyone [wanting] to join the trip should sign up by Friday.", "Chi vuole partecipare alla gita deve iscriversi entro venerdì."]]],
    ["Past participle", "", [["Most of the products [sold] here are local.", "La maggior parte dei prodotti venduti qui è locale."], ["The bridge, [built] in 1350, is still in use.", "Il ponte, costruito nel 1350, è ancora in uso."]]],
    ["To-infinitive", "", [["Neil Armstrong was [the first person to walk] on the Moon.", "Neil Armstrong è stato il primo uomo a camminare sulla Luna."], ["She was [the only one to notice] the mistake.", "È stata l'unica ad accorgersi dell'errore."]]]
  ],
  mistakes: [
    ["The man sat next to me was very rude. (= who was sitting)", "The man sitting next to me was very rude.", "Active meaning: [sitting]."],
    ["The cakes making by my aunt are delicious.", "The cakes made by my aunt are delicious.", "Passive meaning: [made]."],
    ["He was the first who arrive.", "He was the first to arrive.", "the first + [to]-infinitive."],
    ["The girl calling me yesterday was Anna.", "The girl who called me yesterday was Anna.", "A single past action: keep the full clause."],
    ["Students wanted to take part must register.", "Students wanting to take part must register.", "Active meaning: [wanting]."]
  ],
  contrasts: [
    ["-ing or past participle?", "The meaning decides: active or passive.", [["active", "a boy [writing] a letter", "un ragazzo che scrive una lettera", "the boy writes"], ["passive", "a letter [written] by a boy", "una lettera scritta da un ragazzo", "the letter is written"]]]
  ],
  task: ["Describe five things in a museum or a famous place, using shortened relative clauses.",
    ["The painting hanging in the first room is by Caravaggio.", "The statues found in the river are over 2,000 years old.", "Visitors wanting a guided tour should wait at the entrance.", "The museum was the first in Italy to open on Mondays.", "The building, designed by a Spanish architect, is made of glass."]] });

L({ id: "quantifier-which", group: "more", belt: 5, title: "Some of whom, all of which", short: "I have two sisters, both of whom live in Rome",
  intro: "In non-defining clauses we can combine a quantifier with [of whom] (people) or [of which] (things). These structures are formal and very useful in writing, because they join two sentences in one.",
  pattern: { key: {"w": "noun", "k": "quantifier + of whom / of which", "x": "verb"},
    rows: [
      ["people", "{w:noun}, {k:some · all · both of whom} {x:verb}", "I have two {w:cousins}, {k:both of whom} {x:live in Milan}."],
      ["things", "{w:noun}, {k:none · most · many of which} {x:verb}", "We saw five {w:films}, {k:none of which} {x:were good}."],
      ["a whole idea", "{w:sentence}, {k:which} {x:verb}", "{w:He lost his keys again}, {k:which} {x:made his mum angry}."]] },
  form: [
    "Quantifiers: [all, both, some, many, most, none, neither, a few, several, half, one, two], [the majority], [each].",
    "Commas: this is a non-defining clause, so there is a comma before it.",
    "Never [of them] or [of who]: ~~both of them are doctors~~ (two sentences), ~~some of who~~.",
    "[which] can also refer to a whole idea: He lost his keys again, [which] made his mum very angry."
  ],
  table: [["Two sentences", "One sentence"],
    ["I have two cousins. Both of them live in Milan.", "I have two cousins, both of whom live in Milan."],
    ["We saw five films. None of them were good.", "We saw five films, none of which were good."],
    ["There were 30 students. Most of them passed.", "There were 30 students, most of whom passed."],
    ["She has many friends. Some of them are English.", "She has many friends, some of whom are English."],
    ["He failed the test. This surprised everyone.", "He failed the test, which surprised everyone."]],
  uses: [
    ["People", "", [["The team has 25 players, [most of whom] are under 21.", "La squadra ha 25 giocatori, la maggior parte dei quali ha meno di 21 anni."]]],
    ["Things", "", [["I've read his three novels, [all of which] are excellent.", "Ho letto i suoi tre romanzi, tutti eccellenti."]]],
    ["Which for a whole idea", "", [["It rained all weekend, [which] was disappointing.", "Ha piovuto tutto il fine settimana, il che è stato deludente."]]]
  ],
  mistakes: [
    ["I have two sisters, both of them are teachers.", "I have two sisters, both of whom are teachers.", "One sentence: [both of whom]."],
    ["She invited 20 people, some of who didn't come.", "She invited 20 people, some of whom didn't come.", "After of: [whom]."],
    ["He has three cars, all of whom are red.", "He has three cars, all of which are red.", "Things: [of which]."],
    ["He arrived late, what annoyed the teacher.", "He arrived late, which annoyed the teacher.", "A whole idea: [which], not what."],
    ["There were 30 students most of whom passed.", "There were 30 students, most of whom passed.", "Comma before the clause."]
  ],
  contrasts: [
    ["Of whom or of which?", "", [["people", "ten guests, [none of whom] I knew", "dieci ospiti, nessuno dei quali conoscevo", "whom"], ["things", "ten emails, [none of which] were important", "dieci email, nessuna delle quali importante", "which"]]]
  ],
  task: ["Write five sentences about your class, your family or your town using all of whom, some of which, none of which and which (whole idea).",
    ["There are 24 students in my class, most of whom live in the city.", "We have six teachers, two of whom are new this year.", "We read four books last term, all of which were in English.", "My town has three museums, none of which are open on Mondays.", "Our class won the school quiz, which made our teacher very proud."]] });
