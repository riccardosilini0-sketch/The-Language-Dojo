/* Topic Vocabulary — practice for the topics of lessons-3.js (part 1) and the fourth battery of the
   topics that had three. Same formats as practice-1.js. */

/* ---------- fourth battery for the topics that had three ---------- */
P({ id: "town-translate", lesson: "town", type: "translate", belt: 3, items: [
  T("Abito in un quartiere tranquillo.", "", ["I live in a quiet neighbourhood.", "I live in a quiet area.", "I live in a peaceful neighbourhood.", "I live in a quiet neighborhood."], "[neighbourhood] = quartiere."),
  T("Gira a sinistra al semaforo.", "", ["Turn left at the traffic lights.", "Go left at the traffic lights."], "[traffic lights]."),
  T("Il centro è sempre affollato il sabato.", "", ["The centre is always crowded on Saturdays.", "The city centre is always crowded on Saturdays.", "The centre is always crowded on Saturday."], "[crowded] = affollato."),
  T("Preferisco la campagna alla città.", "", ["I prefer the countryside to the city.", "I prefer the country to the city.", "I prefer the countryside to the town."], "[the countryside]."),
  T("Il costo della vita è molto alto qui.", "", ["The cost of living is very high here."], "[the cost of living]."),
  T("C'è un parcheggio dietro al municipio.", "", ["There's a car park behind the town hall.", "There is a car park behind the town hall.", "There's a parking lot behind the town hall."], "[car park], [town hall].")
] });
P({ id: "money-halves", lesson: "money", type: "halves", belt: 3, instr: "Match the two halves of each sentence.",
  left: ["I can't afford", "She lent me", "He's saving up", "We need to cut back", "I paid him", "They took out a mortgage"],
  right: ["back the next day.", "to buy their house.", "on eating out.", "a new car at the moment.", "her bike for the weekend.", "for a trip to Japan."],
  answers: ["d", "e", "f", "c", "a", "b"],
  why: ["[afford] + thing.", "[lend] someone something.", "[save up for].", "[cut back on].", "[pay back].", "[mortgage] = mutuo."] });
P({ id: "sport-correct", lesson: "sport", type: "correct", belt: 3, items: [
  ["Italy won Germany in the semi-final.", ["Italy beat Germany in the semi-final."], "+ the opponent: [beat]."],
  ["I do tennis every Saturday.", ["I play tennis every Saturday."], "Ball games: [play]."],
  ["We go to make skiing in February.", ["We go skiing in February."], "[go skiing]."],
  ["The arbiter didn't see the foul.", ["The referee didn't see the foul."], "[referee]."],
  ["She partecipated at the Olympics.", ["She took part in the Olympics.", "She competed in the Olympics.", "She participated in the Olympics."], "[take part in]."],
  ["The match finished in a pair.", ["The match finished in a draw.", "The match ended in a draw."], "[a draw]."]
] });
P({ id: "ent-text", lesson: "entertainment", type: "text", belt: 3, title: "A film worth seeing", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A film worth seeing"],
    ["", "Last night I saw the new film by my favourite {1}. It's {2} in a small fishing village in Scotland and it's {3} on a true story. The {4} is simple: a girl tries to save her family's boat."],
    ["", "The acting is brilliant, and the {5}, by a young Irish band, is beautiful. The ending was so {6} that half the {7} were crying. If you like quiet, emotional films, I'd highly {8} it."]
  ],
  gaps: [
    [["director"], "Regista = [director]."],
    [["set"], "[set in] = ambientato a."],
    [["based"], "[based on]."],
    [["plot", "story"], "Trama = [plot]."],
    [["soundtrack", "music"], "[soundtrack]."],
    [["moving", "sad"], "[moving] = commovente."],
    [["audience", "people", "viewers"], "Pubblico = [audience]."],
    [["recommend"], "[recommend]."]
  ] });
