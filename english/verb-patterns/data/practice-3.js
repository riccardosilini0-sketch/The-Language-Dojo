/* Verb Patterns — practice batteries (3): more exercise types for each topic.
   Every battery practises one topic only. The two former mixed texts keep their titles: "A year in Dublin" now
   practises verb + object + infinitive, "The night of the noises" verbs of perception; their other gaps are items
   in the battery of their own topic. Formats: see english/basics/data/practice-1.js. */

/* ---------- verbs followed by -ing ---------- */
P({ id: "ing-translate", lesson: "ing", type: "translate", belt: 2, items: [
  T("Mi piace leggere a letto.", "", ["I enjoy reading in bed.", "I like reading in bed.", "I love reading in bed."], "enjoy + [-ing]."),
  T("Hai finito di mangiare?", "", ["Have you finished eating?", "Did you finish eating?"], "finish + [-ing]."),
  T("Non mi dispiace aspettare.", "", ["I don't mind waiting."], "mind + [-ing]."),
  T("Ha smesso di fumare.", "lui", ["He has stopped smoking.", "He's stopped smoking.", "He stopped smoking.", "He has given up smoking.", "He's given up smoking.", "He gave up smoking."], "stop / give up + [-ing]."),
  T("Evita di guidare di notte.", "lei", ["She avoids driving at night."], "avoid + [-ing]."),
  T("Continua a ridere.", "lui", ["He keeps laughing.", "He keeps on laughing.", "He goes on laughing."], "keep + [-ing]."),
  T("Mi mancano le passeggiate sulla spiaggia.", "", ["I miss walking on the beach.", "I miss walking along the beach.", "I miss the walks on the beach."], "miss + [-ing]."),
  T("Hai considerato di cambiare scuola?", "", ["Have you considered changing schools?", "Have you considered changing school?", "Did you consider changing schools?"], "consider + [-ing]."),
  T("Odio alzarmi presto.", "", ["I hate getting up early.", "I hate to get up early."], "hate + [-ing] (to is also possible)."),
  T("Ammette di aver mentito.", "lui", ["He admits lying.", "He admits having lied.", "He admits that he lied.", "He admits he lied."], "admit + [-ing].")
] });
P({ id: "ing-order", lesson: "ing", type: "order", belt: 2, items: [
  ["enjoy / I / swimming / in / the / sea", ["I enjoy swimming in the sea."], "enjoy + [-ing]."],
  ["mind / do / you / waiting", ["Do you mind waiting?"], "mind + [-ing]."],
  ["finished / she / has / cleaning / her / room", ["She has finished cleaning her room.", "Has she finished cleaning her room?"], "finish + [-ing]."],
  ["keeps / he / forgetting / my / name", ["He keeps forgetting my name."], "keep + [-ing]."],
  ["avoid / try / to / eating / sugar / too / much", ["Try to avoid eating too much sugar."], "avoid + [-ing]."],
  ["imagine / can't / I / living / without / music", ["I can't imagine living without music."], "imagine + [-ing]."],
  ["suggested / going / they / to / the / beach", ["They suggested going to the beach."], "suggest + [-ing]."],
  ["practise / you / should / speaking / English", ["You should practise speaking English.", "Should you practise speaking English?"], "practise + [-ing]."],
  ["missed / I / seeing / my / friends", ["I missed seeing my friends."], "miss + [-ing]."],
  ["denied / he / taking / money / the", ["He denied taking the money."], "deny + [-ing]."]
] });
P({ id: "ing-text", lesson: "ing", type: "text", belt: 2, title: "My grandmother's hobbies", instr: "Read the whole text first, then complete each gap with the -ing form of the verb in brackets.",
  parts: [
    ["", "My grandmother is seventy-five, but she never stops {1} (do) things. She enjoys {2} (walk) in the hills, and she has just finished {3} (paint) the whole kitchen by herself. She doesn't mind {4} (get) up early, and she can't stand {5} (stay) at home all day."],
    ["", "Last year she took up {6} (dance), and now she practises {7} (tango) twice a week. The doctor suggested {8} (rest) a bit more, but she keeps {9} (say) she's too busy. I can't imagine {10} (have) so much energy at her age!"]
  ],
  gaps: [
    [["doing"], "stop + [-ing]: she doesn't stop."], [["walking"], "enjoy + [-ing]."], [["painting"], "finish + [-ing]."], [["getting"], "mind + [-ing]."],
    [["staying"], "can't stand + [-ing]."], [["dancing"], "take up + [-ing]: after a preposition."], [["tangoing", "dancing the tango"], "practise + [-ing]."],
    [["resting"], "suggest + [-ing]."], [["saying"], "keep + [-ing]."], [["having"], "imagine + [-ing]."]
  ] });

