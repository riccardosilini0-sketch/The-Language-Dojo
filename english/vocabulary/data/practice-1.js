/* Topic Vocabulary — practice batteries.
   Formats (see english/basics/data/practice-1.js): mc, gap, correct, rewrite, order, translate, halves, text, sort.
   Contractions and full forms are accepted automatically. */
const P = x => GL.batteries.push(x);
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- family ---------- */
P({ id: "fam-gap", lesson: "family", type: "gap", belt: 1, instr: "Complete the sentences with a family word.", items: [
  ["My mother's brother is my ___.", [["uncle"]], "[uncle] = zio."],
  ["My uncle's children are my ___.", [["cousins"]], "[cousins] = cugini."],
  ["My sister's son is my ___.", [["nephew"]], "[nephew] = nipote (dello zio)."],
  ["My brother's daughter is my ___.", [["niece"]], "[niece] = nipote (della zia)."],
  ["My father's mother is my ___.", [["grandmother", "grandma", "granny"]], "[grandmother]."],
  ["My son's son is my ___.", [["grandson"]], "[grandson] = nipote (del nonno)."],
  ["I haven't got any brothers or sisters: I'm an only ___.", [["child"]], "[an only child] = figlio unico."],
  ["Anna and Sara were born on the same day: they're ___.", [["twins"]], "[twins] = gemelli."],
  ["My mum and dad are my ___.", [["parents"]], "[parents] = genitori."],
  ["All my aunts, uncles and cousins are my ___.", [["relatives", "relations"]], "[relatives] = parenti."]
] });
P({ id: "fam-mc", lesson: "family", type: "mc", belt: 1, items: [
  ["I ___ well with my sister: we never argue.", ["get on", "get up", "go on"], 0, "[get on well with] = andare d'accordo."],
  ["You ___ your dad: you've got the same eyes.", ["look like", "are like", "look after"], 0, "Appearance: [look like]."],
  ["She's married ___ an engineer.", ["to", "with", "at"], 0, "[married to]."],
  ["I ___ up in a small village near Bergamo.", ["grew", "growed", "got"], 0, "[grow up] → grew up."],
  ["My grandma ___ my little brother when my parents are at work.", ["looks after", "looks like", "takes after"], 0, "[look after] = prendersi cura di."],
  ["He has short dark ___.", ["hair", "hairs", "hears"], 0, "[hair] is uncountable."],
  ["My uncle has a ___ – he doesn't shave.", ["beard", "bird", "beer"], 0, "[beard] = barba."],
  ["What's your brother ___? – He's funny and kind.", ["like", "look like", "likes"], 0, "Character: [What is he like?]"],
  ["My parents got ___ in 2005.", ["married", "marry", "marriage"], 0, "[get married]."],
  ["Are you ___ or married?", ["single", "alone", "only"], 0, "[single] = non sposato."]
] });
P({ id: "fam-errors", lesson: "family", type: "correct", belt: 2, items: [
  ["She has long blond hairs.", ["She has long blond hair.", "She's got long blond hair."], "[hair] is uncountable."],
  ["I'm married with Luca.", ["I'm married to Luca.", "I am married to Luca."], "[married to]."],
  ["All my parents came to my birthday: aunts, uncles and cousins.", ["All my relatives came to my birthday: aunts, uncles and cousins."], "Parenti = [relatives]."],
  ["I have two brothers: Marco and Giulia.", ["I have a brother and a sister: Marco and Giulia.", "I've got a brother and a sister: Marco and Giulia."], "Giulia is a [sister]."],
  ["How is your brother like?", ["What is your brother like?", "What's your brother like?"], "[What is he like?]"],
  ["My nephew Luca is my son's son.", ["My grandson Luca is my son's son."], "Son's son = [grandson]."],
  ["I go on well with my cousin.", ["I get on well with my cousin."], "[get on well with]."],
  ["She grew in Naples.", ["She grew up in Naples."], "Crescere (una persona) = [grow up]."]
] });

/* ---------- house ---------- */
P({ id: "house-gap", lesson: "house", type: "gap", belt: 1, instr: "Complete the sentences with a word for the house.", items: [
  ["I keep my clothes in the ___ in my bedroom.", [["wardrobe"]], "[wardrobe] = armadio."],
  ["Put the milk back in the ___, please.", [["fridge"]], "[fridge] = frigorifero."],
  ["We eat in the kitchen, but we watch TV in the ___ room.", [["living", "sitting"]], "[living room] = soggiorno."],
  ["The plates are dirty: put them in the ___.", [["dishwasher", "sink"]], "[dishwasher] / [sink]."],
  ["My bedroom is ___: you have to go up the stairs.", [["upstairs"]], "[upstairs] = di sopra."],
  ["We live in a ___ on the fourth floor.", [["flat"]], "[flat] = appartamento."],
  ["Can you take out the ___? The bin is full.", [["rubbish"]], "[rubbish] = spazzatura."],
  ["After dinner I do the washing-___.", [["up"]], "[do the washing-up] = lavare i piatti."],
  ["My books are on the ___ above my desk.", [["shelves", "shelf"]], "[shelf / shelves] = scaffale."],
  ["Put the pizza in the ___ for fifteen minutes.", [["oven"]], "[oven] = forno."]
] });
P({ id: "house-mc", lesson: "house", type: "mc", belt: 1, items: [
  ["___ your bed before you go to school!", ["Make", "Do", "Have"], 0, "[make] the bed."],
  ["Can you ___ the ironing today?", ["do", "make", "have"], 0, "[do] the ironing."],
  ["We have a big piece of ___ in the hall.", ["furniture", "furnitures", "furnish"], 0, "[furniture] is uncountable."],
  ["My flat is ___ the third floor.", ["on", "at", "in"], 0, "[on] the third floor."],
  ["The cups are in the kitchen ___.", ["cupboard", "wardrobe", "bookcase"], 0, "[cupboard] = pensile."],
  ["Turn on the ___ and boil some water.", ["cooker", "cook", "cooking"], 0, "The appliance: [cooker]."],
  ["Your room is a mess! ___ it now!", ["Tidy", "Clean up of", "Order"], 0, "[tidy] your room."],
  ["We live in a ___ house: there's another house on each side.", ["terraced", "detached", "flat"], 0, "[terraced house] = casa a schiera."],
  ["Wash your hands in the bathroom ___.", ["sink", "wardrobe", "shelf"], 0, "[sink] = lavandino."],
  ["The ___ is the room near the front door.", ["hall", "garage", "balcony"], 0, "[hall] = ingresso."]
] });
P({ id: "house-sort", lesson: "house", type: "sort", belt: 2, instr: "In which room do you usually find these things?", cats: ["kitchen", "bedroom", "bathroom", "living room"], items: [
  ["fridge", 0, "Kitchen."], ["cooker", 0, "Kitchen."], ["dishwasher", 0, "Kitchen."],
  ["wardrobe", 1, "Bedroom."], ["chest of drawers", 1, "Bedroom."], ["pillow", 1, "Bedroom."],
  ["shower", 2, "Bathroom."], ["towel", 2, "Bathroom."], ["toothbrush", 2, "Bathroom."],
  ["sofa", 3, "Living room."], ["armchair", 3, "Living room."], ["coffee table", 3, "Living room."]
] });

