/* Topic Vocabulary — more practice: three batteries for each new topic (lessons-2.js)
   and one more for each of the first twelve topics. Same formats as practice-1.js. */

/* ---------- town and country ---------- */
P({ id: "town-gap", lesson: "town", type: "gap", belt: 2, instr: "Complete the sentences with a word about towns.", items: [
  ["Cross the road at the zebra ___.", [["crossing"]], "[zebra crossing] = strisce pedonali."],
  ["Turn right at the traffic ___.", [["lights"]], "[traffic lights] = semaforo."],
  ["I live in a quiet ___ near the park.", [["neighbourhood", "neighborhood", "area"]], "[neighbourhood] = quartiere."],
  ["You can't drive here: it's a pedestrian ___.", [["zone", "area"]], "[pedestrian zone]."],
  ["Walk on the ___, not in the road!", [["pavement", "sidewalk"]], "[pavement] (AmE sidewalk) = marciapiede."],
  ["We were stuck in a traffic ___ for an hour.", [["jam"]], "[traffic jam] = ingorgo."],
  ["Don't drive into town at eight: it's the rush ___.", [["hour"]], "[rush hour] = ora di punta."],
  ["Cows and sheep were eating grass in the ___.", [["field", "fields"]], "[field] = campo."],
  ["We parked in the multi-storey car ___.", [["park"]], "[car park] = parcheggio."],
  ["Many people leave the city for the fresh ___ of the countryside.", [["air"]], "[fresh air] = aria fresca."]
] });
P({ id: "town-mc", lesson: "town", type: "mc", belt: 2, items: [
  ["The bus was so ___ that I couldn't sit down.", ["crowded", "confused", "lively"], 0, "Too many people: [crowded]."],
  ["Our village is very ___: nothing ever happens.", ["peaceful", "busy", "noisy"], 0, "Quiet and calm: [peaceful]."],
  ["I live ___ 24 Park Road.", ["at", "in", "on"], 0, "Address with a number: [at]."],
  ["Go round the ___ and take the second exit.", ["roundabout", "crossroads", "square"], 0, "[roundabout] = rotonda."],
  ["The old part of the city is very ___: it's full of medieval buildings.", ["historic", "historical", "history"], 0, "A place with old buildings: [historic]."],
  ["We need a ___ lane so that people can ride bikes safely.", ["cycle", "cycling", "bicycle"], 0, "[cycle lane] = pista ciclabile."],
  ["This area used to be beautiful, but now it's ___.", ["run-down", "run-out", "run-over"], 0, "[run-down] = degradato."],
  ["My grandparents live in a small house in the ___.", ["countryside", "campaign", "country side"], 0, "[the countryside] = la campagna."],
  ["They live in the ___, about twenty minutes from the centre.", ["suburbs", "outsides", "surroundings"], 0, "[the suburbs] = periferia residenziale."],
  ["The ___ is where the mayor works.", ["town hall", "town house", "city house"], 0, "[town hall] = municipio."],
  ["I missed the bus, so I had to go to school on ___.", ["foot", "feet", "walk"], 0, "A piedi = [on foot]."]
] });
P({ id: "town-correct", lesson: "town", type: "correct", belt: 3, items: [
  ["There is too much traffics in my city.", ["There is too much traffic in my city."], "[traffic] is uncountable."],
  ["I live in Via Garibaldi 8.", ["I live at 8 Via Garibaldi."], "Address with a number: [at]."],
  ["The centre is very confused on Saturday.", ["The centre is very busy on Saturday.", "The centre is very crowded on Saturday.", "The centre is very noisy on Saturday."], "Confusionario = [busy / crowded / noisy]."],
  ["I'd like to live in the campaign.", ["I'd like to live in the countryside.", "I would like to live in the countryside.", "I'd like to live in the country.", "I would like to live in the country."], "Campagna = [the countryside]."],
  ["My city has a lot of green spaces lack.", ["My city has a lack of green spaces.", "My city lacks green spaces."], "[a lack of] green spaces."],
  ["The cost of the life in Milan is very high.", ["The cost of living in Milan is very high."], "Il costo della vita = [the cost of living]."]
] });

