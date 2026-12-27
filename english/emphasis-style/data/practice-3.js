/* Emphasis and Style — practice batteries (3): more exercise types for each topic.
   Every battery practises one topic only. "A letter of complaint" keeps its title and now practises negative
   inversion; its other gaps and the items of the mixed check are in the battery of their own topic.
   Formats: see english/basics/data/practice-1.js. */

/* ---------- negative inversion ---------- */
P({ id: "fs-text", lesson: "negative-inversion", type: "text", belt: 6, title: "A letter of complaint", instr: "Read the whole letter first, then complete each gap with one word.",
  parts: [
    ["", "Dear Sir or Madam,"],
    ["", "I am writing to complain about the service I received at your hotel last weekend. Not {1} was my room not ready when I arrived, but it had not been cleaned. No sooner {2} I unpacked than the air conditioning stopped working. At no time {3} anyone offer an apology."],
    ["", "Never {4} I been treated so rudely by hotel staff. Only when I threatened to post a review {5} the receptionist agree to help me. Under no {6} will I stay at your hotel again, and little {7} I expect, when I booked, that a four-star hotel could be so badly run."],
    ["", "Yours faithfully,"],
    ["", "Anna Rossi"]
  ],
  gaps: [
    [["only"], "[Not only was] … but."], [["had"], "[No sooner had I unpacked] … than."], [["did"], "[At no time did anyone] offer."], [["have"], "[Never have I been] treated …"],
    [["did"], "[Only when …, did the receptionist agree]: the inversion is in the main clause."], [["circumstances"], "Fixed phrase: [Under no circumstances] will I …"], [["did"], "[Little did I expect]."]
  ] });
P({ id: "ni-translate", lesson: "negative-inversion", type: "translate", belt: 6, instr: "Translate into English. Start each sentence with the words given in brackets.", items: [
  T("Non ho mai visto niente di simile.", "Never …", ["Never have I seen anything like it.", "Never have I seen anything like this.", "Never have I seen anything like that."], "[Never have I seen]."),
  T("Non solo è in ritardo, ma ha anche dimenticato i libri.", "Not only …", ["Not only is he late, but he has also forgotten his books.", "Not only is he late, but he's also forgotten his books.", "Not only is she late, but she has also forgotten her books.", "Not only is she late, but she's also forgotten her books."], "[Not only is he] …, but …"),
  T("Non sapeva affatto cosa l'aspettava.", "Little …", ["Little did she know what was waiting for her.", "Little did she know what awaited her.", "Little did he know what was waiting for him.", "Little did he know what awaited him."], "[Little did she know]."),
  T("Appena arrivati, ha cominciato a piovere.", "No sooner …", ["No sooner had we arrived than it started to rain.", "No sooner had we arrived than it began to rain.", "No sooner had we arrived than it started raining."], "[No sooner had we arrived than] …"),
  T("In nessun caso dovete aprire questa porta.", "Under no circumstances …", ["Under no circumstances must you open this door.", "Under no circumstances should you open this door."], "[Under no circumstances must you]."),
  T("Raramente si vede un tramonto così bello.", "Rarely …", ["Rarely do you see such a beautiful sunset.", "Rarely does one see such a beautiful sunset.", "Rarely do you see a sunset so beautiful."], "[Rarely do you see]."),
  T("Solo allora ho capito il mio errore.", "Only then …", ["Only then did I understand my mistake.", "Only then did I realise my mistake.", "Only then did I realize my mistake."], "[Only then did I] …"),
  T("Non avevo mai lavorato così tanto.", "Never before …", ["Never before had I worked so hard.", "Never before had I worked so much."], "[Never before had I worked].")
] });
P({ id: "ni-gap", lesson: "negative-inversion", type: "gap", belt: 6, instr: "Complete each sentence with the auxiliary and the subject in the correct order.", items: [
  ["Never ___ (I / see) such a beautiful place.", [["have I seen"]], "[Never have I seen]."],
  ["Not only ___ (she / speak) five languages, but she also plays the cello.", [["does she speak"]], "Present simple: [does she speak]."],
  ["Hardly ___ (we / sit) down when the phone rang.", [["had we sat"]], "[Hardly had we sat] … when."],
  ["Little ___ (he / realise) how dangerous it was.", [["did he realise", "did he realize"]], "[Little did he realise]."],
  ["At no time ___ (the passengers / be) in danger.", [["were the passengers"]], "be: [were the passengers]."],
  ["Seldom ___ (I / eat) such delicious food.", [["have I eaten"]], "[Seldom have I eaten]."],
  ["Under no circumstances ___ (you / should / leave) the building.", [["should you leave"]], "Modal: [should you leave]."],
  ["Not until I got home ___ (I / notice) the mistake.", [["did I notice"]], "[Not until …, did I notice]."]
] });