/* ---------- food ---------- */
P({ id: "food-gap", lesson: "food", type: "gap", belt: 1, instr: "Complete with a container or quantity word: bottle, can, packet, slice, piece, cup, loaf, bar.", items: [
  ["a ___ of water", [["bottle"]], "[a bottle of] water."],
  ["a ___ of cola", [["can"]], "[a can of] cola (also a bottle)."],
  ["a ___ of crisps", [["packet", "bag"]], "[a packet of] crisps."],
  ["a ___ of bread", [["slice", "loaf", "piece"]], "[a slice of] bread / a loaf of bread."],
  ["a ___ of cake", [["piece", "slice"]], "[a piece of] cake."],
  ["a ___ of tea", [["cup"]], "[a cup of] tea."],
  ["a ___ of chocolate", [["bar", "piece"]], "[a bar of] chocolate."],
  ["a ___ of pizza", [["slice", "piece"]], "[a slice of] pizza."]
] });
P({ id: "food-mc", lesson: "food", type: "mc", belt: 1, items: [
  ["___ the potatoes in water for twenty minutes.", ["Boil", "Bake", "Fry"], 0, "In water: [boil]."],
  ["My grandma ___ bread every Sunday.", ["bakes", "boils", "chops"], 0, "In the oven: [bake]."],
  ["This curry is very ___: my mouth is on fire!", ["spicy", "sweet", "sour"], 0, "[spicy] = piccante."],
  ["Lemons are ___.", ["sour", "salty", "sweet"], 0, "[sour] = aspro."],
  ["Can we have the ___, please? We'd like to pay.", ["bill", "account", "count"], 0, "[the bill] = il conto."],
  ["I'd like fish and ___.", ["chips", "crisps", "fries of potato"], 0, "Hot: [chips]."],
  ["Can I have some ___, please?", ["bread", "breads", "a bread"], 0, "[bread] is uncountable."],
  ["What would you like for ___? – Ice cream, please.", ["dessert", "desert", "sweet course"], 0, "[dessert] = dolce; desert = deserto."],
  ["I'd like a pizza with red ___, please.", ["peppers", "pepperoni", "pepper"], 0, "Peperoni (vegetables) = [peppers]."],
  ["Dark chocolate is a bit ___.", ["bitter", "salty", "spicy"], 0, "[bitter] = amaro."]
] });
P({ id: "food-translate", lesson: "food", type: "translate", belt: 2, items: [
  T("Possiamo avere il conto, per favore?", "", ["Can we have the bill, please?", "Could we have the bill, please?", "Can we have the check, please?"], "[the bill]."),
  T("Una fetta di torta, per favore.", "", ["A slice of cake, please.", "A piece of cake, please."], "[a slice / piece of] cake."),
  T("Taglia le cipolle.", "", ["Chop the onions.", "Cut the onions."], "[chop]."),
  T("Questo piatto è troppo piccante.", "", ["This dish is too spicy.", "This dish is too hot."], "[spicy]."),
  T("Mi piacciono le patatine al formaggio.", "in sacchetto", ["I like cheese crisps.", "I like cheese-flavoured crisps.", "I like cheese and onion crisps."], "[crisps]."),
  T("Mi servono due bottiglie d'acqua.", "", ["I need two bottles of water."], "[bottles of] water."),
  T("Cuoci la torta in forno per mezz'ora.", "", ["Bake the cake for half an hour.", "Bake the cake for thirty minutes."], "[bake]."),
  T("Cosa prendi come dolce?", "", ["What are you having for dessert?", "What would you like for dessert?", "What do you want for dessert?"], "[dessert].")
] });