/* ---------- money ---------- */
P({ id: "money-gap", lesson: "money", type: "gap", belt: 3, instr: "Complete the sentences with a word about money.", items: [
  ["I'm saving ___ for a new bike.", [["up"]], "[save up for] something."],
  ["Can you ___ me five euros? I'll pay you back tomorrow.", [["lend"]], "Give for a short time: [lend]."],
  ["Can I ___ your calculator for a minute?", [["borrow"]], "Take for a short time: [borrow]."],
  ["We can't ___ a new car this year.", [["afford"]], "[afford] = permettersi."],
  ["She ___ more than 3,000 euros a month as a pilot.", [["earns"]], "Money from work: [earn]."],
  ["You still ___ me twenty euros!", [["owe"]], "[owe] = dovere (soldi)."],
  ["I need to get some cash from the cash ___.", [["machine"]], "[cash machine] = bancomat."],
  ["That jacket was a real ___: only fifteen euros!", [["bargain"]], "[a bargain] = un affare."],
  ["My parents give me ten euros' pocket ___ a week.", [["money"]], "[pocket money] = paghetta."],
  ["I'm completely ___: I can't come to the cinema.", [["broke"]], "[broke] (informal) = al verde."]
] });
P({ id: "money-mc", lesson: "money", type: "mc", belt: 3, items: [
  ["I spent forty euros ___ a pair of trainers.", ["on", "for", "in"], 0, "[spend money on] something."],
  ["He ___ a million euros in the lottery.", ["won", "earned", "gained"], 0, "Luck: [win]."],
  ["How much ___ this cost?", ["does", "is", "do"], 0, "[How much does it cost?]"],
  ["You can pay ___ card or ___ cash.", ["by / in", "with / with", "in / by"], 0, "[pay by card], [pay in cash]."],
  ["They took out a ___ to buy their flat.", ["mortgage", "debt", "rent"], 0, "[mortgage] = mutuo."],
  ["Prices in that restaurant are too high: it's really ___.", ["overpriced", "overpaid", "overspent"], 0, "Too expensive: [overpriced]."],
  ["I want to ___ 200 euros from my account.", ["withdraw", "withdrawal", "take off"], 0, "[withdraw] = prelevare."],
  ["We need to cut ___ on eating out.", ["back", "down", "off"], 0, "[cut back on] = ridurre le spese di."],
  ["She lent me the money, and I paid her ___ last week.", ["back", "again", "return"], 0, "[pay back] = restituire."],
  ["The museum is ___: you don't need a ticket.", ["free", "freely", "for free of"], 0, "[free] = gratis."],
  ["I'd like to ___ more money.", ["earn", "win", "gain of"], 0, "Guadagnare = [earn]."]
] });
P({ id: "money-translate", lesson: "money", type: "translate", belt: 3, items: [
  T("Mi presti la bici?", "", ["Can you lend me your bike?", "Could you lend me your bike?", "Will you lend me your bike?", "Can I borrow your bike?", "Could I borrow your bike?"], "[lend me] / [borrow]."),
  T("Non posso permettermelo.", "", ["I can't afford it.", "I cannot afford it."], "[afford]."),
  T("Sto risparmiando per le vacanze.", "", ["I'm saving up for the holidays.", "I'm saving for the holidays.", "I'm saving up for my holiday.", "I'm saving for my holiday.", "I'm saving up for the holiday.", "I'm saving for the holiday."], "[save up for]."),
  T("Quanto guadagna tuo padre?", "", ["How much does your father earn?", "How much does your dad earn?"], "[earn]."),
  T("Ho speso tutti i miei soldi in vestiti.", "", ["I spent all my money on clothes.", "I've spent all my money on clothes."], "[spend money on]."),
  T("Mi devi dieci euro.", "", ["You owe me ten euros.", "You owe me 10 euros."], "[owe]."),
  T("Posso pagare con la carta?", "", ["Can I pay by card?", "Could I pay by card?", "Can I pay with my card?", "Can I pay with a card?"], "[pay by card].")
] });

/* ---------- sport ---------- */
P({ id: "sport-sort", lesson: "sport", type: "sort", belt: 2, instr: "Play, go or do? Put each sport in the right group.", cats: ["play", "go", "do"], items: [
  ["tennis", 0, "Ball game: [play] tennis."], ["volleyball", 0, "[play] volleyball."], ["chess", 0, "Game: [play] chess."], ["golf", 0, "[play] golf."],
  ["swimming", 1, "[go] swimming."], ["skiing", 1, "[go] skiing."], ["climbing", 1, "[go] climbing."], ["horse riding", 1, "[go] horse riding."],
  ["karate", 2, "[do] karate."], ["gymnastics", 2, "[do] gymnastics."], ["yoga", 2, "[do] yoga."], ["athletics", 2, "[do] athletics."]
] });
P({ id: "sport-mc", lesson: "sport", type: "mc", belt: 2, items: [
  ["Juventus ___ Milan 3–1.", ["beat", "won", "gained"], 0, "+ the opponent: [beat]."],
  ["We ___ the final!", ["won", "beat", "earned"], 0, "+ the competition: [win]."],
  ["The match ended in a ___: 2–2.", ["draw", "tie up", "pair"], 0, "[a draw] = pareggio."],
  ["The ___ gave him a yellow card.", ["referee", "arbiter", "judge"], 0, "[referee] = arbitro."],
  ["Tennis is played on a ___.", ["court", "pitch", "track"], 0, "[tennis court]."],
  ["Football is played on a ___.", ["pitch", "court", "ring"], 0, "[football pitch]."],
  ["She ___ the world record in the 100 metres.", ["broke", "beat up", "won"], 0, "[break a record]."],
  ["Our ___ makes us run ten laps before every training session.", ["coach", "trainer", "boss"], 0, "[coach] = allenatore."],
  ["Thousands of ___ were singing in the stadium.", ["fans", "public", "spectators of"], 0, "[fans / supporters]."],
  ["More than 30,000 people took ___ in the marathon.", ["part", "place", "share"], 0, "[take part in] = partecipare a."]
] });
P({ id: "sport-text", lesson: "sport", type: "text", belt: 3, title: "A day to remember", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A day to remember"],
    ["", "Last Sunday our basketball team played in the {1} of the regional championship. Our {2}, Mr Ferri, had made us {3} every evening for a month, and we were ready."],
    ["", "The other team were stronger, and at half-time they were {4} by ten points. Then our captain {5} three baskets in two minutes. In the end we {6} them by two points and {7} the cup! The {8} went crazy: our parents were shouting and singing for half an hour."]
  ],
  gaps: [
    [["final"], "The last match of a competition: [the final]."],
    [["coach", "trainer"], "[coach] = allenatore."],
    [["train", "practise", "practice"], "[train] = allenarsi."],
    [["winning", "leading", "ahead"], "[winning by] ten points."],
    [["scored"], "[score] a basket / a goal."],
    [["beat"], "+ the opponent: [beat]."],
    [["won"], "+ the prize: [win]."],
    [["fans", "supporters", "crowd", "audience"], "[fans / supporters] = tifosi."]
  ] });

