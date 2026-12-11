/* Topic Vocabulary — more topics (A2–B2): town and country, money, sport, books films and music,
   weather, animals and nature, crime and the law, science and technology.
   Same format as lessons.js; the words are in the lesson's word bank (words). */
GL.config.groups = [["me", "Me and my world"], ["daily", "Everyday life"], ["free", "Free time"], ["world", "The wider world"]];

/* ============================== EVERYDAY LIFE ============================== */
L({ id: "town", group: "daily", belt: 2, title: "Town and country", short: "Neighbourhood, crowded, traffic, peaceful",
  intro: "The words for places in a town, for describing where you live, and for the differences between city life and life in the country.",
  form: ["Places, describing a place, problems of city life and life in the country."],
  words: [
    ["Places in town", [["town hall", "municipio"], ["square", "piazza"], ["high street (AmE main street)", "via principale"], ["shopping centre", "centro commerciale"], ["library", "biblioteca"], ["post office", "ufficio postale"], ["police station", "stazione di polizia"], ["fire station", "caserma dei pompieri"], ["museum / art gallery", "museo / galleria d'arte"], ["cathedral", "cattedrale, duomo"], ["car park (AmE parking lot)", "parcheggio"], ["bus station", "stazione degli autobus"]]],
    ["Streets and traffic", [["pavement (AmE sidewalk)", "marciapiede"], ["zebra crossing", "strisce pedonali"], ["traffic lights", "semaforo"], ["roundabout", "rotonda"], ["crossroads", "incrocio"], ["one-way street", "senso unico"], ["cycle lane", "pista ciclabile"], ["pedestrian zone", "zona pedonale"], ["traffic jam", "ingorgo"], ["rush hour", "ora di punta"]]],
    ["Where I live", [["neighbourhood", "quartiere"], ["suburbs", "periferia residenziale"], ["city centre", "centro città"], ["outskirts", "periferia, dintorni"], ["village", "paese, villaggio"], ["local", "locale, del posto"], ["resident", "residente"], ["neighbour", "vicino di casa"], ["live in / on / at", "abitare in / in (via) / al (numero)"]]],
    ["Describing a place", [["crowded", "affollato"], ["busy", "trafficato, animato"], ["lively", "vivace"], ["noisy", "rumoroso"], ["quiet / peaceful", "tranquillo"], ["dull", "noioso, monotono"], ["historic", "storico"], ["modern", "moderno"], ["polluted", "inquinato"], ["safe / dangerous", "sicuro / pericoloso"], ["run-down", "degradato"], ["picturesque", "pittoresco"]]],
    ["In the country", [["the countryside", "la campagna"], ["field", "campo"], ["farm / farmer", "fattoria / agricoltore"], ["hill", "collina"], ["valley", "valle"], ["path", "sentiero"], ["wood(s)", "bosco"], ["stream", "ruscello"], ["fresh air", "aria fresca"], ["isolated", "isolato"]]],
    ["City problems", [["traffic", "traffico"], ["noise", "rumore"], ["pollution", "inquinamento"], ["crime", "criminalità"], ["homeless people", "senzatetto"], ["the cost of living", "il costo della vita"], ["lack of green spaces", "mancanza di spazi verdi"], ["public transport", "trasporto pubblico"]]]
  ],
  uses: [
    ["Asking the way", "", [["Excuse me, is there a [post office] near here?", "Scusi, c'è un ufficio postale qui vicino?"], ["Go straight on and turn left at the [traffic lights].", "Vada dritto e giri a sinistra al semaforo."], ["It's opposite the [town hall].", "È di fronte al municipio."]]],
    ["Describing where you live", "", [["I live in a [lively] [neighbourhood] near the centre.", "Abito in un quartiere vivace vicino al centro."], ["The streets are [crowded] at the weekend.", "Le strade sono affollate nel fine settimana."], ["Our village is [peaceful], but a bit [dull] for teenagers.", "Il nostro paese è tranquillo, ma un po' noioso per i ragazzi."]]],
    ["City or country?", "", [["In the city there's always something to do, but the [cost of living] is high.", "In città c'è sempre qualcosa da fare, ma il costo della vita è alto."], ["I love the [fresh air] in the [countryside].", "Adoro l'aria fresca della campagna."]]]
  ],
  mistakes: [
    ["I live in Via Roma 12.", "I live at 12 Via Roma.", "Address with a number: [live at]; a street without a number: [live in / on] a street."],
    ["There is a lot of traffics.", "There is a lot of traffic.", "[traffic] is uncountable."],
    ["The town is very confused at the weekend.", "The town is very busy / crowded at the weekend.", "Confusionario = [busy / crowded / noisy]; confused is a feeling."],
    ["I prefer the campaign to the city.", "I prefer the countryside to the city.", "Campagna = [the countryside]; a campaign is political or advertising."],
    ["We walked on the sidewalk of the road.", "We walked on the pavement.", "British English: [pavement]."]
  ],
  contrasts: [
    ["Busy or crowded?", "", [["busy", "a [busy] street", "una strada trafficata / animata", "lots of activity"], ["crowded", "a [crowded] bus", "un autobus affollato", "too many people"]]],
    ["Village or country?", "", [["village", "a small [village]", "un paese", "a place with houses"], ["country / countryside", "in the [countryside]", "in campagna", "the land outside towns"]]]
  ] });