/* ---------- routine ---------- */
P({ id: "rt-gap", lesson: "routine", type: "gap", belt: 2, instr: "Complete the sentences with go, play, do, have, get or make in the correct form.", items: [
  ["I ___ up at 7 and ___ a shower.", [["get"], ["have", "take"]], "[get up], [have a shower]."],
  ["On Saturdays we ___ shopping in town.", [["go"]], "[go shopping]."],
  ["My brother ___ the guitar in a band.", [["plays"]], "Instruments: [play]."],
  ["She ___ karate twice a week.", [["does"]], "Martial arts: [do]."],
  ["We usually ___ breakfast at 7.30.", [["have"]], "[have breakfast]."],
  ["I ___ dressed in five minutes.", [["get"]], "[get dressed]."],
  ["Do you want to ___ swimming tomorrow?", [["go"]], "[go swimming]."],
  ["I ___ my homework after lunch.", [["do"]], "[do homework]."],
  ["They ___ tennis every Sunday.", [["play"]], "Ball games: [play]."],
  ["I ___ home from school at two.", [["get"]], "[get home]."]
] });
P({ id: "rt-sort", lesson: "routine", type: "sort", belt: 2, instr: "Which verb goes with each activity: go, play or do?", cats: ["go", "play", "do"], items: [
  ["skiing", 0, "[go] skiing."], ["running", 0, "[go] running."], ["shopping", 0, "[go] shopping."], ["for a walk", 0, "[go] for a walk."],
  ["football", 1, "[play] football."], ["the piano", 1, "[play] the piano."], ["chess", 1, "[play] chess."], ["video games", 1, "[play] video games."],
  ["yoga", 2, "[do] yoga."], ["judo", 2, "[do] judo."], ["gymnastics", 2, "[do] gymnastics."], ["my homework", 2, "[do] my homework."]
] });
P({ id: "rt-mc", lesson: "routine", type: "mc", belt: 2, items: [
  ["I ___ at 6.30, but I stay in bed until 7.", ["wake up", "get up", "stand up"], 0, "Eyes open: [wake up]."],
  ["It's raining. Let's ___ and watch a film.", ["stay in", "go out", "hang out"], 0, "[stay in] = restare a casa."],
  ["We usually ___ in the park after school.", ["hang out", "hang on", "hang up"], 0, "[hang out] = stare insieme."],
  ["I ___ asleep on the sofa last night.", ["fell", "felt", "went"], 0, "[fall asleep]."],
  ["What do you do in your ___ time?", ["spare", "free of", "empty"], 0, "[spare time]."],
  ["I always ___ the 7.40 bus.", ["catch", "take up", "get on to"], 0, "[catch the bus]."],
  ["Hurry up and ___ dressed!", ["get", "make", "do"], 0, "[get dressed]."],
  ["On Friday nights I ___ with my friends.", ["go out", "go off", "go away"], 0, "[go out] = uscire."]
] });

/* ---------- school ---------- */
P({ id: "sch-gap", lesson: "school", type: "gap", belt: 2, instr: "Complete the sentences with a school word.", items: [
  ["I'm ___ my English exam next Monday: I hope I pass!", [["taking", "doing"]], "Sostenere = [take / do]."],
  ["I studied a lot and I ___ the test with a 9!", [["passed"]], "Superare = [pass]."],
  ["He didn't study and he ___ the exam.", [["failed"]], "Non superare = [fail]."],
  ["Before the test I need to ___ chapters 3 and 4.", [["revise"]], "Ripassare = [revise]."],
  ["Please ___ in your essays by Friday.", [["hand"]], "[hand in] = consegnare."],
  ["My favourite ___ is history.", [["subject"]], "Materia = [subject]."],
  ["Look at the ___: we have maths first.", [["timetable"]], "Orario = [timetable]."],
  ["I got a good ___ in physics: 8 out of 10.", [["mark", "grade"]], "Voto = [mark]."],
  ["The ___ teacher is the boss of the school.", [["head"]], "Preside = [head teacher]."],
  ["She's my ___: we're in the same class.", [["classmate"]], "Compagno di classe = [classmate]."]
] });
P({ id: "sch-mc", lesson: "school", type: "mc", belt: 2, items: [
  ["I'm good ___ maths.", ["at", "in", "on"], 0, "[good at]."],
  ["Mr Brown ___ us chemistry.", ["teaches", "learns", "studies"], 0, "The teacher [teaches]."],
  ["I have a lot of ___ tonight.", ["homework", "homeworks", "home works"], 0, "Uncountable."],
  ["He was caught ___ in the test.", ["cheating", "copying from", "coping"], 0, "Copiare = [cheat]."],
  ["We do PE in the ___.", ["gym", "library", "playground"], 0, "[gym] = palestra."],
  ["She was ___ yesterday because she was ill.", ["absent", "missing of", "away of"], 0, "[absent] = assente."],
  ["Our English ___ is very nice.", ["teacher", "professor", "master"], 0, "At school: [teacher]."],
  ["I got my school ___ today: all good marks!", ["report", "pagella", "card"], 0, "Pagella = [report]."]
] });
P({ id: "sch-errors", lesson: "school", type: "correct", belt: 3, items: [
  ["I passed the exam tomorrow morning.", ["I'm taking the exam tomorrow morning.", "I'm doing the exam tomorrow morning.", "I am taking the exam tomorrow morning."], "Sostenere = [take]."],
  ["I have to repeat the history chapter for the test.", ["I have to revise the history chapter for the test."], "Ripassare = [revise]."],
  ["Our maths professor gives a lot of homeworks.", ["Our maths teacher gives a lot of homework."], "[teacher]; [homework]."],
  ["I learned my brother to swim.", ["I taught my brother to swim."], "Insegnare = [teach]."],
  ["She copied in the test and got a zero.", ["She cheated in the test and got a zero.", "She cheated on the test and got a zero."], "Copiare = [cheat]."],
  ["I'm good in English.", ["I'm good at English.", "I am good at English."], "[good at]."]
] });

