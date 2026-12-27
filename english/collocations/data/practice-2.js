/* Collocations and Idioms — practice batteries (2): more exercise types for each topic.
   Every battery practises one topic only. "My first week at work" keeps its title and now practises the idioms
   for opinions, work and feelings; its other gaps are items in the battery of their own topic.
   Formats: see english/basics/data/practice-1.js. */

/* ---------- make or do? ---------- */
P({ id: "md-translate", lesson: "make-do", type: "translate", belt: 3, items: [
  T("Ho fatto un errore.", "", ["I made a mistake.", "I've made a mistake.", "I have made a mistake."], "[make] a mistake."),
  T("Hai fatto i compiti?", "", ["Have you done your homework?", "Did you do your homework?"], "[do] homework."),
  T("Mi fai un favore?", "", ["Can you do me a favour?", "Could you do me a favour?", "Will you do me a favour?", "Can you do me a favor?"], "[do] a favour."),
  T("Dobbiamo prendere una decisione.", "", ["We have to make a decision.", "We need to make a decision.", "We must make a decision."], "[make] a decision."),
  T("Faccio del mio meglio.", "", ["I'm doing my best.", "I do my best.", "I'll do my best.", "I am doing my best."], "[do] your best."),
  T("Ho fatto amicizia con una ragazza polacca.", "", ["I made friends with a Polish girl.", "I've made friends with a Polish girl."], "[make] friends."),
  T("Non fare rumore!", "", ["Don't make a noise!", "Don't make any noise!", "Don't make noise!"], "[make] a noise."),
  T("Faccio ginnastica ogni mattina.", "", ["I do exercise every morning.", "I do some exercise every morning.", "I exercise every morning.", "I do exercises every morning."], "[do] exercise."),
  T("Chi fa i piatti stasera?", "", ["Who's doing the washing-up tonight?", "Who is doing the washing-up tonight?", "Who's doing the dishes tonight?", "Who is doing the dishes tonight?", "Who's washing the dishes tonight?"], "[do] the washing-up / the dishes."),
  T("Ha fatto un sacco di soldi.", "lui", ["He made a lot of money.", "He's made a lot of money.", "He has made a lot of money."], "[make] money.")
] });
P({ id: "md-text", lesson: "make-do", type: "text", belt: 3, title: "A busy Saturday", instr: "Read the whole text first, then complete each gap with the correct form of make or do.",
  parts: [
    ["", "Saturday is always busy in our house. First I {1} my bed and help Dad {2} breakfast. Then we all {3} the housework: my sister {4} the shopping and I {5} the washing-up. After lunch I {6} my homework – I always {7} a lot of mistakes in maths, but I {8} my best! In the evening my brother {9} a cake, and he {10} a terrible mess in the kitchen."]
  ],
  gaps: [
    [["make"], "[make] the bed."], [["make"], "[make] breakfast."], [["do"], "[do] the housework."], [["does"], "[do] the shopping."], [["do"], "[do] the washing-up."],
    [["do"], "[do] homework."], [["make"], "[make] mistakes."], [["do"], "[do] your best."], [["makes"], "[make] a cake."], [["makes"], "[make] a mess."]
  ] });

/* ---------- have, take, get, go ---------- */
P({ id: "htg-mc", lesson: "have-take", type: "mc", belt: 3, items: [
  ["Last summer I ___ a job in a hotel in Edinburgh.", ["got", "took", "went"], 0, "[get] a job."],
  ["Can I ___ a look at your photos?", ["have", "go", "get"], 0, "[have] a look."],
  ["We ___ lost in the old town.", ["got", "had", "took"], 0, "[get] lost."],
  ["Don't forget to ___ a photo of the castle!", ["take", "have", "go"], 0, "[take] a photo."],
  ["The milk has ___ bad.", ["gone", "got", "taken"], 0, "[go] bad."],
  ["The meeting will ___ place on Friday.", ["take", "have", "get"], 0, "[take] place."],
  ["___ a good time at the party!", ["Have", "Take", "Get"], 0, "[Have] a good time."],
  ["Everything ___ wrong yesterday.", ["went", "got", "had"], 0, "[go] wrong."],
  ["Hurry up and ___ ready!", ["get", "take", "have"], 0, "[get] ready."],
  ["She ___ part in the competition.", ["took", "had", "got"], 0, "[take] part in."]
] });
P({ id: "htg-errors", lesson: "have-take", type: "correct", belt: 3, items: [
  ["I made a photo of the sunset.", ["I took a photo of the sunset."], "[take] a photo."],
  ["We did a good time at the party.", ["We had a good time at the party."], "[have] a good time."],
  ["The concert will have place in the park.", ["The concert will take place in the park."], "[take] place."],
  ["She became lost in the city.", ["She got lost in the city."], "[get] lost."],
  ["The bread has become bad.", ["The bread has gone bad.", "The bread has gone stale."], "[go] bad."],
  ["Can I make a look?", ["Can I have a look?", "Can I take a look?"], "[have] a look."],
  ["He did part in the race.", ["He took part in the race."], "[take] part in."],
  ["Everything made wrong.", ["Everything went wrong."], "[go] wrong."]
] });

