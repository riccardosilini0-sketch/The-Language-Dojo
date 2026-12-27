/* The Passive Voice — practice batteries (5): more exercise types for each topic.
   Every battery practises one topic only. The items of the former mixed batteries are in the battery of their own
   topic; the two texts (The story of chocolate, A museum robbery) belong to "The passive in every tense".
   Formats: see english/basics/data/practice-1.js. */
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- active and passive ---------- */
P({ id: "ap-sort", lesson: "active-passive", type: "sort", belt: 2, instr: "Is each sentence active or passive?", cats: ["active", "passive"], items: [
  ["The window was broken by the ball.", 1, "be + past participle: [passive]."], ["The ball broke the window.", 0, "The subject does the action: [active]."],
  ["English is spoken all over the world.", 1, "is + spoken: [passive]."], ["My uncle speaks five languages.", 0, "[active]."],
  ["The house is being painted.", 1, "is being + past participle: [passive]."], ["They are painting the house.", 0, "[active], present continuous."],
  ["Has the parcel arrived?", 0, "arrive has no object: [active]."], ["The letter has been sent.", 1, "has been + past participle: [passive]."],
  ["She was born in 2010.", 1, "be born is always [passive]."], ["The film was boring.", 0, "was + adjective: [active] (boring is not a past participle)."],
  ["The match will be played on Sunday.", 1, "will be + past participle: [passive]."], ["I was reading when you called.", 0, "was + -ing: [active], past continuous."]
] });
P({ id: "ap-errors", lesson: "active-passive", type: "correct", belt: 2, items: [
  ["The cake was make by my sister.", ["The cake was made by my sister."], "Passive: be + past participle [made]."],
  ["I born in Rome.", ["I was born in Rome."], "be born: [was born]."],
  ["This house built in 1900.", ["This house was built in 1900."], "Passive needs be: [was built]."],
  ["The letter was wrote yesterday.", ["The letter was written yesterday."], "Past participle: [written]."],
  ["English is speaking in many countries.", ["English is spoken in many countries."], "Passive: is + past participle [spoken]."],
  ["The thief was caught from the police.", ["The thief was caught by the police."], "The agent: [by] the police."],
  ["The accident was happened at night.", ["The accident happened at night."], "happen has no object: no passive."],
  ["These cars are make in Japan.", ["These cars are made in Japan."], "[are made]."]
] });
P({ id: "ap-translate", lesson: "active-passive", type: "translate", belt: 2, items: [
  T("La finestra è stata rotta.", "", ["The window has been broken.", "The window was broken."], "Passive: be + past participle."),
  T("Sono nata a Napoli.", "", ["I was born in Naples."], "[was born]."),
  T("Questo libro è stato scritto da Calvino.", "", ["This book was written by Calvino."], "Passive with agent: [was written by]."),
  T("Il pane si fa con la farina.", "", ["Bread is made from flour.", "Bread is made with flour."], "A process: [is made]."),
  T("In Brasile si parla portoghese.", "", ["Portuguese is spoken in Brazil.", "In Brazil Portuguese is spoken.", "They speak Portuguese in Brazil."], "Italian si → English passive: [is spoken]."),
  T("Il ladro è stato arrestato.", "", ["The thief was arrested.", "The thief has been arrested."], "[was arrested]."),
  T("La partita è stata rimandata.", "", ["The match has been postponed.", "The match was postponed.", "The game has been postponed.", "The game was postponed."], "[has been postponed]."),
  T("Mi hanno invitato a una festa.", "", ["I've been invited to a party.", "I have been invited to a party.", "I was invited to a party."], "Italian 3rd plural impersonal → passive: [I've been invited].")
] });