/* ---------- books, films and music ---------- */
P({ id: "ent-gap", lesson: "entertainment", type: "gap", belt: 3, instr: "Complete the sentences with a word about books, films or music.", items: [
  ["Christopher Nolan is my favourite film ___.", [["director"]], "Regista = [director]."],
  ["I can't follow the ___ – it's too complicated.", [["plot", "story"]], "Trama = [plot]."],
  ["I prefer watching films in English with ___.", [["subtitles"]], "Sottotitoli = [subtitles]."],
  ["The ___ was amazing: I've been listening to the music all week.", [["soundtrack"]], "[soundtrack] = colonna sonora."],
  ["Harry Potter is the main ___ of the books.", [["character"]], "[character] = personaggio."],
  ["The concert was sold ___ in ten minutes.", [["out"]], "[sold out] = esaurito."],
  ["I love the ___ of this song – they're like a poem.", [["lyrics", "words"]], "Testo di una canzone = [lyrics]."],
  ["The film is ___ on a true story.", [["based"]], "[based on]."],
  ["The ___ were clapping and cheering at the end of the show.", [["audience"]], "Pubblico = [audience]."],
  ["The band is going on ___ in Europe next summer.", [["tour"]], "[go on tour] = andare in tournée."]
] });
P({ id: "ent-mc", lesson: "entertainment", type: "mc", belt: 3, items: [
  ["I've just finished a great ___ by Elena Ferrante.", ["novel", "romance", "roman"], 0, "Romanzo = [novel]."],
  ["The story is ___ in New York in the 1920s.", ["set", "put", "placed"], 0, "[set in] = ambientato a."],
  ["I laughed all the way through: it was ___.", ["hilarious", "moving", "gripping"], 0, "Very funny: [hilarious]."],
  ["I cried at the end: it was so ___.", ["moving", "moved", "movable"], 0, "Something that makes you emotional: [moving]."],
  ["Everyone says it's brilliant, but I think it's ___.", ["overrated", "overdone", "overestimated by"], 0, "[overrated] = sopravvalutato."],
  ["The ___ of the film was terrible: the actors had nothing interesting to say.", ["script", "scene", "screen"], 0, "Sceneggiatura = [script]."],
  ["Have you seen the ___? The first film was much better.", ["sequel", "continuation", "follow"], 0, "[sequel] = seguito."],
  ["We went to a ___ at a small club last night.", ["gig", "gag", "game"], 0, "Concerto (informal) = [gig]."],
  ["It's one of those films you can't stop watching – really ___.", ["gripping", "gripped", "grasping"], 0, "[gripping] = avvincente."],
  ["The critics gave the film terrible ___.", ["reviews", "revisions", "critics"], 0, "Recensioni = [reviews]."]
] });
P({ id: "ent-correct", lesson: "entertainment", type: "correct", belt: 4, items: [
  ["The regist of the film won an Oscar.", ["The director of the film won an Oscar."], "Regista = [director]."],
  ["The public loved the concert.", ["The audience loved the concert."], "Pubblico (spettatori) = [audience]."],
  ["The history of the book is very sad.", ["The story of the book is very sad.", "The plot of the book is very sad."], "La storia narrata = [story / plot]."],
  ["I read a romance by Dickens for school.", ["I read a novel by Dickens for school."], "Romanzo = [novel]."],
  ["The film was very bored.", ["The film was very boring."], "The film makes you bored: [boring]."],
  ["I saw the film in original version with subtitled.", ["I saw the film in the original version with subtitles.", "I saw the film in the original language with subtitles."], "[with subtitles]."]
] });