P({ id: "wea-translate", lesson: "weather", type: "translate", belt: 2, items: [
  T("Che tempo fa a Londra?", "", ["What's the weather like in London?", "What is the weather like in London?", "How's the weather in London?"], "[What's the weather like?]"),
  T("Piove a dirotto.", "", ["It's pouring.", "It's pouring with rain.", "It's pouring down.", "It's raining heavily.", "It is pouring."], "[pouring]."),
  T("Fa un freddo gelido.", "", ["It's freezing.", "It's freezing cold.", "It is freezing."], "[freezing]."),
  T("Domani ci sarà il sole.", "", ["It will be sunny tomorrow.", "It'll be sunny tomorrow.", "Tomorrow it will be sunny.", "Tomorrow it'll be sunny.", "It's going to be sunny tomorrow."], "[sunny]."),
  T("C'è molta nebbia stamattina.", "", ["It's very foggy this morning.", "There's a lot of fog this morning.", "It is very foggy this morning.", "There is a lot of fog this morning."], "[foggy] / [fog]."),
  T("Si sta rasserenando.", "", ["It's clearing up.", "It is clearing up."], "[clear up].")
] });
P({ id: "nat-correct", lesson: "nature", type: "correct", belt: 3, items: [
  ["We saw a lot of sheeps on the hill.", ["We saw a lot of sheep on the hill."], "Plural: [sheep]."],
  ["A mosquito stung me on the leg.", ["A mosquito bit me on the leg."], "Mosquitoes [bite]."],
  ["The dog is moving the tail.", ["The dog is wagging its tail."], "[wag] its tail."],
  ["Pandas are an animal in extinction.", ["Pandas are an endangered animal.", "Pandas are an endangered species."], "[endangered]."],
  ["Who gives eat to the cat?", ["Who feeds the cat?"], "Dare da mangiare = [feed]."],
  ["The birds have plumes on the wings.", ["Birds have feathers on their wings."], "Piume = [feathers]."]
] });
P({ id: "crime-gap", lesson: "crime", type: "gap", belt: 4, instr: "Complete the sentences with a word about crime and the law.", items: [
  ["A ___ broke into our house while we were on holiday.", [["burglar", "thief"]], "Breaks into a house: [burglar]."],
  ["The police ___ two men after the robbery.", [["arrested"]], "[arrest]."],
  ["She was ___ with fraud.", [["charged"]], "[charged with]."],
  ["She was ___ to 200 hours of community service.", [["sentenced"]], "[sentenced to]."],
  ["The jury found her not ___.", [["guilty"]], "[guilty]."],
  ["There wasn't enough ___ to prove he did it.", [["evidence", "proof"]], "[evidence] (uncountable)."],
  ["A ___ saw the car drive away.", [["witness"]], "[witness]."],
  ["I'd like to ___ a theft.", [["report"]], "Denunciare = [report]."]
] });
P({ id: "sci-text", lesson: "science", type: "text", belt: 4, title: "A small invention, a big difference", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A small invention, a big difference"],
    ["", "Two students from Turin have {1} a cheap device that cleans dirty water using sunlight. They spent two years carrying {2} experiments in their university {3}, and built more than twenty {4} before they got it right."],
    ["", "Experts call it a real {5}: it is small, light and so {6}-friendly that anyone can use it. The only {7} is that it works slowly on cloudy days. The students have now applied for a {8}, so that nobody can copy their idea."]
  ],
  gaps: [
    [["invented", "developed", "designed", "created"], "Something new: [invent / develop]."],
    [["out"], "[carry out] experiments."],
    [["lab", "laboratory"], "[lab]."],
    [["prototypes", "versions", "models"], "[prototype]."],
    [["breakthrough", "innovation"], "[breakthrough]."],
    [["user"], "[user-friendly]."],
    [["drawback", "disadvantage", "problem"], "[drawback] = svantaggio."],
    [["patent"], "[patent] = brevetto."]
  ] });