/* ---------- prepositional phrases ---------- */
P({ id: "pp-sort", lesson: "prep-phrases", type: "sort", belt: 3, instr: "Which preposition completes each phrase?", cats: ["in", "on", "at", "by", "out of"], items: [
  ["___ time (punctual)", 1, "[on] time."], ["___ the end (finally)", 0, "[in] the end."], ["___ mistake", 3, "[by] mistake."], ["___ purpose", 1, "[on] purpose."],
  ["___ the moment", 2, "[at] the moment."], ["___ order (broken)", 4, "[out of] order."], ["___ heart", 3, "[by] heart."], ["___ a hurry", 0, "[in] a hurry."],
  ["___ foot", 1, "[on] foot."], ["___ least", 2, "[at] least."], ["___ date (old)", 4, "[out of] date."], ["___ chance", 3, "[by] chance."],
  ["___ my opinion", 0, "[in] my opinion."], ["___ holiday", 1, "[on] holiday."], ["___ first", 2, "[at] first."], ["___ breath", 4, "[out of] breath."]
] });
P({ id: "pp-errors", lesson: "prep-phrases", type: "correct", belt: 3, items: [
  ["I deleted the file for mistake.", ["I deleted the file by mistake."], "[by] mistake."],
  ["He did it by purpose.", ["He did it on purpose."], "[on] purpose."],
  ["We went to school by foot.", ["We went to school on foot.", "We walked to school."], "[on] foot."],
  ["At my opinion, it's a great film.", ["In my opinion, it's a great film."], "[In] my opinion."],
  ["The lift is out of work.", ["The lift is out of order."], "[out of order]."],
  ["I learnt the poem for heart.", ["I learnt the poem by heart.", "I learned the poem by heart."], "[by] heart."],
  ["The train arrived in time: exactly at 8.15.", ["The train arrived on time: exactly at 8.15."], "Punctual: [on] time."],
  ["At the end we found the hotel.", ["In the end we found the hotel.", "Finally we found the hotel."], "Finally: [in the end]."]
] });
P({ id: "pp-translate", lesson: "prep-phrases", type: "translate", belt: 3, items: [
  T("L'ho fatto apposta.", "", ["I did it on purpose."], "[on purpose]."),
  T("L'ho cancellato per sbaglio.", "", ["I deleted it by mistake."], "[by mistake]."),
  T("Il treno è arrivato puntuale.", "", ["The train arrived on time.", "The train was on time."], "[on time]."),
  T("Siamo arrivati appena in tempo.", "", ["We arrived just in time.", "We got there just in time."], "[in time] = not too late."),
  T("Alla fine abbiamo deciso di restare.", "", ["In the end we decided to stay.", "In the end, we decided to stay."], "[In the end] = finally."),
  T("Il bancomat è fuori servizio.", "", ["The cash machine is out of order.", "The cashpoint is out of order.", "The ATM is out of order."], "[out of order]."),
  T("Ho imparato la poesia a memoria.", "", ["I learnt the poem by heart.", "I learned the poem by heart."], "[by heart]."),
  T("Sono in vacanza.", "", ["I'm on holiday.", "I am on holiday.", "I'm on vacation."], "[on holiday]."),
  T("Ci siamo incontrati per caso.", "", ["We met by chance.", "We met by accident."], "[by chance]."),
  T("Sono senza fiato.", "", ["I'm out of breath.", "I am out of breath."], "[out of breath].")
] });