/* ---------- inversion after only, so, such and place ---------- */
P({ id: "oi-gap", lesson: "other-inversion", type: "gap", belt: 6, instr: "Complete each sentence with the words in brackets in the correct order and form.", items: [
  ["Only by working hard ___ (you / will / succeed).", [["will you succeed"]], "[Only by …, will you succeed]."],
  ["So tired ___ (I / be) that I fell asleep on the sofa.", [["was I"]], "[So + adjective + be + subject]."],
  ["Such ___ (be) his anger that nobody dared to speak.", [["was"]], "[Such was his anger] that …"],
  ["Only later ___ (she / understand) what had happened.", [["did she understand"]], "[Only later did she understand]."],
  ["Down the hill ___ (run) the children.", [["ran"]], "Place + verb + noun subject: [ran the children]."],
  ["Here ___ (come) the bus!", [["comes"]], "[Here comes the bus]."],
  ["Only if you agree ___ (we / can / start).", [["can we start"]], "[Only if …, can we start]."],
  ["So loud ___ (be) the music that we couldn't talk.", [["was"]], "[So loud was the music]."]
] });
P({ id: "oi-errors", lesson: "other-inversion", type: "correct", belt: 6, items: [
  ["Only by practising you will improve.", ["Only by practising will you improve."], "After Only by: [will you improve]."],
  ["So tired I was that I fell asleep.", ["So tired was I that I fell asleep.", "I was so tired that I fell asleep."], "[So tired was I]."],
  ["Here the bus comes!", ["Here comes the bus!"], "Noun subject: [Here comes the bus]."],
  ["Here comes it!", ["Here it comes!"], "Pronoun subject: no inversion, [Here it comes]."],
  ["Such his talent was that everyone admired him.", ["Such was his talent that everyone admired him."], "[Such was his talent]."],
  ["Only then I understood.", ["Only then did I understand."], "[Only then did I understand]."],
  ["On the hill a castle stood.", ["On the hill stood a castle."], "Place expression: [stood a castle]."],
  ["Only when she left I realised.", ["Only when she left did I realise.", "Only when she left did I realize."], "Inversion in the main clause: [did I realise]."]
] });
P({ id: "oi-translate", lesson: "other-inversion", type: "translate", belt: 6, instr: "Translate into English. Start each sentence with the words given in brackets.", items: [
  T("Solo studiando passerai l'esame.", "Only by …", ["Only by studying will you pass the exam.", "Only by studying will you pass."], "[Only by studying will you pass]."),
  T("Era così bella che tutti la guardavano.", "So …", ["So beautiful was she that everyone looked at her.", "So beautiful was she that everybody looked at her."], "[So beautiful was she] that …"),
  T("Ecco che arriva l'autobus!", "Here …", ["Here comes the bus!"], "[Here comes the bus]."),
  T("Tale era la sua paura che non riusciva a parlare.", "Such …", ["Such was her fear that she couldn't speak.", "Such was his fear that he couldn't speak.", "Such was her fear that she could not speak."], "[Such was her fear]."),
  T("Solo più tardi ho capito.", "Only later …", ["Only later did I understand.", "Only later did I realise.", "Only later did I realize."], "[Only later did I understand]."),
  T("Sulla collina c'era un vecchio castello.", "On the hill …", ["On the hill stood an old castle.", "On the hill there was an old castle."], "[On the hill stood an old castle]."),
  T("Se dovesse aver bisogno di aiuto, mi chiami.", "Should …", ["Should you need any help, call me.", "Should you need help, call me.", "Should you need any help, please call me."], "Formal conditional: [Should you need] = If you need."),
  T("Solo se ti scusi ti perdonerà.", "Only if …", ["Only if you apologise will she forgive you.", "Only if you apologise will he forgive you.", "Only if you apologize will she forgive you."], "[Only if …, will she forgive you].")
] });