/* ---------- verbs followed by to + infinitive ---------- */
P({ id: "to-errors", lesson: "to-inf", type: "correct", belt: 2, items: [
  ["I decided studying medicine.", ["I decided to study medicine."], "decide + [to] + infinitive."],
  ["She wants go home.", ["She wants to go home."], "want + [to]."],
  ["We hope seeing you soon.", ["We hope to see you soon."], "hope + [to]."],
  ["He promised calling me.", ["He promised to call me."], "promise + [to]."],
  ["They refused to paying.", ["They refused to pay."], "refuse + [to] + base form."],
  ["I'm learning driving.", ["I'm learning to drive.", "I am learning to drive."], "learn + [to]."],
  ["She seems be happy.", ["She seems to be happy.", "She seems happy."], "seem + [to be], or seem + adjective."],
  ["We can't afford buying a new car.", ["We can't afford to buy a new car.", "We cannot afford to buy a new car."], "afford + [to]."],
  ["He offered helping me.", ["He offered to help me."], "offer + [to]."],
  ["I'd like going to Japan.", ["I'd like to go to Japan.", "I would like to go to Japan."], "would like + [to]."]
] });
P({ id: "to-translate", lesson: "to-inf", type: "translate", belt: 2, items: [
  T("Ho deciso di partire.", "", ["I've decided to leave.", "I have decided to leave.", "I decided to leave."], "decide + [to]."),
  T("Spero di vederti presto.", "", ["I hope to see you soon.", "I hope I see you soon.", "I hope I'll see you soon."], "hope + [to]."),
  T("Ha promesso di aiutarmi.", "lui", ["He promised to help me.", "He has promised to help me.", "He's promised to help me."], "promise + [to]."),
  T("Non posso permettermi di comprarlo.", "", ["I can't afford to buy it.", "I cannot afford to buy it."], "afford + [to]."),
  T("Vorrei imparare a nuotare.", "", ["I'd like to learn to swim.", "I would like to learn to swim.", "I'd like to learn how to swim.", "I would like to learn how to swim."], "would like + [to]; learn + [to]."),
  T("Si è rifiutata di rispondere.", "", ["She refused to answer.", "She refused to reply."], "refuse + [to]."),
  T("Sembra stanco.", "", ["He seems tired.", "He seems to be tired.", "He looks tired."], "seem + adjective / [to be]."),
  T("Abbiamo accettato di incontrarci.", "", ["We agreed to meet.", "We've agreed to meet.", "We have agreed to meet."], "agree + [to]."),
  T("Ha finto di dormire.", "lui", ["He pretended to be asleep.", "He pretended to sleep.", "He pretended to be sleeping."], "pretend + [to]."),
  T("Ho dimenticato di chiudere la porta.", "", ["I forgot to lock the door.", "I forgot to close the door.", "I've forgotten to lock the door.", "I've forgotten to close the door."], "forget + [to]: I didn't do it.")
] });
P({ id: "to-text", lesson: "to-inf", type: "text", belt: 2, title: "A new year, new plans", instr: "Read the whole text first, then complete each gap with to + the infinitive of the verb in brackets.",
  parts: [
    ["", "This year I've decided {1} (change) a few things. First, I want {2} (learn) Spanish: I hope {3} (go) to Seville next summer. My cousin has offered {4} (teach) me the basics, and I've promised {5} (practise) every day."],
    ["", "I'd also like {6} (save) some money, because I can't afford {7} (buy) a new bike right now. My parents have agreed {8} (help) me if I manage {9} (save) half. I've already started, and I plan {10} (keep) going!"]
  ],
  gaps: [
    [["to change"], "decide + [to]."], [["to learn"], "want + [to]."], [["to go"], "hope + [to]."], [["to teach"], "offer + [to]."], [["to practise", "to practice"], "promise + [to]."],
    [["to save"], "would like + [to]."], [["to buy"], "afford + [to]."], [["to help"], "agree + [to]."], [["to save"], "manage + [to]."], [["to keep"], "plan + [to]."]
  ] });