/* ---------- shopping ---------- */
P({ id: "shop-gap", lesson: "shopping", type: "gap", belt: 2, instr: "Complete the sentences with fit, suit, try on, size, receipt, refund or changing room.", items: [
  ["Can I ___ these jeans?", [["try on"]], "[try on] = provare."],
  ["What ___ are you? – Small.", [["size"]], "[size] = taglia."],
  ["These shoes don't ___: they're too big.", [["fit"]], "Size: [fit]."],
  ["Yellow doesn't ___ me: I look ill!", [["suit"]], "Looks: [suit]."],
  ["The ___ is at the back of the shop.", [["changing room"]], "[changing room] = camerino."],
  ["Keep the ___ in case you want to change it.", [["receipt"]], "[receipt] = scontrino."],
  ["It was broken, so they gave me a ___.", [["refund"]], "[refund] = rimborso."],
  ["Does this jacket ___ me? – Yes, it's the right size.", [["fit"]], "[fit]."]
] });
P({ id: "shop-mc", lesson: "shopping", type: "mc", belt: 2, items: [
  ["I need a new pair of ___.", ["trousers", "trouser", "pant"], 0, "Plural only: [trousers]."],
  ["Wear a ___: it's cold outside.", ["jumper", "jersey of wool", "pull"], 0, "[jumper] = maglione."],
  ["I bought new ___ for running.", ["trainers", "trains", "trainings"], 0, "[trainers] = scarpe da ginnastica."],
  ["My new jeans ___ really comfortable.", ["are", "is", "be"], 0, "[jeans] is plural."],
  ["I'm going to the ___ to buy some medicine.", ["chemist's", "drugstore's", "pharmacist"], 0, "British English: [the chemist's]."],
  ["Everything is 50% off: it's ___ sale.", ["on", "in", "at"], 0, "[on sale] = in saldo (also in the sales)."],
  ["You need ___ in winter to keep your hands warm.", ["gloves", "socks", "belts"], 0, "[gloves] = guanti."],
  ["The newspaper shop is called a ___.", ["newsagent's", "newspaperer", "journalist's"], 0, "Edicola = [newsagent's]."]
] });

/* ---------- travel ---------- */
P({ id: "tr-gap", lesson: "travel", type: "gap", belt: 3, instr: "Complete the sentences with the correct word.", items: [
  ["We ___ the train by one minute and had to wait an hour.", [["missed"]], "Perdere un mezzo = [missed]."],
  ["I ___ my passport at the airport and couldn't fly.", [["lost"]], "Smarrire = [lost]."],
  ["Did you ___ a table at the restaurant?", [["book", "reserve"]], "Prenotare = [book]."],
  ["The train to Milan leaves from ___ 3.", [["platform"]], "Binario = [platform]."],
  ["A ___ ticket to Verona, please – I'm coming back tonight.", [["return"]], "Andata e ritorno = [return]."],
  ["There's a two-hour ___ because of the snow.", [["delay"]], "Ritardo = [delay]."],
  ["We went on a school ___ to Florence.", [["trip"]], "Gita = [trip]."],
  ["The ___ from Rome to Palermo by train takes eleven hours.", [["journey"]], "Tragitto = [journey]."],
  ["She's never been ___: she's always stayed in Italy.", [["abroad"]], "All'estero = [abroad]."],
  ["Get ___ the bus at the next stop.", [["off"]], "Scendere = [get off]."]
] });
P({ id: "tr-mc", lesson: "travel", type: "mc", belt: 3, items: [
  ["I went to work ___ bike.", ["by", "with", "on the"], 0, "[by] bike."],
  ["We walked: we went ___ foot.", ["on", "by", "with"], 0, "[on foot]."],
  ["Get ___ the taxi, quickly!", ["in", "on", "up"], 0, "Car or taxi: [get in]."],
  ["How much ___ have you got? – Just one suitcase.", ["luggage", "luggages", "baggages"], 0, "Uncountable."],
  ["The plane ___ at 10.15 and landed at 12.", ["took off", "took up", "set up"], 0, "Decollare = [take off]."],
  ["We ___ early to avoid the traffic.", ["set off", "set up", "put off"], 0, "Partire = [set off]."],
  ["I love ___: I want to see the whole world.", ["travelling", "trips", "journeys"], 0, "The activity: [travelling]."],
  ["The hotel was full, so we had to find other ___.", ["accommodation", "accommodations of", "lodges"], 0, "Alloggio = [accommodation]."],
  ["Have you ___ your suitcase yet?", ["packed", "filled up", "made"], 0, "Fare la valigia = [pack]."],
  ["Show your ___ pass at the gate.", ["boarding", "boarded", "board"], 0, "[boarding pass] = carta d'imbarco."]
] });
P({ id: "tr-errors", lesson: "travel", type: "correct", belt: 3, items: [
  ["We lost the bus and arrived late.", ["We missed the bus and arrived late."], "[miss]."],
  ["How was your travel to Paris?", ["How was your trip to Paris?", "How was your journey to Paris?"], "[trip]."],
  ["I go to school with the bus.", ["I go to school by bus."], "[by] bus."],
  ["I want to go to abroad next year.", ["I want to go abroad next year."], "[go abroad]."],
  ["We had too many luggages.", ["We had too much luggage."], "Uncountable: [too much luggage]."],
  ["I prenoted the tickets online.", ["I booked the tickets online.", "I reserved the tickets online."], "[book]."],
  ["Get down from the train at Brescia.", ["Get off the train at Brescia."], "[get off]."],
  ["The flight had a retard of two hours.", ["The flight had a delay of two hours.", "The flight was delayed by two hours."], "[delay]."]
] });