/* ---------- adjective + noun ---------- */
P({ id: "an-gap", lesson: "adj-noun", type: "gap", belt: 4, instr: "Complete each collocation with heavy, strong, thick, high, close, serious or bitter.", items: [
  ["There was ___ rain all night.", [["heavy"]], "[heavy] rain."],
  ["I need a ___ coffee to wake up.", [["strong"]], "[strong] coffee."],
  ["The plane couldn't land because of ___ fog.", [["thick", "heavy", "dense"]], "[thick] fog."],
  ["He has ___ blood pressure.", [["high"]], "[high] blood pressure."],
  ["Marta is one of my ___ friends.", [["closest"]], "[close] friends → my closest friends."],
  ["It was a ___ accident: three people were hurt.", [["serious", "bad"]], "[serious] accident."],
  ["There was a ___ wind from the north.", [["strong", "bitter", "cold"]], "[strong] wind."],
  ["The traffic is very ___ this morning.", [["heavy"]], "[heavy] traffic."],
  ["She has a ___ accent.", [["strong", "thick", "heavy"]], "[strong] accent."],
  ["It was a ___ disappointment.", [["bitter", "huge", "big", "great"]], "[bitter] disappointment."]
] });
P({ id: "an-translate", lesson: "adj-noun", type: "translate", belt: 4, items: [
  T("Ha piovuto forte.", "", ["There was heavy rain.", "It rained heavily.", "It rained hard."], "[heavy] rain / rained heavily."),
  T("Mi piace il caffè forte.", "", ["I like strong coffee."], "[strong] coffee."),
  T("C'è una nebbia fitta.", "", ["There's thick fog.", "There is thick fog.", "It's very foggy."], "[thick] fog."),
  T("Ho fatto un pasto pesante.", "", ["I had a heavy meal.", "I've had a heavy meal."], "[heavy] meal."),
  T("È la mia migliore amica.", "", ["She's my best friend.", "She is my best friend.", "She's my closest friend."], "[best / closest] friend."),
  T("Il traffico è intenso.", "", ["The traffic is heavy.", "There's heavy traffic."], "[heavy] traffic."),
  T("È un problema serio.", "", ["It's a serious problem.", "It is a serious problem.", "It's a big problem."], "[serious] problem."),
  T("Hai sollevato una buona questione.", "", ["You've made a good point.", "You made a good point.", "That's a good point."], "make a [good point]."),
  T("Fuma molto.", "lui, è un forte fumatore", ["He's a heavy smoker.", "He is a heavy smoker.", "He smokes a lot."], "[heavy] smoker."),
  T("Ho un forte mal di testa.", "", ["I've got a bad headache.", "I have a bad headache.", "I've got a terrible headache.", "I have a terrible headache.", "I've got a splitting headache."], "[bad / terrible] headache (not strong).")
] });

/* ---------- verb + noun ---------- */
P({ id: "vn-errors", lesson: "verb-noun", type: "correct", belt: 4, items: [
  ["Please make attention to the board.", ["Please pay attention to the board."], "[pay] attention."],
  ["Can you hold a secret?", ["Can you keep a secret?"], "[keep] a secret."],
  ["Always say the truth.", ["Always tell the truth."], "[tell] the truth."],
  ["I took a cold last week.", ["I caught a cold last week."], "[catch] a cold."],
  ["He lost his calm and shouted.", ["He lost his temper and shouted.", "He lost his cool and shouted."], "Perdere la calma = [lose your temper]."],
  ["She beat the world record.", ["She broke the world record."], "[break] a record."],
  ["Don't lose time on that game.", ["Don't waste time on that game.", "Don't waste your time on that game."], "[waste] time."],
  ["Let's stay in contact.", ["Let's keep in touch.", "Let's stay in touch.", "Let's keep in contact."], "[keep in touch]."],
  ["I have to tell goodbye.", ["I have to say goodbye."], "[say] goodbye."],
  ["He made a visit to his grandma.", ["He paid a visit to his grandma.", "He visited his grandma."], "[pay] a visit."]
] });
P({ id: "vn-match", lesson: "verb-noun", type: "halves", belt: 4, instr: "Match each verb with the words it goes with.",
  left: ["pay", "keep", "break", "tell", "say", "catch", "lose", "save"],
  right: ["a joke / the truth / a lie", "a secret / a promise / in touch", "your temper / weight / your way", "attention / a visit / a compliment", "the law / a record / the news", "money / time / a life", "a cold / a bus / fire", "goodbye / sorry / thank you"],
  answers: ["d", "b", "e", "a", "h", "g", "c", "f"],
  why: ["[pay] attention / a visit / a compliment.", "[keep] a secret / a promise / in touch.", "[break] the law / a record / the news.", "[tell] a joke / the truth / a lie.", "[say] goodbye / sorry / thank you.", "[catch] a cold / a bus / fire.", "[lose] your temper / weight / your way.", "[save] money / time / a life."] });