/* ---------- verb + object + infinitive; make and let ---------- */
P({ id: "review-text", lesson: "object-inf", type: "text", belt: 3, title: "A year in Dublin", instr: "Read the whole text first, then complete each gap with to + infinitive or the base form of the verb in brackets.",
  parts: [
    ["", "Last year I spent a year at a school in Dublin. At first my parents didn't want me {1} (go) so far away, but in the end they let me {2} (try). My teacher advised me {3} (choose) a host family, and she helped me {4} (find) a really good one."],
    ["", "My host family was great: they encouraged me {5} (talk) as much as possible, and they never made me {6} (feel) stupid when I made mistakes. They even taught me {7} (cook) Irish stew! When I left, they asked me {8} (come) back next summer, and my parents have said they'll let me {9} (go)."]
  ],
  gaps: [
    [["to go"], "want + object + [to]."], [["try"], "let + object + base form."], [["to choose"], "advise + object + [to]."],
    [["find", "to find"], "help + object + base form or to."], [["to talk"], "encourage + object + [to]."], [["feel"], "make + object + base form."],
    [["to cook", "how to cook"], "teach + object + [to]."], [["to come"], "ask + object + [to]."], [["go"], "let + object + base form."]
  ] });
P({ id: "obj-order", lesson: "object-inf", type: "order", belt: 3, items: [
  ["want / I / you / to / come", ["I want you to come."], "want + object + [to]."],
  ["made / she / me / laugh", ["She made me laugh."], "make + object + base form."],
  ["let / us / didn't / they / go", ["They didn't let us go."], "let + object + base form."],
  ["asked / him / I / to / wait", ["I asked him to wait."], "ask + object + [to]."],
  ["told / us / the / teacher / to / sit / down", ["The teacher told us to sit down."], "tell + object + [to]."],
  ["would / you / me / like / to / help", ["Would you like me to help?"], "would like + object + [to]."],
  ["help / me / can / you / carry / this", ["Can you help me carry this?", "You can help me carry this."], "help + object + base form."],
  ["reminded / me / she / to / call / Mum", ["She reminded me to call Mum."], "remind + object + [to]."],
  ["parents / my / let / me / stay / out / late / don't", ["My parents don't let me stay out late."], "let + object + base form."],
  ["expect / you / I / to / be / on / time", ["I expect you to be on time."], "expect + object + [to]."]
] });

/* ---------- remember, forget, stop, try, regret, go on ---------- */
P({ id: "mc-match", lesson: "meaning-change", type: "halves", belt: 4, instr: "Match each sentence with its meaning.",
  left: ["I remember locking the door.", "I remembered to lock the door.", "He stopped smoking.", "He stopped to smoke.", "Try opening the window.", "I tried to open the window.", "I regret telling her.", "I regret to tell you that…", "She went on talking.", "She went on to talk about…"],
  right: ["I have a memory of doing it.", "He paused what he was doing in order to smoke.", "It was difficult; maybe I didn't succeed.", "I didn't forget to do it.", "I'm sorry I did it.", "He doesn't smoke any more.", "She continued.", "It's an experiment: see if it helps.", "I'm sorry, but I have to give you bad news.", "She changed to a new topic."],
  answers: ["a", "d", "f", "b", "h", "c", "e", "i", "g", "j"],
  why: ["remember + -ing: a memory of the past.", "remember + to: not forgetting a task.", "stop + -ing: end an activity.", "stop + to: stop in order to do something else.", "try + -ing: an experiment.", "try + to: make an effort.", "regret + -ing: sorry about the past.", "regret + to: formal, giving bad news.", "go on + -ing: continue the same thing.", "go on + to: move to something new."] });
