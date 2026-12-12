/* Collocations and Idioms — practice batteries.
   Formats (see english/basics/data/practice-1.js): mc, gap, correct, rewrite, order, translate, halves, text, sort.
   Contractions and full forms are accepted automatically. */
const P = x => GL.batteries.push(x);
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- make or do ---------- */
P({ id: "md-sort", lesson: "make-do", type: "sort", belt: 3, instr: "Make or do? Put each word in the correct group.", cats: ["make", "do"], items: [
  ["a mistake", 0, "[make] a mistake."], ["a decision", 0, "[make] a decision."], ["a noise", 0, "[make] a noise."], ["friends", 0, "[make] friends."], ["a phone call", 0, "[make] a phone call."], ["an effort", 0, "[make] an effort."], ["progress", 0, "[make] progress."], ["the bed", 0, "[make] the bed."],
  ["homework", 1, "[do] homework."], ["the shopping", 1, "[do] the shopping."], ["your best", 1, "[do] your best."], ["a favour", 1, "[do] a favour."], ["a course", 1, "[do] a course."], ["research", 1, "[do] research."], ["the washing", 1, "[do] the washing."], ["damage", 1, "[do] damage."]
] });
P({ id: "md-gap", lesson: "make-do", type: "gap", belt: 3, instr: "Complete the sentences with make or do in the correct form.", items: [
  ["I ___ three mistakes in the test.", [["made"]], "[make] a mistake."],
  ["Have you ___ your homework yet?", [["done"]], "[do] homework."],
  ["Could you ___ me a favour and post this letter?", [["do"]], "[do] a favour."],
  ["We need to ___ a decision by Friday.", [["make"]], "[make] a decision."],
  ["She ___ a lot of friends at summer camp.", [["made"]], "[make] friends."],
  ["Don't worry about the result: just ___ your best.", [["do"]], "[do] your best."],
  ["The children were ___ a lot of noise.", [["making"]], "[make] a noise."],
  ["I'm ___ a course in Spanish this year.", [["doing"]], "[do] a course."],
  ["You're ___ great progress with your English!", [["making"]], "[make] progress."],
  ["Who's going to ___ the shopping this week?", [["do"]], "[do] the shopping."],
  ["___ sure you lock the door.", [["Make"]], "[make] sure."],
  ["The storm ___ a lot of damage to the roof.", [["did"]], "[do] damage."]
] });
P({ id: "md-errors", lesson: "make-do", type: "correct", belt: 3, items: [
  ["I did a mistake in my essay.", ["I made a mistake in my essay."], "[make] a mistake."],
  ["Can you make me a favour?", ["Can you do me a favour?"], "[do] a favour."],
  ["She did a lot of new friends.", ["She made a lot of new friends."], "[make] friends."],
  ["I have to make my homework now.", ["I have to do my homework now."], "[do] homework."],
  ["Please don't do so much noise.", ["Please don't make so much noise."], "[make] noise."],
  ["My brother is making a course in cooking.", ["My brother is doing a course in cooking."], "[do] a course."],
  ["I made the washing yesterday.", ["I did the washing yesterday."], "[do] the washing."],
  ["Do sure you have your passport.", ["Make sure you have your passport."], "[make] sure."]
] });

