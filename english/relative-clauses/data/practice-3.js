/* Relative Clauses — practice batteries (3): more exercise types for each topic.
   Every battery practises one topic only. "My grandparents' village" keeps its title and now practises whose,
   where, when and why; its other gaps and the items of the mixed translation are in the battery of their own
   topic. Formats: see english/basics/data/practice-1.js. */

/* ---------- leaving out who, which and that ---------- */
P({ id: "om-translate", lesson: "omit", type: "translate", belt: 3, instr: "Translate into English. Leave out the relative pronoun where possible.", items: [
  T("Il libro che sto leggendo è fantastico.", "", ["The book I'm reading is fantastic.", "The book I'm reading is great.", "The book that I'm reading is fantastic.", "The book which I'm reading is fantastic.", "The book I am reading is fantastic."], "Object of the clause: the pronoun can go, [The book I'm reading]."),
  T("La ragazza che ho conosciuto ieri è spagnola.", "", ["The girl I met yesterday is Spanish.", "The girl that I met yesterday is Spanish.", "The girl who I met yesterday is Spanish."], "Object: [The girl I met]."),
  T("Il ragazzo che abita qui è mio cugino.", "", ["The boy who lives here is my cousin.", "The boy that lives here is my cousin."], "Subject of the clause: the pronoun must stay, [who lives]."),
  T("È il film più bello che abbia mai visto.", "", ["It's the best film I've ever seen.", "It is the best film I have ever seen.", "It's the best film that I've ever seen.", "It's the best movie I've ever seen."], "Object: [the best film I've ever seen]."),
  T("Hai trovato le chiavi che avevi perso?", "", ["Did you find the keys you'd lost?", "Did you find the keys you had lost?", "Did you find the keys you lost?", "Have you found the keys you lost?", "Did you find the keys that you had lost?"], "Object: [the keys you'd lost]."),
  T("La donna con cui parlavo è la mia insegnante.", "", ["The woman I was talking to is my teacher.", "The woman I was speaking to is my teacher.", "The woman who I was talking to is my teacher.", "The woman that I was talking to is my teacher."], "Preposition at the end, pronoun left out: [The woman I was talking to]."),
  T("Il treno che parte alle otto è in ritardo.", "", ["The train that leaves at eight is late.", "The train which leaves at eight is late.", "The eight o'clock train is late."], "Subject: the pronoun must stay, [that leaves]."),
  T("Tutto ciò che vuole è dormire.", "lei", ["All she wants is to sleep.", "All she wants is sleep.", "All she wants to do is sleep.", "All that she wants is to sleep."], "After all: [All she wants]."),
  T("La musica che ascolti è troppo alta.", "", ["The music you're listening to is too loud.", "The music you are listening to is too loud.", "The music you listen to is too loud."], "[The music you're listening to]."),
  T("C'è qualcosa che posso fare?", "", ["Is there anything I can do?", "Is there anything that I can do?"], "After anything: [anything I can do].")
] });
P({ id: "om-errors", lesson: "omit", type: "correct", belt: 3, items: [
  ["The man lives next door is a doctor.", ["The man who lives next door is a doctor.", "The man that lives next door is a doctor."], "Subject of the clause: [who] can't be left out."],
  ["The film that I saw it was boring.", ["The film that I saw was boring.", "The film I saw was boring.", "The film which I saw was boring."], "No extra pronoun: the film (that) I saw."],
  ["This is the house I was born.", ["This is the house where I was born.", "This is the house I was born in."], "A place: [where], or the preposition at the end."],
  ["The girl I gave the book to her is my sister.", ["The girl I gave the book to is my sister."], "No extra object: [the girl I gave the book to]."],
  ["Is the bus goes to the station?", ["Is this the bus that goes to the station?", "Is this the bus which goes to the station?"], "Subject: [that goes] is needed."],
  ["The people we met them were very kind.", ["The people we met were very kind.", "The people that we met were very kind.", "The people who we met were very kind."], "No extra pronoun: [The people we met]."],
  ["The cake made my mum is delicious.", ["The cake my mum made is delicious.", "The cake that my mum made is delicious.", "The cake which my mum made is delicious."], "Object: [the cake my mum made]."],
  ["The song is playing now is my favourite.", ["The song that is playing now is my favourite.", "The song which is playing now is my favourite.", "The song playing now is my favourite."], "Subject: [that is playing] (or the shortened form playing)."]
] });