P({ id: "mc-errors", lesson: "meaning-change", type: "correct", belt: 4, items: [
  ["Don't forget buying milk on your way home.", ["Don't forget to buy milk on your way home."], "A task: forget + [to]."],
  ["I'll never forget to see the sea for the first time.", ["I'll never forget seeing the sea for the first time.", "I will never forget seeing the sea for the first time."], "A memory: forget + [-ing]."],
  ["He stopped to smoke ten years ago, and he feels great.", ["He stopped smoking ten years ago, and he feels great."], "He doesn't smoke any more: stop + [-ing]."],
  ["Did you remember calling the dentist? – Oh no, I forgot!", ["Did you remember to call the dentist? – Oh no, I forgot!"], "A task: remember + [to]."],
  ["If your phone is slow, try to restart it.", ["If your phone is slow, try restarting it."], "An experiment: try + [-ing]."],
  ["I regret to leave school so early – I wish I'd studied more.", ["I regret leaving school so early – I wish I'd studied more."], "Sorry about the past: regret + [-ing]."],
  ["We stopped having a coffee on the motorway.", ["We stopped to have a coffee on the motorway."], "In order to: stop + [to]."],
  ["After the history, the teacher went on explaining the geography.", ["After the history, the teacher went on to explain the geography."], "A new topic: go on + [to]."]
] });
P({ id: "mc-translate", lesson: "meaning-change", type: "translate", belt: 4, items: [
  T("Ricordati di chiamarmi.", "", ["Remember to call me.", "Remember to phone me.", "Don't forget to call me."], "A task: remember + [to]."),
  T("Mi ricordo di averlo incontrato.", "", ["I remember meeting him.", "I remember having met him."], "A memory: remember + [-ing]."),
  T("Ha smesso di piovere.", "", ["It has stopped raining.", "It's stopped raining.", "It stopped raining."], "End an activity: stop + [-ing]."),
  T("Ci siamo fermati a mangiare.", "", ["We stopped to eat.", "We stopped to have something to eat.", "We stopped for something to eat."], "In order to: stop + [to]."),
  T("Prova a spegnerlo e riaccenderlo.", "", ["Try turning it off and on again.", "Try switching it off and on again.", "Try turning it off and back on."], "An experiment: try + [-ing]."),
  T("Ho cercato di aprire la porta, ma era chiusa a chiave.", "", ["I tried to open the door, but it was locked.", "I tried to open the door but it was locked."], "An effort: try + [to]."),
  T("Mi pento di non aver studiato.", "", ["I regret not studying.", "I regret not having studied."], "Sorry about the past: regret + [-ing]."),
  T("Non dimenticherò mai di aver visto quel concerto.", "", ["I'll never forget seeing that concert.", "I will never forget seeing that concert.", "I'll never forget going to that concert."], "A memory: forget + [-ing]."),
  T("Ha continuato a lavorare fino a tardi.", "lei", ["She went on working until late.", "She kept working until late.", "She carried on working until late.", "She continued working until late.", "She continued to work until late."], "Continue the same thing: go on + [-ing]."),
  T("Mi sono dimenticato di dirglielo.", "", ["I forgot to tell him.", "I forgot to tell her.", "I've forgotten to tell him.", "I've forgotten to tell her."], "A task not done: forget + [to].")
] });