/* ---------- weather ---------- */
P({ id: "wea-gap", lesson: "weather", type: "gap", belt: 2, instr: "Complete the sentences with a weather word.", items: [
  ["Take an umbrella – it's ___ with rain.", [["pouring"]], "[pouring] = piove a dirotto."],
  ["It's ___ today: minus four degrees!", [["freezing"]], "[freezing] = gelido."],
  ["I couldn't see the road because it was very ___.", [["foggy"]], "[foggy] = nebbioso."],
  ["We heard the ___ and saw the lightning.", [["thunder"]], "[thunder] = tuono."],
  ["What's the weather ___ in Sicily in August?", [["like"]], "[What's the weather like?]"],
  ["According to the weather ___, it will rain tomorrow.", [["forecast"]], "[weather forecast] = previsioni."],
  ["There hasn't been any rain for months: it's a terrible ___.", [["drought"]], "[drought] = siccità."],
  ["It's not hot, but it's ___ – about 22 degrees.", [["warm", "mild"]], "Pleasant, not hot: [warm / mild]."],
  ["After the storm, there was a beautiful ___ in the sky.", [["rainbow"]], "[rainbow] = arcobaleno."],
  ["I forgot my umbrella and got completely ___.", [["soaked", "wet"]], "[get soaked] = inzupparsi."]
] });
P({ id: "wea-mc", lesson: "weather", type: "mc", belt: 2, items: [
  ["It's very ___ today – the wind is blowing everything away.", ["windy", "wind", "windful"], 0, "Adjective: [windy]."],
  ["It's raining ___ – stay inside.", ["heavily", "strongly", "hardly"], 0, "[raining heavily]."],
  ["Sicily has a hot ___: summers are long and dry.", ["climate", "weather", "time"], 0, "Over many years: [climate]."],
  ["Look! The sky is ___ up – let's go out.", ["clearing", "cleaning", "opening"], 0, "[clear up] = rasserenarsi."],
  ["There was a ___ in the mountains: the snow and wind closed the roads.", ["blizzard", "drizzle", "heatwave"], 0, "[blizzard] = tormenta di neve."],
  ["It's only ___ – a very light rain.", ["drizzling", "pouring", "hailing"], 0, "[drizzle] = pioggerella."],
  ["Be careful: the roads are ___ this morning.", ["icy", "ice", "iced up of"], 0, "Covered in ice: [icy]."],
  ["It's 38 degrees – it's ___!", ["boiling", "boiled", "cool"], 0, "Very hot: [boiling]."],
  ["The weather is very ___ in April: sun, then rain, then sun again.", ["changeable", "changing of", "changed"], 0, "[changeable] = variabile."],
  ["A ___ destroyed hundreds of houses on the coast.", ["hurricane", "shower", "breeze"], 0, "[hurricane] = uragano."]
] });
P({ id: "wea-correct", lesson: "weather", type: "correct", belt: 3, items: [
  ["Today is very sun.", ["Today it's very sunny.", "Today it is very sunny.", "It's very sunny today.", "It is very sunny today."], "[it's sunny]."],
  ["How is the weather in Rome?", ["What's the weather like in Rome?", "What is the weather like in Rome?"], "[What's the weather like?]"],
  ["It makes very cold in January.", ["It's very cold in January.", "It is very cold in January."], "Fa freddo = [it's cold]."],
  ["It's raining very strong.", ["It's raining very heavily.", "It is raining very heavily.", "It's raining very hard.", "It is raining very hard."], "[raining heavily / hard]."],
  ["I don't like the weather of Milan.", ["I don't like the weather in Milan.", "I do not like the weather in Milan."], "Weather [in] a place."],
  ["Tomorrow will be rain.", ["Tomorrow it will rain.", "It will rain tomorrow.", "Tomorrow it's going to rain.", "It's going to rain tomorrow.", "Tomorrow will be rainy.", "Tomorrow will be a rainy day."], "Verb: [it will rain]; or the adjective [rainy]."]
] });