/* ---------- have, take, get, go ---------- */
P({ id: "htg-gap", lesson: "have-take", type: "gap", belt: 3, instr: "Complete the sentences with have, take, get or go in the correct form.", items: [
  ["We ___ lost in the old town and asked for directions.", [["got"]], "[get] lost."],
  ["Can you ___ a photo of us in front of the tower?", [["take"]], "[take] a photo."],
  ["___ a good time at the party!", [["Have"]], "[have] a good time."],
  ["Everything ___ wrong: the car broke down and it rained.", [["went"]], "[go] wrong."],
  ["Over 2,000 runners ___ part in the marathon.", [["took"]], "[take] part in."],
  ["Hurry up and ___ ready: we're leaving in five minutes!", [["get"]], "[get] ready."],
  ["Don't drink that milk: it's ___ bad.", [["gone"]], "[go] bad."],
  ["Let's ___ a break: we've been studying for three hours.", [["take", "have"]], "[take / have] a break."],
  ["Can I ___ a look at your notes?", [["have", "take"]], "[have] a look."],
  ["The concert will ___ place in the main square.", [["take"]], "[take] place."],
  ["My grandad ___ grey when he was only thirty.", [["went"]], "[go] grey."],
  ["I ___ home at six yesterday.", [["got"]], "[get] home."]
] });
P({ id: "htg-sort", lesson: "have-take", type: "sort", belt: 3, instr: "Which verb goes with each expression?", cats: ["have", "take", "get", "go"], items: [
  ["a party", 0, "[have] a party."], ["an argument", 0, "[have] an argument."], ["fun", 0, "[have] fun."],
  ["notes", 1, "[take] notes."], ["care of", 1, "[take] care of."], ["a taxi", 1, "[take] a taxi."],
  ["married", 2, "[get] married."], ["wet", 2, "[get] wet."], ["a job", 2, "[get] a job."],
  ["crazy", 3, "[go] crazy."], ["missing", 3, "[go] missing."], ["wrong", 3, "[go] wrong."]
] });
P({ id: "htg-translate", lesson: "have-take", type: "translate", belt: 4, items: [
  T("Ci siamo persi a Londra.", "", ["We got lost in London."], "[get] lost."),
  T("Puoi farci una foto?", "", ["Can you take a photo of us?", "Could you take a photo of us?", "Can you take a picture of us?", "Could you take a picture of us?"], "[take] a photo."),
  T("Abbiamo fatto una festa sabato.", "", ["We had a party on Saturday.", "We had a party last Saturday."], "[have] a party."),
  T("Oggi è andato tutto storto.", "", ["Everything went wrong today.", "Today everything went wrong."], "[go] wrong."),
  T("Prendi appunti durante la lezione.", "", ["Take notes during the lesson.", "Take notes in the lesson."], "[take] notes."),
  T("Il concerto avrà luogo domenica.", "", ["The concert will take place on Sunday.", "The concert is going to take place on Sunday.", "The concert takes place on Sunday."], "[take] place."),
  T("Mi sono bagnato tutto.", "", ["I got completely wet.", "I got really wet.", "I got wet."], "[get] wet."),
  T("Ho partecipato a una gara di nuoto.", "", ["I took part in a swimming competition.", "I took part in a swimming race."], "[take part in].")
] });

/* ---------- prepositional phrases ---------- */
P({ id: "pp-gap", lesson: "prep-phrases", type: "gap", belt: 3, instr: "Complete the phrases with the correct preposition.", items: [
  ["I'm sorry, I sent the message to you ___ mistake.", [["by"]], "[by mistake]."],
  ["He didn't fall: he did it ___ purpose!", [["on"]], "[on purpose]."],
  ["Learn these verbs ___ heart for tomorrow.", [["by"]], "[by heart]."],
  ["The train left ___ time, at exactly 8.15.", [["on"]], "[on time]."],
  ["We got to the station just ___ time to catch the train.", [["in"]], "[in time]."],
  ["We'll be ___ holiday in Greece in August.", [["on"]], "[on holiday]."],
  ["___ first I hated the town, but now I love it.", [["At"]], "[at first]."],
  ["We argued for hours, but ___ the end we agreed.", [["in"]], "[in the end]."],
  ["Sorry, I can't stop: I'm ___ a hurry.", [["in"]], "[in a hurry]."],
  ["The lift is ___ of order. Take the stairs.", [["out"]], "[out of order]."],
  ["It'll take ___ least two hours to get there.", [["at"]], "[at least]."],
  ["I met him ___ chance at the airport.", [["by"]], "[by chance]."]
] });
P({ id: "pp-mc", lesson: "prep-phrases", type: "mc", belt: 4, items: [
  ["She always arrives ___ time: never early, never late.", ["on", "in", "at"], 0, "[on time] = puntuale."],
  ["___ the end of the film, everybody cried.", ["At", "In", "On"], 0, "[at the end of] + noun."],
  ["The milk is ___ of date. Throw it away.", ["out", "off", "over"], 0, "[out of date]."],
  ["I'm sorry, I didn't do it ___ purpose.", ["on", "for", "by"], 0, "[on purpose]."],
  ["___ my opinion, the book is better than the film.", ["In", "On", "For"], 0, "[in my opinion]."],
  ["I ran all the way and I was out of ___.", ["breath", "breathe", "air"], 0, "[out of breath]."],
  ["Help! The kitchen is ___ fire!", ["on", "in", "at"], 0, "[on fire]."],
  ["The red shoes are out of ___, sorry.", ["stock", "store", "shop"], 0, "[out of stock] = esauriti."]
] });