/* ---------- present simple and past simple passive ---------- */
P({ id: "pp-translate", lesson: "present-past", type: "translate", belt: 2, items: [
  T("Il negozio si apre alle nove.", "", ["The shop is opened at nine.", "The shop opens at nine."], "[is opened] (or the active opens)."),
  T("La Torre Eiffel fu costruita nel 1889.", "", ["The Eiffel Tower was built in 1889."], "Past simple passive: [was built]."),
  T("Queste scarpe sono fatte a mano.", "", ["These shoes are made by hand.", "These shoes are handmade."], "Present simple passive: [are made]."),
  T("Il telefono fu inventato da Meucci.", "", ["The telephone was invented by Meucci."], "[was invented by]."),
  T("Le lettere vengono consegnate ogni mattina.", "", ["The letters are delivered every morning.", "Letters are delivered every morning.", "The post is delivered every morning."], "[are delivered]."),
  T("Dove sono state scattate queste foto?", "", ["Where were these photos taken?", "Where were these pictures taken?", "Where were these photographs taken?"], "Question: [Where were … taken]?"),
  T("Non mi hanno detto niente.", "", ["I wasn't told anything.", "I was not told anything.", "I was told nothing."], "Negative: [wasn't told]."),
  T("Quando è stato scoperto?", "", ["When was it discovered?"], "[When was it discovered]?"),
  T("Il caffè viene coltivato in Brasile.", "", ["Coffee is grown in Brazil."], "[is grown]."),
  T("I biglietti sono stati venduti in un'ora.", "", ["The tickets were sold in an hour.", "The tickets were sold in one hour.", "The tickets sold out in an hour."], "[were sold].")
] });
P({ id: "pp-order", lesson: "present-past", type: "order", belt: 2, items: [
  ["was / the / book / written / in / 1950", ["The book was written in 1950.", "Was the book written in 1950?"], "Past simple passive: [was written]."],
  ["is / English / spoken / here", ["English is spoken here.", "Is English spoken here?"], "[is spoken]."],
  ["were / where / you / born", ["Where were you born?"], "[Where were you born]?"],
  ["made / cars / these / are / in / Germany", ["These cars are made in Germany.", "Are these cars made in Germany?"], "[are made]."],
  ["wasn't / the / door / locked", ["The door wasn't locked.", "Wasn't the door locked?"], "Negative: [wasn't locked]."],
  ["by / painted / was / it / Van Gogh", ["It was painted by Van Gogh.", "Was it painted by Van Gogh?"], "Agent: [by] Van Gogh."],
  ["rice / grown / is / in / China", ["Rice is grown in China.", "Is rice grown in China?"], "[is grown]."],
  ["the / were / invited / all / students", ["All the students were invited.", "Were all the students invited?"], "[were invited]."]
] });
P({ id: "pp-text", lesson: "present-past", type: "text", belt: 2, title: "How paper is made", instr: "Read the whole text first, then complete each gap with the present simple passive or the past simple passive of the verb in brackets.",
  parts: [
    ["", "Paper {1} (invent) in China about two thousand years ago. At first it {2} (make) from old cloth and plants, and the secret {3} (keep) for centuries. Paper {4} (bring) to Europe by Arab traders in the twelfth century."],
    ["", "Today most paper {5} (produce) from wood. The trees {6} (cut) down and the wood {7} (mix) with water and chemicals. Then the mixture {8} (press) and dried. A lot of paper {9} (recycle), so fewer trees {10} (need) than in the past."]
  ],
  gaps: [
    [["was invented"], "Past, passive: [was invented]."], [["was made"], "Past: [was made]."], [["was kept"], "Past: [was kept]."], [["was brought"], "Past, with agent: [was brought]."],
    [["is produced"], "Present, a process: [is produced]."], [["are cut"], "Plural: [are cut]."], [["is mixed"], "[is mixed]."], [["is pressed"], "[is pressed]."],
    [["is recycled"], "Uncountable: [is recycled]."], [["are needed"], "Plural: [are needed]."]
  ] });