/* ---------- prepositions and adjectives + -ing or to ---------- */
P({ id: "prep-translate", lesson: "prep-ing", type: "translate", belt: 3, items: [
  T("Non vedo l'ora di vederti.", "", ["I'm looking forward to seeing you.", "I am looking forward to seeing you.", "I look forward to seeing you."], "look forward to + [-ing]: to is a preposition."),
  T("Sono bravo a cucinare.", "", ["I'm good at cooking.", "I am good at cooking."], "good at + [-ing]."),
  T("È interessata a studiare all'estero.", "", ["She's interested in studying abroad.", "She is interested in studying abroad."], "interested in + [-ing]."),
  T("Prima di uscire, spegni la luce.", "", ["Before going out, turn off the light.", "Before you go out, turn off the light.", "Before leaving, turn off the light.", "Before you leave, switch off the light."], "After a preposition: before + [-ing]."),
  T("Grazie per avermi aiutato.", "", ["Thank you for helping me.", "Thanks for helping me."], "for + [-ing]."),
  T("Sono contento di vederti.", "", ["I'm happy to see you.", "I am happy to see you.", "I'm glad to see you.", "I'm pleased to see you."], "Adjective of feeling + [to]."),
  T("Ho paura di volare.", "", ["I'm afraid of flying.", "I'm scared of flying.", "I am afraid of flying."], "afraid of + [-ing]."),
  T("È uscito senza salutare.", "lui", ["He left without saying goodbye.", "He went out without saying goodbye."], "without + [-ing]."),
  T("È facile da usare.", "", ["It's easy to use.", "It is easy to use."], "Adjective + [to]: easy to use."),
  T("Sono abituato a lavorare la sera.", "", ["I'm used to working in the evening.", "I am used to working in the evening.", "I'm used to working in the evenings."], "be used to + [-ing].")
] });
P({ id: "prep-text", lesson: "prep-ing", type: "text", belt: 3, title: "An email to a pen friend", instr: "Read the whole email first, then complete each gap with the -ing form or to + infinitive of the verb in brackets.",
  parts: [
    ["", "Hi Sam, thanks for {1} (write) back so quickly! I'm really looking forward to {2} (meet) you in July. My mum is a bit worried about {3} (let) me travel alone, but I'm sure it'll be fine."],
    ["", "I'm not very good at {4} (speak) English yet, so please be patient! I'm interested in {5} (visit) the museums in London, and I'd be happy {6} (go) to a football match too. Before {7} (book) my ticket, can you tell me which airport is easier {8} (reach) from your house? I'm so excited about {9} (see) everything!"]
  ],
  gaps: [
    [["writing"], "for + [-ing]."], [["meeting"], "look forward to + [-ing]."], [["letting"], "worried about + [-ing]."], [["speaking"], "good at + [-ing]."],
    [["visiting"], "interested in + [-ing]."], [["to go"], "Adjective of feeling + [to]: happy to go."], [["booking"], "before + [-ing]."],
    [["to reach"], "easy + [to]: easier to reach."], [["seeing"], "excited about + [-ing]."]
  ] });

/* ---------- used to, be used to, get used to ---------- */
P({ id: "ut-errors", lesson: "used-to", type: "correct", belt: 3, items: [
  ["I use to play football when I was young.", ["I used to play football when I was young."], "Past habit: [used to]."],
  ["Did you used to live here?", ["Did you use to live here?"], "After did: [use to] (no d)."],
  ["I'm used to get up early.", ["I'm used to getting up early.", "I am used to getting up early."], "be used to + [-ing]."],
  ["She didn't used to like coffee.", ["She didn't use to like coffee."], "After didn't: [use to]."],
  ["I can't get used to drive on the left.", ["I can't get used to driving on the left.", "I cannot get used to driving on the left."], "get used to + [-ing]."],
  ["We are used to live in a big city.", ["We are used to living in a big city.", "We're used to living in a big city."], "be used to + [-ing]."],
  ["He used to working at night.", ["He used to work at night.", "He was used to working at night.", "He is used to working at night."], "Past habit: used to + base form; or be used to + -ing."],
  ["I usually used to go swimming on Sundays.", ["I used to go swimming on Sundays.", "I usually went swimming on Sundays."], "used to already means a habit: no usually."],
  ["Do you used to the noise now?", ["Are you used to the noise now?", "Have you got used to the noise now?"], "[be used to] + noun: Are you used to …?"],
  ["My grandad used to telling us stories.", ["My grandad used to tell us stories."], "used to + base form: [tell]."]
] });
P({ id: "ut-translate", lesson: "used-to", type: "translate", belt: 3, items: [
  T("Da piccolo giocavo a calcio.", "", ["I used to play football when I was little.", "I used to play football when I was a child.", "I used to play football when I was young.", "When I was little I used to play football."], "Past habit: [used to] + base form."),
  T("Sono abituata a lavorare tanto.", "", ["I'm used to working hard.", "I am used to working hard.", "I'm used to working a lot."], "be used to + [-ing]."),
  T("Mi sto abituando al freddo.", "", ["I'm getting used to the cold.", "I am getting used to the cold."], "get used to + noun."),
  T("Prima non mi piaceva il pesce.", "", ["I didn't use to like fish.", "I never used to like fish."], "Negative: [didn't use to]."),
  T("Abitavi qui?", "una volta", ["Did you use to live here?"], "Question: [Did you use to] …?"),
  T("Non riesco ad abituarmi a questo orario.", "", ["I can't get used to this timetable.", "I can't get used to these hours.", "I can't get used to this schedule."], "get used to + noun."),
  T("Mio nonno fumava molto.", "una volta", ["My grandfather used to smoke a lot.", "My grandad used to smoke a lot.", "My grandpa used to smoke a lot."], "[used to smoke]."),
  T("Non sono abituato a guidare a sinistra.", "", ["I'm not used to driving on the left.", "I am not used to driving on the left."], "be used to + [-ing]."),
  T("Ti abituerai presto.", "", ["You'll soon get used to it.", "You will soon get used to it.", "You'll get used to it soon."], "Future: [will get used to] it."),
  T("C'era un cinema qui.", "una volta", ["There used to be a cinema here."], "[There used to be].")
] });
P({ id: "ut-sort", lesson: "used-to", type: "sort", belt: 3, instr: "What does each sentence mean?", cats: ["a past habit or state (used to)", "it's normal for me (be used to)", "it's becoming normal (get used to)"], items: [
  ["I used to live in Rome.", 0, "[used to] + base form: a past state."], ["I'm used to the noise.", 1, "[be used to] + noun: it's normal for me."],
  ["I'm getting used to the new school.", 2, "[get used to]: it's becoming normal."], ["She used to cycle to work.", 0, "A past habit: [used to]."],
  ["We're used to getting up early.", 1, "[be used to] + -ing: it's normal for us."], ["He'll soon get used to driving on the left.", 2, "[get used to]: the change is happening."],
  ["There used to be a park here.", 0, "A past state: [There used to be]."], ["Are you used to spicy food?", 1, "[be used to] + noun."],
  ["It took me months to get used to the cold.", 2, "[get used to]: the process of becoming used to it."], ["I didn't use to like coffee.", 0, "A past state, negative: [didn't use to]."]
] });