L({ id: "money", group: "daily", belt: 3, title: "Money", short: "Save up, borrow, can't afford, bill",
  intro: "The words for spending and saving money, banks and payments, and the verbs that Italian speakers often confuse: borrow and lend, earn and win, spend and pass.",
  form: ["Spending and saving, banks and payments, earning money, problems with money."],
  words: [
    ["Spending", [["spend (on)", "spendere (per)"], ["buy / bought", "comprare"], ["pay for", "pagare (qualcosa)"], ["cost", "costare; costo"], ["price", "prezzo"], ["afford", "permettersi"], ["waste money", "sprecare soldi"], ["treat yourself", "concedersi qualcosa"], ["splash out", "fare spese pazze"], ["value for money", "rapporto qualità-prezzo"]]],
    ["Saving", [["save (up) for", "risparmiare per"], ["savings", "risparmi"], ["budget", "budget, bilancio"], ["piggy bank", "salvadanaio"], ["cut back on", "ridurre le spese di"], ["a bargain", "un affare"], ["second-hand", "usato"], ["discount", "sconto"]]],
    ["Banks and payments", [["bank account", "conto in banca"], ["cash", "contanti"], ["coins / notes (AmE bills)", "monete / banconote"], ["credit / debit card", "carta di credito / di debito"], ["cash machine (ATM)", "bancomat"], ["withdraw", "prelevare"], ["transfer", "bonifico; trasferire"], ["PIN", "PIN"], ["contactless", "contactless"], ["exchange rate", "tasso di cambio"], ["currency", "valuta"]]],
    ["Earning", [["earn", "guadagnare (lavorando)"], ["salary / wages", "stipendio / paga"], ["pocket money", "paghetta"], ["pay rise", "aumento di stipendio"], ["income", "reddito"], ["tax", "tasse"], ["win (the lottery)", "vincere (la lotteria)"], ["inherit", "ereditare"]]],
    ["Borrowing and owing", [["borrow (from)", "prendere in prestito (da)"], ["lend (to)", "prestare (a)"], ["owe", "dovere (soldi)"], ["pay back", "restituire (soldi)"], ["debt", "debito"], ["be in debt", "essere indebitato"], ["loan", "prestito"], ["mortgage", "mutuo"], ["interest", "interessi"]]],
    ["Rich and poor", [["rich / wealthy", "ricco / benestante"], ["well-off", "agiato"], ["poor", "povero"], ["broke", "al verde"], ["hard up", "a corto di soldi"], ["expensive / overpriced", "caro / troppo caro"], ["cheap / inexpensive", "economico"], ["free", "gratis"], ["worth", "che vale"]]]
  ],
  uses: [
    ["Spending and saving", "", [["I [spent] all my birthday money [on] clothes.", "Ho speso tutti i soldi del compleanno in vestiti."], ["I'm [saving up for] a new laptop.", "Sto risparmiando per un nuovo portatile."], ["We can't [afford] a holiday this year.", "Quest'anno non possiamo permetterci una vacanza."]]],
    ["Borrowing and lending", "", [["Can I [borrow] ten euros? I'll [pay] you [back] tomorrow.", "Posso farmi prestare dieci euro? Te li restituisco domani."], ["My sister [lent] me her bike.", "Mia sorella mi ha prestato la bici."], ["You still [owe] me twenty euros!", "Mi devi ancora venti euro!"]]],
    ["At the bank and paying", "", [["I need to [withdraw] some [cash].", "Devo prelevare un po' di contanti."], ["Can I [pay by card]?", "Posso pagare con la carta?"], ["The [exchange rate] is good at the moment.", "Il tasso di cambio è buono in questo momento."]]]
  ],
  mistakes: [
    ["Can you borrow me your pen?", "Can you lend me your pen?", "Dare in prestito = [lend]; prendere in prestito = [borrow]."],
    ["She wins 2,000 euros a month.", "She earns 2,000 euros a month.", "With work: [earn]; with luck or a competition: [win]."],
    ["I spent a lot of money for this jacket.", "I spent a lot of money on this jacket.", "[spend money on] something."],
    ["I can't permit myself a new phone.", "I can't afford a new phone.", "Permettersi (soldi) = [afford]."],
    ["How much costs this?", "How much does this cost?", "A question with the auxiliary: [How much does it cost?]"]
  ],
  contrasts: [
    ["Borrow or lend?", "Two directions of the same action.", [["borrow", "I [borrowed] a book from Anna.", "Ho preso in prestito un libro da Anna.", "you take"], ["lend", "Anna [lent] me a book.", "Anna mi ha prestato un libro.", "you give"]]],
    ["Earn or win?", "", [["earn", "[earn] money", "guadagnare", "by working"], ["win", "[win] a prize", "vincere", "by luck or in a competition"]]]
  ] });