/* ---------- continuous and perfect tenses ---------- */
P({ id: "cp-translate", lesson: "continuous-perfect", type: "translate", belt: 3, items: [
  T("La casa è in fase di ristrutturazione.", "", ["The house is being renovated.", "The house is being restored."], "In progress: [is being renovated]."),
  T("La lettera è già stata spedita.", "", ["The letter has already been sent.", "The letter has been sent already."], "Present perfect passive: [has been sent]."),
  T("Mi sentivo osservato.", "", ["I felt I was being watched.", "I felt that I was being watched.", "I felt like I was being watched."], "Past continuous passive: [was being watched]."),
  T("Quando sono arrivato, la torta era già stata mangiata.", "", ["When I arrived, the cake had already been eaten.", "When I got there, the cake had already been eaten."], "Past perfect passive: [had been eaten]."),
  T("La strada sta venendo riparata.", "", ["The road is being repaired."], "[is being repaired]."),
  T("Sei mai stato morso da un cane?", "", ["Have you ever been bitten by a dog?"], "[Have you ever been bitten]?"),
  T("Il problema non è ancora stato risolto.", "", ["The problem hasn't been solved yet.", "The problem has not been solved yet.", "The problem hasn't yet been solved."], "Negative: [hasn't been solved]."),
  T("Mentre la stanza veniva pulita, aspettavamo fuori.", "", ["While the room was being cleaned, we waited outside.", "While the room was being cleaned, we were waiting outside."], "[was being cleaned].")
] });
P({ id: "cp-errors", lesson: "continuous-perfect", type: "correct", belt: 3, items: [
  ["The bridge is building at the moment.", ["The bridge is being built at the moment."], "In progress, passive: [is being built]."],
  ["My bike has been stole.", ["My bike has been stolen."], "Past participle: [stolen]."],
  ["The results haven't announced yet.", ["The results haven't been announced yet.", "The results have not been announced yet."], "Present perfect passive: [haven't been announced]."],
  ["I was being follow.", ["I was being followed."], "[was being followed]."],
  ["The tickets had sold before we arrived.", ["The tickets had been sold before we arrived."], "Past perfect passive: [had been sold]."],
  ["The kitchen is been cleaned.", ["The kitchen is being cleaned.", "The kitchen has been cleaned."], "[is being] or [has been] cleaned."],
  ["Has the email be sent?", ["Has the email been sent?"], "[Has … been sent]?"],
  ["The road was repairing when we drove past.", ["The road was being repaired when we drove past."], "[was being repaired]."]
] });

/* ---------- the passive in every tense ---------- */
P({ id: "at-errors", lesson: "all-tenses", type: "correct", belt: 4, items: [
  ["The new school will built next year.", ["The new school will be built next year."], "Future passive: [will be built]."],
  ["The parcel is going to deliver tomorrow.", ["The parcel is going to be delivered tomorrow."], "[is going to be delivered]."],
  ["The museum has visited by a million people.", ["The museum has been visited by a million people."], "[has been visited]."],
  ["The letters was posted yesterday.", ["The letters were posted yesterday."], "Plural subject: [were posted]."],
  ["Dinner is cooking by my dad.", ["Dinner is being cooked by my dad."], "[is being cooked]."],
  ["The winner will announced tomorrow.", ["The winner will be announced tomorrow."], "[will be announced]."],
  ["The streets are clean every morning.", ["The streets are cleaned every morning."], "Present simple passive: [are cleaned]."],
  ["The thief has caught.", ["The thief has been caught."], "[has been caught]."]
] });
P({ id: "at-translate", lesson: "all-tenses", type: "translate", belt: 4, items: [
  T("Il nuovo ponte sarà inaugurato a maggio.", "", ["The new bridge will be opened in May.", "The new bridge will be inaugurated in May.", "The new bridge is going to be opened in May."], "Future passive: [will be opened]."),
  T("Il pacco è stato consegnato ieri.", "", ["The parcel was delivered yesterday.", "The package was delivered yesterday."], "Past simple passive: [was delivered]."),
  T("Il pacco è appena stato consegnato.", "", ["The parcel has just been delivered.", "The package has just been delivered."], "Present perfect passive: [has just been delivered]."),
  T("Il tetto sta per essere riparato.", "", ["The roof is going to be repaired.", "The roof is about to be repaired."], "[is going to be repaired]."),
  T("Quando ci siamo trasferiti, la casa era già stata venduta.", "", ["When we moved, the house had already been sold."], "[had already been sold]."),
  T("In questo momento il paziente viene operato.", "", ["The patient is being operated on at the moment.", "The patient is being operated on right now.", "At the moment the patient is being operated on."], "[is being operated on]."),
  T("Il vincitore verrà annunciato domani.", "", ["The winner will be announced tomorrow."], "[will be announced]."),
  T("Ogni anno vengono piantati mille alberi.", "", ["A thousand trees are planted every year.", "Every year a thousand trees are planted.", "One thousand trees are planted every year."], "[are planted].")
] });