/* ---------- cleft sentences ---------- */
P({ id: "cl-gap", lesson: "cleft", type: "gap", belt: 5, instr: "Complete each cleft sentence with one or two words.", items: [
  ["___ I found most unacceptable was the attitude of the staff.", [["What"]], "wh-cleft: [What] I found …"],
  ["It was only when I threatened to post a review ___ the receptionist agreed to help me.", [["that"]], "it-cleft: [It was only when … that]."],
  ["It was Marco ___ broke the window, not me!", [["who", "that"]], "it-cleft, a person: [who / that]."],
  ["___ I need is a long holiday.", [["What", "All"]], "[What I need is] …"],
  ["What she did ___ to call the police.", [["was"]], "[What she did was (to) call] …"],
  ["It ___ in Paris that they first met.", [["was"]], "[It was in Paris that] …"],
  ["The reason ___ I came is to apologise.", [["why"]], "[The reason why] …"],
  ["All I want ___ some peace and quiet.", [["is"]], "[All I want is] …"]
] });
P({ id: "cl-translate", lesson: "cleft", type: "translate", belt: 5, items: [
  T("È stato Marco a rompere il vaso.", "", ["It was Marco who broke the vase.", "It was Marco that broke the vase."], "it-cleft: [It was Marco who]."),
  T("Quello di cui ho bisogno è dormire.", "", ["What I need is sleep.", "What I need is to sleep.", "What I need is some sleep."], "wh-cleft: [What I need is]."),
  T("È a Roma che si sono conosciuti.", "", ["It was in Rome that they met.", "It was in Rome that they first met."], "[It was in Rome that]."),
  T("Quello che mi ha sorpreso è stata la sua reazione.", "", ["What surprised me was his reaction.", "What surprised me was her reaction."], "[What surprised me was]."),
  T("Tutto quello che voglio è un po' di pace.", "", ["All I want is a bit of peace.", "All I want is some peace.", "All I want is a little peace.", "All I want is some peace and quiet."], "[All I want is]."),
  T("Ciò che ha fatto è stato chiamare la polizia.", "lei", ["What she did was call the police.", "What she did was to call the police."], "[What she did was (to) call]."),
  T("Non è il prezzo che mi preoccupa, è la qualità.", "", ["It isn't the price that worries me, it's the quality.", "It's not the price that worries me, it's the quality.", "It is not the price that worries me, it is the quality."], "[It isn't … that …]."),
  T("Il motivo per cui ti ho chiamato è semplice.", "", ["The reason why I called you is simple.", "The reason I called you is simple.", "The reason why I phoned you is simple."], "[The reason (why) I called].")
] });
P({ id: "cl-order", lesson: "cleft", type: "order", belt: 5, items: [
  ["need / what / I / is / a / holiday", ["What I need is a holiday."], "[What I need is] …"],
  ["was / it / Anna / who / called", ["It was Anna who called.", "Was it Anna who called?"], "[It was Anna who] …"],
  ["is / all / want / I / sleep", ["All I want is sleep."], "[All I want is] …"],
  ["that / it / in / was / 2010 / we / met", ["It was in 2010 that we met.", "Was it in 2010 that we met?"], "[It was in 2010 that] …"],
  ["what / happened / was / that / the / car / broke / down", ["What happened was that the car broke down."], "[What happened was that] …"],
  ["the / thing / annoys / me / that / his / is / attitude", ["The thing that annoys me is his attitude."], "[The thing that annoys me is] …"],
  ["did / what / he / was / leave / early", ["What he did was leave early."], "[What he did was] + base form."],
  ["it's / the / food / that / I / miss / most", ["It's the food that I miss most."], "[It's the food that] …"]
] });