/* ---------- whose, where, when, why ---------- */
P({ id: "review-text", lesson: "whose-where", type: "text", belt: 3, title: "My grandparents' village", instr: "Read the whole text first, then complete each gap with whose, where, when or why.",
  parts: [
    ["", "Every summer I go to Montecalvo, a tiny village {1} my grandparents live. It's a place {2} everybody knows everybody. My grandad, {3} father planted the family vineyard in 1950, still works there every morning."],
    ["", "Next door there's a family {4} children are my best friends there. We spend the days at the river, {5} the water is cold but very clear. The moment I like most is the evening, {6} the whole village meets in the square."],
    ["", "August is the month {7} the village has its festival, and that's the reason {8} I never want to leave!"]
  ],
  gaps: [
    [["where"], "A place: a village [where] they live."], [["where"], "A place [where] everybody knows everybody."], [["whose"], "Possession: my grandad, [whose] father planted …"],
    [["whose"], "Possession: a family [whose] children …"], [["where"], "A place: the river, [where] the water is cold."], [["when"], "A time: the evening, [when] the village meets."],
    [["when"], "A time: the month [when] …"], [["why"], "the reason [why]."]
  ] });
P({ id: "wh-translate", lesson: "whose-where", type: "translate", belt: 3, items: [
  T("È il ragazzo il cui padre è pilota.", "", ["He's the boy whose father is a pilot.", "He's the boy whose dad is a pilot.", "He is the boy whose father is a pilot."], "[whose]."),
  T("Questo è il ristorante dove ci siamo conosciuti.", "", ["This is the restaurant where we met.", "This is the restaurant where we first met."], "[where]."),
  T("Non ricordo il giorno in cui ci siamo conosciuti.", "", ["I don't remember the day when we met.", "I don't remember the day we met.", "I can't remember the day when we met.", "I can't remember the day we met."], "[when] / no pronoun."),
  T("Ecco perché non sono venuto.", "", ["That's why I didn't come.", "That is why I didn't come.", "That's the reason why I didn't come.", "That's the reason I didn't come."], "[That's why] …"),
  T("Conosco una ragazza il cui fratello suona nei Coldplay.", "", ["I know a girl whose brother plays in Coldplay."], "[whose] brother."),
  T("È la città dove sono nata.", "", ["It's the city where I was born.", "It is the city where I was born.", "It's the town where I was born.", "It's the city I was born in."], "[where] I was born."),
  T("Ricordi l'estate in cui siamo andati in Grecia?", "", ["Do you remember the summer when we went to Greece?", "Do you remember the summer we went to Greece?", "Can you remember the summer when we went to Greece?"], "[when] / no pronoun."),
  T("Il motivo per cui ti chiamo è semplice.", "", ["The reason why I'm calling you is simple.", "The reason I'm calling you is simple.", "The reason why I'm calling is simple.", "The reason I'm calling is simple."], "the reason [why] / no pronoun.")
] });
P({ id: "wh-order", lesson: "whose-where", type: "order", belt: 3, items: [
  ["the / hotel / where / stayed / we", ["the hotel where we stayed"], "[where] + subject + verb."],
  ["whose / the / woman / car / was / stolen", ["the woman whose car was stolen"], "[whose] + noun."],
  ["the / day / when / left / she", ["the day when she left"], "[when] + subject + verb."],
  ["reason / the / why / late / I'm", ["the reason why I'm late"], "the reason [why]."],
  ["is / this / the / shop / where / I / work", ["This is the shop where I work.", "Is this the shop where I work?"], "[where] I work."],
  ["know / I / a / man / dog / whose / can / sing", ["I know a man whose dog can sing."], "[whose] dog."],
  ["2020 / was / the / year / when / everything / changed", ["2020 was the year when everything changed."], "[when] everything changed."],
  ["the / students / whose / are / marks / highest", ["the students whose marks are highest"], "[whose] marks."]
] });