/* ---------- the passive with modal verbs ---------- */
P({ id: "mod-errors", lesson: "modals", type: "correct", belt: 4, items: [
  ["This medicine must kept in the fridge.", ["This medicine must be kept in the fridge."], "Modal passive: [must be kept]."],
  ["The work can be finish today.", ["The work can be finished today."], "[can be finished]."],
  ["The letter should have be sent yesterday.", ["The letter should have been sent yesterday."], "[should have been sent]."],
  ["Phones must to be switched off.", ["Phones must be switched off."], "[must be], no to."],
  ["This door can't been opened.", ["This door can't be opened.", "This door cannot be opened."], "[can't be opened]."],
  ["The problem might solved soon.", ["The problem might be solved soon."], "[might be solved]."],
  ["The tickets has to be booked online.", ["The tickets have to be booked online."], "Plural: [have to be booked]."],
  ["It could have been avoid.", ["It could have been avoided."], "[could have been avoided]."]
] });
P({ id: "mod-translate", lesson: "modals", type: "translate", belt: 4, items: [
  T("Il modulo deve essere firmato.", "", ["The form must be signed.", "The form has to be signed."], "[must be signed]."),
  T("Questo può essere fatto domani.", "", ["This can be done tomorrow."], "[can be done]."),
  T("Il lavoro dovrebbe essere finito entro venerdì.", "", ["The work should be finished by Friday."], "[should be finished]."),
  T("Non si possono usare i telefoni in classe.", "", ["Phones can't be used in class.", "Phones cannot be used in class.", "Phones can't be used in the classroom."], "[can't be used]."),
  T("L'incidente si sarebbe potuto evitare.", "", ["The accident could have been avoided."], "[could have been avoided]."),
  T("La carne deve essere cotta bene.", "", ["The meat must be cooked well.", "The meat must be well cooked.", "The meat has to be cooked well.", "Meat must be cooked well."], "[must be cooked]."),
  T("Il pacco potrebbe essere stato perso.", "", ["The parcel might have been lost.", "The parcel may have been lost.", "The package might have been lost."], "[might have been lost]."),
  T("I compiti vanno consegnati lunedì.", "", ["The homework must be handed in on Monday.", "The homework has to be handed in on Monday.", "Homework must be handed in on Monday.", "The homework should be handed in on Monday."], "[must be handed in].")
] });

/* ---------- passive infinitives and gerunds ---------- */
P({ id: "ig-errors", lesson: "infinitive-gerund", type: "correct", belt: 4, items: [
  ["I hate be told what to do.", ["I hate being told what to do."], "hate + passive -ing: [being told]."],
  ["She wants to be invite to the party.", ["She wants to be invited to the party."], "Passive infinitive: [to be invited]."],
  ["He doesn't like being ask personal questions.", ["He doesn't like being asked personal questions."], "[being asked]."],
  ["The work needs to do by Friday.", ["The work needs to be done by Friday."], "Passive infinitive: [to be done]."],
  ["I expect to tell the truth.", ["I expect to be told the truth."], "Someone will tell me: [to be told]."],
  ["She avoided to be seen.", ["She avoided being seen."], "avoid + [being seen]."],
  ["The children love being reading stories.", ["The children love being read stories.", "The children love having stories read to them."], "[being read] stories."],
  ["He seems to have been forget.", ["He seems to have been forgotten."], "[to have been forgotten]."]
] });
P({ id: "ig-translate", lesson: "infinitive-gerund", type: "translate", belt: 4, items: [
  T("Odio essere interrotto.", "", ["I hate being interrupted."], "hate + [being interrupted]."),
  T("Vuole essere preso sul serio.", "lui", ["He wants to be taken seriously."], "Passive infinitive: [to be taken]."),
  T("Non mi piace essere fotografata.", "", ["I don't like being photographed.", "I don't like having my photo taken.", "I don't like having my picture taken."], "[being photographed]."),
  T("Spera di essere scelta per la squadra.", "", ["She hopes to be chosen for the team.", "She hopes she'll be chosen for the team."], "[to be chosen]."),
  T("Il pacco deve essere spedito oggi.", "", ["The parcel needs to be sent today.", "The parcel has to be sent today.", "The parcel must be sent today."], "[needs to be sent]."),
  T("Si è lamentato di non essere stato invitato.", "", ["He complained about not being invited.", "He complained about not having been invited.", "He complained that he hadn't been invited."], "[not being invited]."),
  T("Mi aspetto di essere pagato.", "", ["I expect to be paid."], "[to be paid]."),
  T("Ricordo di essere stato portato allo zoo da bambino.", "", ["I remember being taken to the zoo as a child.", "I remember being taken to the zoo when I was a child."], "A memory: remember + [being taken].")
] });