/* ---------- other ways to add emphasis ---------- */
P({ id: "em-mc", lesson: "emphasis", type: "mc", belt: 5, items: [
  ["I ___ tell you! You weren't listening.", ["did", "do", "was"], 0, "Emphatic past: [did tell]."],
  ["She ___ look tired today.", ["does", "do", "is"], 0, "Emphatic present: [does look]."],
  ["I have no idea ___.", ["whatsoever", "at all of it", "even"], 0, "[whatsoever] after no + noun."],
  ["It was ___ boring film that I left early.", ["such a", "so a", "so"], 0, "[such a] + adjective + noun."],
  ["What ___ did you do that for?", ["on earth", "in earth", "the earth"], 0, "[What on earth] …?"],
  ["___ do come in!", ["Please", "Very", "Much"], 0, "Polite emphasis: [Please do] come in."],
  ["I didn't like it ___ all.", ["at", "in", "for"], 0, "[not … at all]."],
  ["That was the ___ best day of my life.", ["very", "much", "so"], 0, "[the very best]."]
] });
P({ id: "em-errors", lesson: "emphasis", type: "correct", belt: 5, items: [
  ["I did told you!", ["I did tell you!"], "[did] + base form."],
  ["She does looks happy.", ["She does look happy."], "[does] + base form."],
  ["I have no money what so ever.", ["I have no money whatsoever."], "One word: [whatsoever]."],
  ["What in earth are you doing?", ["What on earth are you doing?"], "[What on earth] …?"],
  ["It was so a lovely day.", ["It was such a lovely day."], "[such a] + adjective + noun."],
  ["I don't like it at the all.", ["I don't like it at all.", "I do not like it at all."], "[at all]."],
  ["He very much did work hard.", ["He did work very hard.", "He really did work hard."], "[did work] very hard."],
  ["Why ever you did that?", ["Why ever did you do that?", "Why on earth did you do that?"], "Question order: [Why ever did you do that]?"]
] });
P({ id: "em-translate", lesson: "emphasis", type: "translate", belt: 5, items: [
  T("Te l'avevo detto, invece!", "", ["I did tell you!", "I did tell you, though!"], "Emphatic past: [I did tell you]."),
  T("Che diavolo stai facendo?", "", ["What on earth are you doing?", "What the hell are you doing?", "What ever are you doing?"], "[What on earth] …?"),
  T("Non ho la minima idea.", "", ["I have no idea whatsoever.", "I've got no idea whatsoever.", "I have absolutely no idea.", "I haven't got the slightest idea.", "I don't have the slightest idea."], "[no idea whatsoever]."),
  T("Mi piace davvero questo posto.", "", ["I do like this place.", "I really like this place.", "I really do like this place."], "Emphatic present: [I do like]."),
  T("Prego, si sieda!", "", ["Do sit down!", "Please do sit down!", "Please sit down!"], "Polite emphasis: [Do sit down]."),
  T("È stato il giorno più bello in assoluto.", "", ["It was the very best day.", "It was the best day ever.", "It was by far the best day."], "[the very best]."),
  T("Non mi è piaciuto per niente.", "", ["I didn't like it at all.", "I did not like it at all."], "[not … at all]."),
  T("Ho fatto davvero del mio meglio.", "", ["I did do my best.", "I really did do my best.", "I really did my best."], "Emphatic past: [I did do] my best.")
] });

/* ---------- participle clauses ---------- */
P({ id: "pa-gap", lesson: "participle-clauses", type: "gap", belt: 5, instr: "Complete each sentence with a participle clause: -ing, having + past participle, or the past participle. Use the verb in brackets.", items: [
  ["___ (tell) that the manager was unavailable, I asked to speak to someone else.", [["Having been told", "Being told"]], "Passive meaning, before the main action: [Having been told]."],
  ["___ (finish) her homework, she went out with her friends.", [["Having finished"]], "First this, then that: [Having finished]."],
  ["___ (not / know) what to say, he kept quiet.", [["Not knowing"]], "Reason: [Not knowing]."],
  ["___ (write) in 1850, the novel is still popular today.", [["Written"]], "Passive: [Written]."],
  ["___ (walk) home, I met an old friend.", [["Walking"]], "At the same time: [Walking]."],
  ["___ (lose) his keys, he couldn't get into the house.", [["Having lost"]], "Before the main action: [Having lost]."],
  ["___ (build) in the 12th century, the church needs repairs.", [["Built"]], "Passive: [Built]."],
  ["___ (feel) tired, I went to bed early.", [["Feeling"]], "Reason: [Feeling] tired."]
] });
P({ id: "pa-translate", lesson: "participle-clauses", type: "translate", belt: 5, items: [
  T("Dopo aver finito i compiti, è uscito.", "", ["Having finished his homework, he went out.", "After finishing his homework, he went out."], "[Having finished] …"),
  T("Non sapendo cosa fare, ho chiamato mia madre.", "", ["Not knowing what to do, I called my mother.", "Not knowing what to do, I called my mum.", "Not knowing what to do, I phoned my mum.", "Not knowing what to do, I phoned my mother."], "[Not knowing] …"),
  T("Scritto nel 1600, il libro è ancora attuale.", "", ["Written in 1600, the book is still relevant.", "Written in 1600, the book is still relevant today."], "Passive: [Written] …"),
  T("Sentendosi male, è tornata a casa.", "", ["Feeling ill, she went home.", "Feeling sick, she went home.", "Feeling unwell, she went home.", "Feeling ill, she went back home."], "[Feeling] ill."),
  T("Essendo stato avvertito, ha preso l'ombrello.", "lui", ["Having been warned, he took an umbrella.", "Having been warned, he took his umbrella."], "Passive, before: [Having been warned]."),
  T("Camminando per la strada, ho visto un incidente.", "", ["Walking down the street, I saw an accident.", "Walking along the street, I saw an accident."], "At the same time: [Walking] …"),
  T("Avendo perso il treno, abbiamo preso un taxi.", "", ["Having missed the train, we took a taxi.", "Having missed the train, we got a taxi."], "[Having missed] …"),
  T("Costruito in pietra, il ponte è molto resistente.", "", ["Built of stone, the bridge is very strong.", "Built in stone, the bridge is very strong.", "Made of stone, the bridge is very strong."], "Passive: [Built] …")
] });