/* ---------- false friends (1) ---------- */
P({ id: "ff1-errors", lesson: "false-1", type: "correct", belt: 4, items: [
  ["Actually I live in Milan, but next year I'm moving to Rome.", ["At the moment I live in Milan, but next year I'm moving to Rome.", "Currently I live in Milan, but next year I'm moving to Rome.", "At the moment I'm living in Milan, but next year I'm moving to Rome."], "Attualmente = [at the moment / currently]; actually = in realtà."],
  ["I borrowed this book from the bookshop.", ["I borrowed this book from the library."], "Biblioteca = [library]; bookshop = libreria."],
  ["Eventually you need help, call me.", ["If you need help, call me.", "If necessary, call me.", "If you need any help, call me."], "Eventualmente = [if necessary]; eventually = alla fine."],
  ["She's very sensible: she cries at every film.", ["She's very sensitive: she cries at every film.", "She is very sensitive: she cries at every film."], "Sensibile = [sensitive]; sensible = assennato."],
  ["The argument of the lesson was the French Revolution.", ["The topic of the lesson was the French Revolution.", "The subject of the lesson was the French Revolution."], "Argomento = [topic / subject]; argument = litigio."],
  ["The teacher pretends a lot from us.", ["The teacher expects a lot from us.", "The teacher demands a lot from us.", "The teacher expects a lot of us."], "Pretendere = [expect / demand]; pretend = fingere."],
  ["My camera is on the second floor.", ["My bedroom is on the second floor.", "My room is on the second floor."], "Camera = [room / bedroom]; camera = macchina fotografica."],
  ["All my parents came to the wedding: aunts, uncles, cousins.", ["All my relatives came to the wedding: aunts, uncles, cousins.", "All my relations came to the wedding: aunts, uncles, cousins."], "Parenti = [relatives]; parents = genitori."]
] });
P({ id: "ff1-gap", lesson: "false-1", type: "gap", belt: 4, instr: "Complete each sentence with the right word: actually, currently, eventually, library, bookshop, sensible, sensitive, argument, topic, pretend, expect, relatives.", items: [
  ["I thought he was Spanish, but ___ he's Mexican.", [["actually"]], "In realtà = [actually]."],
  ["After hours of waiting, the bus ___ arrived.", [["eventually", "finally"]], "Alla fine = [eventually]."],
  ["I bought a new novel at the ___.", [["bookshop", "bookstore"]], "Libreria = [bookshop]."],
  ["You can study quietly in the ___.", [["library"]], "Biblioteca = [library]."],
  ["Wear a coat – be ___!", [["sensible"]], "Assennato = [sensible]."],
  ["We had an ___ about money and now we aren't speaking.", [["argument"]], "Litigio = [argument]."],
  ["The children ___ to be asleep when I go in.", [["pretend"]], "Fingere = [pretend]."],
  ["She is ___ working in London.", [["currently"]], "Attualmente = [currently]."]
] });