/* ---------- the by-agent ---------- */
P({ id: "by-sort", lesson: "by-agent", type: "sort", belt: 3, instr: "Should the sentence keep the agent (by …) or leave it out?", cats: ["keep by + agent", "leave the agent out"], items: [
  ["The Mona Lisa was painted by Leonardo.", 0, "Who painted it is important information: [keep]."], ["My bike was stolen by someone.", 1, "‘Someone’ adds nothing: [leave it out]."],
  ["The window was broken by people.", 1, "‘People’ is obvious and empty: [leave it out]."], ["Penicillin was discovered by Alexander Fleming.", 0, "The name is the news: [keep]."],
  ["The thief was arrested by the police.", 1, "Obviously the police: [leave it out] (The thief was arrested)."], ["The song was written by my brother!", 0, "Surprising, important information: [keep]."],
  ["English is spoken in Canada by people.", 1, "‘By people’ is empty: [leave it out]."], ["The house was designed by a famous architect.", 0, "New information about the house: [keep]."],
  ["Letters are delivered by postmen every day.", 1, "Obvious: [leave it out]."], ["The new law was criticised by the Prime Minister.", 0, "Who criticised it matters: [keep]."]
] });
P({ id: "by-errors", lesson: "by-agent", type: "correct", belt: 3, items: [
  ["The book was written from Dante.", ["The book was written by Dante."], "The agent: [by]."],
  ["The cake was made with my mum.", ["The cake was made by my mum."], "The person who did it: [by] (with = the tool or ingredient)."],
  ["The letter was written by a pen.", ["The letter was written with a pen.", "The letter was written in pen."], "The tool: [with] a pen."],
  ["The window was broken of a stone.", ["The window was broken by a stone.", "The window was broken with a stone."], "[by] / with a stone."],
  ["The film was directed of Fellini.", ["The film was directed by Fellini."], "[by] Fellini."],
  ["America was discovered from Columbus in 1492.", ["America was discovered by Columbus in 1492."], "[by] Columbus."],
  ["I was bitten from a dog.", ["I was bitten by a dog."], "[by] a dog."],
  ["The streets were covered by snow.", ["The streets were covered with snow.", "The streets were covered in snow."], "covered [with / in] something."]
] });
P({ id: "by-translate", lesson: "by-agent", type: "translate", belt: 3, items: [
  T("La Divina Commedia è stata scritta da Dante.", "", ["The Divine Comedy was written by Dante."], "The author is important: [by] Dante."),
  T("Mi hanno rubato il telefono.", "", ["My phone has been stolen.", "My phone was stolen.", "I've had my phone stolen."], "Who stole it is unknown: no agent."),
  T("Il ladro è stato arrestato.", "dalla polizia, ovviamente", ["The thief was arrested.", "The thief has been arrested."], "The agent is obvious: leave it out."),
  T("La lettera è stata scritta a matita.", "", ["The letter was written in pencil.", "The letter was written with a pencil."], "The tool: [in pencil / with a pencil]."),
  T("Il ponte è stato progettato da un architetto famoso.", "", ["The bridge was designed by a famous architect."], "New, important information: [by] a famous architect."),
  T("Il vaso è stato rotto da un pallone.", "", ["The vase was broken by a ball."], "[by] a ball."),
  T("La strada era coperta di neve.", "", ["The road was covered with snow.", "The road was covered in snow."], "[covered with / in]."),
  T("La radio è stata inventata da Marconi.", "", ["The radio was invented by Marconi.", "Radio was invented by Marconi."], "[by] Marconi.")
] });