/* ---------- adjective + noun ---------- */
P({ id: "an-mc", lesson: "adj-noun", type: "mc", belt: 4, items: [
  ["There was ___ rain all night.", ["heavy", "strong", "big"], 0, "[heavy] rain."],
  ["I can't sleep if I drink ___ coffee at night.", ["strong", "heavy", "hard"], 0, "[strong] coffee."],
  ["We were stuck in ___ traffic for an hour.", ["heavy", "strong", "fat"], 0, "[heavy] traffic."],
  ["The ___ of the new phone is too high.", ["price", "cost of buying", "expense"], 0, "A [high price]."],
  ["She's a ___ friend: we tell each other everything.", ["close", "near", "next"], 0, "[close] friend."],
  ["My uncle is a ___ smoker: thirty cigarettes a day.", ["heavy", "strong", "big"], 0, "[heavy] smoker."],
  ["It's a ___ illness, but he'll recover.", ["serious", "heavy", "grave of"], 0, "[serious] illness."],
  ["The motorway was closed because of ___ fog.", ["thick", "fat", "strong"], 0, "[thick] fog."],
  ["Christmas lunch is always a ___ meal.", ["heavy", "strong", "hard"], 0, "[heavy] meal = pasto pesante."],
  ["After the trip I fell into a ___ sleep.", ["deep", "strong", "low"], 0, "[deep] sleep."]
] });
P({ id: "an-halves", lesson: "adj-noun", type: "halves", belt: 4, instr: "Match each adjective with the noun it collocates with.",
  left: ["strong", "heavy", "thick", "high", "close", "stale", "serious", "deep", "bright", "light"],
  right: ["fog", "rain", "friend", "wind", "temperature", "bread", "sleep", "problem", "snack", "sunshine"],
  answers: ["d", "b", "a", "e", "c", "f", "h", "g", "j", "i"],
  why: ["[strong] wind.", "[heavy] rain.", "[thick] fog.", "[high] temperature.", "[close] friend.", "[stale] bread.", "[serious] problem.", "[deep] sleep.", "[bright] sunshine.", "[light] snack."] });
P({ id: "an-errors", lesson: "adj-noun", type: "correct", belt: 4, items: [
  ["There was a strong rain this morning.", ["There was heavy rain this morning."], "[heavy] rain."],
  ["The prices in this shop are expensive.", ["The prices in this shop are high."], "Prices are [high]."],
  ["He's a strong smoker.", ["He's a heavy smoker.", "He is a heavy smoker."], "[heavy] smoker."],
  ["She's a near friend of mine.", ["She's a close friend of mine.", "She is a close friend of mine."], "[close] friend."],
  ["Pollution is a heavy problem in our city.", ["Pollution is a serious problem in our city."], "[serious] problem."],
  ["This bread is old: it's hard.", ["This bread is stale: it's hard."], "[stale] bread."]
] });