/* ---------- non-defining relative clauses ---------- */
P({ id: "nd-translate", lesson: "non-defining", type: "translate", belt: 4, instr: "Translate into English. Remember the commas.", items: [
  T("Mio fratello, che vive a Londra, è un cuoco.", "", ["My brother, who lives in London, is a chef.", "My brother, who lives in London, is a cook."], "Non-defining: [, who … ,]."),
  T("Roma, che è la capitale d'Italia, è molto antica.", "", ["Rome, which is the capital of Italy, is very old.", "Rome, which is the capital of Italy, is very ancient."], "A thing: [, which … ,] (never that)."),
  T("La mia insegnante, il cui marito è francese, parla benissimo il francese.", "", ["My teacher, whose husband is French, speaks French very well.", "My teacher, whose husband is French, speaks excellent French."], "[, whose … ,]."),
  T("Ha perso il treno, il che l'ha fatto arrabbiare.", "lui", ["He missed the train, which made him angry.", "He missed the train, which made him cross."], "[, which] refers to the whole sentence."),
  T("Siamo andati a Venezia, dove abbiamo preso una gondola.", "", ["We went to Venice, where we took a gondola.", "We went to Venice, where we went on a gondola.", "We went to Venice, where we had a gondola ride."], "[, where] …"),
  T("Mia nonna, che ha novant'anni, nuota ogni giorno.", "", ["My grandmother, who is ninety, swims every day.", "My grandma, who is ninety, swims every day.", "My grandmother, who's ninety, swims every day."], "[, who] …"),
  T("Il suo ultimo libro, che ho letto in un giorno, è fantastico.", "", ["His latest book, which I read in a day, is fantastic.", "Her latest book, which I read in a day, is fantastic.", "His latest book, which I read in one day, is fantastic.", "Her latest book, which I read in one day, is fantastic."], "Object in a non-defining clause: [which] can't be left out."),
  T("Ho incontrato Marco, che non vedevo da anni.", "", ["I met Marco, who I hadn't seen for years.", "I met Marco, whom I hadn't seen for years.", "I bumped into Marco, who I hadn't seen for years."], "[, who / whom] …")
] });

/* ---------- prepositions in relative clauses; what ---------- */
P({ id: "pw-translate", lesson: "prep-what", type: "translate", belt: 4, items: [
  T("Quello che mi serve è una vacanza.", "", ["What I need is a holiday.", "What I need is a vacation."], "‘Quello che’ = [What]."),
  T("Non capisco quello che dici.", "", ["I don't understand what you're saying.", "I don't understand what you say.", "I do not understand what you are saying."], "[what] you're saying."),
  T("È la persona con cui lavoro.", "", ["She's the person I work with.", "He's the person I work with.", "She's the person who I work with.", "She's the person with whom I work.", "He's the person with whom I work."], "Preposition at the end: [I work with]; formal: with whom."),
  T("Questa è la casa in cui sono cresciuto.", "", ["This is the house I grew up in.", "This is the house where I grew up.", "This is the house in which I grew up."], "[I grew up in] / where / in which."),
  T("Ti ho detto tutto quello che so.", "", ["I've told you everything I know.", "I have told you everything I know.", "I told you everything I know.", "I've told you all I know."], "After everything: no what, [everything I know]."),
  T("Il ragazzo di cui ti ho parlato è qui.", "", ["The boy I told you about is here.", "The boy who I told you about is here.", "The boy that I told you about is here."], "[I told you about]."),
  T("Quello che è successo è incredibile.", "", ["What happened is incredible.", "What happened is unbelievable."], "[What] happened."),
  T("È il problema a cui pensavo.", "", ["It's the problem I was thinking about.", "It's the problem I was thinking of.", "That's the problem I was thinking about.", "It is the problem I was thinking about."], "[I was thinking about]."),
  T("Fai quello che vuoi.", "", ["Do what you want.", "Do whatever you want.", "Do what you like."], "[what] you want."),
  T("Il signore a cui ho scritto mi ha risposto.", "formale", ["The man to whom I wrote has replied.", "The gentleman to whom I wrote has replied.", "The man to whom I wrote replied to me.", "The man I wrote to has replied."], "Formal: [to whom].")
] });
P({ id: "pw-rewrite", lesson: "prep-what", type: "rewrite", belt: 4, instr: "Rewrite each sentence in a more formal style, with the preposition before whom or which.", items: [
  ["The man I spoke to was very helpful.", ["The man to whom I spoke was very helpful."], "Formal: [to whom].", "The man"],
  ["This is the company I work for.", ["This is the company for which I work."], "Formal: [for which].", "This is the company"],
  ["The hotel we stayed in was excellent.", ["The hotel in which we stayed was excellent."], "Formal: [in which].", "The hotel"],
  ["She's the colleague I share an office with.", ["She's the colleague with whom I share an office."], "Formal: [with whom].", "She's the colleague"],
  ["That's the topic we talked about.", ["That's the topic about which we talked."], "Formal: [about which].", "That's the topic"],
  ["The people I wrote to never answered.", ["The people to whom I wrote never answered."], "Formal: [to whom].", "The people"],
  ["The chair he was sitting on broke.", ["The chair on which he was sitting broke."], "Formal: [on which].", "The chair"],
  ["The candidate we voted for won.", ["The candidate for whom we voted won."], "Formal: [for whom].", "The candidate"]
] });