/* ---------- verbs with two objects ---------- */
P({ id: "two-gap", lesson: "two-objects", type: "gap", belt: 4, instr: "Complete the sentences with the passive form of the verb in brackets. The person is the subject.", items: [
  ["I ___ (give) a present by my grandparents yesterday.", [["was given"]], "Personal construction: [I was given] a present."],
  ["She ___ (offer) a job in London last week.", [["was offered"]], "[was offered]."],
  ["We ___ (show) the new classroom tomorrow.", [["will be shown", "'ll be shown", "are going to be shown"]], "Future: [will be shown]."],
  ["The winners ___ (send) their prizes by post next week.", [["will be sent", "are going to be sent"]], "[will be sent]."],
  ["He ___ (promise) a pay rise, but he never got it.", [["was promised"]], "[was promised]."],
  ["Have you ___ (tell) the news?", [["been told"]], "[Have you been told]?"],
  ["The students ___ (teach) French by a native speaker every Tuesday.", [["are taught"]], "Present simple: [are taught]."],
  ["I ___ (lend) a bike for the holidays.", [["was lent", "have been lent"]], "[was lent]."]
] });
P({ id: "two-errors", lesson: "two-objects", type: "correct", belt: 4, items: [
  ["I was given it a book.", ["I was given a book."], "One object stays after the verb: [I was given a book]."],
  ["She was offered to a job.", ["She was offered a job."], "Personal construction: no to."],
  ["A present was given me by Tom.", ["A present was given to me by Tom.", "I was given a present by Tom."], "Impersonal construction: given [to me]."],
  ["The rules were explained us.", ["The rules were explained to us."], "explain has only one indirect object: explained [to us]."],
  ["We were explained the rules.", ["The rules were explained to us."], "explain can't take the person as subject: [The rules were explained to us]."],
  ["He was showed the way.", ["He was shown the way."], "Past participle: [shown]."],
  ["I was sended an email.", ["I was sent an email."], "Past participle: [sent]."],
  ["The prize was awarded at her.", ["The prize was awarded to her.", "She was awarded the prize."], "awarded [to] her."]
] });
P({ id: "two-translate", lesson: "two-objects", type: "translate", belt: 4, items: [
  T("Mi hanno regalato un orologio.", "", ["I was given a watch.", "I've been given a watch.", "I have been given a watch."], "Personal construction: [I was given] a watch."),
  T("Le hanno offerto un lavoro.", "", ["She was offered a job.", "She has been offered a job.", "She's been offered a job."], "[She was offered] a job."),
  T("Ci hanno mostrato la città.", "", ["We were shown the city.", "We were shown round the city.", "We were shown around the city."], "[We were shown] …"),
  T("Mi hanno detto di aspettare.", "", ["I was told to wait.", "I've been told to wait."], "[I was told to] wait."),
  T("Ci hanno spiegato le regole.", "", ["The rules were explained to us.", "The rules have been explained to us."], "explain: [The rules were explained to us]."),
  T("Gli hanno promesso un aumento.", "", ["He was promised a pay rise.", "He was promised a raise.", "He has been promised a pay rise."], "[He was promised] a pay rise."),
  T("Ci manderanno i risultati via email.", "", ["We'll be sent the results by email.", "We will be sent the results by email.", "The results will be sent to us by email."], "[We'll be sent] the results."),
  T("Le hanno assegnato una borsa di studio.", "", ["She was awarded a scholarship.", "She has been awarded a scholarship.", "She's been awarded a scholarship."], "[She was awarded] a scholarship.")
] });

