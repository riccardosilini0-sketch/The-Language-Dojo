/* Relative Clauses — more practice (November 2026). Same formats as practice-1.js. */

/* ---------- who, which, that ---------- */
P({ id: "ww-translate", lesson: "who-which", type: "translate", belt: 2, items: [
  T("La ragazza che abita qui è spagnola.", "", ["The girl who lives here is Spanish.", "The girl that lives here is Spanish."], "People: [who / that]."),
  T("Il libro che ho comprato è noioso.", "", ["The book that I bought is boring.", "The book which I bought is boring.", "The book I bought is boring."], "Things: [that / which] (or nothing)."),
  T("È il cane che ha morso mio fratello.", "", ["It's the dog that bit my brother.", "It's the dog which bit my brother.", "It is the dog that bit my brother."], "Subject: [that / which]."),
  T("Conosci l'uomo che parla con Anna?", "", ["Do you know the man who is talking to Anna?", "Do you know the man who's talking to Anna?", "Do you know the man that is talking to Anna?", "Do you know the man talking to Anna?"], "[who] + verb."),
  T("Il treno che va a Milano parte alle 8.", "", ["The train that goes to Milan leaves at 8.", "The train which goes to Milan leaves at 8.", "The train to Milan leaves at 8."], "[that / which].")
] });
P({ id: "ww-gap-2", lesson: "who-which", type: "gap", belt: 2, instr: "Complete the sentences with who or which.", items: [
  ["The woman ___ lives next door is a doctor.", [["who", "that"]], "People: [who]."],
  ["The bike ___ I bought last year is already broken.", [["which", "that"]], "Things: [which]."],
  ["I've got a cousin ___ plays the cello.", [["who", "that"]], "[who]."],
  ["Where's the umbrella ___ was by the door?", [["which", "that"]], "[which]."],
  ["The students ___ passed the test can go home early.", [["who", "that"]], "[who]."],
  ["This is the app ___ helps me learn vocabulary.", [["which", "that"]], "[which]."],
  ["A dentist is a person ___ looks after your teeth.", [["who", "that"]], "[who]."],
  ["I can't find the keys ___ I left here.", [["which", "that"]], "[which]."]
] });

/* ---------- omit ---------- */
P({ id: "om-gap", lesson: "omit", type: "gap", belt: 3, instr: "Write who, which or that only where it is necessary. Write a dash (-) if the pronoun can be left out.", items: [
  ["The film ___ we saw last night was brilliant.", [["-", "–", "—", "that", "which"]], "Object: can be left out."],
  ["The man ___ called you is waiting outside.", [["who", "that"]], "Subject: necessary."],
  ["The pizza ___ my dad makes is the best in town.", [["-", "–", "—", "that", "which"]], "Object: can be left out."],
  ["The bus ___ goes to the beach leaves every hour.", [["which", "that"]], "Subject: necessary."],
  ["Is this the girl ___ you met in London?", [["-", "–", "—", "who", "that"]], "Object: can be left out."],
  ["People ___ smoke have more health problems.", [["who", "that"]], "Subject: necessary."],
  ["The jeans ___ I'm wearing were a present.", [["-", "–", "—", "that", "which"]], "Object: can be left out."],
  ["I need a phone ___ takes good photos.", [["which", "that"]], "Subject: necessary."]
] });

/* ---------- whose, where, when ---------- */
P({ id: "wh-text", lesson: "whose-where", type: "text", belt: 3, title: "The town where I grew up", instr: "Read the whole text first, then complete the gaps with who, which, whose, where, when or why.",
  parts: [
    ["#", "The town where I grew up"],
    ["", "I grew up in a small town {1} everybody knew everybody. Our neighbour was an old man {2} garden was full of roses, and {3} always gave us sweets. I still remember the summer {4} he taught me to ride a bike."],
    ["", "There was one café, {5} was also the post office, and a small school {6} only had forty students. The reason {7} I loved it was the freedom: we could play outside all day."],
    ["", "The friend {8} I spent most time with was Giulia, {9} family owned the bakery. The bakery, {10} we bought bread every morning, is still there."]
  ],
  gaps: [
    [["where"], "Place: [where]."], [["whose"], "Possession: [whose] garden."], [["who"], "Person, subject: [who]."], [["when"], "Time: [when]."],
    [["which"], "Thing, non-defining: [which]."], [["which", "that"], "Thing: [which]."], [["why"], "[the reason why]."],
    [["who", "that", "whom"], "Person: [who]."], [["whose"], "Possession: [whose] family."], [["where"], "Place: [where]."]
  ] });

/* ---------- non-defining ---------- */
P({ id: "nd-gap", lesson: "non-defining", type: "gap", belt: 4, instr: "Join the sentences with a non-defining relative clause. Write only the missing words.", items: [
  ["My sister lives in Paris. She's a nurse. → My sister, ___ in Paris, is a nurse.", [["who lives"]], "[who lives]."],
  ["Venice is very crowded. I visited it last year. → Venice, ___ last year, is very crowded.", [["which I visited"]], "Object: [which] (never left out)."],
  ["Mr Rossi is retiring. His wife is my teacher. → Mr Rossi, ___ is my teacher, is retiring.", [["whose wife"]], "[whose wife]."],
  ["We stayed in Oxford. My cousin studies there. → We stayed in Oxford, ___ studies.", [["where my cousin"]], "[where my cousin]."],
  ["He passed all his exams. This surprised everyone. → He passed all his exams, ___ everyone.", [["which surprised"]], "Whole idea: [which]."],
  ["Paolo is very funny. You met him at my party. → Paolo, ___ at my party, is very funny.", [["who you met", "whom you met"]], "[who / whom you met]."]
] });