/* ============================== FREE TIME ============================== */
L({ id: "sport", group: "free", belt: 2, title: "Sport", short: "Play, go, do, score, beat, referee",
  intro: "The names of sports and the verbs that go with them, the places and the equipment, and the words for competitions, winning and losing.",
  form: ["Play + ball games, go + -ing sports, do + martial arts and individual activities. Places, equipment, people, competitions."],
  words: [
    ["Play (ball and team games)", [["play football", "giocare a calcio"], ["play basketball / volleyball", "giocare a basket / pallavolo"], ["play tennis", "giocare a tennis"], ["play rugby", "giocare a rugby"], ["play golf", "giocare a golf"], ["play table tennis", "giocare a ping-pong"], ["play chess", "giocare a scacchi"]]],
    ["Go (-ing activities)", [["go swimming", "andare a nuotare"], ["go running / jogging", "andare a correre"], ["go cycling", "andare in bici"], ["go skiing / snowboarding", "andare a sciare / a fare snowboard"], ["go climbing", "andare ad arrampicare"], ["go horse riding", "andare a cavallo"], ["go sailing / surfing", "andare in barca a vela / a fare surf"], ["go hiking", "fare escursionismo"]]],
    ["Do (other activities)", [["do judo / karate", "fare judo / karate"], ["do gymnastics", "fare ginnastica artistica"], ["do yoga / pilates", "fare yoga / pilates"], ["do athletics", "fare atletica"], ["do exercise", "fare esercizio fisico"], ["do aerobics", "fare aerobica"]]],
    ["Places and equipment", [["pitch", "campo (calcio, rugby)"], ["court", "campo (tennis, basket)"], ["track", "pista"], ["pool", "piscina"], ["gym", "palestra"], ["stadium", "stadio"], ["slope", "pista da sci"], ["ball", "palla"], ["racket", "racchetta"], ["net", "rete"], ["goal", "porta; gol"], ["helmet", "casco"], ["kit", "divisa, attrezzatura"]]],
    ["People", [["player", "giocatore"], ["team", "squadra"], ["captain", "capitano"], ["coach", "allenatore"], ["referee", "arbitro (calcio)"], ["umpire", "arbitro (tennis)"], ["fan / supporter", "tifoso"], ["opponent", "avversario"], ["athlete", "atleta"], ["champion", "campione"]]],
    ["Competing", [["match / game", "partita"], ["race", "gara (di velocità)"], ["competition / tournament", "gara / torneo"], ["league", "campionato"], ["final", "finale"], ["score (a goal)", "segnare (un gol)"], ["win / lose", "vincere / perdere"], ["beat (a team)", "battere (una squadra)"], ["draw", "pareggiare; pareggio"], ["train", "allenarsi"], ["break a record", "battere un record"], ["take part in", "partecipare a"]]]
  ],
  uses: [
    ["Play, go or do?", "", [["I [play] tennis on Saturdays.", "Gioco a tennis il sabato."], ["We [go] skiing every winter.", "Andiamo a sciare ogni inverno."], ["My sister [does] judo.", "Mia sorella fa judo."]]],
    ["Winning and losing", "", [["Italy [beat] France 2–1.", "L'Italia ha battuto la Francia 2 a 1."], ["We [won] the match.", "Abbiamo vinto la partita."], ["The game ended in a [draw].", "La partita è finita in pareggio."]]],
    ["Training and taking part", "", [["The team [trains] three times a week.", "La squadra si allena tre volte alla settimana."], ["Over 300 runners [took part in] the race.", "Più di 300 corridori hanno partecipato alla gara."], ["She [broke] the national [record].", "Ha battuto il record nazionale."]]]
  ],
  mistakes: [
    ["We won Spain 3–0.", "We beat Spain 3–0.", "You [win] a match or a prize; you [beat] an opponent."],
    ["I do football every day.", "I play football every day.", "Ball games: [play]."],
    ["I play swimming.", "I go swimming.", "-ing activities: [go] swimming."],
    ["The arbiter gave a penalty.", "The referee gave a penalty.", "Arbitro = [referee] (umpire in tennis and cricket)."],
    ["We made a match yesterday.", "We played a match yesterday.", "[play] a match."]
  ],
  contrasts: [
    ["Win or beat?", "", [["win", "[win] the match / the cup", "vincere", "+ the competition or the prize"], ["beat", "[beat] the other team", "battere", "+ the opponent"]]],
    ["Match or race?", "", [["match", "a football [match]", "una partita", "two teams or players"], ["race", "a 100-metre [race]", "una gara di corsa", "who is fastest"]]]
  ] });