/* ---------- have / get something done ---------- */
P({ id: "hd-gap", lesson: "have-done", type: "gap", belt: 4, instr: "Complete the sentences with have or get something done in the correct tense. Use the words in brackets.", items: [
  ["I ___ (my hair / cut) yesterday.", [["had my hair cut", "got my hair cut"]], "Past: [had my hair cut]."],
  ["We ___ (the kitchen / paint) next week.", [["are having the kitchen painted", "'re having the kitchen painted", "are going to have the kitchen painted", "will have the kitchen painted", "are getting the kitchen painted"]], "An arrangement: [are having the kitchen painted]."],
  ["She ___ (her car / service) every year.", [["has her car serviced", "gets her car serviced"]], "Habit: [has her car serviced]."],
  ["Have you ever ___ (your photo / take) by a professional?", [["had your photo taken", "had your picture taken"]], "[had your photo taken]."],
  ["He ___ (his phone / steal) on the bus last week.", [["had his phone stolen", "got his phone stolen"]], "Something bad: [had his phone stolen]."],
  ["I need to ___ (my eyes / test).", [["have my eyes tested", "get my eyes tested"]], "[have my eyes tested]."],
  ["Where do you ___ (your nails / do)?", [["have your nails done", "get your nails done"]], "[have your nails done]."],
  ["They ___ just ___ (a new kitchen / fit).", [["have"], ["had a new kitchen fitted"]], "Present perfect: [have just had a new kitchen fitted]."]
] });
P({ id: "hd-errors", lesson: "have-done", type: "correct", belt: 4, items: [
  ["I had cut my hair yesterday.", ["I had my hair cut yesterday.", "I got my hair cut yesterday."], "Someone else did it: [had my hair cut]."],
  ["She's having painted her house.", ["She's having her house painted.", "She is having her house painted."], "have + object + past participle: [having her house painted]."],
  ["We must have the car repair.", ["We must have the car repaired.", "We must get the car repaired."], "Past participle: [repaired]."],
  ["Did you have your eyes test?", ["Did you have your eyes tested?"], "[tested]."],
  ["He got stolen his wallet.", ["He got his wallet stolen.", "He had his wallet stolen."], "Object before the participle: [got his wallet stolen]."],
  ["I'm going to have cleaned my jacket.", ["I'm going to have my jacket cleaned.", "I am going to have my jacket cleaned."], "[have my jacket cleaned]."],
  ["Where do you have cut your hair?", ["Where do you have your hair cut?", "Where do you get your hair cut?"], "[have your hair cut]."],
  ["They have their windows clean every month.", ["They have their windows cleaned every month.", "They get their windows cleaned every month."], "[cleaned]."]
] });
P({ id: "hd-translate", lesson: "have-done", type: "translate", belt: 4, items: [
  T("Mi sono fatta tagliare i capelli.", "", ["I had my hair cut.", "I've had my hair cut.", "I got my hair cut.", "I have had my hair cut."], "[had my hair cut]."),
  T("Domani ci facciamo riparare la macchina.", "", ["We're having our car repaired tomorrow.", "We are having our car repaired tomorrow.", "We're having the car repaired tomorrow.", "We're getting the car repaired tomorrow.", "We are having the car repaired tomorrow."], "Arrangement: [We're having the car repaired]."),
  T("Gli hanno rubato la bici.", "", ["He had his bike stolen.", "He's had his bike stolen.", "He got his bike stolen.", "His bike was stolen.", "His bike has been stolen."], "[had his bike stolen]."),
  T("Devo farmi controllare la vista.", "", ["I need to have my eyes tested.", "I need to get my eyes tested.", "I need to have my eyes checked.", "I need to get my eyes checked.", "I must have my eyes tested."], "[have my eyes tested]."),
  T("Dove ti sei fatto fare quella foto?", "", ["Where did you have that photo taken?", "Where did you get that photo taken?"], "[have that photo taken]."),
  T("Si fanno pulire la casa ogni settimana.", "", ["They have their house cleaned every week.", "They get their house cleaned every week."], "[have their house cleaned]."),
  T("Mi sono fatto installare una nuova cucina.", "", ["I've had a new kitchen fitted.", "I have had a new kitchen fitted.", "I had a new kitchen fitted.", "I've had a new kitchen installed.", "I had a new kitchen installed."], "[had a new kitchen fitted]."),
  T("Dovresti farti vedere il dente.", "", ["You should have your tooth looked at.", "You should get your tooth looked at.", "You should have your tooth checked.", "You should get your tooth checked."], "[have your tooth looked at].")
] });