/* ---------- animals and the natural world ---------- */
P({ id: "nat-sort", lesson: "nature", type: "sort", belt: 2, instr: "Which group does each animal belong to?", cats: ["farm animals", "wild animals", "insects", "sea creatures"], items: [
  ["cow", 0, "[cow] = mucca."], ["goat", 0, "[goat] = capra."], ["sheep", 0, "[sheep] = pecora."],
  ["wolf", 1, "[wolf] = lupo."], ["deer", 1, "[deer] = cervo."], ["fox", 1, "[fox] = volpe."],
  ["wasp", 2, "[wasp] = vespa."], ["ant", 2, "[ant] = formica."], ["mosquito", 2, "[mosquito] = zanzara."],
  ["whale", 3, "[whale] = balena."], ["jellyfish", 3, "[jellyfish] = medusa."], ["shark", 3, "[shark] = squalo."]
] });
P({ id: "nat-gap", lesson: "nature", type: "gap", belt: 2, instr: "Complete the sentences with a word about animals or nature.", items: [
  ["A baby dog is called a ___.", [["puppy"]], "[puppy] = cucciolo."],
  ["A baby cat is called a ___.", [["kitten"]], "[kitten] = gattino."],
  ["Birds have feathers and two ___.", [["wings"]], "[wings] = ali."],
  ["The dog wagged its ___ when it saw me.", [["tail"]], "[tail] = coda."],
  ["A bee ___ me on the arm.", [["stung"]], "Bees [sting] (stung)."],
  ["Mountain gorillas are an ___ species: their numbers are very low.", [["endangered"]], "[endangered] = in via d'estinzione."],
  ["Dinosaurs have been ___ for 65 million years.", [["extinct"]], "[extinct] = estinto."],
  ["We walked along the top of the ___ and looked down at the sea.", [["cliff", "cliffs"]], "[cliff] = scogliera."],
  ["Sardinia is a large ___ in the Mediterranean.", [["island"]], "[island] = isola."],
  ["Etna is an active ___.", [["volcano"]], "[volcano] = vulcano."]
] });
P({ id: "nat-mc", lesson: "nature", type: "mc", belt: 3, items: [
  ["I saw three ___ in the field.", ["sheep", "sheeps", "sheepes"], 0, "Plural: [sheep]."],
  ["A mosquito ___ me last night.", ["bit", "stung", "ate"], 0, "Mosquitoes [bite]."],
  ["An eagle has a hooked ___.", ["beak", "mouth", "nose"], 0, "[beak] = becco."],
  ["Who's going to ___ the cat while we're on holiday?", ["feed", "food", "eat"], 0, "Give food: [feed]."],
  ["The park is a nature ___ – you can't pick the flowers.", ["reserve", "reservation", "preserve"], 0, "[nature reserve] = riserva naturale."],
  ["Cats have soft ___.", ["fur", "hair of", "skin hair"], 0, "Animal hair: [fur]."],
  ["We followed a small ___ through the woods.", ["path", "road", "track road"], 0, "[path] = sentiero."],
  ["Many animals are losing their natural ___ because of deforestation.", ["habitat", "habit", "house"], 0, "[habitat]."],
  ["Lions and tigers are ___ animals.", ["wild", "savage", "wildly"], 0, "Not domestic: [wild]."],
  ["Turtles carry their ___ on their back.", ["shell", "skin", "scale"], 0, "[shell] = guscio."]
] });

/* ---------- crime and the law ---------- */
P({ id: "crime-halves", lesson: "crime", type: "halves", belt: 4, instr: "Match each criminal with what they do.",
  left: ["A burglar", "A shoplifter", "A pickpocket", "A robber", "A hacker", "A vandal", "A kidnapper", "A murderer"],
  right: ["takes someone and asks for money.", "breaks into houses to steal things.", "steals from people's pockets and bags.", "kills someone.", "damages public property on purpose.", "steals things from shops.", "gets into computer systems illegally.", "steals from banks or people, often with violence."],
  answers: ["b", "f", "c", "h", "g", "e", "a", "d"],
  why: ["[burglar] = scassinatore.", "[shoplifter] = taccheggiatore.", "[pickpocket] = borseggiatore.", "[robber] = rapinatore.", "[hacker].", "[vandal] = vandalo.", "[kidnapper] = rapitore.", "[murderer] = assassino."] });
P({ id: "crime-mc", lesson: "crime", type: "mc", belt: 4, items: [
  ["Someone ___ my phone on the train.", ["stole", "robbed", "thieved"], 0, "+ the thing: [steal]."],
  ["Two men ___ the post office this morning.", ["robbed", "stole", "burgled of"], 0, "+ the place: [rob]."],
  ["The police ___ arrested the suspect.", ["have", "has", "is"], 0, "[the police] + plural verb."],
  ["She ___ the theft to the police.", ["reported", "denounced", "told"], 0, "Denunciare = [report]."],
  ["He was ___ to ten years in prison.", ["sentenced", "condemned", "judged"], 0, "[sentence] = condannare a."],
  ["The jury found him ___.", ["guilty", "guilt", "culpable of"], 0, "[guilty] = colpevole."],
  ["The police found an important piece of ___.", ["evidence", "evidences", "proof of"], 0, "[a piece of evidence]."],
  ["A ___ saw the robbers drive away.", ["witness", "testimony", "spectator"], 0, "[witness] = testimone."],
  ["He was ___ with fraud.", ["charged", "accused", "blamed"], 0, "[be charged with] = essere accusato formalmente di."],
  ["She had to pay a €200 ___ for parking illegally.", ["fine", "fee", "penalty kick"], 0, "[fine] = multa."]
] });
P({ id: "crime-text", lesson: "crime", type: "text", belt: 4, title: "Caught on camera", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "Caught on camera"],
    ["", "Last month, a {1} broke into a jewellery shop in the town centre at three in the morning and {2} rings and watches worth €50,000. He didn't know that the shop had a new CCTV camera."],
    ["", "The owner {3} the crime to the police, who started to {4} immediately. The camera images were clear, and a {5} who lived above the shop also gave a description. Two days later, the police {6} a 32-year-old man. At his {7}, the jury found him {8}, and he was sentenced to four years in prison."]
  ],
  gaps: [
    [["burglar", "thief", "robber"], "Someone who breaks into a building: [burglar]."],
    [["stole", "took"], "+ the things: [steal] → stole."],
    [["reported"], "Denunciare = [report]."],
    [["investigate"], "[investigate] = indagare."],
    [["witness", "neighbour", "neighbor", "woman", "man"], "[witness] = testimone."],
    [["arrested", "caught"], "[arrest] = arrestare."],
    [["trial"], "[trial] = processo."],
    [["guilty"], "[guilty] = colpevole."]
  ] });