P({ id: "shop-correct", lesson: "shopping", type: "correct", belt: 2, items: [
  ["Can I have the recipe, please? I paid by card.", ["Can I have the receipt, please? I paid by card."], "Scontrino = [receipt]."],
  ["I paid with cash.", ["I paid in cash.", "I paid cash."], "[in cash]."],
  ["This TV is broken: I want my money again.", ["This TV is faulty: I want a refund.", "This TV is broken: I want a refund.", "This TV is broken: I want my money back."], "[a refund] / [my money back]."],
  ["How much costs it?", ["How much does it cost?", "How much is it?"], "[How much does it cost?]"],
  ["I bought it in the saldi.", ["I bought it in the sales."], "Saldi = [the sales]."],
  ["I can't permit me that phone.", ["I can't afford that phone.", "I cannot afford that phone."], "[afford]."]
] });

/* ---------- countries, nationalities and languages ---------- */
P({ id: "ctry-gap", lesson: "countries", type: "gap", belt: 1, instr: "Complete with the nationality or language.", items: [
  ["Pedro is from Madrid. He's ___.", [["Spanish"]], "Spain → [Spanish]."],
  ["Anna is from Amsterdam. She speaks ___.", [["Dutch"]], "The Netherlands → [Dutch]."],
  ["People in Brazil speak ___.", [["Portuguese"]], "Brazil → [Portuguese]."],
  ["Hans is from Zurich. He's ___.", [["Swiss"]], "Switzerland → [Swiss]."],
  ["Sushi is a ___ dish.", [["Japanese"]], "Japan → [Japanese]."],
  ["Athens is the capital of Greece, and the language is ___.", [["Greek"]], "Greece → [Greek]."],
  ["Maria comes from Warsaw. She's ___.", [["Polish"]], "Poland → [Polish]."],
  ["Many people in Egypt speak ___.", [["Arabic"]], "The language: [Arabic]."],
  ["Ottawa is a ___ city: it's the capital of Canada.", [["Canadian"]], "Canada → [Canadian]."],
  ["Fiona was born in Edinburgh, so she's ___.", [["Scottish", "British"]], "Scotland → [Scottish]."]
] });
P({ id: "ctry-mc", lesson: "countries", type: "mc", belt: 1, items: [
  ["___ is the language of Germany.", ["German", "Germanic", "Germany"], 0, "[German]."],
  ["Cardiff is the capital of ___.", ["Wales", "Welsh", "Scotland"], 0, "Country: [Wales]."],
  ["She went ___ the USA last summer.", ["to", "in", "at"], 0, "Movement: go [to]."],
  ["___ drink a lot of tea.", ["The British", "The Britains", "British people's"], 0, "The people: [the British]."],
  ["I'm ___ – I was born in Milan.", ["Italian", "italian", "Italy"], 0, "Capital letter: [Italian]."],
  ["Sydney is in ___.", ["Australia", "Austria", "Australian"], 0, "[Australia]."],
  ["My cousin is ___ in English and Spanish.", ["fluent", "fluently", "fluid"], 0, "[fluent in]."],
  ["Italy has a ___ with France.", ["border", "board", "frontal"], 0, "[border] = confine."],
  ["Don't talk to ___!", ["strangers", "foreigners", "aliens"], 0, "Sconosciuti = [strangers]."],
  ["The ___ of India is over a billion.", ["population", "people", "populace"], 0, "[population]."]
] });
P({ id: "ctry-correct", lesson: "countries", type: "correct", belt: 2, items: [
  ["I come from Holland but I live in the England.", ["I come from Holland but I live in England.", "I come from the Netherlands but I live in England."], "Most countries have [no article]: England, Italy (but the UK, the USA, the Netherlands)."],
  ["The English is not easy.", ["English is not easy.", "English isn't easy."], "Languages: [no article]."],
  ["He's a French.", ["He's French.", "He is French.", "He's a Frenchman."], "Adjective: [He's French]."],
  ["I'd like to go in Ireland.", ["I'd like to go to Ireland.", "I would like to go to Ireland."], "[go to]."],
  ["She speaks hollandese.", ["She speaks Dutch."], "[Dutch]."],
  ["My father is born in Morocco.", ["My father was born in Morocco."], "[was born]."]
] });
P({ id: "ctry-sort", lesson: "countries", type: "sort", belt: 2, instr: "Which continent is each country in?", cats: ["Europe", "Asia", "Africa", "America"], items: [
  ["Portugal", 0, "Europe."], ["Sweden", 0, "Europe."], ["Ireland", 0, "Europe."],
  ["Japan", 1, "Asia."], ["India", 1, "Asia."], ["China", 1, "Asia."],
  ["Egypt", 2, "Africa."], ["Morocco", 2, "Africa."], ["Nigeria", 2, "Africa."],
  ["Mexico", 3, "America."], ["Argentina", 3, "America."], ["Canada", 3, "America."]
] });