/* ---------- false friends (2) ---------- */
P({ id: "ff2-translate", lesson: "false-2", type: "translate", belt: 4, items: [
  T("Ho assistito all'incidente.", "l'ho visto", ["I witnessed the accident.", "I saw the accident."], "Assistere (vedere) = [witness]; assist = aiutare."),
  T("Frequento un corso di inglese.", "", ["I attend an English course.", "I'm attending an English course.", "I go to an English course.", "I'm doing an English course."], "Frequentare = [attend]; attend ≠ attendere."),
  T("Mio padre lavora in una fabbrica.", "", ["My father works in a factory.", "My dad works in a factory."], "Fabbrica = [factory]; fabric = stoffa."),
  T("È stata una grande delusione.", "", ["It was a big disappointment.", "It was a great disappointment.", "It was a huge disappointment."], "Delusione = [disappointment]; delusion = illusione."),
  T("La mia insegnante è molto comprensiva.", "", ["My teacher is very understanding."], "Comprensiva = [understanding]; comprehensive = completo."),
  T("Che rumore!", "", ["What a noise!", "What a lot of noise!"], "Rumore = [noise]; rumour = diceria."),
  T("Ho letto un bel romanzo.", "", ["I read a good novel.", "I've read a good novel.", "I read a great novel."], "Romanzo = [novel]."),
  T("Il pane è morbido.", "", ["The bread is soft."], "Morbido = [soft]; morbid = macabro."),
  T("Aspettami!", "", ["Wait for me!"], "Attendere = [wait for]."),
  T("È una persona simpatica.", "", ["She's a nice person.", "He's a nice person.", "She's a friendly person.", "He's a friendly person."], "Simpatico = [nice / friendly]; sympathetic = comprensivo.")
] });
P({ id: "ff2-gap", lesson: "false-2", type: "gap", belt: 4, instr: "Complete each sentence with the right word: attend, assist, witness, factory, fabric, understanding, comprehensive, disappointment, rumour, noise, novel, soft.", items: [
  ["Luckily my boss was very ___: she told me not to worry.", [["understanding", "sympathetic"]], "Comprensiva = [understanding]."],
  ["Hundreds of students ___ the lectures every day.", [["attend"]], "Frequentare = [attend]."],
  ["Two people saw the robbery, but only one ___ agreed to speak.", [["witness"]], "Testimone = [witness]."],
  ["This dress is made of a very light ___.", [["fabric", "material"]], "Stoffa = [fabric]."],
  ["There's a ___ that the school will close – but nobody knows if it's true.", [["rumour", "rumor"]], "Diceria = [rumour]."],
  ["The book gives a ___ guide to the city: everything is in it.", [["comprehensive"]], "Completo = [comprehensive]."],
  ["Nurses ___ the doctors during operations.", [["assist"]], "Aiutare = [assist]."],
  ["Can you stop making that ___? I'm trying to sleep.", [["noise"]], "Rumore = [noise]."]
] });

/* ---------- everyday idioms ---------- */
P({ id: "id1-mc", lesson: "idioms-1", type: "mc", belt: 4, items: [
  ["The exam was ___: I finished in twenty minutes.", ["a piece of cake", "my cup of tea", "under the weather"], 0, "Very easy: [a piece of cake]."],
  ["I'm feeling a bit ___ – I think I've got a cold.", ["under the weather", "fit as a fiddle", "over the moon"], 0, "Ill: [under the weather]."],
  ["We only see each other ___ – maybe once a year.", ["once in a blue moon", "in the nick of time", "on cloud nine"], 0, "Very rarely: [once in a blue moon]."],
  ["Thirty euros for a sandwich? What a ___!", ["rip-off", "piece of cake", "blue moon"], 0, "Too expensive: [a rip-off]."],
  ["I've got exams next week, so I need to ___.", ["hit the books", "hit the sack", "break the ice"], 0, "Study hard: [hit the books]."],
  ["It's late and I'm tired. Let's ___.", ["call it a day", "break the ice", "hit the books"], 0, "Stop working: [call it a day]."],
  ["We arrived ___, just before the doors closed.", ["in the nick of time", "once in a blue moon", "out of the blue"], 0, "Just in time: [in the nick of time]."],
  ["Don't tell anyone about the party – ___!", ["keep it under your hat", "let the cat out of the bag", "break the ice"], 0, "Keep the secret: [keep it under your hat]."],
  ["Football isn't really ___ – I prefer reading.", ["my cup of tea", "a piece of cake", "a rip-off"], 0, "Something I like: [not my cup of tea]."],
  ["My grandad is eighty but as fit as a ___.", ["fiddle", "horse", "cake"], 0, "Very healthy: [as fit as a fiddle]."]
] });
P({ id: "id1-errors", lesson: "idioms-1", type: "correct", belt: 4, items: [
  ["The test was a piece of pie.", ["The test was a piece of cake."], "[a piece of cake]."],
  ["I feel under the rain today.", ["I feel under the weather today."], "[under the weather]."],
  ["That bag cost an arm and a foot.", ["That bag cost an arm and a leg."], "[an arm and a leg]."],
  ["We get on like a house in fire.", ["We get on like a house on fire."], "[like a house on fire]."],
  ["Let's break the glass with a game.", ["Let's break the ice with a game."], "[break the ice]."],
  ["I see him once in a red moon.", ["I see him once in a blue moon."], "[once in a blue moon]."],
  ["He let the dog out of the bag.", ["He let the cat out of the bag."], "[let the cat out of the bag]."],
  ["I'm tired: time to hit the bed.", ["I'm tired: time to hit the sack.", "I'm tired: time to hit the hay."], "[hit the sack]."]
] });