/* ---------- science and technology ---------- */
P({ id: "sci-gap", lesson: "science", type: "gap", belt: 4, instr: "Complete the sentences with a word about science and technology.", items: [
  ["Marie Curie ___ two new chemical elements.", [["discovered"]], "Something that already existed: [discover]."],
  ["Alexander Graham Bell ___ the telephone.", [["invented"]], "Something new: [invent]."],
  ["Scientists are carrying ___ research into the virus.", [["out"]], "[carry out] research."],
  ["The new vaccine was a major medical ___.", [["breakthrough"]], "[breakthrough] = svolta."],
  ["The app is very ___-friendly: even my grandma can use it.", [["user"]], "[user-friendly]."],
  ["One ___ of smartphones is that they can be addictive.", [["drawback", "disadvantage"]], "[drawback] = svantaggio."],
  ["There is still no ___ for the common cold.", [["cure"]], "[cure] = cura che guarisce."],
  ["They tested a ___ of the new car before producing it.", [["prototype"]], "[prototype] = prototipo."],
  ["This laboratory uses ___-of-the-art equipment.", [["state"]], "[state-of-the-art] = modernissimo."],
  ["Many teenagers say they are ___ to their phones.", [["addicted"]], "[addicted to] = dipendente da."]
] });
P({ id: "sci-mc", lesson: "science", type: "mc", belt: 4, items: [
  ["They are doing a lot of ___ on climate change.", ["research", "researches", "searches"], 0, "Uncountable: [research]."],
  ["The scientists ___ an experiment to test their theory.", ["carried out", "made up", "did up"], 0, "[carry out] an experiment."],
  ["This phone has ___ technology: nothing on the market is more advanced.", ["cutting-edge", "sharp-edge", "cut-off"], 0, "[cutting-edge] = all'avanguardia."],
  ["Doctors gave her a new ___, and she is feeling much better.", ["treatment", "care", "cure"], 0, "Terapia = [treatment]."],
  ["The company has a ___ on the invention, so nobody can copy it.", ["patent", "patience", "permit"], 0, "[patent] = brevetto."],
  ["Satellites ___ the temperature of the oceans.", ["measure", "measurement", "mesure"], 0, "[measure] = misurare."],
  ["This printer is completely ___: you don't need any cables.", ["wireless", "wireful", "cableless"], 0, "[wireless] = senza fili."],
  ["My old laptop is ___ – it can't run the new software.", ["outdated", "outgoing", "overdated"], 0, "[outdated] = superato."],
  ["The study's ___ show that sleep improves memory.", ["results", "resolutions", "conclusions of"], 0, "[results]."],
  ["Some people are worried about their ___ when they use AI apps.", ["privacy", "private", "privateness"], 0, "[privacy]."]
] });
P({ id: "sci-correct", lesson: "science", type: "correct", belt: 4, items: [
  ["Columbus invented America in 1492.", ["Columbus discovered America in 1492."], "[discover] something that already exists."],
  ["The scientists made many researches.", ["The scientists did a lot of research.", "The scientists carried out a lot of research.", "The scientists did much research."], "[research] is uncountable; [do / carry out] research."],
  ["They made an experiment in the lab.", ["They did an experiment in the lab.", "They carried out an experiment in the lab."], "[do / carry out] an experiment."],
  ["This technology is very evolved.", ["This technology is very advanced."], "[advanced]."],
  ["She is addicted at her phone.", ["She is addicted to her phone.", "She's addicted to her phone."], "[addicted to]."],
  ["The doctors are looking for a care for this disease.", ["The doctors are looking for a cure for this disease."], "A cure for a disease = [cure]."]
] });

/* ---------- one more battery for each of the first twelve topics ---------- */
P({ id: "fam-halves", lesson: "family", type: "halves", belt: 2, instr: "Match the two halves of each sentence.",
  left: ["My mum's sister is", "My parents got divorced", "I take after my dad:", "My grandparents brought", "My brother and I fell out", "We were very close,"],
  right: ["but we made up the next day.", "my aunt.", "and we talked every day.", "me up when my parents were working abroad.", "when I was six.", "we're both very stubborn."],
  answers: ["b", "e", "f", "d", "a", "c"],
  why: ["[aunt] = zia.", "[get divorced].", "[take after] = assomigliare (a un parente).", "[bring up] = crescere, educare.", "[fall out] / [make up] = litigare / fare pace.", "[close] = legato."] });