/* ---------- reporting verbs ---------- */
P({ id: "rep-errors", lesson: "reporting", type: "correct", belt: 5, items: [
  ["He is said that he is very rich.", ["He is said to be very rich.", "It is said that he is very rich."], "Personal: He is said [to be]; impersonal: It is said that …"],
  ["The thieves are thought to escape last night.", ["The thieves are thought to have escaped last night."], "Past action: [to have escaped]."],
  ["It is believed the painting to be fake.", ["It is believed that the painting is fake.", "The painting is believed to be fake."], "[It is believed that] + clause."],
  ["She is known being a great singer.", ["She is known to be a great singer."], "[is known to be]."],
  ["It says that he lives in Spain.", ["It is said that he lives in Spain.", "He is said to live in Spain."], "Passive: [It is said that]."],
  ["The company is expected announcing new jobs.", ["The company is expected to announce new jobs."], "[is expected to announce]."],
  ["You are supposed wear a uniform.", ["You are supposed to wear a uniform.", "You're supposed to wear a uniform."], "[supposed to] + base form."],
  ["The president is reported to be leave the country.", ["The president is reported to have left the country.", "The president is reported to be leaving the country."], "[to have left] / to be leaving."]
] });
P({ id: "rep-translate", lesson: "reporting", type: "translate", belt: 5, items: [
  T("Si dice che sia molto ricco.", "lui", ["He is said to be very rich.", "He's said to be very rich.", "It is said that he is very rich.", "It's said that he is very rich."], "[He is said to be] / It is said that …"),
  T("Si pensa che i ladri siano fuggiti in macchina.", "", ["The thieves are thought to have escaped by car.", "It is thought that the thieves escaped by car.", "It's thought that the thieves escaped by car."], "Past: [to have escaped]."),
  T("Si prevede che piova domani.", "", ["It is expected to rain tomorrow.", "It's expected to rain tomorrow.", "Rain is expected tomorrow."], "[It is expected to] rain."),
  T("Dovresti essere a scuola!", "è la regola", ["You're supposed to be at school!", "You are supposed to be at school!"], "[supposed to be]."),
  T("Si crede che il quadro valga milioni.", "", ["The painting is believed to be worth millions.", "It is believed that the painting is worth millions.", "It's believed that the painting is worth millions."], "[is believed to be]."),
  T("Si dice che il castello sia infestato.", "", ["The castle is said to be haunted.", "It is said that the castle is haunted.", "It's said that the castle is haunted."], "[is said to be haunted]."),
  T("Si sa che è un ottimo medico.", "lei", ["She is known to be an excellent doctor.", "She's known to be an excellent doctor.", "She is known to be a very good doctor.", "It is known that she is an excellent doctor."], "[is known to be]."),
  T("Il film doveva essere bellissimo, ma era noioso.", "", ["The film was supposed to be great, but it was boring.", "The film was supposed to be really good, but it was boring.", "The movie was supposed to be great, but it was boring."], "[was supposed to be].")
] });

/* ---------- advanced passive structures ---------- */
P({ id: "adv-gap", lesson: "advanced", type: "gap", belt: 5, instr: "Complete the sentences with the passive form of the verb in brackets. Remember that make, let and see change in the passive.", items: [
  ["The children ___ (allow) to stay up late on Saturdays.", [["are allowed"]], "let has no passive: [are allowed to]."],
  ["We ___ (make) to wait for two hours.", [["were made"]], "make + object + base form → passive [were made to] wait."],
  ["He ___ (see) to leave the building at midnight.", [["was seen"]], "see in the passive needs to: [was seen to] leave."],
  ["My phone ___ (get / steal) at the station.", [["got stolen"]], "get-passive: [got stolen]."],
  ["This bed ___ (sleep) in by a famous queen.", [["was slept"]], "Prepositional verb: [was slept in]."],
  ["The problem ___ (deal) with immediately.", [["was dealt", "has been dealt", "will be dealt"]], "deal with → [was dealt with]."],
  ["She hates ___ (laugh) at.", [["being laughed"]], "laugh at → [being laughed at]."],
  ["They ___ (hear) to shout at each other.", [["were heard"]], "hear in the passive needs to: [were heard to] shout."]
] });
P({ id: "adv-translate", lesson: "advanced", type: "translate", belt: 5, items: [
  T("Non ci hanno permesso di entrare.", "", ["We weren't allowed to go in.", "We were not allowed to go in.", "We weren't allowed to enter.", "We weren't allowed in."], "let has no passive: [weren't allowed to]."),
  T("Mi hanno fatto aspettare un'ora.", "", ["I was made to wait for an hour.", "I was made to wait an hour."], "[was made to] wait."),
  T("È stato visto entrare nella banca.", "", ["He was seen going into the bank.", "He was seen to enter the bank.", "He was seen entering the bank.", "He was seen to go into the bank."], "[was seen to enter] / seen entering."),
  T("La macchina si è rotta.", "si è guastata", ["The car broke down.", "The car has broken down."], "No object, phrasal verb: active [broke down]."),
  T("Si sono fatti male nell'incidente.", "", ["They got hurt in the accident.", "They were hurt in the accident.", "They were injured in the accident.", "They got injured in the accident."], "get-passive: [got hurt]."),
  T("Il problema verrà affrontato domani.", "", ["The problem will be dealt with tomorrow.", "The problem is going to be dealt with tomorrow."], "[will be dealt with]."),
  T("Non le piace che si rida di lei.", "", ["She doesn't like being laughed at.", "She does not like being laughed at."], "[being laughed at]."),
  T("Quel letto non è mai stato usato.", "nessuno ci ha dormito", ["That bed has never been slept in.", "Nobody has ever slept in that bed."], "[has never been slept in].")
] });