/* ---------- idioms for opinions, work and feelings ---------- */
P({ id: "rev-text", lesson: "idioms-2", type: "text", belt: 5, title: "My first week at work", instr: "Read the whole text first, then complete each idiom with one word.",
  parts: [
    ["", "Last summer I got a job in a hotel in Edinburgh. On my first day I was so nervous that I had butterflies in my {1}. My colleagues helped me learn the {2}, and my boss always went the extra {3} to help me."],
    ["", "The hours were long and I often had to burn the midnight {4}. One day I forgot to book a room for an important guest and I was in hot {5} with the manager! But at the end of the summer I was over the {6}: I had saved enough money for a trip. Losing that first job in Rome had been a blessing in {7}."]
  ],
  gaps: [
    [["stomach", "tummy"], "Nervous: [butterflies in my stomach]."], [["ropes"], "Learn how a job works: [learn the ropes]."], [["mile"], "Do more than necessary: [go the extra mile]."],
    [["oil"], "Work late at night: [burn the midnight oil]."], [["water"], "In trouble: [in hot water]."], [["moon"], "Very happy: [over the moon]."], [["disguise"], "Something bad that becomes good: [a blessing in disguise]."]
  ] });
P({ id: "id2-match", lesson: "idioms-2", type: "halves", belt: 5, instr: "Match each idiom with its meaning.",
  left: ["sit on the fence", "see eye to eye", "the last straw", "get cold feet", "cut corners", "the ball is in your court", "down in the dumps", "a long shot"],
  right: ["sad and depressed", "it's your turn to decide", "not take sides", "something unlikely to succeed", "agree completely", "the final problem that makes you lose patience", "become too nervous to do something", "do something badly to save time or money"],
  answers: ["c", "e", "f", "g", "h", "b", "a", "d"],
  why: ["[sit on the fence]: not decide.", "[see eye to eye]: agree.", "[the last straw]: the final problem.", "[get cold feet]: become nervous.", "[cut corners]: do it badly to save time.", "[the ball is in your court]: your decision.", "[down in the dumps]: sad.", "[a long shot]: unlikely to succeed."] });
P({ id: "id2-errors", lesson: "idioms-2", type: "correct", belt: 5, items: [
  ["I was over the sun when I passed.", ["I was over the moon when I passed."], "[over the moon]."],
  ["We don't see face to face on this.", ["We don't see eye to eye on this."], "[see eye to eye]."],
  ["That was the last stick!", ["That was the last straw!"], "[the last straw]."],
  ["He got cold hands and didn't marry her.", ["He got cold feet and didn't marry her."], "[get cold feet]."],
  ["Don't sit on the wall – tell us what you think!", ["Don't sit on the fence – tell us what you think!"], "[sit on the fence]."],
  ["The ball is in your field now.", ["The ball is in your court now."], "[the ball is in your court]."],
  ["She's been down in the holes all week.", ["She's been down in the dumps all week."], "[down in the dumps]."],
  ["I'm on cloud seven!", ["I'm on cloud nine!"], "[on cloud nine]."]
] });