/* ---------- health ---------- */
P({ id: "hl-gap", lesson: "health", type: "gap", belt: 3, instr: "Complete the sentences with a health word.", items: [
  ["I've got a ___ throat: it hurts when I swallow.", [["sore"]], "[a sore throat]."],
  ["She's got a ___ of 39: she must stay in bed.", [["temperature", "fever"]], "Febbre = [a temperature]."],
  ["I've got a terrible ___: I need an aspirin.", [["headache"]], "[headache]."],
  ["I fell and ___ my ankle: it's twice its normal size.", [["sprained", "twisted"]], "Slogare = [sprain]."],
  ["The doctor gave me a ___ for some antibiotics.", [["prescription"]], "Ricetta = [prescription]."],
  ["My back ___ when I sit for a long time.", [["hurts"]], "Fa male = [hurts]."],
  ["I hope you get ___ soon!", [["better"]], "Guarire = [get better]."],
  ["I'd like to make an ___ with the dentist.", [["appointment"]], "[appointment]."],
  ["I can't stop coughing. I've got a bad ___.", [["cough"]], "Tosse = [cough]."],
  ["He ___ his arm playing rugby: it's in plaster.", [["broke"]], "[break] → broke."]
] });
P({ id: "hl-mc", lesson: "health", type: "mc", belt: 3, items: [
  ["My stomach ___.", ["hurts", "makes pain", "is pain"], 0, "[hurts]."],
  ["I broke ___ leg skiing.", ["my", "the", "me the"], 0, "[my] leg."],
  ["Your ___ joins your hand to your arm.", ["wrist", "ankle", "elbow"], 0, "[wrist] = polso."],
  ["Take one of these ___ after every meal.", ["pills", "recipes", "receipts"], 0, "[pills] = pastiglie."],
  ["He was badly ___ in a car accident.", ["injured", "hurt himself of", "wounded of"], 0, "Ferito in un incidente = [injured]."],
  ["I feel ___: I think I'm going to be sick.", ["ill", "illness", "illed"], 0, "[feel ill]."],
  ["Your ___ is in the middle of your leg.", ["knee", "neck", "nail"], 0, "[knee] = ginocchio."],
  ["I've got a ___ on my arm: it's blue and purple.", ["bruise", "cut", "cough"], 0, "Livido = [bruise]."]
] });
P({ id: "hl-translate", lesson: "health", type: "translate", belt: 3, items: [
  T("Mi fa male la testa.", "", ["I've got a headache.", "I have a headache.", "My head hurts."], "[headache] / [my head hurts]."),
  T("Ho mal di gola e la febbre.", "", ["I've got a sore throat and a temperature.", "I have a sore throat and a temperature.", "I've got a sore throat and a fever.", "I have a sore throat and a fever."], "[sore throat], [temperature]."),
  T("Mi sono slogato la caviglia.", "", ["I sprained my ankle.", "I've sprained my ankle.", "I twisted my ankle.", "I've twisted my ankle."], "[sprained my ankle]."),
  T("Il medico mi ha dato una ricetta.", "", ["The doctor gave me a prescription."], "[prescription]."),
  T("Guarisci presto!", "", ["Get better soon!", "Get well soon!"], "[Get better / well soon]."),
  T("Mi fanno male le gambe.", "", ["My legs hurt.", "My legs are hurting."], "[hurt]."),
  T("Vorrei prendere un appuntamento.", "", ["I'd like to make an appointment.", "I would like to make an appointment.", "I'd like to book an appointment."], "[make an appointment]."),
  T("Si è rotto il braccio.", "", ["He broke his arm.", "He's broken his arm.", "He has broken his arm."], "[his] arm.")
] });

/* ---------- work ---------- */
P({ id: "wk-gap", lesson: "work", type: "gap", belt: 3, instr: "Complete the sentences with a work word.", items: [
  ["I'm going to ___ for a job in a hotel this summer.", [["apply"]], "[apply for]."],
  ["Send your ___ with a letter to the manager.", [["CV", "résumé", "resume"]], "Curriculum = [CV]."],
  ["She ___ €2,000 a month.", [["earns", "makes", "gets"]], "Guadagnare = [earn]."],
  ["I work ___-time: only four hours a day.", [["part"]], "[part-time]."],
  ["My grandad ___ when he was 63: now he gardens all day.", [["retired"]], "Andare in pensione = [retire]."],
  ["He lost his job and now he's ___.", [["unemployed", "out of work"]], "Disoccupato = [unemployed]."],
  ["Nurses often work ___, including nights.", [["shifts"]], "Fare i turni = [work shifts]."],
  ["She's in ___ of the marketing team.", [["charge"]], "[in charge of]."],
  ["My ___ are great: we often have lunch together.", [["colleagues", "co-workers"]], "Colleghi = [colleagues]."],
  ["I have a job ___ on Monday. I'm so nervous!", [["interview"]], "Colloquio = [interview]."]
] });
P({ id: "wk-halves", lesson: "work", type: "halves", belt: 3, instr: "Match each job with its description.",
  left: ["A nurse", "A lawyer", "A plumber", "An accountant", "A shop assistant", "A vet", "An engineer", "A civil servant"],
  right: ["looks after animals.", "fixes pipes and taps.", "works for the government.", "designs bridges and machines.", "helps customers in a store.", "looks after patients in hospital.", "gives legal advice.", "deals with tax and money for companies."],
  answers: ["f", "g", "b", "h", "e", "a", "d", "c"],
  why: ["[nurse] = infermiere.", "[lawyer] = avvocato.", "[plumber] = idraulico.", "[accountant] = commercialista.", "[shop assistant] = commesso.", "[vet] = veterinario.", "[engineer] = ingegnere.", "[civil servant] = impiegato statale."] });