P({ id: "house-correct", lesson: "house", type: "correct", belt: 2, items: [
  ["I put my clothes in the cupboard of my bedroom.", ["I put my clothes in the wardrobe in my bedroom.", "I put my clothes in my wardrobe."], "Armadio (vestiti) = [wardrobe]."],
  ["Can you make the washing-up?", ["Can you do the washing-up?"], "[do the washing-up]."],
  ["We live in a flat at the third floor.", ["We live in a flat on the third floor."], "[on] the third floor."],
  ["My father pays the affitto every month.", ["My father pays the rent every month."], "[rent] = affitto."],
  ["I have to tidy up my bed every morning.", ["I have to make my bed every morning."], "Rifare il letto = [make the bed]."],
  ["Our house has two bathes.", ["Our house has two bathrooms."], "Rooms: [bathroom(s)]; a bath is the vasca."]
] });
P({ id: "food-sort", lesson: "food", type: "sort", belt: 2, instr: "Which container or quantity goes with each food?", cats: ["a slice of", "a bottle of", "a jar of", "a packet of"], items: [
  ["cake", 0, "[a slice of] cake."], ["ham", 0, "[a slice of] ham."], ["pizza", 0, "[a slice of] pizza."],
  ["water", 1, "[a bottle of] water."], ["olive oil", 1, "[a bottle of] olive oil."], ["wine", 1, "[a bottle of] wine."],
  ["jam", 2, "[a jar of] jam."], ["honey", 2, "[a jar of] honey."], ["peanut butter", 2, "[a jar of] peanut butter."],
  ["crisps", 3, "[a packet of] crisps."], ["biscuits", 3, "[a packet of] biscuits."], ["pasta", 3, "[a packet of] pasta."]
] });
P({ id: "rt-correct", lesson: "routine", type: "correct", belt: 2, items: [
  ["I wake up at seven and I get up from the bed at 7.15.", ["I wake up at seven and I get up at 7.15."], "[get up] (no 'from the bed')."],
  ["On Saturday I make a shower and then I go out.", ["On Saturday I have a shower and then I go out.", "On Saturday I take a shower and then I go out."], "[have / take a shower]."],
  ["I do my breakfast at eight.", ["I have breakfast at eight.", "I have my breakfast at eight."], "[have breakfast]."],
  ["I go to bed very late and I make a lie-in on Sunday.", ["I go to bed very late and I have a lie-in on Sunday."], "[have a lie-in]."],
  ["In the afternoon I hang with my friends.", ["In the afternoon I hang out with my friends."], "[hang out with]."],
  ["I almost never go to the gym: maybe one time a month.", ["I almost never go to the gym: maybe once a month.", "I hardly ever go to the gym: maybe once a month."], "[once] a month."]
] });
P({ id: "sch-translate", lesson: "school", type: "translate", belt: 3, items: [
  T("Domani ho un esame di storia.", "", ["I've got a history exam tomorrow.", "I have a history exam tomorrow.", "Tomorrow I've got a history exam.", "Tomorrow I have a history exam."], "[a history exam]."),
  T("Spero di superare l'esame.", "", ["I hope I pass the exam.", "I hope to pass the exam.", "I hope I'll pass the exam."], "Superare = [pass]."),
  T("Ho preso un bel voto in matematica.", "", ["I got a good mark in maths.", "I got a good grade in maths.", "I got a good mark in math.", "I got a good grade in math."], "[mark] = voto."),
  T("Devo ripassare per la verifica.", "", ["I have to revise for the test.", "I need to revise for the test.", "I must revise for the test.", "I have to study for the test."], "Ripassare = [revise]."),
  T("Il professore ci ha dato tanti compiti.", "", ["The teacher gave us a lot of homework.", "The teacher has given us a lot of homework.", "The teacher gave us lots of homework."], "[homework] is uncountable."),
  T("Ho consegnato il tema ieri.", "", ["I handed in the essay yesterday.", "I handed in my essay yesterday.", "I handed the essay in yesterday."], "[hand in] = consegnare.")
] });
P({ id: "shop-sort", lesson: "shopping", type: "sort", belt: 2, instr: "What do you wear on your feet, on your body and as an accessory?", cats: ["feet", "body", "accessories"], items: [
  ["trainers", 0, "[trainers] = scarpe da ginnastica."], ["boots", 0, "[boots] = stivali."], ["sandals", 0, "[sandals]."], ["socks", 0, "[socks] = calzini."],
  ["hoodie", 1, "[hoodie] = felpa."], ["jumper", 1, "[jumper] = maglione."], ["skirt", 1, "[skirt] = gonna."], ["tracksuit", 1, "[tracksuit] = tuta."],
  ["belt", 2, "[belt] = cintura."], ["scarf", 2, "[scarf] = sciarpa."], ["necklace", 2, "[necklace] = collana."], ["gloves", 2, "[gloves] = guanti."]
] });
P({ id: "trv-text", lesson: "travel", type: "text", belt: 3, title: "A journey to forget", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A journey to forget"],
    ["", "Last summer we went on holiday to Scotland. Our flight was {1} by three hours, so we spent the whole afternoon at the airport. When we finally {2} in Edinburgh, my suitcase wasn't there: the airline had lost my {3}!"],
    ["", "The next day we wanted to {4} the train to the Highlands, but there was a traffic {5} on the way to the station and we {6} it. The hotel was lovely, though, and the {7} from our room was amazing. Despite everything, it was a great {8}."]
  ],
  gaps: [
    [["delayed"], "[delayed] = in ritardo."],
    [["landed", "arrived"], "The plane [landed] / we [arrived]."],
    [["luggage", "baggage", "suitcase"], "[luggage] (uncountable)."],
    [["catch", "take"], "[catch] a train."],
    [["jam"], "[traffic jam]."],
    [["missed"], "Perdere un mezzo = [miss]."],
    [["view"], "[view] = vista."],
    [["trip", "holiday"], "A visit: [trip]."]
  ] });