/* ---------- ellipsis and substitution ---------- */
P({ id: "el-errors", lesson: "ellipsis", type: "correct", belt: 5, items: [
  ["Will it rain? – I hope no.", ["Will it rain? – I hope not."], "Negative: [I hope not]."],
  ["Are you coming? – I'd love.", ["Are you coming? – I'd love to.", "Are you coming? – I would love to."], "Keep the to: [I'd love to]."],
  ["I don't like this shirt. Can I see the blue?", ["I don't like this shirt. Can I see the blue one?"], "Substitution: [the blue one]."],
  ["Is she right? – I think yes.", ["Is she right? – I think so."], "[I think so]."],
  ["He said he would help, and he did it so.", ["He said he would help, and he did so.", "He said he would help, and he did."], "[did so] / did."],
  ["These shoes are nice, but I prefer the red one.", ["These shoes are nice, but I prefer the red ones."], "Plural: [ones]."],
  ["Do you want to come? – Yes, I want.", ["Do you want to come? – Yes, I want to.", "Do you want to come? – Yes, I do."], "[I want to] / I do."],
  ["I don't think so it's true.", ["I don't think it's true.", "I don't think so."], "Not so + clause: [I don't think it's true]."]
] });
P({ id: "el-match", lesson: "ellipsis", type: "halves", belt: 5, instr: "Match each question or sentence with the best short reply.",
  left: ["Is it going to rain?", "Would you like to come to the party?", "Which dress will you wear?", "Did you lock the door?", "Is the shop open on Sundays?", "Have you finished?", "You should apologise.", "Do you like these shoes?"],
  right: ["I'm afraid not – it closes at one on Saturday.", "Yes, I did.", "I'd love to!", "I hope not – I haven't got an umbrella.", "The green one, I think.", "I know. I will.", "Not yet – nearly.", "Not really – I prefer the black ones."],
  answers: ["d", "c", "e", "b", "a", "g", "f", "h"],
  why: ["[I hope not].", "[I'd love to]: keep the to.", "Substitution: [the green one].", "Short answer: [Yes, I did].", "[I'm afraid not].", "[Not yet].", "Ellipsis: [I will] (apologise).", "Plural substitution: [the black ones]."] });