/* ---------- some of whom, all of which ---------- */
P({ id: "qw-mc", lesson: "quantifier-which", type: "mc", belt: 5, items: [
  ["I have two brothers, both of ___ live abroad.", ["whom", "who", "them"], 0, "After a quantifier + of, people: [whom]."],
  ["She bought ten books, most of ___ were second-hand.", ["which", "that", "them"], 0, "Things: [of which] (never of that)."],
  ["There were thirty students, ___ of whom passed.", ["all", "every", "each one"], 0, "[all of whom]."],
  ["I made three cakes, none of ___ was good.", ["which", "whom", "them"], 0, "Things: [none of which]."],
  ["He has lots of friends, ___ he met at university.", ["many of whom", "many of them", "many whom"], 0, "Joining two clauses: [many of whom] (many of them needs a new sentence)."],
  ["We visited four museums, the best of ___ was the Louvre.", ["which", "whom", "that"], 0, "[the best of which]."],
  ["I asked two people, neither of ___ knew the answer.", ["whom", "who", "them"], 0, "[neither of whom]."],
  ["The company has 500 employees, half of ___ work from home.", ["whom", "which", "them"], 0, "People: [half of whom]."]
] });
P({ id: "qw-translate", lesson: "quantifier-which", type: "translate", belt: 5, items: [
  T("Ha due sorelle, entrambe medici.", "lui", ["He has two sisters, both of whom are doctors.", "He's got two sisters, both of whom are doctors."], "[both of whom]."),
  T("Ho tre fratelli, nessuno dei quali vive qui.", "", ["I have three brothers, none of whom lives here.", "I have three brothers, none of whom live here.", "I've got three brothers, none of whom live here.", "I've got three brothers, none of whom lives here."], "[none of whom]."),
  T("Abbiamo visto molti film, la maggior parte dei quali erano noiosi.", "", ["We saw a lot of films, most of which were boring.", "We saw many films, most of which were boring.", "We watched a lot of films, most of which were boring."], "Things: [most of which]."),
  T("C'erano cento invitati, molti dei quali stranieri.", "", ["There were a hundred guests, many of whom were foreigners.", "There were a hundred guests, many of whom were foreign.", "There were one hundred guests, many of whom were foreign."], "[many of whom]."),
  T("Ha scritto cinque libri, tutti tradotti in italiano.", "", ["She has written five books, all of which have been translated into Italian.", "He has written five books, all of which have been translated into Italian.", "She's written five books, all of which have been translated into Italian.", "He's written five books, all of which have been translated into Italian."], "[all of which]."),
  T("Ho chiesto a due amici, nessuno dei quali poteva venire.", "", ["I asked two friends, neither of whom could come."], "Two people: [neither of whom]."),
  T("Ho comprato tre magliette, una delle quali è già rotta.", "", ["I bought three T-shirts, one of which is already torn.", "I bought three T-shirts, one of which is already broken.", "I bought three t-shirts, one of which is already torn.", "I bought three T-shirts, one of which has already torn."], "[one of which]."),
  T("La squadra ha venti giocatori, metà dei quali sono giovani.", "", ["The team has twenty players, half of whom are young.", "The team has got twenty players, half of whom are young."], "[half of whom].")
] });