/* ---------- it's no use, it's worth, can't help + -ing ---------- */
P({ id: "ie-errors", lesson: "ing-expressions", type: "correct", belt: 4, items: [
  ["It's no use to complain.", ["It's no use complaining.", "It is no use complaining."], "It's no use + [-ing]."],
  ["This film is worth to see.", ["This film is worth seeing."], "worth + [-ing]."],
  ["I can't help to laugh.", ["I can't help laughing.", "I cannot help laughing."], "can't help + [-ing]."],
  ["There's no point to wait.", ["There's no point waiting.", "There's no point in waiting.", "There is no point in waiting."], "There's no point (in) + [-ing]."],
  ["I spend hours to play video games.", ["I spend hours playing video games."], "spend time + [-ing]."],
  ["It's not worth worry about.", ["It's not worth worrying about.", "It isn't worth worrying about."], "worth + [-ing]."],
  ["I have difficulty to understand him.", ["I have difficulty understanding him.", "I have difficulty in understanding him."], "have difficulty + [-ing]."],
  ["She's busy to prepare dinner.", ["She's busy preparing dinner.", "She is busy preparing dinner."], "busy + [-ing]."],
  ["I couldn't help cry at the end of the film.", ["I couldn't help crying at the end of the film."], "can't / couldn't help + [-ing]."],
  ["We had fun to swim in the lake.", ["We had fun swimming in the lake."], "have fun + [-ing]."]
] });
P({ id: "ie-translate", lesson: "ing-expressions", type: "translate", belt: 4, items: [
  T("È inutile piangere.", "", ["It's no use crying.", "It is no use crying.", "There's no point crying.", "There's no point in crying."], "It's no use + [-ing]."),
  T("Vale la pena visitare Venezia.", "", ["Venice is worth visiting.", "It's worth visiting Venice.", "It is worth visiting Venice."], "worth + [-ing]."),
  T("Non ho potuto fare a meno di ridere.", "", ["I couldn't help laughing.", "I could not help laughing."], "can't help + [-ing]."),
  T("Passo ore a leggere.", "", ["I spend hours reading."], "spend time + [-ing]."),
  T("Non vale la pena preoccuparsi.", "", ["It's not worth worrying.", "It isn't worth worrying.", "It's not worth worrying about.", "There's no point worrying.", "There's no point in worrying."], "worth + [-ing]."),
  T("Ho difficoltà a dormire.", "", ["I have difficulty sleeping.", "I have trouble sleeping.", "I have difficulty in sleeping.", "I have problems sleeping."], "have difficulty / trouble + [-ing]."),
  T("Era occupata a studiare.", "", ["She was busy studying."], "busy + [-ing]."),
  T("Non ha senso aspettare.", "", ["There's no point waiting.", "There's no point in waiting.", "There is no point in waiting.", "It's no use waiting."], "There's no point (in) + [-ing]."),
  T("Ci siamo divertiti a ballare.", "", ["We had fun dancing.", "We had a good time dancing.", "We enjoyed dancing."], "have fun + [-ing]."),
  T("Ho perso tempo a cercare le chiavi.", "", ["I wasted time looking for my keys.", "I wasted time looking for the keys."], "waste time + [-ing].")
] });