P({ id: "hl-correct", lesson: "health", type: "correct", belt: 3, items: [
  ["I have pain at my head.", ["I have a headache.", "I've got a headache.", "My head hurts."], "[a headache] / [my head hurts]."],
  ["I have the fever.", ["I have a temperature.", "I've got a temperature.", "I have a fever.", "I've got a fever."], "[a temperature] / [a fever]."],
  ["The doctor wrote me a recipe.", ["The doctor gave me a prescription.", "The doctor wrote me a prescription."], "Ricetta medica = [prescription]."],
  ["I hurted my knee playing football.", ["I hurt my knee playing football."], "hurt – hurt – hurt."],
  ["I went to the pronto soccorso.", ["I went to A&E.", "I went to the emergency room.", "I went to the ER."], "[A&E] (AmE ER)."],
  ["I'm doing a diet.", ["I'm on a diet.", "I am on a diet."], "[be on a diet]."]
] });
P({ id: "wk-correct", lesson: "work", type: "correct", belt: 4, items: [
  ["I made a interview for a job yesterday.", ["I had an interview for a job yesterday.", "I had a job interview yesterday."], "[have an interview]."],
  ["She works like a lawyer.", ["She works as a lawyer."], "Job: [work as]."],
  ["My salary is 1,500 euros a month and I win more with overtime.", ["My salary is 1,500 euros a month and I earn more with overtime."], "[earn]."],
  ["He was licensed last month.", ["He was sacked last month.", "He was fired last month.", "He was made redundant last month."], "Licenziato = [sacked / fired / made redundant]."],
  ["I'd like to make carrier in marketing.", ["I'd like to have a career in marketing.", "I'd like to make a career in marketing.", "I would like to have a career in marketing."], "[a career]."],
  ["I sent my curriculum to ten companies.", ["I sent my CV to ten companies."], "[CV]."]
] });
P({ id: "fe-halves", lesson: "feelings", type: "halves", belt: 3, instr: "Match each person with the right adjective.",
  left: ["She always tells the truth:", "He never helps at home:", "She never spends any money:", "He always wants to give orders:", "She never gets angry when she waits:", "He can't talk to people he doesn't know:"],
  right: ["he's shy.", "she's mean.", "she's honest.", "she's patient.", "he's lazy.", "he's bossy."],
  answers: ["c", "e", "b", "f", "d", "a"],
  why: ["[honest] = onesto.", "[lazy] = pigro.", "[mean] = tirchio.", "[bossy] = prepotente.", "[patient] = paziente.", "[shy] = timido."] });
P({ id: "env-correct", lesson: "environment", type: "correct", belt: 4, items: [
  ["We must protect the ambient.", ["We must protect the environment."], "Ambiente = [environment]."],
  ["People throw a lot of rubbishes in the street.", ["People throw a lot of rubbish in the street.", "People drop a lot of litter in the street."], "[rubbish / litter] are uncountable."],
  ["Turn off the light for save energy.", ["Turn off the light to save energy.", "Switch off the light to save energy."], "Purpose: [to + verb]."],
  ["This bag is ecological.", ["This bag is environmentally friendly.", "This bag is eco-friendly."], "[environmentally friendly / eco-friendly]."],
  ["The temperature of the planet is raising.", ["The temperature of the planet is rising."], "Without an object: [rise]."],
  ["Many species are in extinction.", ["Many species are endangered.", "Many species are in danger of extinction."], "[endangered]."]
] });
P({ id: "media-halves", lesson: "media", type: "halves", belt: 3, instr: "Match the two halves of each sentence.",
  left: ["Her video went", "Don't forget to back", "I can't log", "The news is", "The series has ten", "Check the source before you"],
  right: ["episodes in each season.", "share a news story.", "viral overnight.", "in – I've forgotten my password.", "up your files.", "on at eight o'clock."],
  answers: ["c", "e", "d", "f", "a", "b"],
  why: ["[go viral].", "[back up] = fare un backup.", "[log in] = accedere.", "[the news] = il telegiornale.", "[episode] = episodio.", "[share] = condividere."] });