P({ id: "wk-mc", lesson: "work", type: "mc", belt: 3, items: [
  ["I hope to ___ a lot of money one day.", ["earn", "win", "gain of"], 0, "From work: [earn]."],
  ["She ___ a lawyer.", ["is", "makes", "does the"], 0, "[be] + a / an + job."],
  ["He was ___ because he was always late.", ["sacked", "retired", "resigned"], 0, "Licenziato = [sacked / fired]."],
  ["I've got a lot of ___ to do today.", ["work", "works", "jobs of"], 0, "[work] is uncountable."],
  ["She ___ because she found a better job.", ["resigned", "was fired", "retired"], 0, "Dimettersi = [resign]."],
  ["The company is going to ___ ten new people.", ["hire", "rent", "assume"], 0, "Assumere = [hire]."],
  ["I asked for a pay ___, but my boss said no.", ["rise", "raise up", "grow"], 0, "[pay rise] (AmE raise)."],
  ["She wants a ___ in medicine.", ["career", "carrier", "course"], 0, "[career] = carriera."]
] });

/* ---------- feelings ---------- */
P({ id: "fe-gap", lesson: "feelings", type: "gap", belt: 3, instr: "Complete the sentences with an adjective of personality or feeling.", items: [
  ["She never shares anything: she's really ___.", [["selfish", "mean"]], "[selfish] = egoista."],
  ["He always tells everyone what to do: he's so ___.", [["bossy"]], "[bossy] = prepotente."],
  ["You can always count on her: she's very ___.", [["reliable"]], "[reliable] = affidabile."],
  ["I went red when the teacher read my message aloud: I was so ___.", [["embarrassed"]], "[embarrassed] = imbarazzato."],
  ["I expected a 9 but I got a 6. I'm really ___.", [["disappointed"]], "[disappointed] = deluso."],
  ["When I found my lost cat, I was so ___.", [["relieved", "happy"]], "[relieved] = sollevato."],
  ["He loves meeting new people: he's very ___.", [["outgoing", "sociable"]], "[outgoing] = estroverso."],
  ["Don't worry about the money: be ___ and save a little every month.", [["sensible"]], "[sensible] = giudizioso."],
  ["She cries easily: she's very ___.", [["sensitive"]], "[sensitive] = sensibile."],
  ["My parents were very ___ of me when I won the prize.", [["proud"]], "[proud of]."]
] });
P({ id: "fe-mc", lesson: "feelings", type: "mc", belt: 3, items: [
  ["The lecture was so ___ that half the class fell asleep.", ["boring", "bored", "bore"], 0, "What causes it: [boring]."],
  ["I'm ___ in science.", ["interested", "interesting", "interest"], 0, "How I feel: [interested]."],
  ["She's very ___: she always says hello to everyone.", ["friendly", "sympathetic", "simpatic"], 0, "Simpatica = [friendly / nice]."],
  ["I'm worried ___ the exam.", ["about", "for", "of"], 0, "[worried about]."],
  ["Don't be ___ to your sister!", ["mean", "means", "meaning"], 0, "[mean] = cattivo."],
  ["She's ___ of spiders.", ["afraid", "scared about", "fear"], 0, "[afraid of]."],
  ["That's a ___ decision. Well done.", ["sensible", "sensitive", "sensational"], 0, "Giudiziosa = [sensible]."],
  ["He was ___ when his best friend moved away.", ["upset", "upside", "set up"], 0, "[upset] = dispiaciuto."],
  ["What a ___ day! I'm exhausted.", ["tiring", "tired", "tire"], 0, "What causes it: [tiring]."],
  ["My dad is very ___: nothing worries him.", ["easy-going", "easy-coming", "going-easy"], 0, "[easy-going] = tranquillo."]
] });
P({ id: "fe-errors", lesson: "feelings", type: "correct", belt: 4, items: [
  ["My sister is very sensible: she cries at every sad film.", ["My sister is very sensitive: she cries at every sad film."], "Sensibile = [sensitive]."],
  ["I'm boring. Let's do something!", ["I'm bored. Let's do something!", "I am bored. Let's do something!"], "How I feel: [bored]."],
  ["Our new neighbour is very sympathetic: we laugh a lot together.", ["Our new neighbour is very nice: we laugh a lot together.", "Our new neighbour is very friendly: we laugh a lot together."], "Simpatico = [nice / friendly]."],
  ["She's proud for her daughter.", ["She's proud of her daughter.", "She is proud of her daughter."], "[proud of]."],
  ["I'm very interesting in art.", ["I'm very interested in art.", "I am very interested in art."], "[interested in]."],
  ["He's angry on me.", ["He's angry with me.", "He is angry with me."], "[angry with] somebody."]
] });