/* ---------- verbs of perception ---------- */
P({ id: "vp2-text", lesson: "perception", type: "text", belt: 4, title: "The night of the noises", instr: "Read the whole text first, then complete each gap with the base form or the -ing form of the verb in brackets. Sometimes both are possible.",
  parts: [
    ["", "Last night I was alone at home. At about midnight I heard something {1} (move) in the kitchen. I went downstairs and saw a shadow {2} (run) across the room, then I heard the back door {3} (close) with a bang. I could feel my heart {4} (beat) very fast."],
    ["", "I watched the garden for a while, and I noticed a light {5} (go) on in the house next door. Then I heard my neighbour {6} (shout) at somebody. This morning I found the cat {7} (sleep) on the kitchen table, next to an empty packet of biscuits – and I saw the neighbour's dog {8} (dig) a hole in our garden!"]
  ],
  gaps: [
    [["moving"], "An action in progress: heard something [moving]."], [["run", "running"], "The complete action ([run]) or the action in progress (running)."],
    [["close"], "A short, complete action: heard the door [close]."], [["beating"], "Something going on: feel my heart [beating]."],
    [["go"], "A short, complete action: noticed a light [go] on."], [["shouting", "shout"], "An action in progress: heard my neighbour [shouting]."],
    [["sleeping"], "find + object + [-ing]."], [["digging"], "In progress when I saw it: saw the dog [digging]."]
  ] });
P({ id: "pc-translate", lesson: "perception", type: "translate", belt: 4, items: [
  T("L'ho sentito entrare.", "lui", ["I heard him come in.", "I heard him coming in.", "I heard him enter."], "hear + object + base form (or -ing)."),
  T("Ti ho visto attraversare la strada.", "", ["I saw you cross the road.", "I saw you crossing the road."], "see + object + base form: the whole action."),
  T("La sentivo cantare in bagno.", "", ["I could hear her singing in the bathroom.", "I heard her singing in the bathroom.", "I could hear her sing in the bathroom."], "Something in progress: hear + object + [-ing]."),
  T("Abbiamo guardato i bambini giocare.", "", ["We watched the children play.", "We watched the children playing.", "We watched the kids play.", "We watched the kids playing."], "watch + object + base form / -ing."),
  T("Ho sentito qualcuno chiamare il mio nome.", "", ["I heard someone call my name.", "I heard somebody call my name.", "I heard someone calling my name.", "I heard somebody calling my name."], "hear + object + base form."),
  T("Sentivo la terra tremare.", "", ["I could feel the ground shaking.", "I felt the ground shaking.", "I felt the ground shake.", "I could feel the earth shaking."], "feel + object + [-ing]."),
  T("L'ho visto cadere.", "", ["I saw him fall.", "I saw it fall."], "A short, complete action: see + object + [fall]."),
  T("Ho notato un uomo che ci seguiva.", "", ["I noticed a man following us."], "In progress: notice + object + [-ing]."),
  T("Senti qualcosa bruciare?", "odore", ["Can you smell something burning?", "Do you smell something burning?"], "smell + object + [-ing]."),
  T("L'abbiamo sentita arrivare.", "", ["We heard her arrive.", "We heard her arriving."], "hear + object + base form.")
] });