/* ---------- verb + noun ---------- */
P({ id: "vn-gap", lesson: "verb-noun", type: "gap", belt: 4, instr: "Complete the sentences with pay, keep, break, tell, say, catch, lose or save in the correct form.", items: [
  ["Please ___ attention: I'll explain this only once.", [["pay"]], "[pay] attention."],
  ["You promised! You can't ___ your promise now.", [["break"]], "[break] a promise."],
  ["She always ___ her promises.", [["keeps"]], "[keep] a promise."],
  ["Are you ___ the truth?", [["telling"]], "[tell] the truth."],
  ["He left without ___ goodbye.", [["saying"]], "[say] goodbye."],
  ["I ___ a cold at the beach.", [["caught"]], "[catch] a cold."],
  ["Taking the motorway will ___ us an hour.", [["save"]], "[save] time."],
  ["Stay calm and don't ___ your temper.", [["lose"]], "[lose] your temper."],
  ["Let's ___ in touch after the course.", [["keep", "stay"]], "[keep] in touch."],
  ["She ___ the world record by two seconds.", [["broke"]], "[break] a record."],
  ["Can you ___ a secret?", [["keep"]], "[keep] a secret."],
  ["Don't ___ lies to me!", [["tell"]], "[tell] lies."]
] });
P({ id: "vn-mc", lesson: "verb-noun", type: "mc", belt: 4, items: [
  ["___ attention to the road!", ["Pay", "Make", "Do"], 0, "[pay] attention."],
  ["He ___ me a lie.", ["told", "said", "spoke"], 0, "[tell] somebody a lie."],
  ["I've ___ weight since I started running.", ["lost", "missed", "dropped of"], 0, "[lose] weight."],
  ["Can you ___ an eye on my bag?", ["keep", "hold", "put"], 0, "[keep an eye on]."],
  ["The old house ___ fire last night.", ["caught", "took", "got"], 0, "[catch] fire."],
  ["You shouldn't ___ so much money on clothes.", ["spend", "waste of", "pay"], 0, "[spend] money on."],
  ["Driving without a licence is ___ the law.", ["breaking", "cutting", "losing"], 0, "[break] the law."],
  ["The doctor ___ his life.", ["saved", "kept", "rescued of"], 0, "[save] a life."]
] });
P({ id: "vn-translate", lesson: "verb-noun", type: "translate", belt: 4, items: [
  T("Fate attenzione, per favore.", "", ["Pay attention, please.", "Please pay attention."], "[pay] attention."),
  T("Mantiene sempre le sue promesse.", "lui", ["He always keeps his promises.", "He always keeps his word."], "[keep] a promise."),
  T("Di' la verità!", "", ["Tell the truth!"], "[tell] the truth."),
  T("Ho preso il raffreddore.", "", ["I caught a cold.", "I've caught a cold.", "I have caught a cold."], "[catch] a cold."),
  T("Restiamo in contatto!", "", ["Let's keep in touch!", "Let's stay in touch!"], "[keep in touch]."),
  T("Ha perso la pazienza.", "lui", ["He lost his temper.", "He lost patience.", "He lost his patience."], "[lose your temper]."),
  T("Così risparmiamo tempo.", "", ["This way we save time.", "That way we save time.", "This saves time."], "[save] time."),
  T("Mi ha detto una bugia.", "lei", ["She told me a lie.", "She lied to me."], "[tell] somebody a lie.")
] });

/* ---------- false friends 1 ---------- */
P({ id: "ff1-mc", lesson: "false-1", type: "mc", belt: 3, items: [
  ["I study in the school ___ because it's quiet.", ["library", "bookshop", "librery"], 0, "Biblioteca = [library]."],
  ["I bought this novel at the ___ in the main street.", ["bookshop", "library", "bookcase"], 0, "Libreria = [bookshop]."],
  ["I thought she was Spanish, but ___ she's Mexican.", ["actually", "currently", "now"], 0, "In realtà = [actually]."],
  ["He's ___ working in London.", ["currently", "actually", "eventually"], 0, "Attualmente = [currently]."],
  ["After many attempts, he ___ passed his driving test.", ["eventually", "possibly", "actually"], 0, "Alla fine = [eventually]."],
  ["The ___ of today's lesson is the French Revolution.", ["topic", "argument", "matter of"], 0, "Argomento = [topic]."],
  ["My parents had an ___ about where to go on holiday.", ["argument", "topic", "subject"], 0, "Litigio = [argument]."],
  ["He ___ to be asleep when his mum came in.", ["pretended", "pretend", "expected"], 0, "Fingere = [pretend]."],
  ["My teachers ___ a lot from me.", ["expect", "pretend", "demand of"], 0, "Pretendere = [expect]."],
  ["I took some great photos with my new ___.", ["camera", "room", "chamber"], 0, "Macchina fotografica = [camera]."],
  ["My ___ is on the first floor.", ["bedroom", "camera", "chamber"], 0, "Camera = [bedroom]."],
  ["It's a ___ idea to take an umbrella today.", ["sensible", "sensitive", "sensational"], 0, "Giudiziosa = [sensible]."]
] });
P({ id: "ff1-translate", lesson: "false-1", type: "translate", belt: 3, items: [
  T("Attualmente vivo a Milano.", "", ["I currently live in Milan.", "At the moment I live in Milan.", "Currently I live in Milan.", "I live in Milan at the moment."], "Attualmente = [currently]."),
  T("In realtà non mi piace.", "", ["Actually, I don't like it.", "Actually I don't like it.", "I don't actually like it."], "In realtà = [actually]."),
  T("Ho comprato il libro in libreria.", "", ["I bought the book in a bookshop.", "I bought the book at a bookshop.", "I bought the book at the bookshop.", "I bought the book in the bookshop."], "Libreria = [bookshop]."),
  T("Studio in biblioteca.", "", ["I study in the library.", "I study at the library."], "Biblioteca = [library]."),
  T("Eventualmente ti chiamo domani.", "se serve", ["If necessary, I'll call you tomorrow.", "If necessary I'll call you tomorrow.", "I'll call you tomorrow if necessary.", "If need be, I'll call you tomorrow."], "Eventualmente = [if necessary]."),
  T("Ha finto di non vedermi.", "lui", ["He pretended not to see me.", "He pretended he didn't see me."], "Fingere = [pretend]."),
  T("Qual è l'argomento del tema?", "", ["What is the topic of the essay?", "What's the topic of the essay?", "What's the essay topic?"], "Argomento = [topic]."),
  T("I miei parenti vivono al Sud.", "", ["My relatives live in the South.", "My relatives live in the south.", "My relatives live in the south of Italy."], "Parenti = [relatives].")
] });