/* ---------- participle ---------- */
P({ id: "pt-gap", lesson: "participle", type: "gap", belt: 5, instr: "Shorten the relative clauses. Write the -ing form, the past participle or to + infinitive.", items: [
  ["The man (who is waiting) outside wants to see you. → The man ___ outside wants to see you.", [["waiting"]], "Active: [waiting]."],
  ["The photos (which were taken) in Rome are amazing. → The photos ___ in Rome are amazing.", [["taken"]], "Passive: [taken]."],
  ["She was the first woman (who won) the prize. → She was the first woman ___ the prize.", [["to win"]], "the first + [to win]."],
  ["Students (who want) to join must register. → Students ___ to join must register.", [["wanting"]], "Active: [wanting]."],
  ["Most of the food (that is sold) here is organic. → Most of the food ___ here is organic.", [["sold"]], "Passive: [sold]."],
  ["He was the only person (who noticed) the mistake. → He was the only person ___ the mistake.", [["to notice"]], "the only + [to notice]."],
  ["The children (who are playing) in the garden are my nephews. → The children ___ in the garden are my nephews.", [["playing"]], "Active: [playing]."],
  ["A bridge (which was built) by the Romans is still standing. → A bridge ___ by the Romans is still standing.", [["built"]], "Passive: [built]."]
] });
P({ id: "pt-mc", lesson: "participle", type: "mc", belt: 5, items: [
  ["Who's the girl ___ to your brother?", ["talking", "talked", "to talk"], 0, "Active: [talking]."],
  ["Cars ___ in Germany are very reliable.", ["made", "making", "to make"], 0, "Passive: [made]."],
  ["She was the last ___ the building.", ["to leave", "leaving", "left"], 0, "the last + [to leave]."],
  ["The novel, ___ in 1813, is still popular.", ["published", "publishing", "to publish"], 0, "Passive: [published]."],
  ["Anyone ___ information should call this number.", ["needing", "needed", "to need"], 0, "Active: [needing]."],
  ["The next train ___ is the 10.15 to Verona.", ["to leave", "leave", "left"], 0, "next + [to leave]."],
  ["The money ___ will go to charity.", ["raised", "raising", "to raise"], 0, "Passive: [raised]."],
  ["The boy ___ me yesterday was Luca.", ["who called", "calling", "called"], 0, "A single past action: full clause [who called]."]
] });

/* ---------- quantifier + which ---------- */
P({ id: "qw-gap", lesson: "quantifier-which", type: "gap", belt: 5, instr: "Join the sentences using a quantifier + of whom / of which.", items: [
  ["I have two brothers. Both of them are engineers. → I have two brothers, ___ are engineers.", [["both of whom"]], "People: [both of whom]."],
  ["She wrote three novels. All of them were best-sellers. → She wrote three novels, ___ were best-sellers.", [["all of which"]], "Things: [all of which]."],
  ["There were 50 guests. Most of them were relatives. → There were 50 guests, ___ were relatives.", [["most of whom"]], "[most of whom]."],
  ["I applied for six jobs. I didn't get any of them. → I applied for six jobs, ___ I got.", [["none of which"]], "[none of which]."],
  ["He has many friends. Some of them live abroad. → He has many friends, ___ live abroad.", [["some of whom"]], "[some of whom]."],
  ["We tried two restaurants. Neither of them was good. → We tried two restaurants, ___ was good.", [["neither of which"]], "[neither of which]."],
  ["It snowed all night. This meant the schools were closed. → It snowed all night, ___ meant the schools were closed.", [["which"]], "Whole idea: [which]."],
  ["The class has 24 students. Half of them are girls. → The class has 24 students, ___ are girls.", [["half of whom"]], "[half of whom]."]
] });
P({ id: "qw-errors", lesson: "quantifier-which", type: "correct", belt: 5, items: [
  ["I have two cousins, both of them live in Milan.", ["I have two cousins, both of whom live in Milan."], "[both of whom]."],
  ["She invited ten friends, some of who didn't come.", ["She invited ten friends, some of whom didn't come.", "She invited ten friends, some of whom did not come."], "[of whom]."],
  ["He has three dogs, all of whom are black.", ["He has three dogs, all of which are black."], "Animals / things: [of which]."],
  ["She forgot my birthday, what really upset me.", ["She forgot my birthday, which really upset me."], "Whole idea: [which]."],
  ["We saw four films none of which were good.", ["We saw four films, none of which were good.", "We saw four films, none of which was good."], "Comma before the clause."]
] });

/* ---------- review ---------- */
P({ id: "rev-translate", lesson: "review", type: "translate", belt: 4, title: "Relative clauses – Translation", items: [
  T("È il ragazzo il cui padre è pilota.", "", ["He's the boy whose father is a pilot.", "He's the boy whose dad is a pilot.", "He is the boy whose father is a pilot."], "[whose]."),
  T("Questo è il ristorante dove ci siamo conosciuti.", "", ["This is the restaurant where we met.", "This is the restaurant where we first met."], "[where]."),
  T("Mio fratello, che vive a Londra, è un cuoco.", "", ["My brother, who lives in London, is a chef.", "My brother, who lives in London, is a cook."], "Non-defining: [, who … ,]."),
  T("Quello che mi serve è una vacanza.", "", ["What I need is a holiday.", "What I need is a vacation."], "[What]."),
  T("Non ricordo il giorno in cui ci siamo conosciuti.", "", ["I don't remember the day when we met.", "I don't remember the day we met.", "I can't remember the day when we met.", "I can't remember the day we met."], "[when] / nothing."),
  T("Ha due sorelle, entrambe medici.", "lui", ["He has two sisters, both of whom are doctors.", "He's got two sisters, both of whom are doctors."], "[both of whom].")
] });