L({ id: "entertainment", group: "free", belt: 3, title: "Books, films and music", short: "Plot, bestseller, soundtrack, gig",
  intro: "The words for talking about books, films, TV series and music: the people who make them, what they are about, and how to give your opinion.",
  form: ["Books, films, music, the people who make them and words for giving an opinion."],
  words: [
    ["Books", [["novel", "romanzo"], ["short story", "racconto"], ["author / writer", "autore / scrittore"], ["poet / poem", "poeta / poesia"], ["chapter", "capitolo"], ["character", "personaggio"], ["plot", "trama"], ["bestseller", "bestseller"], ["fiction / non-fiction", "narrativa / saggistica"], ["biography", "biografia"], ["publish", "pubblicare"], ["e-book", "e-book"]]],
    ["Kinds of film", [["comedy", "commedia"], ["thriller", "thriller"], ["horror film", "film horror"], ["science-fiction film", "film di fantascienza"], ["action film", "film d'azione"], ["romantic comedy", "commedia romantica"], ["animated film / cartoon", "film d'animazione / cartone"], ["documentary", "documentario"], ["drama", "film drammatico"], ["musical", "musical"]]],
    ["Making a film", [["director", "regista"], ["actor / actress", "attore / attrice"], ["star", "protagonista, divo"], ["cast", "cast, attori"], ["scene", "scena"], ["script", "sceneggiatura"], ["special effects", "effetti speciali"], ["soundtrack", "colonna sonora"], ["subtitles", "sottotitoli"], ["dubbed", "doppiato"], ["trailer", "trailer"], ["sequel", "seguito"]]],
    ["Music", [["band", "gruppo musicale"], ["singer", "cantante"], ["songwriter", "cantautore"], ["album", "album"], ["track", "brano"], ["lyrics", "testo (di una canzone)"], ["concert / gig", "concerto"], ["live", "dal vivo"], ["tour", "tournée"], ["instrument", "strumento"], ["drums", "batteria"], ["playlist", "playlist"]]],
    ["Giving an opinion", [["gripping", "avvincente"], ["moving", "commovente"], ["hilarious", "divertentissimo"], ["scary", "che fa paura"], ["predictable", "prevedibile"], ["slow", "lento"], ["overrated", "sopravvalutato"], ["highly recommended", "consigliatissimo"], ["review", "recensione"], ["critic", "critico"]]],
    ["Going out", [["cinema (AmE movie theater)", "cinema"], ["theatre", "teatro"], ["box office", "botteghino"], ["seat", "posto"], ["audience", "pubblico"], ["performance", "spettacolo, interpretazione"], ["sold out", "esaurito"], ["queue for tickets", "fare la fila per i biglietti"]]]
  ],
  uses: [
    ["Talking about a book or film", "", [["The [plot] is simple, but the [characters] are brilliant.", "La trama è semplice, ma i personaggi sono fantastici."], ["It's [set] in Rome in the 1960s.", "È ambientato a Roma negli anni Sessanta."], ["It's [based on] a true story.", "È basato su una storia vera."]]],
    ["Music", "", [["They're playing a [gig] in Milan next month.", "Fanno un concerto a Milano il mese prossimo."], ["I love the [lyrics] of this song.", "Adoro il testo di questa canzone."], ["Their new [album] comes out on Friday.", "Il loro nuovo album esce venerdì."]]],
    ["Giving your opinion", "", [["The ending was really [moving].", "Il finale era davvero commovente."], ["It was a bit [predictable] – I guessed who the killer was.", "Era un po' prevedibile: ho indovinato chi era l'assassino."], ["I'd [highly recommend] it.", "Lo consiglierei vivamente."]]]
  ],
  mistakes: [
    ["The film's regist is very famous.", "The film's director is very famous.", "Regista = [director]."],
    ["I read a very good romance by Calvino.", "I read a very good novel by Calvino.", "Romanzo = [novel]; a romance is a love story."],
    ["The public clapped for ten minutes.", "The audience clapped for ten minutes.", "Pubblico (in a theatre, at a concert) = [audience]."],
    ["The history of the film is about two brothers.", "The story / plot of the film is about two brothers.", "La storia (narrata) = [story / plot]; history = the past."],
    ["I watched the film in original language with Italian subtitled.", "I watched the film in the original language with Italian subtitles.", "[subtitles] (noun)."]
  ],
  contrasts: [
    ["Story or history?", "A false friend.", [["story", "a love [story]", "una storia (racconto)", "something told"], ["history", "Italian [history]", "la storia (materia, passato)", "the past"]]],
    ["Audience or public?", "", [["audience", "the [audience] at a concert", "il pubblico (spettatori)", "people watching or listening"], ["public", "open to the [public]", "il pubblico (tutti)", "people in general"]]]
  ] });