/* ---------- false friends 2 ---------- */
P({ id: "ff2-mc", lesson: "false-2", type: "mc", belt: 4, items: [
  ["I ___ a language school three evenings a week.", ["attend", "assist", "wait"], 0, "Frequentare = [attend]."],
  ["Please ___ here until your name is called.", ["wait", "attend", "assist"], 0, "Attendere = [wait]."],
  ["Five people ___ the accident and called the police.", ["witnessed", "assisted", "attended"], 0, "Assistere a = [witness]."],
  ["My aunt works in a shoe ___.", ["factory", "fabric", "fabrication"], 0, "Fabbrica = [factory]."],
  ["This dress is made of a very light ___.", ["fabric", "factory", "texture"], 0, "Tessuto = [fabric]."],
  ["My boss was very ___ when my father was ill.", ["understanding", "comprehensive", "comprehending"], 0, "Comprensivo = [understanding]."],
  ["The exam was a huge ___: I expected much more.", ["disappointment", "delusion", "deception"], 0, "Delusione = [disappointment]."],
  ["This pillow is lovely and ___.", ["soft", "morbid", "smooth of"], 0, "Morbido = [soft]."],
  ["I can't sleep with all this ___ outside.", ["noise", "rumour", "rumor"], 0, "Rumore = [noise]."],
  ["I need a ___ for this postcard.", ["stamp", "press", "print"], 0, "Francobollo = [stamp]."],
  ["‘Pride and Prejudice’ is a ___ by Jane Austen.", ["novel", "roman", "short story"], 0, "Romanzo = [novel]."],
  ["Our new classmate is really ___: everyone likes her.", ["nice", "sympathetic", "simpatic"], 0, "Simpatica = [nice]."]
] });
P({ id: "ff2-errors", lesson: "false-2", type: "correct", belt: 4, items: [
  ["Please attend a moment, the doctor is coming.", ["Please wait a moment, the doctor is coming."], "Attendere = [wait]."],
  ["I assisted at a great concert last night.", ["I attended a great concert last night.", "I went to a great concert last night."], "Assistere a un concerto = [attend]."],
  ["My father works in a fabric that makes cars.", ["My father works in a factory that makes cars."], "Fabbrica = [factory]."],
  ["My mum is very comprehensive when I have problems.", ["My mum is very understanding when I have problems."], "Comprensiva = [understanding]."],
  ["The match was a big delusion for the fans.", ["The match was a big disappointment for the fans."], "Delusione = [disappointment]."],
  ["Turn down the music, it makes too much rumour.", ["Turn down the music, it makes too much noise."], "Rumore = [noise]."],
  ["This blanket is very morbid.", ["This blanket is very soft."], "Morbido = [soft]."],
  ["My new teacher is very sympathetic: she tells funny jokes.", ["My new teacher is very nice: she tells funny jokes.", "My new teacher is very friendly: she tells funny jokes."], "Simpatica = [nice]."]
] });