/* ---------- environment ---------- */
P({ id: "env-gap", lesson: "environment", type: "gap", belt: 4, instr: "Complete the sentences with an environment or weather word.", items: [
  ["We put glass, paper and plastic in different bins to ___ them.", [["recycle"]], "[recycle]."],
  ["Don't ___ water: turn off the tap.", [["waste"]], "Sprecare = [waste]."],
  ["It hasn't rained for six months: there's a terrible ___.", [["drought"]], "Siccità = [drought]."],
  ["After three days of rain, the river caused a ___.", [["flood"]], "Alluvione = [flood]."],
  ["Wind and solar power are ___ energy sources.", [["renewable"]], "[renewable]."],
  ["Tigers are an ___ species: there are very few left.", [["endangered"]], "[endangered]."],
  ["Plastic bags are ___ to sea animals.", [["harmful", "dangerous"]], "[harmful to]."],
  ["We're running ___ of time to stop climate change.", [["out"]], "[run out of] = esaurire."],
  ["Cars produce greenhouse ___.", [["gases", "gasses"]], "[greenhouse gases]."],
  ["40°C for two weeks! It's a ___.", [["heatwave"]], "[heatwave]."]
] });
P({ id: "env-mc", lesson: "environment", type: "mc", belt: 4, items: [
  ["We must protect the ___.", ["environment", "ambient", "ambience"], 0, "Ambiente = [environment]."],
  ["There's too much ___ in big cities.", ["pollution", "pollutions", "polluting"], 0, "Uncountable."],
  ["Cutting down forests is called ___.", ["deforestation", "unforesting", "deforesting of"], 0, "[deforestation]."],
  ["During the storm there was a lot of ___ and lightning.", ["thunder", "thunders", "thundering of"], 0, "Uncountable: [thunder]."],
  ["Electric cars are more environmentally ___.", ["friendly", "friend", "friendship"], 0, "[environmentally friendly]."],
  ["Please don't ___ away your old phone: recycle it.", ["throw", "through", "threw"], 0, "[throw away]."],
  ["The river is so ___ that the fish are dying.", ["polluted", "pollution", "polluting"], 0, "Adjective: [polluted]."],
  ["We need more ___ transport, like trains and buses.", ["public", "common", "popular"], 0, "Mezzi pubblici = [public transport]."]
] });
P({ id: "env-text", lesson: "environment", type: "text", belt: 4, title: "A greener school", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A greener school"],
    ["", "Last year our school decided to become more environmentally {1}. First, we put {2} panels on the roof, and now a third of our electricity comes from the sun. Then we started to {3} paper, plastic and glass: there are coloured bins in every classroom."],
    ["", "We also try not to {4} food in the canteen. Leftovers go to a local charity. Most students now come to school by bike or by public {5}, and the car park is half empty."],
    ["", "It isn't enough to stop global {6}, of course, but every school can help. As our head teacher says, we're running {7} of time, and the planet is the only home we have."]
  ],
  gaps: [
    [["friendly"], "[environmentally friendly]."],
    [["solar"], "[solar panels]."],
    [["recycle"], "[recycle]."],
    [["waste"], "[waste] food = sprecare."],
    [["transport"], "[public transport]."],
    [["warming"], "[global warming]."],
    [["out"], "[run out of] time."]
  ] });

/* ---------- media ---------- */
P({ id: "md-gap", lesson: "media", type: "gap", belt: 4, instr: "Complete the sentences with a technology or media word.", items: [
  ["My battery is dead. Have you got a ___?", [["charger"]], "Caricabatterie = [charger]."],
  ["You need a password to ___ in.", [["log"]], "[log in]."],
  ["His video ___ viral: it had a million views in a day.", [["went"]], "[go viral]."],
  ["I'm going to ___ the photos to my blog.", [["upload", "post"]], "Caricare online = [upload]."],
  ["My laptop ___ and I lost the whole essay.", [["crashed", "froze"]], "Bloccarsi = [crash]."],
  ["The ___ is on at 8 o'clock.", [["news"]], "[the news] = il telegiornale."],
  ["Did you read the ___? ‘Storm hits the north’.", [["headline", "headlines"]], "Titolo = [headline]."],
  ["Is this website a ___ source?", [["reliable", "trustworthy"]], "Affidabile = [reliable]."],
  ["She has 10,000 ___ on Instagram.", [["followers"]], "[followers]."],
  ["He's ___ to video games: he plays ten hours a day.", [["addicted"]], "[addicted to]."]
] });
P({ id: "md-mc", lesson: "media", type: "mc", belt: 4, items: [
  ["The news ___ good today.", ["is", "are", "be"], 0, "Singular verb."],
  ["I have ___ news for you.", ["some", "a", "many"], 0, "Uncountable: [some news]."],
  ["Don't forget to ___ your phone before the trip.", ["charge", "upload", "load up"], 0, "Battery: [charge]."],
  ["I read it in the ___ this morning.", ["newspaper", "journal", "daily of"], 0, "Giornale = [newspaper]."],
  ["She ___ a photo of her lunch every day.", ["posts", "mails", "sends up"], 0, "[post]."],
  ["Click here to ___ the app for free.", ["download", "downcharge", "unload"], 0, "Scaricare = [download]."],
  ["I spend too much time ___ through social media.", ["scrolling", "rolling", "scrawling"], 0, "[scroll]."],
  ["She's a ___ for the BBC: she reports from Africa.", ["journalist", "journal", "newsman of"], 0, "[journalist]."]
] });
P({ id: "md-errors", lesson: "media", type: "correct", belt: 4, items: [
  ["The news are terrible today.", ["The news is terrible today."], "Singular verb."],
  ["I read an interesting article on a journal.", ["I read an interesting article in a newspaper.", "I read an interesting article in a magazine."], "[newspaper] / [magazine]."],
  ["My computer blocked and I had to restart it.", ["My computer crashed and I had to restart it.", "My computer froze and I had to restart it."], "[crashed / froze]."],
  ["I charged the video on YouTube.", ["I uploaded the video to YouTube.", "I uploaded the video on YouTube."], "Online: [upload]."],
  ["He's addicted at social media.", ["He's addicted to social media.", "He is addicted to social media."], "[addicted to]."],
  ["Can you give me an information?", ["Can you give me some information?", "Can you give me a piece of information?"], "[information] is uncountable."]
] });