/* ---------- the formal subjunctive ---------- */
P({ id: "sj-translate", lesson: "subjunctive", type: "translate", belt: 6, items: [
  T("Suggerisco che il rimborso venga fatto per intero.", "", ["I suggest that the refund be made in full.", "I suggest the refund be made in full."], "Subjunctive: [be made]."),
  T("Insisto che lui venga.", "", ["I insist that he come.", "I insist that he should come.", "I insist he come."], "Subjunctive: [he come] (no -s)."),
  T("È essenziale che ogni studente partecipi.", "", ["It is essential that every student take part.", "It's essential that every student take part.", "It is essential that every student participate.", "It is essential that every student should take part."], "Subjunctive: [take part] (no -s)."),
  T("Il medico ha raccomandato che si riposi.", "lei", ["The doctor recommended that she rest.", "The doctor recommended that she should rest.", "The doctor recommended she rest."], "Subjunctive: [she rest]."),
  T("Chiediamo che il personale riceva più formazione.", "", ["We request that the staff be given more training.", "We request that the staff receive more training.", "We ask that the staff be given more training."], "Subjunctive: [be given] / receive."),
  T("Viva la libertà!", "", ["Long live freedom!", "Long live liberty!"], "Fixed phrase: [Long live] …"),
  T("Sia come sia, dobbiamo continuare.", "", ["Be that as it may, we must continue.", "Be that as it may, we have to continue.", "Be that as it may, we must go on."], "Fixed phrase: [Be that as it may]."),
  T("È importante che non arrivi tardi.", "lui", ["It is important that he not be late.", "It's important that he not be late.", "It is important that he shouldn't be late.", "It is important that he should not be late."], "Negative subjunctive: [not be].")
] });
P({ id: "sj-rewrite", lesson: "subjunctive", type: "rewrite", belt: 6, instr: "Rewrite each sentence with the formal subjunctive. Start as shown.", items: [
  ["The staff should be given further training. (I suggest …)", ["I suggest that the staff be given further training.", "I suggest the staff be given further training."], "Subjunctive: [be given].", "I suggest"],
  ["The cost of the room should be refunded in full. (I request …)", ["I request that the cost of the room be refunded in full.", "I request the cost of the room be refunded in full."], "Subjunctive: [be refunded].", "I request"],
  ["He must attend every lesson. (It is essential …)", ["It is essential that he attend every lesson."], "Subjunctive: [he attend] (no -s).", "It is essential"],
  ["She should see a specialist. (The doctor recommended …)", ["The doctor recommended that she see a specialist.", "The doctor recommended she see a specialist."], "Subjunctive: [she see].", "The doctor recommended"],
  ["Everyone must be on time. (The manager insists …)", ["The manager insists that everyone be on time.", "The manager insists everyone be on time."], "Subjunctive: [be].", "The manager insists"],
  ["The meeting should be postponed. (They proposed …)", ["They proposed that the meeting be postponed.", "They proposed the meeting be postponed."], "Subjunctive: [be postponed].", "They proposed"],
  ["He shouldn't be told yet. (It is vital …)", ["It is vital that he not be told yet."], "Negative subjunctive: [not be told].", "It is vital"],
  ["Students should wear a uniform. (The school demands …)", ["The school demands that students wear a uniform.", "The school demands students wear a uniform."], "Subjunctive: [wear].", "The school demands"]
] });

/* ---------- nominalisation and formal register ---------- */
P({ id: "no-mc", lesson: "nominalisation", type: "mc", belt: 6, items: [
  ["Prices went up quickly. → There was a rapid ___ in prices.", ["increase", "increasing", "increased"], 0, "Noun: a rapid [increase]."],
  ["They decided to close the factory. → The ___ to close the factory was unpopular.", ["decision", "deciding", "decide"], 0, "Noun: the [decision]."],
  ["We failed to agree. → Our ___ to agree was disappointing.", ["failure", "failing", "fail"], 0, "Noun: our [failure]."],
  ["The company grew a lot. → The company experienced considerable ___.", ["growth", "growing", "grown"], 0, "Noun: [growth]."],
  ["He arrived late, which annoyed everyone. → His late ___ annoyed everyone.", ["arrival", "arriving", "arrive"], 0, "Noun: his late [arrival]."],
  ["People can't access the site. → ___ to the site is restricted.", ["Access", "Accessing", "Accessible"], 0, "Noun: [Access] to …"],
  ["They improved the service. → There has been an ___ in the service.", ["improvement", "improving", "improve"], 0, "Noun: an [improvement]."],
  ["The number of visitors fell. → There was a ___ in the number of visitors.", ["fall", "falling", "fell"], 0, "Noun: a [fall] in …"]
] });
P({ id: "no-errors", lesson: "nominalisation", type: "correct", belt: 6, items: [
  ["There was a big increasing in prices.", ["There was a big increase in prices.", "There was a large increase in prices."], "Noun: an [increase]."],
  ["The decide to close the school was criticised.", ["The decision to close the school was criticised.", "The decision to close the school was criticized."], "Noun: the [decision]."],
  ["His arrive was delayed.", ["His arrival was delayed."], "Noun: his [arrival]."],
  ["The develop of the town took twenty years.", ["The development of the town took twenty years."], "Noun: the [development]."],
  ["There has been a reduce in costs.", ["There has been a reduction in costs."], "Noun: a [reduction]."],
  ["The failing of the project surprised everyone.", ["The failure of the project surprised everyone."], "Noun: the [failure]."],
  ["We need an explain for this.", ["We need an explanation for this."], "Noun: an [explanation]."],
  ["The grow of the population is slowing down.", ["The growth of the population is slowing down."], "Noun: the [growth]."]
] });