/* ---------- idioms 1 ---------- */
P({ id: "id1-halves", lesson: "idioms-1", type: "halves", belt: 4, instr: "Match each idiom with its meaning.",
  left: ["a piece of cake", "break the ice", "under the weather", "cost an arm and a leg", "once in a blue moon", "hit the books", "call it a day", "let the cat out of the bag", "not my cup of tea", "in the nick of time"],
  right: ["very rarely", "slightly ill", "just in time", "very easy", "tell a secret by mistake", "stop working", "start a conversation", "very expensive", "study hard", "not something I like"],
  answers: ["d", "g", "b", "h", "a", "i", "f", "e", "j", "c"],
  why: ["[a piece of cake] = very easy.", "[break the ice] = start a conversation.", "[under the weather] = slightly ill.", "[cost an arm and a leg] = very expensive.", "[once in a blue moon] = very rarely.", "[hit the books] = study hard.", "[call it a day] = stop working.", "[let the cat out of the bag] = reveal a secret.", "[not my cup of tea] = I don't like it much.", "[in the nick of time] = just in time."] });
P({ id: "id1-gap", lesson: "idioms-1", type: "gap", belt: 4, instr: "Complete the idioms with one word.", items: [
  ["The test was a piece of ___: I finished in ten minutes.", [["cake"]], "[a piece of cake]."],
  ["I'm a bit under the ___ today: I think I've got a cold.", [["weather"]], "[under the weather]."],
  ["That bag cost an arm and a ___!", [["leg"]], "[an arm and a leg]."],
  ["We only go to the theatre once in a blue ___.", [["moon"]], "[once in a blue moon]."],
  ["Exams start on Monday: time to hit the ___.", [["books"]], "[hit the books]."],
  ["It's eight o'clock. Let's call it a ___ and go home.", [["day"]], "[call it a day]."],
  ["It was a surprise party, but Tom let the cat out of the ___.", [["bag"]], "[let the cat out of the bag]."],
  ["Jazz isn't really my cup of ___.", [["tea"]], "[not my cup of tea]."],
  ["We got to the airport in the nick of ___.", [["time"]], "[in the nick of time]."],
  ["Nobody was talking, so I told a joke to break the ___.", [["ice"]], "[break the ice]."]
] });

/* ---------- idioms 2 ---------- */
P({ id: "id2-mc", lesson: "idioms-2", type: "mc", belt: 5, items: [
  ["He never takes sides in an argument: he always sits on the ___.", ["fence", "wall", "chair"], 0, "[sit on the fence]."],
  ["We don't always see eye to ___, but we respect each other.", ["eye", "face", "nose"], 0, "[see eye to eye]."],
  ["When the car broke down, that was the last ___.", ["straw", "drop", "piece"], 0, "[the last straw]."],
  ["She was over the ___ when she heard she'd won.", ["moon", "sun", "stars"], 0, "[over the moon]."],
  ["He was going to propose, but he got cold ___.", ["feet", "hands", "shoulders"], 0, "[get cold feet]."],
  ["I've made my offer. The ball is in your ___ now.", ["court", "field", "hands"], 0, "[the ball is in your court]."],
  ["Getting the job is a long ___, but I'll apply anyway.", ["shot", "way", "run"], 0, "[a long shot]."],
  ["She always goes the extra ___ for her students.", ["mile", "kilometre", "step"], 0, "[go the extra mile]."],
  ["If you cut ___, the work won't be good.", ["corners", "edges", "angles"], 0, "[cut corners]."],
  ["Missing the train was a blessing in ___: I met my future wife at the station!", ["disguise", "secret", "hiding"], 0, "[a blessing in disguise]."]
] });
P({ id: "id2-gap", lesson: "idioms-2", type: "gap", belt: 5, instr: "Complete the sentences with an idiom from the lesson. Write only the missing words.", items: [
  ["I was ___ the moon when I got into university.", [["over"]], "[over the moon]."],
  ["He's new here, so he's still learning the ___.", [["ropes"]], "[learn the ropes]."],
  ["I'll have to burn the midnight ___ to finish this essay.", [["oil"]], "[burn the midnight oil]."],
  ["These problems are just the tip of the ___.", [["iceberg"]], "[the tip of the iceberg]."],
  ["If the boss finds out, you'll be in hot ___.", [["water"]], "[in hot water]."],
  ["I've been down in the ___ since my team lost.", [["dumps"]], "[down in the dumps]."],
  ["Before the interview I had butterflies in my ___.", [["stomach", "tummy"]], "[butterflies in your stomach]."],
  ["I'll play devil's ___: what if the plan fails?", [["advocate"]], "[play devil's advocate]."]
] });

