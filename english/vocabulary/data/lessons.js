/* Topic Vocabulary — configuration and lessons (A1–B2).
   Lesson format (read by assets/js/grammar-lab.js):
     form: [lines]  ·  table: [[header…], [row…], …]
     uses: [[title, explanation, [[example, Italian], …], belt?], …]
     mistakes: [[wrong, right, why], …]
     contrasts: [[title, explanation, [[label, example, Italian, note], …]], …]
   [words] in square brackets are highlighted; ~~words~~ are wrong forms. Reference variety: British English. */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "The words you need for thirty-seven everyday topics, from family and food (A1) to crime and science (B2). Each lesson opens with a word bank grouped by meaning, with the Italian translation of every word, then shows the words in context, points out the mistakes Italian speakers make and ends with practice.",
  lessonsLead: "Each lesson covers one topic: the key words grouped by meaning, a table with translations, the words in context, common mistakes and confusing pairs.",
  groups: [["me", "Me and my world"], ["daily", "Everyday life"], ["world", "The wider world"]],
  levels: { 1: "Family, the house, food and drink", 2: "Daily routine, school, clothes and shopping", 3: "Travel, health, work, personality and feelings", 4: "The environment, technology and the media" },
  reviewTitle: "Mixed vocabulary",
  instr: {
    gap: "Complete the sentences with the correct word.",
    mc: "Choose the correct word to complete each sentence.",
    correct: "Each sentence contains a wrong word. Write the correct sentence.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

/* ============================== ME AND MY WORLD ============================== */
L({ id: "family", group: "me", belt: 1, title: "Family and people", short: "Parents, cousins, married, grow up",
  intro: "The words for the members of a family, for relationships and for describing people's appearance.",
  form: [
    "Close family: [parents] (genitori), [mother / mum], [father / dad], [son], [daughter], [brother], [sister], [twins].",
    "Wider family: [grandparents], [grandson / granddaughter], [uncle], [aunt], [cousin] (cugino/a), [nephew] (nipote, figlio del fratello), [niece] (nipote, figlia del fratello).",
    "Relationships: [single], [married], [divorced], [boyfriend / girlfriend], [husband / wife], [get married], [get on well with] (andare d'accordo con).",
    "Life: [be born], [grow up] (crescere), [look after] (prendersi cura di), [take after] (assomigliare a un parente).",
    "Appearance: [tall / short], [slim / thin], [curly / straight hair], [blond / dark hair], [beard], [moustache], [glasses]."
  ],
  table: [["English", "Italian", "Example"],
    ["parents", "genitori", "My parents are teachers."],
    ["relatives", "parenti", "All my relatives came to the wedding."],
    ["cousin", "cugino / cugina", "My cousin lives in Rome."],
    ["nephew / niece", "nipote (degli zii)", "My sister's son is my nephew."],
    ["grandson / granddaughter", "nipote (dei nonni)", "Grandma loves her grandsons."],
    ["only child", "figlio unico", "I'm an only child."],
    ["get married", "sposarsi", "They got married in 2015."],
    ["get on well with", "andare d'accordo con", "I get on well with my brother."],
    ["grow up", "crescere", "I grew up in a small village."],
    ["look like", "assomigliare (aspetto)", "You look like your mum."]],
  uses: [
    ["My family", "", [["I've got two brothers and no sisters.", "Ho due fratelli e nessuna sorella."], ["My [parents] are divorced.", "I miei genitori sono divorziati."]]],
    ["Relationships", "", [["I [get on well with] my cousins.", "Vado d'accordo con i miei cugini."], ["My aunt [got married] last year.", "Mia zia si è sposata l'anno scorso."]]],
    ["Appearance", "", [["She's tall and slim, with [curly] dark hair.", "È alta e magra, con i capelli scuri ricci."], ["Everybody says I [look like] my dad.", "Tutti dicono che assomiglio a mio papà."]]]
  ],
  mistakes: [
    ["My parents live in Naples: my uncles and cousins.", "My relatives live in Naples: my uncles and cousins.", "[relatives] = parenti; parents = genitori."],
    ["I have two brothers: a boy and a girl.", "I have a brother and a sister.", "Brothers are only boys. For both: [brothers and sisters] or siblings."],
    ["My nephew Paolo is the son of my son.", "My grandson Paolo is the son of my son.", "The son of your son is your [grandson]; nephew is the son of your brother or sister."],
    ["She has long hairs.", "She has long hair.", "[hair] on the head is uncountable."],
    ["I'm married with Luca.", "I'm married to Luca.", "[married to] somebody."]
  ],
  contrasts: [
    ["Parents or relatives?", "A false friend for Italian speakers.", [["parents", "my [parents]", "i miei genitori", "mother and father"], ["relatives", "my [relatives]", "i miei parenti", "the whole family"]]],
    ["Look like or be like?", "", [["appearance", "What does she [look like]? – She's tall.", "Com'è fisicamente?", "physical"], ["character", "What [is] she [like]? – She's kind.", "Com'è di carattere?", "personality"]]]
  ],
  task: ["Describe your family in five sentences: who they are, what they look like and how you get on with them.",
    ["There are four people in my family: my parents, my sister and me.", "My dad is tall and he has a beard.", "My sister looks like my mum: they both have curly hair.", "I get on well with my sister, but we sometimes argue.", "My grandparents live in the same town, so we see them every Sunday."]] });

L({ id: "house", group: "me", belt: 1, title: "The house", short: "Rooms, furniture, do the washing-up",
  intro: "The words for types of home, rooms, furniture and household jobs.",
  form: [
    "Homes: [house], [flat] (BrE; apartment AmE), [detached house] (villa singola), [terraced house] (casa a schiera), [block of flats] (condominio).",
    "Rooms: [living room], [kitchen], [bedroom], [bathroom], [dining room], [hall] (ingresso), [garage], [garden], [balcony], [upstairs / downstairs].",
    "Furniture: [sofa], [armchair], [wardrobe] (armadio), [chest of drawers] (cassettiera), [shelf / shelves], [desk], [bed], [cupboard] (credenza, pensile).",
    "In the kitchen: [fridge], [cooker] (fornelli), [oven], [sink] (lavello), [dishwasher], [washing machine].",
    "Housework: [do the washing-up] (lavare i piatti), [do the ironing], [make the bed], [tidy my room], [hoover / vacuum], [take out the rubbish]."
  ],
  table: [["English", "Italian", "Example"],
    ["flat", "appartamento", "We live in a flat on the third floor."],
    ["living room", "soggiorno", "We watch TV in the living room."],
    ["wardrobe", "armadio", "My clothes are in the wardrobe."],
    ["cupboard", "credenza, pensile", "The cups are in the cupboard."],
    ["cooker", "fornelli, cucina", "Don't touch the cooker: it's hot!"],
    ["sink", "lavello", "Put the plates in the sink."],
    ["upstairs", "al piano di sopra", "My bedroom is upstairs."],
    ["tidy", "mettere in ordine", "Tidy your room!"],
    ["do the washing-up", "lavare i piatti", "I do the washing-up after dinner."],
    ["rubbish", "spazzatura", "Can you take out the rubbish?"]],
  uses: [
    ["Where I live", "", [["I live in a [flat] in the centre of town.", "Vivo in un appartamento in centro."], ["Our house has a small [garden].", "La nostra casa ha un piccolo giardino."]]],
    ["In my room", "", [["There's a [desk] next to the window.", "C'è una scrivania vicino alla finestra."], ["My books are on the [shelves].", "I miei libri sono sugli scaffali."]]],
    ["Housework", "", [["I [make my bed] every morning.", "Rifaccio il letto ogni mattina."], ["Whose turn is it to [do the washing-up]?", "A chi tocca lavare i piatti?"]]]
  ],
  mistakes: [
    ["I put my clothes in the cupboard of my bedroom.", "I put my clothes in the wardrobe in my bedroom.", "For clothes: [wardrobe]."],
    ["The cooker is in the kitchen: he cooks very well.", "The cook is in the kitchen: he cooks very well.", "A person who cooks: [cook]; the appliance: cooker."],
    ["I do my bed every morning.", "I make my bed every morning.", "[make] the bed."],
    ["We have a big furniture.", "We have a big piece of furniture.", "[furniture] is uncountable: a piece of furniture."],
    ["My room is at the first floor.", "My room is on the first floor.", "[on] the first floor."]
  ],
  contrasts: [
    ["Cook or cooker?", "", [["person", "My dad is a good [cook].", "Mio papà è un bravo cuoco.", "a person"], ["appliance", "Turn off the [cooker].", "Spegni i fornelli.", "a thing"]]]
  ],
  task: ["Describe your home in five sentences: what type of home it is, the rooms and your favourite place.",
    ["I live in a flat on the second floor of a block of flats.", "There's a living room, a kitchen, two bedrooms and a bathroom.", "My bedroom is small, but it has a big wardrobe and a desk.", "My favourite place is the balcony, because I can see the mountains.", "I tidy my room on Saturdays – well, sometimes!"]] });

L({ id: "food", group: "me", belt: 1, title: "Food and drink", short: "Vegetables, a slice of, boil, delicious",
  intro: "The words for food and drink, containers and quantities, cooking and describing taste.",
  form: [
    "Fruit and vegetables: [apple], [banana], [grapes], [strawberries], [potato], [carrot], [onion], [peppers] (peperoni), [mushrooms], [lettuce].",
    "Other food: [bread], [cheese], [meat], [chicken], [fish], [rice], [eggs], [butter], [jam], [biscuits] (BrE; cookies AmE).",
    "Containers and quantities: [a bottle of] water, [a can of] cola, [a packet of] crisps, [a slice of] bread, [a piece of] cake, [a cup of] tea.",
    "Cooking: [boil] (bollire), [fry] (friggere), [bake] (cuocere al forno), [roast], [grill], [chop] (tagliare a pezzi), [mix].",
    "Taste: [delicious], [tasty], [sweet], [salty], [spicy] (piccante), [sour] (aspro), [bitter] (amaro)."
  ],
  table: [["English", "Italian", "Example"],
    ["crisps", "patatine (in sacchetto)", "A packet of crisps, please."],
    ["chips", "patatine fritte", "Fish and chips is a British classic."],
    ["biscuits", "biscotti", "I have biscuits for breakfast."],
    ["peppers", "peperoni", "I don't like red peppers."],
    ["a slice of", "una fetta di", "Can I have a slice of pizza?"],
    ["spicy", "piccante", "Indian food is often spicy."],
    ["boil", "bollire", "Boil the pasta for ten minutes."],
    ["bake", "cuocere al forno", "My grandma bakes a cake every Sunday."],
    ["the bill", "il conto", "Can we have the bill, please?"],
    ["dessert", "dolce (a fine pasto)", "What would you like for dessert?"]],
  uses: [
    ["Shopping list", "", [["We need [a bottle of] olive oil and [a packet of] rice.", "Ci serve una bottiglia d'olio d'oliva e un pacco di riso."]]],
    ["Cooking", "", [["[Chop] the onions and [fry] them in a little oil.", "Taglia le cipolle e friggile in un po' d'olio."], ["[Bake] the cake for forty minutes.", "Cuoci la torta in forno per quaranta minuti."]]],
    ["At the restaurant", "", [["Are you ready to order?", "Siete pronti per ordinare?"], ["Could we have [the bill], please?", "Possiamo avere il conto, per favore?"]], 2]
  ],
  mistakes: [
    ["I'd like some chips: a packet of salt and vinegar.", "I'd like some crisps: a packet of salt and vinegar.", "In British English, in a packet: [crisps]; hot and fried: chips."],
    ["Can I have a bread, please?", "Can I have some bread, please?", "[bread] is uncountable: some bread, a loaf of bread, a slice of bread."],
    ["This curry is too piquant.", "This curry is too spicy.", "[spicy] (piquant is rare)."],
    ["Can we have the account, please?", "Can we have the bill, please?", "Il conto = [the bill] (AmE: the check)."],
    ["I'd like a pizza with pepperoni: I love vegetables!", "I'd like a pizza with peppers: I love vegetables!", "Peperoni (vegetables) = [peppers]; pepperoni is a spicy salami."]
  ],
  contrasts: [
    ["Chips or crisps?", "British English.", [["hot", "fish and [chips]", "patatine fritte", "from the fryer"], ["in a bag", "a packet of [crisps]", "patatine in sacchetto", "cold"]]]
  ],
  task: ["Describe your favourite meal and how to make it in five sentences.",
    ["My favourite meal is my grandma's lasagne.", "First she makes a sauce with meat, tomatoes and onions.", "Then she puts the pasta, the sauce and some cheese in layers.", "She bakes it in the oven for forty minutes.", "It's delicious, and there's always a slice left for the next day!"]] });

/* ============================== EVERYDAY LIFE ============================== */
L({ id: "routine", group: "daily", belt: 2, title: "Daily routine and free time", short: "Wake up, have a shower, hang out",
  intro: "The words for what we do every day and in our free time, with the verbs that go with them.",
  form: [
    "Morning: [wake up], [get up], [have a shower], [get dressed], [have breakfast], [brush my teeth], [catch the bus].",
    "Evening: [get home], [do my homework], [have dinner], [go to bed], [fall asleep].",
    "Free time with go: [go swimming], [go shopping], [go for a walk], [go out] (uscire con gli amici).",
    "Free time with play and do: [play] football, tennis, the guitar · [do] yoga, karate, gymnastics.",
    "Other: [hang out with friends] (stare con gli amici), [chat online], [watch a series], [relax], [stay in] (restare a casa)."
  ],
  table: [["English", "Italian", "Example"],
    ["wake up", "svegliarsi", "I wake up at seven."],
    ["get up", "alzarsi", "I get up five minutes later."],
    ["have a shower", "fare la doccia", "I have a shower in the morning."],
    ["get dressed", "vestirsi", "I get dressed quickly."],
    ["catch the bus", "prendere l'autobus", "I catch the bus at 7.40."],
    ["go out", "uscire", "On Saturdays I go out with my friends."],
    ["stay in", "restare a casa", "It's raining: let's stay in."],
    ["hang out", "stare insieme, uscire", "We hang out in the park."],
    ["fall asleep", "addormentarsi", "I fell asleep on the sofa."],
    ["spare time", "tempo libero", "What do you do in your spare time?"]],
  uses: [
    ["Every day", "", [["I [get up] at seven and [have breakfast] at half past.", "Mi alzo alle sette e faccio colazione alle sette e mezza."], ["I usually [get home] at two.", "Di solito arrivo a casa alle due."]]],
    ["Go, play, do", "", [["I [go swimming] twice a week.", "Vado a nuotare due volte a settimana."], ["She [plays] the piano and [does] karate.", "Suona il pianoforte e fa karate."]]],
    ["Weekends", "", [["On Saturday nights we [go out] for pizza.", "Il sabato sera usciamo a mangiare la pizza."], ["On Sundays I [stay in] and relax.", "La domenica resto a casa e mi rilasso."]]]
  ],
  mistakes: [
    ["I make a shower every morning.", "I have a shower every morning.", "[have] a shower (also take a shower)."],
    ["I do football on Mondays.", "I play football on Mondays.", "Ball games: [play]."],
    ["I play karate.", "I do karate.", "Martial arts and gym: [do]."],
    ["I go to swim on Saturdays.", "I go swimming on Saturdays.", "[go] + -ing for activities."],
    ["I do breakfast at 7.", "I have breakfast at 7.", "Fare colazione = [have breakfast]."]
  ],
  contrasts: [
    ["Wake up or get up?", "", [["eyes open", "I [wake up] at 7.", "Mi sveglio alle 7.", "still in bed"], ["out of bed", "I [get up] at 7.10.", "Mi alzo alle 7.10.", "you leave the bed"]]],
    ["Go, play or do?", "", [["go + -ing", "[go] skiing, [go] running", "andare a sciare", "activities in -ing"], ["play", "[play] tennis, [play] the guitar", "giocare / suonare", "games and instruments"], ["do", "[do] judo, [do] exercise", "fare judo", "other sports"]]]
  ],
  task: ["Describe a typical school day and a typical Saturday in five sentences.",
    ["On school days I wake up at 6.45 and get up at 7.", "I have a quick breakfast and catch the bus at 7.30.", "In the afternoon I do my homework and I go swimming on Tuesdays and Thursdays.", "On Saturdays I get up late and hang out with my friends.", "In the evening we sometimes go out for pizza, or we stay in and watch a series."]] });

L({ id: "school", group: "daily", belt: 2, title: "School and education", short: "Subjects, take an exam, pass, timetable",
  intro: "The words for school subjects, people and places at school, and the verbs for studying and exams.",
  form: [
    "Subjects: [maths], [history], [geography], [science], [physics], [chemistry], [biology], [art], [PE] (educazione fisica), [IT].",
    "People and places: [head teacher] (preside), [classmate] (compagno di classe), [classroom], [library], [gym], [playground].",
    "Things: [timetable] (orario), [notebook], [textbook], [homework], [marks] (voti; AmE grades), [report] (pagella).",
    "Exams: [take / do an exam] (sostenere), [pass] (superare), [fail] (essere bocciato), [revise] (ripassare, BrE), [cheat] (copiare).",
    "Verbs: [learn], [study], [teach], [be good at], [be absent], [hand in] (consegnare)."
  ],
  table: [["English", "Italian", "Example"],
    ["subject", "materia", "My favourite subject is history."],
    ["timetable", "orario", "We have maths twice on Monday's timetable."],
    ["mark", "voto", "I got a good mark in English."],
    ["take an exam", "sostenere un esame", "I'm taking my exam in June."],
    ["pass", "superare (un esame)", "I passed! I got 8."],
    ["fail", "non superare", "He failed the test and has to do it again."],
    ["revise", "ripassare", "I need to revise for the test."],
    ["hand in", "consegnare", "Hand in your homework on Friday."],
    ["classmate", "compagno di classe", "My classmates are really nice."],
    ["head teacher", "preside", "The head teacher wants to see you."]],
  uses: [
    ["Subjects", "", [["I'm [good at] maths but bad at art.", "Sono bravo in matematica ma scarso in arte."]]],
    ["Exams", "", [["I'm [taking] my driving test tomorrow.", "Domani faccio l'esame di guida."], ["Did you [pass]? – Yes, with a 9!", "L'hai passato? – Sì, con un 9!"]]],
    ["Homework", "", [["I [revised] all weekend for the history test.", "Ho ripassato tutto il weekend per la verifica di storia."], ["You must [hand in] your essays by Monday.", "Dovete consegnare i temi entro lunedì."]]]
  ],
  mistakes: [
    ["I passed the exam tomorrow. (= sostenere)", "I'm taking the exam tomorrow.", "Pass = superare! Sostenere = [take / do] an exam."],
    ["I have a lot of homeworks.", "I have a lot of homework.", "[homework] is uncountable."],
    ["She's a very good professor at my school.", "She's a very good teacher at my school.", "At school: [teacher]; professor = university."],
    ["I must study for the exam: I have to repeat everything.", "I must revise for the exam.", "Ripassare = [revise]; repeat = ripetere a voce."],
    ["I made a mistake: I copied in the test.", "I cheated in the test.", "Copiare in un compito = [cheat]."]
  ],
  contrasts: [
    ["Take or pass?", "A classic false friend.", [["take", "I [took] the exam yesterday.", "Ieri ho sostenuto l'esame.", "do it"], ["pass", "I [passed] the exam!", "Ho superato l'esame!", "the result is good"]]],
    ["Learn or teach?", "", [["learn", "I [learn] English at school.", "Imparo l'inglese a scuola.", "the student"], ["teach", "Mr Smith [teaches] us English.", "Il signor Smith ci insegna l'inglese.", "the teacher"]]]
  ],
  task: ["Describe your school in five sentences: your favourite subjects, your timetable and how you prepare for tests.",
    ["I go to a liceo in Brescia and I'm in my second year.", "My favourite subjects are English and history, but I'm not very good at maths.", "We have six lessons a day and PE twice a week.", "Before a test I revise with my classmates in the library.", "Last week I took a physics test and I passed with a 7!"]] });

L({ id: "shopping", group: "daily", belt: 2, title: "Clothes and shopping", short: "Trousers, try on, size, refund",
  intro: "The words for clothes, accessories, shops and what we do when we buy things.",
  form: [
    "Clothes: [T-shirt], [shirt], [jumper] (maglione; AmE sweater), [jeans], [trousers] (pantaloni; AmE pants), [skirt], [dress], [jacket], [coat], [suit].",
    "Footwear and accessories: [trainers] (scarpe da ginnastica), [boots], [sandals], [scarf], [gloves], [hat], [belt], [bag].",
    "Plural only: [trousers], [jeans], [shorts], [pyjamas], [glasses] – use [a pair of]: a pair of jeans.",
    "Shops: [baker's], [butcher's], [chemist's] (farmacia), [newsagent's] (edicola), [department store], [shopping centre].",
    "Buying: [try on] (provare), [fit] (stare di taglia), [suit] (stare bene, donare), [size], [changing room], [receipt] (scontrino), [refund] (rimborso), [on sale] (in saldo)."
  ],
  table: [["English", "Italian", "Example"],
    ["trousers", "pantaloni", "These trousers are too long."],
    ["jumper", "maglione", "Wear a jumper: it's cold."],
    ["trainers", "scarpe da ginnastica", "I need new trainers for PE."],
    ["try on", "provare (un capo)", "Can I try on this jacket?"],
    ["fit", "andare bene (taglia)", "The shoes don't fit: they're too small."],
    ["suit", "stare bene, donare", "Red really suits you."],
    ["changing room", "camerino", "The changing rooms are over there."],
    ["receipt", "scontrino", "Keep the receipt."],
    ["refund", "rimborso", "Can I have a refund?"],
    ["chemist's", "farmacia", "I'm going to the chemist's for some aspirin."]],
  uses: [
    ["In a shop", "", [["Can I [try] these jeans [on]?", "Posso provare questi jeans?"], ["What [size] are you? – Medium.", "Che taglia porti? – Media."]]],
    ["Fit and suit", "", [["The jacket [fits] perfectly.", "La giacca mi sta perfetta (di taglia)."], ["That colour really [suits] you.", "Quel colore ti sta proprio bene."]]],
    ["Problems", "", [["This shirt has a hole. Can I have a [refund]?", "Questa camicia ha un buco. Posso avere un rimborso?"], ["Have you got the [receipt]?", "Ha lo scontrino?"]], 3]
  ],
  mistakes: [
    ["I bought a new trouser.", "I bought some new trousers.", "[trousers] is always plural: a pair of trousers."],
    ["These shoes don't suit me: they're too small.", "These shoes don't fit me: they're too small.", "Size: [fit]; looks: suit."],
    ["I'm going to the pharmacy for some plasters. (BrE)", "I'm going to the chemist's for some plasters.", "British English: [chemist's] (pharmacy is also used)."],
    ["Can I prove this dress?", "Can I try on this dress?", "Provare un vestito = [try on]."],
    ["My new jeans is great.", "My new jeans are great.", "[jeans] takes a plural verb."]
  ],
  contrasts: [
    ["Fit or suit?", "", [["fit", "It doesn't [fit] me: it's too big.", "Non mi va bene, è troppo grande.", "size"], ["suit", "Green doesn't [suit] me.", "Il verde non mi sta bene.", "how you look"]]]
  ],
  task: ["Describe a shopping trip: what you bought, where, and if there was a problem. Write five sentences.",
    ["Last Saturday I went to the shopping centre with my mum.", "I needed a new pair of trainers and a jumper.", "I tried on three pairs of trainers, but only one pair fitted me.", "The jumper was on sale: only twenty euros!", "At home I noticed a hole in it, so I took it back with the receipt and got a refund."]] });

/* ============================== THE WIDER WORLD ============================== */
L({ id: "travel", group: "world", belt: 3, title: "Travel and transport", short: "Journey, trip, book, miss the train",
  intro: "The words for means of transport, travelling and holidays, including some words that are easy to confuse.",
  form: [
    "Transport: [by car / bus / train / plane / bike], but [on foot]. [get on / get off] a bus, train or plane; [get in / get out of] a car or taxi.",
    "At the station and airport: [ticket office], [platform] (binario), [single / return ticket] (andata / andata e ritorno), [check in], [boarding pass], [departures / arrivals], [delay] (ritardo).",
    "Verbs: [catch / miss] (prendere / perdere) a train, [book] (prenotare), [pack] (fare la valigia), [set off] (partire), [land], [take off] (decollare).",
    "Holidays: [go on holiday] (BrE; AmE vacation), [sightseeing], [abroad] (all'estero), [luggage] (bagagli), [accommodation] (alloggio), [guidebook].",
    "Journey words: [travel] (verb, or the activity), [journey] (from A to B), [trip] (short visit, there and back), [tour] (visiting several places)."
  ],
  table: [["English", "Italian", "Example"],
    ["journey", "viaggio (tragitto)", "The journey to school takes 20 minutes."],
    ["trip", "gita, viaggio breve", "We went on a school trip to Venice."],
    ["book", "prenotare", "I booked a hotel online."],
    ["miss", "perdere (un mezzo)", "Hurry up or we'll miss the train!"],
    ["platform", "binario", "The train leaves from platform 4."],
    ["return ticket", "biglietto di andata e ritorno", "A return ticket to London, please."],
    ["delay", "ritardo", "There's a two-hour delay."],
    ["luggage", "bagagli", "We had too much luggage."],
    ["abroad", "all'estero", "Have you ever been abroad?"],
    ["accommodation", "alloggio", "Accommodation in London is expensive."]],
  uses: [
    ["Getting around", "", [["I go to school [by bus], but my sister goes [on foot].", "Io vado a scuola in autobus, ma mia sorella va a piedi."], ["[Get off] at the next stop.", "Scendi alla prossima fermata."]]],
    ["Before you leave", "", [["We [booked] the flights in January.", "Abbiamo prenotato i voli a gennaio."], ["Have you [packed]?", "Hai fatto la valigia?"]]],
    ["Problems", "", [["We [missed] the plane because of the traffic.", "Abbiamo perso l'aereo per il traffico."], ["The train has a 30-minute [delay].", "Il treno ha 30 minuti di ritardo."]]]
  ],
  mistakes: [
    ["We lost the train by two minutes.", "We missed the train by two minutes.", "Perdere un mezzo = [miss]; lose = smarrire."],
    ["How was your travel to London?", "How was your trip to London?", "A visit there and back: [trip] (or journey for the movement)."],
    ["I went to London with the train.", "I went to London by train.", "[by] train."],
    ["We had a lot of luggages.", "We had a lot of luggage.", "[luggage] is uncountable."],
    ["I want to go to abroad.", "I want to go abroad.", "No preposition: [go abroad]."],
    ["I prenoted a room.", "I booked a room.", "Prenotare = [book]."]
  ],
  contrasts: [
    ["Journey, trip or travel?", "", [["journey", "a long [journey] by train", "un lungo viaggio in treno", "going from A to B"], ["trip", "a day [trip] to Verona", "una gita di un giorno a Verona", "there and back"], ["travel", "I love [travel]. · I [travel] a lot.", "Amo viaggiare.", "the activity"]]],
    ["Miss or lose?", "", [["miss", "I [missed] the bus.", "Ho perso l'autobus.", "too late"], ["lose", "I [lost] my ticket.", "Ho perso il biglietto.", "can't find it"]]]
  ],
  task: ["Describe a trip you took in five sentences: how you travelled, where you stayed and if anything went wrong.",
    ["Last summer my family and I went to Barcelona.", "We booked the flights and the accommodation online.", "We went to the airport by train, but the train had a delay and we almost missed the plane.", "We stayed in a small flat near the beach.", "The journey home was long, but the trip was fantastic."]] });

L({ id: "health", group: "world", belt: 3, title: "Health and the body", short: "Headache, sore throat, prescription, get better",
  intro: "The words for parts of the body, illnesses and injuries, and what happens at the doctor's.",
  form: [
    "Body: [head], [neck], [shoulder], [arm], [elbow], [wrist] (polso), [back], [knee], [ankle] (caviglia), [stomach].",
    "Aches and pains: [headache], [stomach ache], [toothache], [backache], [a sore throat] (mal di gola), [a temperature] (febbre), [a cold], [the flu].",
    "Injuries: [break] your arm, [sprain] (slogare) your ankle, [cut] your finger, [hurt] your back, [a bruise] (livido).",
    "At the doctor's: [appointment], [prescription] (ricetta), [medicine], [pills], [check-up], [take your temperature].",
    "Verbs: [feel ill / sick], [get better] (guarire), [recover], [hurt] (fare male): My knee [hurts]."
  ],
  table: [["English", "Italian", "Example"],
    ["headache", "mal di testa", "I've got a terrible headache."],
    ["sore throat", "mal di gola", "I can't speak: I've got a sore throat."],
    ["a temperature", "la febbre", "She's got a temperature of 38."],
    ["hurt", "fare male", "My back hurts."],
    ["sprain", "slogare", "I sprained my ankle playing football."],
    ["prescription", "ricetta medica", "The doctor gave me a prescription."],
    ["appointment", "appuntamento", "I've got an appointment at 5."],
    ["get better", "guarire, migliorare", "Get better soon!"],
    ["ankle", "caviglia", "My ankle is swollen."],
    ["cough", "tosse", "Take this syrup for your cough."]],
  uses: [
    ["How do you feel?", "", [["I don't feel well: I've got [a sore throat] and [a temperature].", "Non mi sento bene: ho mal di gola e la febbre."], ["My head [hurts].", "Mi fa male la testa."]]],
    ["Accidents", "", [["He [broke] his leg skiing.", "Si è rotto la gamba sciando."], ["I fell and [sprained] my wrist.", "Sono caduto e mi sono slogato il polso."]]],
    ["At the doctor's", "", [["I'd like to make an [appointment] with Dr Rossi.", "Vorrei prendere un appuntamento con il dottor Rossi."], ["Take two of these [pills] a day.", "Prenda due di queste pastiglie al giorno."]]]
  ],
  mistakes: [
    ["I have fever.", "I have a temperature.", "Avere la febbre = [have a temperature] (have a fever is also used)."],
    ["I have pain of head.", "I have a headache.", "[headache], one word."],
    ["My leg makes me pain.", "My leg hurts.", "Mi fa male = [it hurts]."],
    ["The doctor gave me a recipe.", "The doctor gave me a prescription.", "Ricetta medica = [prescription]; recipe = ricetta di cucina."],
    ["I broke me the arm.", "I broke my arm.", "Possessive with parts of the body: [my] arm."],
    ["I hope you heal soon.", "I hope you get better soon.", "Guarire = [get better] / recover."]
  ],
  contrasts: [
    ["Recipe or prescription?", "A false friend.", [["prescription", "a [prescription] for antibiotics", "ricetta medica", "from the doctor"], ["recipe", "a [recipe] for tiramisù", "ricetta di cucina", "for cooking"]]],
    ["Hurt or injure?", "", [["hurt", "My back [hurts].", "Mi fa male la schiena.", "pain"], ["injure", "He was [injured] in an accident.", "È rimasto ferito in un incidente.", "damage to the body"]]]
  ],
  task: ["Write a short message to a friend explaining why you can't come to school or practice. Five sentences.",
    ["Hi Marco, I'm sorry but I can't come to practice tomorrow.", "I fell off my bike yesterday and sprained my ankle.", "It really hurts and it's quite swollen.", "I went to the doctor's and she told me to rest for a week.", "I hope I'll get better soon – see you next week!"]] });

L({ id: "work", group: "world", belt: 3, title: "Work and jobs", short: "Apply for, salary, career, part-time",
  intro: "The words for jobs, the workplace and looking for work.",
  form: [
    "Jobs: [nurse] (infermiere), [lawyer] (avvocato), [engineer], [plumber] (idraulico), [accountant] (commercialista), [shop assistant] (commesso), [vet], [civil servant] (impiegato statale).",
    "Working: [work full-time / part-time], [work shifts] (fare i turni), [work from home], [be in charge of] (essere responsabile di), [colleague] (collega), [boss].",
    "Money: [salary] (stipendio mensile/annuo), [wages] (paga, spesso settimanale), [earn] (guadagnare), [pay rise] (aumento).",
    "Getting a job: [apply for] (fare domanda), [CV] (curriculum), [job interview], [hire] (assumere), [experience], [qualifications].",
    "Leaving a job: [resign / quit] (dimettersi), [be sacked / fired] (essere licenziato), [retire] (andare in pensione), [unemployed] (disoccupato)."
  ],
  table: [["English", "Italian", "Example"],
    ["apply for", "fare domanda per", "I applied for a job in a bank."],
    ["job interview", "colloquio di lavoro", "The interview is on Monday."],
    ["salary", "stipendio", "The salary is good."],
    ["earn", "guadagnare", "She earns a lot of money."],
    ["colleague", "collega", "My colleagues are friendly."],
    ["part-time", "part-time", "I work part-time in a café."],
    ["career", "carriera", "She wants a career in medicine."],
    ["retire", "andare in pensione", "My dad retired at 65."],
    ["unemployed", "disoccupato", "He's been unemployed for a year."],
    ["work experience", "stage, esperienza", "I did two weeks of work experience."]],
  uses: [
    ["Looking for work", "", [["I [applied for] a summer job at the swimming pool.", "Ho fatto domanda per un lavoro estivo in piscina."], ["Send us your [CV] by Friday.", "Mandaci il tuo curriculum entro venerdì."]]],
    ["At work", "", [["She [works shifts] at the hospital.", "Fa i turni in ospedale."], ["He's [in charge of] a team of ten people.", "È responsabile di una squadra di dieci persone."]]],
    ["Money", "", [["Nurses don't [earn] enough.", "Gli infermieri non guadagnano abbastanza."], ["I asked my boss for a [pay rise].", "Ho chiesto un aumento al mio capo."]]]
  ],
  mistakes: [
    ["I want to win more money.", "I want to earn more money.", "Money from work: [earn]; win = vincere."],
    ["My father makes the lawyer.", "My father is a lawyer.", "Jobs: [be] + a / an + job."],
    ["She does a career in fashion.", "She has a career in fashion.", "[have / make a career]."],
    ["I'm doing a work in a restaurant.", "I'm doing a job in a restaurant. / I'm working in a restaurant.", "[work] is uncountable; a job is countable."],
    ["He went in pension last year.", "He retired last year.", "Andare in pensione = [retire]; pension = the money."]
  ],
  contrasts: [
    ["Work or job?", "", [["work", "I have a lot of [work].", "Ho molto lavoro.", "uncountable"], ["job", "She's got a new [job].", "Ha un nuovo lavoro.", "countable"]]],
    ["Earn or win?", "", [["earn", "[earn] a salary", "guadagnare uno stipendio", "for your work"], ["win", "[win] the lottery", "vincere la lotteria", "luck or competition"]]]
  ],
  task: ["Describe the job you'd like to do in the future in five sentences.",
    ["In the future I'd like to be a vet, because I love animals.", "I'll need good qualifications in biology and chemistry.", "Vets often work long hours and sometimes at weekends.", "The salary isn't always very high at the beginning of your career.", "But I think it's a job where you can really help others."]] });

L({ id: "feelings", group: "world", belt: 3, title: "Personality and feelings", short: "Sensible, shy, embarrassed, upset",
  intro: "Adjectives to describe character and emotions, with the false friends that confuse Italian speakers most.",
  form: [
    "Positive personality: [kind], [generous], [hard-working], [reliable] (affidabile), [sensible] (assennato), [sensitive] (sensibile), [outgoing] (estroverso), [easy-going] (accomodante).",
    "Negative personality: [lazy], [mean] (avaro; cattivo), [rude] (maleducato), [bossy] (prepotente), [selfish] (egoista), [moody] (lunatico).",
    "Feelings: [happy], [excited], [proud] (orgoglioso), [relieved] (sollevato), [upset] (turbato), [worried], [embarrassed] (imbarazzato), [disappointed] (deluso), [jealous].",
    "-ed or -ing: [bored / boring], [interested / interesting], [tired / tiring]: -ed = how I feel; -ing = what causes it.",
    "Prepositions: [proud of], [afraid of], [worried about], [angry with] somebody, [good at], [kind to]."
  ],
  table: [["English", "Italian", "Example"],
    ["sensible", "assennato, giudizioso", "She's very sensible with money."],
    ["sensitive", "sensibile", "He's sensitive: don't criticise him."],
    ["embarrassed", "imbarazzato", "I was so embarrassed when I fell."],
    ["outgoing", "estroverso", "She's outgoing and makes friends easily."],
    ["shy", "timido", "I was very shy as a child."],
    ["reliable", "affidabile", "He's reliable: he never forgets."],
    ["upset", "turbato, dispiaciuto", "She was upset about the news."],
    ["disappointed", "deluso", "I was disappointed with my mark."],
    ["proud of", "orgoglioso di", "My parents are proud of me."],
    ["mean", "avaro; cattivo", "Don't be mean to your sister!"]],
  uses: [
    ["Character", "", [["My best friend is [outgoing] and [easy-going].", "Il mio migliore amico è estroverso e accomodante."], ["Don't be so [bossy]!", "Non fare il prepotente!"]]],
    ["Feelings", "", [["I was [relieved] when I found my phone.", "Ero sollevato quando ho ritrovato il telefono."], ["She felt [embarrassed] when everyone laughed.", "Si è sentita in imbarazzo quando tutti hanno riso."]]],
    ["-ed or -ing", "", [["The film was [boring], so I was [bored].", "Il film era noioso, quindi mi annoiavo."]]]
  ],
  mistakes: [
    ["She's very sensible: she cries at every film.", "She's very sensitive: she cries at every film.", "Sensibile = [sensitive]; sensible = giudizioso."],
    ["I had a lot of shame when I fell on stage.", "I was really embarrassed when I fell on stage.", "Provare imbarazzo = [be embarrassed]."],
    ["I'm boring. There's nothing to do.", "I'm bored. There's nothing to do.", "How I feel: [bored]."],
    ["She is very simpatic.", "She is very nice. / She's very friendly.", "Simpatico = [nice / friendly]; sympathetic = comprensivo."],
    ["I'm angry with the result.", "I'm disappointed with the result.", "Deluso = [disappointed]."],
    ["He's proud for his son.", "He's proud of his son.", "[proud of]."]
  ],
  contrasts: [
    ["Sensible or sensitive?", "A classic false friend.", [["sensible", "a [sensible] decision", "una decisione assennata", "good judgement"], ["sensitive", "[sensitive] skin", "pelle sensibile", "reacts easily"]]],
    ["Bored or boring?", "", [["-ed", "I'm [bored].", "Mi annoio.", "how I feel"], ["-ing", "The lesson is [boring].", "La lezione è noiosa.", "what causes it"]]]
  ],
  task: ["Describe a person you admire: their personality and a moment when you felt proud, worried or relieved. Five sentences.",
    ["The person I admire most is my grandmother.", "She's generous, hard-working and very sensible.", "She's also quite sensitive, and she always knows when I'm upset.", "Last year she was ill and we were all very worried.", "When she got better, we were so relieved, and I was proud of how strong she was."]] });

L({ id: "environment", group: "world", belt: 4, title: "The environment and the weather", short: "Pollution, recycle, climate change, heatwave",
  intro: "The words for weather, environmental problems and the solutions people propose.",
  form: [
    "Weather: [sunny], [cloudy], [foggy], [windy], [a shower] (acquazzone), [a storm], [thunder and lightning], [a heatwave] (ondata di caldo), [a drought] (siccità), [a flood] (alluvione).",
    "Problems: [pollution], [climate change], [global warming], [greenhouse gases], [deforestation], [endangered species] (specie a rischio), [waste] (rifiuti, spreco).",
    "Solutions: [recycle], [reduce], [reuse], [renewable energy] (energia rinnovabile), [solar panels], [public transport], [save energy].",
    "Verbs: [protect], [destroy], [pollute], [waste] (sprecare), [throw away] (buttare via), [run out of] (esaurire).",
    "Adjectives: [environmentally friendly] (ecologico), [sustainable], [harmful] (dannoso), [polluted]."
  ],
  table: [["English", "Italian", "Example"],
    ["pollution", "inquinamento", "Air pollution is a problem in cities."],
    ["climate change", "cambiamento climatico", "Climate change affects everyone."],
    ["recycle", "riciclare", "We recycle glass and paper."],
    ["waste", "rifiuti; sprecare", "Don't waste water!"],
    ["renewable energy", "energia rinnovabile", "Wind is a renewable energy source."],
    ["heatwave", "ondata di caldo", "There was a heatwave in July."],
    ["flood", "alluvione", "The flood destroyed many homes."],
    ["drought", "siccità", "The drought killed the crops."],
    ["endangered", "a rischio d'estinzione", "Pandas are an endangered species."],
    ["harmful", "dannoso", "Plastic is harmful to sea life."]],
  uses: [
    ["Weather", "", [["We had a [heatwave] this summer: 40°C for a week.", "Quest'estate abbiamo avuto un'ondata di caldo: 40 °C per una settimana."], ["The [storm] caused a [flood] in the valley.", "La tempesta ha causato un'alluvione nella valle."]]],
    ["Problems", "", [["[Greenhouse gases] cause [global warming].", "I gas serra causano il riscaldamento globale."], ["We're [running out of] fresh water.", "Stiamo esaurendo l'acqua dolce."]]],
    ["Solutions", "", [["We should use more [public transport].", "Dovremmo usare di più i mezzi pubblici."], ["Our school has [solar panels] on the roof.", "La nostra scuola ha pannelli solari sul tetto."]]]
  ],
  mistakes: [
    ["There is a lot of pollutions in Milan.", "There is a lot of pollution in Milan.", "[pollution] is uncountable."],
    ["We must save the ambient.", "We must protect the environment.", "Ambiente = [environment]."],
    ["Don't lose water when you brush your teeth.", "Don't waste water when you brush your teeth.", "Sprecare = [waste]."],
    ["The weather is very rainy and there are many thunders.", "The weather is very rainy and there's a lot of thunder.", "[thunder] is uncountable."],
    ["Plastic is dangerous for the sea animals.", "Plastic is harmful to sea animals.", "[harmful to]; general meaning: no the."]
  ],
  contrasts: [
    ["Waste: noun or verb?", "", [["noun", "plastic [waste]", "rifiuti di plastica", "rubbish; also spreco"], ["verb", "Don't [waste] food.", "Non sprecare il cibo.", "use badly"]]]
  ],
  task: ["Write five sentences about the environmental problems in your area and what people could do about them.",
    ["In my town the biggest problem is air pollution from traffic.", "In winter there is often fog and the air is very polluted.", "Last summer we also had a long drought and a heatwave.", "People should use public transport and cycle more.", "The town could also put solar panels on public buildings and recycle more waste."]] });

L({ id: "media", group: "world", belt: 4, title: "Technology and the media", short: "Download, the news, follower, headline",
  intro: "The words for devices, the internet, social media and the news.",
  form: [
    "Devices: [laptop], [tablet], [smartphone], [charger] (caricabatterie), [headphones], [screen], [keyboard].",
    "Online: [download / upload], [log in / log out], [password], [app], [browse] (navigare), [search engine], [Wi-Fi], [crash] (bloccarsi).",
    "Social media: [post], [share], [like], [follower], [comment], [go viral], [influencer], [scroll], [block].",
    "The news: [the news] (singular!), [headline] (titolo), [article], [journalist], [reporter], [newspaper], [broadcast] (trasmettere), [fake news].",
    "Opinions: [addicted to] (dipendente da), [screen time], [privacy], [cyberbullying], [reliable source] (fonte affidabile)."
  ],
  table: [["English", "Italian", "Example"],
    ["charger", "caricabatterie", "I forgot my charger."],
    ["download", "scaricare", "Download the app for free."],
    ["log in", "accedere", "Log in with your password."],
    ["crash", "bloccarsi", "My laptop crashed and I lost my work."],
    ["post", "pubblicare", "She posts a photo every day."],
    ["go viral", "diventare virale", "His video went viral."],
    ["the news", "le notizie, il telegiornale", "The news is on at eight."],
    ["headline", "titolo (di giornale)", "Did you see the headlines?"],
    ["reliable", "affidabile", "Is this website reliable?"],
    ["addicted to", "dipendente da", "He's addicted to his phone."]],
  uses: [
    ["Using technology", "", [["My phone [crashed] and I had to restart it.", "Il telefono si è bloccato e ho dovuto riavviarlo."], ["Can I [charge] my phone here?", "Posso caricare il telefono qui?"]]],
    ["Social media", "", [["She [posted] a video that [went viral].", "Ha pubblicato un video che è diventato virale."], ["I [blocked] him because he was rude.", "L'ho bloccato perché era maleducato."]]],
    ["The news", "", [["[The news is] very depressing today.", "Le notizie oggi sono molto deprimenti."], ["Always check if a source is [reliable].", "Controlla sempre se una fonte è affidabile."]]]
  ],
  mistakes: [
    ["The news are bad today.", "The news is bad today.", "[the news] takes a singular verb."],
    ["I have a new news for you.", "I have some news for you. / I have a piece of news for you.", "[news] is uncountable."],
    ["I'm addicted at my phone.", "I'm addicted to my phone.", "[addicted to]."],
    ["My computer blocked and I lost everything.", "My computer crashed and I lost everything.", "Bloccarsi (computer) = [crash] / freeze."],
    ["I read it on a journal.", "I read it in a newspaper.", "Giornale = [newspaper]; journal = rivista specialistica / diario."],
    ["Can you charge the video on Instagram?", "Can you upload the video to Instagram?", "Caricare online = [upload]; charge = ricaricare una batteria."]
  ],
  contrasts: [
    ["Charge or upload?", "Both are ‘caricare’ in Italian.", [["charge", "[charge] your phone", "caricare il telefono", "battery"], ["upload", "[upload] a photo", "caricare una foto", "online"]]]
  ],
  task: ["Describe how you use technology and social media in five sentences, with one advantage and one risk.",
    ["I use my smartphone every day to chat with friends and listen to music.", "I post photos on Instagram, but my profile is private.", "I usually read the news online, but I try to use reliable sources.", "The advantage is that I can find information very quickly.", "The risk is that it's easy to get addicted to your phone and spend too much screen time."]] });