/* ============================== THE WIDER WORLD ============================== */
L({ id: "weather", group: "world", belt: 2, title: "Weather", short: "Sunny, pouring, freezing, forecast",
  intro: "The words for the weather and the temperature, from a sunny day to a storm, the weather forecast, and how to talk about the climate.",
  form: ["Nouns (sun, rain, wind) and adjectives (sunny, rainy, windy); temperature; extreme weather; the forecast."],
  words: [
    ["Nouns and adjectives", [["sun / sunny", "sole / soleggiato"], ["rain / rainy", "pioggia / piovoso"], ["cloud / cloudy", "nuvola / nuvoloso"], ["wind / windy", "vento / ventoso"], ["fog / foggy", "nebbia / nebbioso"], ["snow / snowy", "neve / nevoso"], ["ice / icy", "ghiaccio / ghiacciato"], ["storm / stormy", "temporale / tempestoso"], ["humidity / humid", "umidità / umido"]]],
    ["Rain", [["drizzle", "pioggerella"], ["shower", "acquazzone breve"], ["pour (with rain)", "piovere a dirotto"], ["heavy rain", "pioggia forte"], ["umbrella", "ombrello"], ["get soaked", "inzupparsi"], ["puddle", "pozzanghera"], ["rainbow", "arcobaleno"]]],
    ["Temperature", [["boiling", "caldissimo"], ["hot", "caldo"], ["warm", "tiepido, caldo piacevole"], ["mild", "mite"], ["cool", "fresco"], ["cold", "freddo"], ["chilly", "freddino"], ["freezing", "gelido"], ["degrees", "gradi"], ["below zero", "sotto zero"]]],
    ["Extreme weather", [["thunder / lightning", "tuono / fulmine"], ["thunderstorm", "temporale"], ["hail", "grandine"], ["gale", "burrasca"], ["hurricane", "uragano"], ["tornado", "tornado"], ["flood", "alluvione"], ["drought", "siccità"], ["heatwave", "ondata di caldo"], ["blizzard", "tormenta di neve"]]],
    ["The forecast", [["weather forecast", "previsioni del tempo"], ["sunny spells", "schiarite"], ["it's clearing up", "si sta rasserenando"], ["bright", "sereno, luminoso"], ["changeable", "variabile"], ["dry", "asciutto, secco"], ["wet", "piovoso, bagnato"], ["the temperature will rise / fall", "la temperatura salirà / scenderà"]]],
    ["Seasons and climate", [["spring / summer", "primavera / estate"], ["autumn (AmE fall) / winter", "autunno / inverno"], ["climate", "clima"], ["tropical", "tropicale"], ["the rainy season", "la stagione delle piogge"], ["sunrise / sunset", "alba / tramonto"]]]
  ],
  uses: [
    ["Talking about the weather", "", [["It's [pouring] – take an umbrella!", "Piove a dirotto: prendi l'ombrello!"], ["It's [freezing] this morning: minus five.", "Si gela stamattina: meno cinque."], ["What's the weather [like] in Sicily in May?", "Com'è il tempo in Sicilia a maggio?"]]],
    ["The forecast", "", [["The [forecast] says it'll be [sunny] tomorrow.", "Le previsioni dicono che domani sarà soleggiato."], ["It's [clearing up] – the sun's coming out.", "Si sta rasserenando: sta uscendo il sole."]]],
    ["Extreme weather", "", [["We heard [thunder] and saw [lightning].", "Abbiamo sentito i tuoni e visto i fulmini."], ["The [heatwave] lasted three weeks.", "L'ondata di caldo è durata tre settimane."]]]
  ],
  mistakes: [
    ["Today is very sun.", "Today it's very sunny.", "Adjective: [sunny]; and the subject is it: [it's sunny]."],
    ["How is the weather?", "What's the weather like?", "[What's the weather like?] is the natural question."],
    ["There is a lot of wind today. It makes cold.", "It's windy today. It's cold.", "Fa freddo = [it's cold] (not makes)."],
    ["It's raining strong.", "It's raining heavily.", "Heavy rain, [raining heavily]."],
    ["I don't like the weather of London.", "I don't like the weather in London.", "Weather [in] a place."]
  ],
  contrasts: [
    ["Weather or climate?", "", [["weather", "the [weather] today", "il tempo", "day to day"], ["climate", "a hot [climate]", "il clima", "over many years"]]],
    ["Warm or hot?", "", [["warm", "a [warm] spring day", "una giornata tiepida", "pleasant"], ["hot", "a [hot] August afternoon", "un pomeriggio caldissimo", "very high temperature"]]]
  ] });