/* ---------- review ---------- */
P({ id: "rev-text", lesson: "review", type: "text", belt: 4, title: "My first week at work", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "My first week at work"],
    ["", "Last summer I {1} a job in a hotel in Edinburgh. On my first day I was so nervous that I had butterflies in my {2}. I {3} a lot of mistakes at first, and once I sent a guest to the wrong room by {4}!"],
    ["", "Luckily my boss was very {5}: she told me not to worry and to {6} my best. My colleagues helped me learn the {7}, and I {8} friends with a girl from Poland. We got on like a house on {9}."],
    ["", "The hours were long and I often had to {10} the midnight oil, but at the end of the summer I was over the {11}: I had saved enough money for a trip, and I had learnt more English than in three years of school. I still {12} in touch with my Polish friend."]
  ],
  gaps: [
    [["got", "found", "had"], "[get] a job."],
    [["stomach", "tummy"], "[butterflies in my stomach]."],
    [["made"], "[make] mistakes."],
    [["mistake"], "[by mistake]."],
    [["understanding", "sympathetic", "kind", "nice", "patient", "friendly", "supportive", "helpful", "good"], "Comprensiva = [understanding]."],
    [["do"], "[do] my best."],
    [["ropes"], "[learn the ropes]."],
    [["made"], "[make] friends."],
    [["fire"], "[like a house on fire]."],
    [["burn"], "[burn the midnight oil]."],
    [["moon"], "[over the moon]."],
    [["keep", "stay"], "[keep in touch]."]
  ] });
P({ id: "rev-test", lesson: "review", type: "mc", belt: 4, test: true, title: "Collocations and Idioms – Final test",
  instr: "20 questions, 5 points each: 100 points in all. The pass mark is 60 / 100 (6 / 10); the mark is the score divided by ten, rounded to the nearest half.", items: [
  ["I ___ a terrible mistake.", ["made", "did", "had"], 0, "[make] a mistake."],
  ["Have you ___ your homework?", ["done", "made", "had"], 0, "[do] homework."],
  ["Can you ___ me a favour?", ["do", "make", "give"], 0, "[do] a favour."],
  ["We ___ lost in the forest.", ["got", "went", "had"], 0, "[get] lost."],
  ["Everyone ___ part in the discussion.", ["took", "had", "made"], 0, "[take] part."],
  ["The yoghurt has ___ bad.", ["gone", "got", "become of"], 0, "[go] bad."],
  ["He broke the window on ___.", ["purpose", "mistake", "chance"], 0, "[on purpose]."],
  ["Learn this poem ___ heart.", ["by", "at", "in"], 0, "[by heart]."],
  ["The lift is out of ___.", ["order", "work", "service of"], 0, "[out of order]."],
  ["There was ___ rain all day.", ["heavy", "strong", "big"], 0, "[heavy] rain."],
  ["She's a ___ friend of mine.", ["close", "near", "next"], 0, "[close] friend."],
  ["Please ___ attention.", ["pay", "make", "do"], 0, "[pay] attention."],
  ["He never ___ his promises.", ["breaks", "loses", "misses"], 0, "[break] a promise."],
  ["I ___ a cold at the weekend.", ["caught", "took", "got of"], 0, "[catch] a cold."],
  ["I study in the school ___.", ["library", "bookshop", "librery"], 0, "Biblioteca = [library]."],
  ["___, I'm not sure that's true. (= in realtà)", ["Actually", "Currently", "Eventually"], 0, "In realtà = [actually]."],
  ["My uncle works in a car ___.", ["factory", "fabric", "fabrication"], 0, "Fabbrica = [factory]."],
  ["The test was a piece of ___.", ["cake", "pie", "bread"], 0, "[a piece of cake]."],
  ["I feel a bit under the ___.", ["weather", "rain", "cloud"], 0, "[under the weather]."],
  ["She was over the ___ with her results.", ["moon", "sun", "top of"], 0, "[over the moon]."]
] });