/* ---------- describing appearance ---------- */
P({ id: "app-gap", lesson: "appearance", type: "gap", belt: 1, instr: "Complete the description with an appearance word.", items: [
  ["He hasn't got any hair: he's ___.", [["bald"]], "[bald] = calvo."],
  ["Her hair isn't straight or curly: it's ___.", [["wavy"]], "[wavy] = mosso."],
  ["She has little brown spots on her face: ___.", [["freckles"]], "[freckles] = lentiggini."],
  ["He's not fat or thin: he's ___ height and build.", [["medium", "average"]], "[medium height]."],
  ["My grandad has a long white ___ on his chin.", [["beard"]], "[beard] = barba."],
  ["What does your sister look ___?", [["like"]], "[look like]."],
  ["She's in her ___: about 25.", [["twenties", "mid-twenties"]], "[in her twenties]."],
  ["He looks very ___ in his new suit.", [["smart", "elegant", "handsome", "good-looking"]], "Elegante = [smart]."]
] });
P({ id: "app-mc", lesson: "appearance", type: "mc", belt: 1, items: [
  ["She has long ___.", ["hair", "hairs", "a hair"], 0, "[hair] is uncountable."],
  ["What a ___ man!", ["handsome", "pretty", "beauty"], 0, "Men: [handsome]."],
  ["He's very ___: he goes to the gym every day.", ["muscular", "skinny", "plump"], 0, "[muscular] = muscoloso."],
  ["She's ___ and fit.", ["slim", "fat", "thick"], 0, "Positive: [slim]."],
  ["What does your teacher look like? – ___", ["She's tall with dark hair.", "She's very kind.", "She looks after us."], 0, "Appearance question → physical description."],
  ["He always looks ___: his clothes are old and dirty.", ["scruffy", "smart", "handsome"], 0, "[scruffy] = trasandato."],
  ["My sister is ___.", ["32 years old", "32 years", "having 32 years"], 0, "Age: [be + number (years old)]."],
  ["You're the ___ of your mother!", ["image", "copy", "photo"], 0, "[the image of]."]
] });
P({ id: "app-translate", lesson: "appearance", type: "translate", belt: 2, items: [
  T("Com'è fisicamente tuo fratello?", "", ["What does your brother look like?"], "[What does he look like?]"),
  T("Ha i capelli corti e ricci.", "", ["He has short curly hair.", "He's got short curly hair.", "She has short curly hair.", "She's got short curly hair."], "[curly hair]."),
  T("Mia madre porta gli occhiali.", "", ["My mother wears glasses.", "My mum wears glasses."], "[wear glasses]."),
  T("Assomigli molto a tuo padre.", "", ["You look a lot like your father.", "You look very like your father.", "You look like your father.", "You look a lot like your dad."], "[look like]."),
  T("Ha circa quarant'anni.", "", ["He's about forty.", "She's about forty.", "He is about forty.", "She is about forty.", "He's in his forties.", "She's in her forties."], "[about forty] / [in his forties]."),
  T("È alto e magro.", "", ["He's tall and thin.", "He's tall and slim.", "He is tall and thin.", "He is tall and slim."], "[thin / slim].")
] });
P({ id: "app-halves", lesson: "appearance", type: "halves", belt: 2, instr: "Match the two halves.",
  left: ["She doesn't look", "My brother and I", "He takes", "Her hair is tied back", "She's got blue eyes", "He's in his"],
  right: ["in a ponytail.", "her age – she looks 25!", "and dimples when she smiles.", "don't look alike at all.", "late fifties.", "after his grandfather."],
  answers: ["b", "d", "f", "a", "c", "e"],
  why: ["[look your age].", "[look alike].", "[take after].", "[ponytail].", "[dimples] = fossette.", "[in his late fifties]."] });