/* ---------- review ---------- */
P({ id: "rev-falsefriends", lesson: "review", type: "mc", belt: 3, title: "False friends from every topic", instr: "Each sentence has a word that Italian speakers often get wrong. Choose the correct English word.", items: [
  ["All my ___ came to the wedding: aunts, uncles and cousins.", ["relatives", "parents", "familiars"], 0, "Parenti = [relatives]."],
  ["Can we have the ___, please?", ["bill", "account", "count"], 0, "Il conto = [bill]."],
  ["The doctor wrote me a ___.", ["prescription", "recipe", "receipt"], 0, "Ricetta medica = [prescription]."],
  ["I'm ___ my driving test tomorrow.", ["taking", "passing", "giving"], 0, "Sostenere = [take]."],
  ["She's very ___: she always thinks before she acts.", ["sensible", "sensitive", "sensational"], 0, "Giudiziosa = [sensible]."],
  ["I ___ the bus, so I was late for school.", ["missed", "lost", "left"], 0, "Perdere un mezzo = [miss]."],
  ["I'd like to ___ more money.", ["earn", "win", "gain of"], 0, "Guadagnare = [earn]."],
  ["Pollution is bad for the ___.", ["environment", "ambient", "ambience"], 0, "Ambiente = [environment]."],
  ["I read it in the ___.", ["newspaper", "journal", "periodic"], 0, "Giornale = [newspaper]."],
  ["Keep the ___: you'll need it to get a refund.", ["receipt", "recipe", "ticket of"], 0, "Scontrino = [receipt]."],
  ["My new neighbour is really ___.", ["nice", "sympathetic", "simpatic"], 0, "Simpatico = [nice]."],
  ["I need to ___ for the history test.", ["revise", "repeat", "review of"], 0, "Ripassare = [revise]."]
] });
P({ id: "rev-text", lesson: "review", type: "text", belt: 3, title: "A week to forget", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A week to forget"],
    ["", "Last week was a disaster. On Monday I {1} up late, so I {2} the bus and had to go to school on {3}. When I arrived, I remembered we had a history test. I hadn't {4} at all, and I'm sure I {5} it."],
    ["", "On Wednesday I {6} my ankle in PE and the doctor told me to rest. On Thursday my laptop {7} and I lost my English essay, so I couldn't hand it {8} on time. I was so {9} when the teacher asked me for it in front of everyone!"],
    ["", "Then on Saturday I went shopping, but none of the jeans {10} me. At least on Sunday I {11} in, watched a series and finally felt a bit more {12}."]
  ],
  gaps: [
    [["woke", "got"], "[woke up] = mi sono svegliato."],
    [["missed"], "[missed] the bus."],
    [["foot"], "[on foot]."],
    [["revised", "studied"], "[revised] = ripassato."],
    [["failed"], "[failed] = non superato."],
    [["sprained", "twisted", "hurt", "broke"], "[sprained] my ankle."],
    [["crashed", "froze"], "[crashed]."],
    [["in"], "[hand in]."],
    [["embarrassed"], "[embarrassed]."],
    [["fitted", "fit"], "Size: [fitted]."],
    [["stayed"], "[stayed in]."],
    [["relaxed"], "[relaxed]."]
  ] });
P({ id: "rev-test", lesson: "review", type: "mc", belt: 3, test: true, title: "Topic Vocabulary – Final test",
  instr: "20 questions, 5 points each: 100 points in all. The pass mark is 60 / 100 (6 / 10); the mark is the score divided by ten, rounded to the nearest half.", items: [
  ["My mum's sister is my ___.", ["aunt", "niece", "cousin"], 0, "[aunt]."],
  ["I ___ well with my brother.", ["get on", "get up", "get off"], 0, "[get on well with]."],
  ["Put your clothes in the ___.", ["wardrobe", "cupboard", "cooker"], 0, "[wardrobe]."],
  ["Who's going to do the washing-___?", ["up", "out", "off"], 0, "[do the washing-up]."],
  ["Can I have a ___ of bread?", ["slice", "bar", "can"], 0, "[a slice of]."],
  ["This sauce is too ___ for me: I can't eat chilli.", ["spicy", "sour", "sweet"], 0, "[spicy]."],
  ["I ___ judo on Wednesdays.", ["do", "play", "go"], 0, "[do] judo."],
  ["Let's ___ and watch a film tonight.", ["stay in", "go out", "get off"], 0, "[stay in]."],
  ["I'm ___ the exam on Friday. Wish me luck!", ["taking", "passing", "making"], 0, "[take] an exam."],
  ["You must ___ in your homework by Monday.", ["hand", "give", "put"], 0, "[hand in]."],
  ["This jacket doesn't ___ me: it's too big.", ["fit", "suit", "match"], 0, "Size: [fit]."],
  ["I bought a new pair of ___ for the gym.", ["trainers", "jumper", "shirt"], 0, "[a pair of] trainers."],
  ["Hurry up or we'll ___ the plane!", ["miss", "lose", "leave"], 0, "[miss]."],
  ["A ___ ticket, please. I'm coming back tomorrow.", ["return", "single", "double"], 0, "[return]."],
  ["I've got a ___ throat.", ["sore", "pain", "hurt"], 0, "[sore throat]."],
  ["The doctor gave me a ___.", ["prescription", "recipe", "receipt"], 0, "[prescription]."],
  ["She ___ a lot of money as a lawyer.", ["earns", "wins", "gains"], 0, "[earns]."],
  ["I was so ___ when I fell in front of everyone.", ["embarrassed", "embarrassing", "ashamed of"], 0, "[embarrassed]."],
  ["Don't ___ water when you brush your teeth.", ["waste", "lose", "spend out"], 0, "[waste]."],
  ["The news ___ on at eight.", ["is", "are", "be"], 0, "Singular verb."]
] });