L({ id: "nature", group: "world", belt: 2, title: "Animals and the natural world", short: "Pets, wildlife, coast, endangered",
  intro: "The names of common animals and insects, the parts of their bodies, and the words for the landscape: mountains, rivers, coasts and forests.",
  form: ["Pets and farm animals, wild animals, birds, insects and sea creatures, the landscape."],
  words: [
    ["Pets and farm animals", [["dog / puppy", "cane / cucciolo"], ["cat / kitten", "gatto / gattino"], ["rabbit", "coniglio"], ["hamster", "criceto"], ["goldfish", "pesce rosso"], ["cow", "mucca"], ["sheep / lamb", "pecora / agnello"], ["pig", "maiale"], ["horse", "cavallo"], ["goat", "capra"], ["hen / chicken", "gallina / pollo"], ["duck", "anatra"]]],
    ["Wild animals", [["lion / tiger", "leone / tigre"], ["elephant", "elefante"], ["giraffe", "giraffa"], ["monkey", "scimmia"], ["bear", "orso"], ["wolf", "lupo"], ["fox", "volpe"], ["deer", "cervo"], ["squirrel", "scoiattolo"], ["snake", "serpente"], ["frog", "rana"], ["tortoise / turtle", "tartaruga (di terra / di mare)"]]],
    ["Birds, insects and sea life", [["eagle", "aquila"], ["owl", "gufo"], ["seagull", "gabbiano"], ["parrot", "pappagallo"], ["bee / wasp", "ape / vespa"], ["butterfly", "farfalla"], ["fly / mosquito", "mosca / zanzara"], ["ant / spider", "formica / ragno"], ["dolphin / whale", "delfino / balena"], ["shark", "squalo"], ["jellyfish", "medusa"]]],
    ["Parts of animals", [["fur", "pelliccia, pelo"], ["feathers", "piume"], ["wings", "ali"], ["tail", "coda"], ["paws", "zampe (di cane, gatto)"], ["claws", "artigli"], ["beak", "becco"], ["horns", "corna"], ["fins", "pinne"], ["shell", "guscio"]]],
    ["The landscape", [["mountain / peak", "montagna / vetta"], ["hill", "collina"], ["valley", "valle"], ["river / stream", "fiume / ruscello"], ["lake", "lago"], ["forest / wood", "foresta / bosco"], ["coast", "costa"], ["beach", "spiaggia"], ["cliff", "scogliera"], ["island", "isola"], ["desert", "deserto"], ["volcano", "vulcano"]]],
    ["Protecting nature", [["wildlife", "fauna selvatica"], ["habitat", "habitat"], ["endangered", "in via d'estinzione"], ["extinct", "estinto"], ["species", "specie"], ["nature reserve", "riserva naturale"], ["national park", "parco nazionale"], ["hunt", "cacciare"], ["feed", "dare da mangiare"], ["protect", "proteggere"]]]
  ],
  uses: [
    ["Pets", "", [["We've got a [puppy] called Leo.", "Abbiamo un cucciolo che si chiama Leo."], ["Who [feeds] the cat when you're away?", "Chi dà da mangiare al gatto quando sei via?"]]],
    ["In the wild", "", [["We saw a [deer] in the [woods].", "Abbiamo visto un cervo nel bosco."], ["Tigers are an [endangered] [species].", "Le tigri sono una specie in via d'estinzione."]]],
    ["The landscape", "", [["The village is at the foot of a [mountain], next to a [lake].", "Il paese è ai piedi di una montagna, vicino a un lago."], ["We walked along the [cliffs] above the sea.", "Abbiamo camminato lungo le scogliere sopra il mare."]]]
  ],
  mistakes: [
    ["I saw three sheeps.", "I saw three sheep.", "[sheep], [deer] and [fish] usually have the same form in the plural."],
    ["The dog moved its tail.", "The dog wagged its tail.", "A dog [wags] its tail."],
    ["We went to the sea coast for swimming.", "We went to the beach to swim.", "[the beach] for swimming; purpose: [to + verb]."],
    ["The mosquito stung me.", "The mosquito bit me.", "Mosquitoes [bite]; bees and wasps [sting]."],
    ["There are many animals in danger of extinction.", "There are many endangered animals.", "Natural English: [endangered]."]
  ],
  contrasts: [
    ["Bite or sting?", "", [["bite", "a dog / mosquito [bite]", "morso / puntura di zanzara", "with teeth or mouth"], ["sting", "a bee / wasp [sting]", "puntura (di ape, vespa)", "with a sting"]]],
    ["Wood or forest?", "", [["wood(s)", "a walk in the [woods]", "il bosco", "smaller"], ["forest", "the Amazon rainforest", "la foresta", "very large"]]]
  ] });