/* ---------- the body and movement ---------- */
P({ id: "body-gap", lesson: "body", type: "gap", belt: 2, instr: "Complete with a part of the body.", items: [
  ["You wear a watch on your ___.", [["wrist"]], "[wrist] = polso."],
  ["Your leg bends at the ___.", [["knee"]], "[knee] = ginocchio."],
  ["Your arm bends at the ___.", [["elbow"]], "[elbow] = gomito."],
  ["You have five ___ on each foot.", [["toes"]], "[toes]."],
  ["The organ that pumps blood is the ___.", [["heart"]], "[heart]."],
  ["We breathe with our ___.", [["lungs"]], "[lungs] = polmoni."],
  ["Your ___ is between your nose and your chin.", [["mouth"]], "[mouth]."],
  ["I sprained my ___ – I can't walk.", [["ankle"]], "[ankle] = caviglia."]
] });
P({ id: "body-mc", lesson: "body", type: "mc", belt: 2, items: [
  ["He ___ his head to say yes.", ["nodded", "shook", "shrugged"], 0, "Yes: [nod]."],
  ["She ___ her head to say no.", ["shook", "nodded", "waved"], 0, "No: [shake your head]."],
  ["I don't know, he said, and ___ his shoulders.", ["shrugged", "bent", "folded"], 0, "[shrug]."],
  ["She ___ goodbye from the train window.", ["waved", "pointed", "winked"], 0, "[wave]."],
  ["Don't ___ at people – it's rude.", ["point", "show", "indicate to"], 0, "[point at]."],
  ["I ___ down on the bed and fell asleep.", ["lay", "laid", "lied"], 0, "lie – [lay] – lain."],
  ["___ your knees when you pick up something heavy.", ["Bend", "Fold", "Turn"], 0, "[bend]."],
  ["He ___ because he was tired.", ["yawned", "winked", "frowned"], 0, "[yawn] = sbadigliare."]
] });
P({ id: "body-sort", lesson: "body", type: "sort", belt: 2, instr: "Where is it: head, arm and hand, leg and foot, or inside the body?", cats: ["head", "arm and hand", "leg and foot", "inside"], items: [
  ["forehead", 0, "Head."], ["chin", 0, "Head."], ["cheek", 0, "Head."],
  ["elbow", 1, "Arm."], ["thumb", 1, "Hand."], ["palm", 1, "Hand."],
  ["heel", 2, "Foot."], ["thigh", 2, "Leg."], ["calf", 2, "Leg."],
  ["liver", 3, "Inside."], ["kidneys", 3, "Inside."], ["brain", 3, "Inside."]
] });
P({ id: "body-correct", lesson: "body", type: "correct", belt: 3, items: [
  ["I broke the arm skiing.", ["I broke my arm skiing."], "[my] arm."],
  ["She lied on the sofa all afternoon.", ["She lay on the sofa all afternoon."], "lie – [lay]."],
  ["He moved the head to say no.", ["He shook his head to say no."], "[shake your head]."],
  ["I have pain at the back.", ["My back hurts.", "I've got backache.", "I have backache.", "I have a backache."], "[my back hurts] / [backache]."],
  ["She has very long nails of the feet.", ["She has very long toenails."], "[toenails]."],
  ["He made an eye to me.", ["He winked at me."], "Fare l'occhiolino = [wink at]."]
] });