/* ---------- shortened relative clauses ---------- */
P({ id: "pt-rewrite", lesson: "participle", type: "rewrite", belt: 4, instr: "Shorten the relative clause with an -ing form, a past participle or to + infinitive.", items: [
  ["The man who is standing by the door is my uncle.", ["The man standing by the door is my uncle."], "Active, in progress: [standing].", "The man"],
  ["The books which were written by Calvino are on the top shelf.", ["The books written by Calvino are on the top shelf."], "Passive: [written].", "The books"],
  ["She was the first woman who climbed Everest.", ["She was the first woman to climb Everest."], "After the first: [to climb].", "She was the first woman"],
  ["Students who want to join the trip should sign here.", ["Students wanting to join the trip should sign here."], "Active: [wanting].", "Students"],
  ["The car which was stolen last night has been found.", ["The car stolen last night has been found."], "Passive: [stolen].", "The car"],
  ["Is there anything that we can eat?", ["Is there anything to eat?", "Is there anything for us to eat?"], "Purpose: [to eat].", "Is there anything"],
  ["People who live in big cities often feel lonely.", ["People living in big cities often feel lonely."], "Active: [living].", "People"],
  ["He was the last person who left the office.", ["He was the last person to leave the office."], "After the last: [to leave].", "He was the last person"]
] });
P({ id: "pt-errors", lesson: "participle", type: "correct", belt: 4, items: [
  ["The girl sat next to me is from Spain.", ["The girl sitting next to me is from Spain."], "Active, in progress: [sitting] (sat would be passive)."],
  ["The houses building last year are already sold.", ["The houses built last year are already sold.", "The houses built last year have already been sold."], "Passive: [built]."],
  ["He was the first person arriving.", ["He was the first person to arrive."], "After the first: [to arrive]."],
  ["Anyone wanted to come is welcome.", ["Anyone wanting to come is welcome.", "Anyone who wants to come is welcome."], "Active: [wanting]."],
  ["The film shown tonight it is French.", ["The film shown tonight is French."], "No extra subject: [The film shown tonight is …]."],
  ["Most of the people invited to the party they didn't come.", ["Most of the people invited to the party didn't come."], "No extra subject."],
  ["The language speaking in Brazil is Portuguese.", ["The language spoken in Brazil is Portuguese."], "Passive: [spoken]."],
  ["I have a lot of work doing.", ["I have a lot of work to do.", "I've got a lot of work to do."], "Purpose: [to do]."]
] });
P({ id: "pt-translate", lesson: "participle", type: "translate", belt: 4, items: [
  T("La donna seduta lì è la mia insegnante.", "", ["The woman sitting there is my teacher.", "The woman sitting over there is my teacher."], "Active: [sitting]."),
  T("Le foto scattate durante la gita sono bellissime.", "", ["The photos taken during the trip are beautiful.", "The photos taken on the trip are beautiful.", "The pictures taken during the trip are beautiful."], "Passive: [taken]."),
  T("È stato il primo a arrivare.", "lui", ["He was the first to arrive.", "He was the first one to arrive.", "He was the first person to arrive."], "[the first to arrive]."),
  T("Non c'è niente da fare.", "", ["There's nothing to do.", "There is nothing to do."], "[nothing to do]."),
  T("I ragazzi che giocano in giardino sono i miei figli.", "", ["The children playing in the garden are my children.", "The boys playing in the garden are my sons.", "The kids playing in the garden are my kids."], "Active: [playing]."),
  T("La lingua parlata qui è il tedesco.", "", ["The language spoken here is German."], "Passive: [spoken]."),
  T("È l'ultima persona a cui chiederei aiuto.", "", ["He's the last person I'd ask for help.", "She's the last person I'd ask for help.", "He's the last person I would ask for help.", "She's the last person I would ask for help."], "[the last person I'd ask]: the relative pronoun is left out."),
  T("Chiunque voglia venire è il benvenuto.", "", ["Anyone wanting to come is welcome.", "Anyone who wants to come is welcome.", "Anybody who wants to come is welcome."], "[Anyone wanting to come].")
] });