L({ id: "crime", group: "world", belt: 4, title: "Crime and the law", short: "Steal, rob, arrest, sentence, witness",
  intro: "The names of crimes and criminals, the verbs that go with them, and the words for the police, the courts and punishment.",
  form: ["Crime – criminal – verb (burglary, burglar, break in); the police; in court; punishment."],
  words: [
    ["Crimes and criminals", [["theft / thief", "furto / ladro"], ["robbery / robber", "rapina / rapinatore"], ["burglary / burglar", "furto con scasso / scassinatore"], ["shoplifting / shoplifter", "taccheggio / taccheggiatore"], ["pickpocket", "borseggiatore"], ["murder / murderer", "omicidio / assassino"], ["vandalism / vandal", "vandalismo / vandalo"], ["fraud", "frode"], ["kidnapping", "rapimento"], ["drug dealing", "spaccio di droga"], ["hacking / hacker", "pirateria informatica / hacker"]]],
    ["Verbs", [["steal (something)", "rubare (qualcosa)"], ["rob (a person / a bank)", "derubare, rapinare"], ["break into", "entrare con effrazione"], ["commit a crime", "commettere un reato"], ["break the law", "infrangere la legge"], ["attack", "aggredire"], ["threaten", "minacciare"], ["blackmail", "ricattare"], ["get away with", "farla franca"]]],
    ["The police", [["report a crime", "denunciare un reato"], ["investigate", "indagare"], ["evidence", "prove (uncountable)"], ["clue", "indizio"], ["fingerprints", "impronte digitali"], ["witness", "testimone"], ["suspect", "sospettato"], ["arrest", "arrestare"], ["charge (with)", "accusare formalmente (di)"], ["CCTV", "videosorveglianza"]]],
    ["In court", [["trial", "processo"], ["judge", "giudice"], ["jury", "giuria"], ["lawyer", "avvocato"], ["the accused / defendant", "l'imputato"], ["victim", "vittima"], ["guilty / innocent", "colpevole / innocente"], ["prove", "dimostrare"], ["verdict", "verdetto"], ["sentence", "condanna; condannare"]]],
    ["Punishment", [["fine", "multa; multare"], ["prison / jail", "prigione, carcere"], ["community service", "lavori socialmente utili"], ["be released", "essere rilasciato"], ["life sentence", "ergastolo"], ["on probation", "in libertà vigilata"], ["get a warning", "ricevere un avvertimento"], ["the death penalty", "la pena di morte"]]]
  ],
  uses: [
    ["Steal or rob?", "", [["Someone [stole] my bike.", "Qualcuno mi ha rubato la bici."], ["Two men [robbed] a bank in the city centre.", "Due uomini hanno rapinato una banca in centro."], ["I was [robbed] on the underground.", "Sono stato derubato in metropolitana."]]],
    ["The police investigation", "", [["The police [arrested] a man yesterday.", "La polizia ha arrestato un uomo ieri."], ["A [witness] saw the burglar leave the house.", "Un testimone ha visto lo scassinatore uscire dalla casa."], ["He was [charged with] fraud.", "È stato accusato di frode."]]],
    ["In court", "", [["The jury found her [not guilty].", "La giuria l'ha dichiarata non colpevole."], ["He was [sentenced] to five years in prison.", "È stato condannato a cinque anni di carcere."], ["She got a €500 [fine].", "Ha preso una multa di 500 euro."]]]
  ],
  mistakes: [
    ["They robbed my wallet.", "They stole my wallet.", "[steal] the thing; [rob] the person or the place."],
    ["The police has arrested two men.", "The police have arrested two men.", "[the police] takes a plural verb."],
    ["They found many evidences.", "They found a lot of evidence.", "[evidence] is uncountable: a piece of evidence."],
    ["He was condemned to ten years.", "He was sentenced to ten years.", "Condannare (a una pena) = [sentence]."],
    ["She denounced the theft to the police.", "She reported the theft to the police.", "Denunciare = [report]."]
  ],
  contrasts: [
    ["Steal or rob?", "", [["steal", "[steal] money / a phone", "rubare", "+ the thing"], ["rob", "[rob] a bank / a person", "rapinare, derubare", "+ the place or the person"]]],
    ["Thief, robber or burglar?", "", [["thief", "a car [thief]", "ladro", "general"], ["burglar", "a [burglar] broke into the house", "scassinatore", "enters a building"]]]
  ] });

L({ id: "science", group: "world", belt: 4, title: "Science and technology", short: "Research, invent, breakthrough, device",
  intro: "The words for scientific research and discovery, inventions and technology, and for talking about their advantages and risks.",
  form: ["Science and research, inventions, technology and devices, talking about progress."],
  words: [
    ["Science", [["scientist", "scienziato"], ["research", "ricerca (uncountable)"], ["researcher", "ricercatore"], ["experiment", "esperimento"], ["laboratory (lab)", "laboratorio"], ["theory", "teoria"], ["data", "dati"], ["result", "risultato"], ["discovery", "scoperta"], ["chemistry / physics / biology", "chimica / fisica / biologia"]]],
    ["Verbs", [["discover", "scoprire"], ["invent", "inventare"], ["develop", "sviluppare"], ["carry out (research)", "condurre (una ricerca)"], ["test", "testare"], ["prove", "dimostrare"], ["measure", "misurare"], ["analyse", "analizzare"], ["design", "progettare"], ["improve", "migliorare"]]],
    ["Inventions and progress", [["invention / inventor", "invenzione / inventore"], ["breakthrough", "svolta, scoperta decisiva"], ["innovation", "innovazione"], ["cutting-edge", "all'avanguardia"], ["state-of-the-art", "modernissimo"], ["patent", "brevetto"], ["prototype", "prototipo"], ["advance", "progresso"]]],
    ["Technology", [["device", "dispositivo"], ["gadget", "gadget, aggeggio"], ["artificial intelligence (AI)", "intelligenza artificiale"], ["robot", "robot"], ["software / hardware", "software / hardware"], ["3D printer", "stampante 3D"], ["drone", "drone"], ["virtual reality", "realtà virtuale"], ["wireless", "senza fili"], ["user-friendly", "facile da usare"]]],
    ["Space and medicine", [["space exploration", "esplorazione spaziale"], ["astronaut", "astronauta"], ["satellite", "satellite"], ["planet", "pianeta"], ["vaccine", "vaccino"], ["cure", "cura (che guarisce); curare"], ["treatment", "cura, terapia"], ["genetic", "genetico"]]],
    ["Pros and cons", [["benefit", "vantaggio, beneficio"], ["drawback", "svantaggio"], ["risk", "rischio"], ["harmful", "dannoso"], ["reliable", "affidabile"], ["outdated", "superato"], ["addicted to", "dipendente da"], ["privacy", "privacy"]]]
  ],
  uses: [
    ["Research", "", [["Scientists are [carrying out] [research] into new vaccines.", "Gli scienziati stanno conducendo ricerche su nuovi vaccini."], ["The [results] of the [experiment] were surprising.", "I risultati dell'esperimento sono stati sorprendenti."]]],
    ["Inventions", "", [["Who [invented] the telephone?", "Chi ha inventato il telefono?"], ["It was a major [breakthrough] in medicine.", "È stata una svolta importante per la medicina."], ["This phone uses [cutting-edge] technology.", "Questo telefono usa una tecnologia all'avanguardia."]]],
    ["Talking about technology", "", [["The app is very [user-friendly].", "L'app è molto facile da usare."], ["One [drawback] of AI is the risk to our [privacy].", "Uno svantaggio dell'IA è il rischio per la nostra privacy."]]]
  ],
  mistakes: [
    ["Columbus invented America.", "Columbus discovered America.", "[discover] something that already exists; [invent] something new."],
    ["They are doing many researches.", "They are doing a lot of research.", "[research] is uncountable."],
    ["Scientists made an experiment.", "Scientists carried out / did an experiment.", "[carry out / do] an experiment."],
    ["There is no cure for this illness yet: doctors give only a care.", "There is no cure for this illness yet: doctors only give treatment.", "Cura (terapia) = [treatment]; [cure] makes you well again."],
    ["The technology is very evolved.", "The technology is very advanced.", "Evoluto (tecnologia) = [advanced]."]
  ],
  contrasts: [
    ["Discover or invent?", "", [["discover", "[discover] a new planet", "scoprire", "it was already there"], ["invent", "[invent] a machine", "inventare", "it didn't exist before"]]],
    ["Cure or treatment?", "", [["cure", "a [cure] for cancer", "una cura (che guarisce)", "the illness goes away"], ["treatment", "hospital [treatment]", "terapia", "what doctors do"]]]
  ] });

/* the order of the lessons in each group: by level, as in the rest of the section */
GL.lessons.sort((a, b) => ["me", "daily", "free", "world"].indexOf(a.group) - ["me", "daily", "free", "world"].indexOf(b.group) || a.belt - b.belt);
