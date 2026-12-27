/* Modal Verbs — practice batteries (4): more exercise types for each topic.
   Every battery practises one topic only. The items of the former mixed batteries (white, orange, green, blue belt
   reviews and the situation-response matching) are in the battery of their own topic; the dialogue "Planning a
   holiday" keeps its title and now practises should, ought to and had better.
   Formats: see english/basics/data/practice-1.js. */

/* ---------- what are modal verbs? ---------- */
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

P({ id: "basics-order", lesson: "basics", type: "order", belt: 1, items: [
  ["speak / can / she / three / languages", ["She can speak three languages.", "Can she speak three languages?"], "Modal + base form, no to: can [speak]."],
  ["you / should / go / to / bed / early", ["You should go to bed early.", "Should you go to bed early?"], "[should] + base form."],
  ["I / help / you / can", ["Can I help you?", "I can help you."], "Question: modal before the subject, [Can I] …?"],
  ["mustn't / we / be / late", ["We mustn't be late."], "Negative: modal + n't, no don't."],
  ["rain / might / it / later", ["It might rain later."], "[might] + base form."],
  ["you / could / me / help / please", ["Could you help me, please?", "Could you please help me?"], "Request: [Could you] + base form?"],
  ["swim / can't / he", ["He can't swim."], "Negative: [can't] + base form."],
  ["we / shall / go / now", ["Shall we go now?"], "Suggestion: [Shall we] …?"],
  ["he / will / be / home / at / six", ["He will be home at six.", "Will he be home at six?"], "[will] + base form."],
  ["they / should / not / stay / out / late", ["They should not stay out late."], "Negative: modal + not."]
] });
P({ id: "basics-translate", lesson: "basics", type: "translate", belt: 1, items: [
  T("Sa suonare la chitarra.", "lei", ["She can play the guitar."], "No -s after a modal: she [can] play (not cans)."),
  T("Posso entrare?", "", ["Can I come in?", "May I come in?", "Could I come in?"], "Question without do: [Can I] …?"),
  T("Non devi toccarlo.", "", ["You mustn't touch it.", "You must not touch it."], "Negative without don't: [mustn't]."),
  T("Dovresti studiare di più.", "", ["You should study more.", "You ought to study more."], "[should] + base form."),
  T("Potrebbe nevicare.", "", ["It might snow.", "It may snow.", "It could snow."], "Possibility: [might] + base form."),
  T("Mi passeresti il sale?", "", ["Could you pass me the salt?", "Would you pass me the salt?", "Could you pass the salt?", "Would you pass the salt?"], "Polite request: [Could / Would you] …?"),
  T("Non so nuotare.", "", ["I can't swim.", "I cannot swim."], "Ability: [can't] + base form."),
  T("Vuoi un caffè?", "offerta gentile", ["Would you like a coffee?"], "Polite offer: [Would you like] …?"),
  T("Devo andare.", "", ["I must go.", "I have to go.", "I've got to go."], "[must] + base form, no to."),
  T("Può darsi che arrivi tardi.", "", ["I might be late.", "I may be late.", "I might arrive late.", "I may arrive late."], "[might] + base form.")
] });

/* ---------- can, could and be able to ---------- */
P({ id: "can-able", lesson: "can-could", type: "gap", belt: 3, instr: "Complete the sentences with can, could or a form of be able to and the verb in brackets. Sometimes more than one answer is possible.", items: [
  ["After the course you ___ (speak) with more confidence.", [["will be able to speak", "'ll be able to speak", "should be able to speak"]], "Future ability: [will be able to speak] (can has no future form)."],
  ["When I was young I ___ (run) ten kilometres without stopping.", [["could run", "was able to run", "used to be able to run"]], "General past ability: [could run]."],
  ["The road was closed, but luckily we ___ (find) another way.", [["were able to find", "managed to find"]], "One specific success in the past: [were able to find] (not could)."],
  ["Students ___ (use) dictionaries in the exam: it's allowed.", [["can use", "may use", "are allowed to use"]], "Permission: [can / may use]."],
  ["We ___ (phone) the travel agent and ask how much the trip is.", [["could phone", "can phone"]], "A suggestion: we [could phone]."],
  ["Package trips ___ (be) very expensive, so let's compare prices.", [["can be", "could be"]], "Something that is sometimes true: [can be]."],
  ["I'd love ___ (play) the piano.", [["to be able to play"]], "After another verb we need the infinitive: [to be able to play]."],
  ["Sorry, I ___ (come) to your party last night: I was ill.", [["couldn't come", "could not come", "wasn't able to come", "was not able to come"]], "Past inability: [couldn't come]."],
  ["Since the operation she ___ (walk) without help.", [["has been able to walk", "'s been able to walk"]], "Present perfect: [has been able to] (can has no present perfect)."],
  ["___ (you / lend) me your bike tomorrow?", [["Could you lend", "Can you lend"]], "Request: [Could you lend] …?"]
] });
P({ id: "can-translate", lesson: "can-could", type: "translate", belt: 2, items: [
  T("Sapevo leggere a quattro anni.", "", ["I could read when I was four.", "I could read at the age of four.", "I could read at four."], "General past ability: [could]."),
  T("Alla fine siamo riusciti a trovare un taxi.", "", ["In the end we were able to find a taxi.", "In the end we managed to find a taxi.", "We were finally able to find a taxi.", "We finally managed to find a taxi."], "One specific success: [were able to / managed to] (not could)."),
  T("Potresti aprire la finestra?", "", ["Could you open the window?", "Can you open the window?"], "Request: [Could you] …?"),
  T("Domani potrò aiutarti.", "", ["I'll be able to help you tomorrow.", "I will be able to help you tomorrow.", "I can help you tomorrow.", "Tomorrow I'll be able to help you."], "Future: [will be able to] (or can for an arrangement)."),
  T("Non riesco a dormire.", "", ["I can't sleep.", "I cannot sleep."], "[can't] + base form."),
  T("Posso usare il tuo telefono?", "", ["Can I use your phone?", "Could I use your phone?", "May I use your phone?"], "Permission: [Can / Could I] …?"),
  T("Non sono mai riuscito a capire la fisica.", "", ["I've never been able to understand physics.", "I have never been able to understand physics."], "Present perfect: [have never been able to]."),
  T("Ieri non sono potuto venire.", "", ["I couldn't come yesterday.", "I could not come yesterday.", "I wasn't able to come yesterday."], "Past: [couldn't]."),
  T("Mi piacerebbe saper cucinare.", "", ["I'd like to be able to cook.", "I would like to be able to cook."], "After like: [to be able to]."),
  T("Puoi venire anche tu, se vuoi.", "", ["You can come too, if you want.", "You can come too if you like.", "You can come too, if you like.", "You can come as well, if you want."], "Permission: [can].")
] });

/* ---------- may and might ---------- */
P({ id: "may-gap", lesson: "may-might", type: "gap", belt: 2, instr: "Complete the sentences with may, might, may not or might not and the verb in brackets. Sometimes more than one answer is possible.", items: [
  ["I ___ (go) to the gym tonight, but I haven't decided yet.", [["might go", "may go", "could go"]], "An uncertain plan: [might go]."],
  ["The flights ___ (cost) a lot less in May.", [["might cost", "may cost", "could cost"]], "A possibility: [might cost]."],
  ["We ___ (find) something cheap near the centre if we look online.", [["might find", "may find", "could find"]], "A possibility: [might find]."],
  ["Ask my sister – she ___ (know) a good hotel in Madrid.", [["might know", "may know"]], "A possibility: [might know]."],
  ["Take an umbrella. It ___ (rain) later.", [["might rain", "may rain", "could rain"]], "A possibility: [might rain]."],
  ["Don't wait for me: I ___ (finish) work on time today.", [["might not finish", "may not finish", "mightn't finish"]], "Negative possibility: [might not finish] (not can't, which means impossible)."],
  ["He hasn't replied. He ___ (be) on the plane.", [["might be", "may be", "could be"]], "A possible explanation: [might be]."],
  ["The museum ___ (be) open on Monday – let's check online.", [["might not be", "may not be"]], "Negative possibility: [might not be]."],
  ["___ (I / ask) you a question? (formal)", [["May I ask"]], "Formal permission: [May I] …?"],
  ["They ___ (come) to the party – they're very busy this week.", [["might not come", "may not come", "mightn't come"]], "Negative possibility: [might not come]."]
] });
P({ id: "may-translate", lesson: "may-might", type: "translate", belt: 2, items: [
  T("Forse viene anche Marco.", "", ["Marco might come too.", "Marco may come too.", "Marco might come as well.", "Maybe Marco will come too."], "Possibility: [might] + base form."),
  T("Potrebbe non piacerti.", "", ["You might not like it.", "You may not like it."], "Negative possibility: [might not]."),
  T("Posso sedermi qui?", "formale", ["May I sit here?"], "Formal permission: [May I] …?"),
  T("Potrebbe essere in biblioteca.", "lei", ["She might be in the library.", "She may be in the library.", "She could be in the library."], "Possibility: [might be]."),
  T("Domani potrebbe piovere.", "", ["It might rain tomorrow.", "It may rain tomorrow.", "It could rain tomorrow."], "[might rain]."),
  T("Forse non vengo stasera.", "", ["I might not come tonight.", "I may not come tonight."], "Negative possibility: [might not come]."),
  T("Potresti voler leggere il contratto con attenzione.", "suggerimento gentile", ["You might want to read the contract carefully."], "A polite suggestion: [might want to]."),
  T("È possibile che abbiano perso il treno.", "", ["They might have missed the train.", "They may have missed the train."], "Past possibility: [might have] + past participle."),
  T("Potrebbe essere vero.", "", ["It might be true.", "It may be true.", "It could be true."], "[might be]."),
  T("I visitatori possono fare foto.", "regola formale", ["Visitors may take photos.", "Visitors may take photographs.", "Visitors may take pictures."], "Formal permission: [may].")
] });
P({ id: "may-errors", lesson: "may-might", type: "correct", belt: 2, items: [
  ["It might to rain tomorrow.", ["It might rain tomorrow."], "[might] + base form, no to."],
  ["She mights be at home.", ["She might be at home.", "She may be at home."], "No -s after a modal: [might]."],
  ["I don't might go to the party.", ["I might not go to the party.", "I may not go to the party."], "Negative: [might not], no don't."],
  ["Maybe it will might snow.", ["It might snow.", "Maybe it will snow.", "It may snow."], "Two modals can't go together: [might] or maybe … will."],
  ["May be he's ill.", ["Maybe he's ill.", "He may be ill.", "He might be ill.", "Maybe he is ill."], "At the start: [Maybe] (one word); may be is a verb."],
  ["Might you help me?", ["Could you help me?", "Can you help me?", "Would you help me?"], "Requests: [Could you] …? (might is not used)."],
  ["They might are late.", ["They might be late.", "They may be late."], "After a modal: base form [be]."],
  ["We may goes to the beach tomorrow.", ["We may go to the beach tomorrow.", "We might go to the beach tomorrow."], "Base form after a modal: may [go]."],
  ["He might comes later.", ["He might come later.", "He may come later."], "Base form: might [come]."],
  ["Mights I ask a question?", ["May I ask a question?", "Might I ask a question?", "Can I ask a question?"], "No -s: [May I] …?"]
] });

/* ---------- must ---------- */
P({ id: "must-gap", lesson: "must", type: "gap", belt: 2, instr: "Complete the sentences with must or mustn't and the verb in brackets.", items: [
  ["It's late. I ___ (leave) now or I'll miss the last train.", [["must leave", "have to leave"]], "Necessity: [must leave]."],
  ["Visitors ___ (wear) a helmet on the building site.", [["must wear"]], "A rule: [must wear]."],
  ["You ___ (tell) anyone: it's a secret!", [["mustn't tell", "must not tell"]], "Prohibition: [mustn't tell]."],
  ["I ___ (remember) to call Grandma on her birthday.", [["must remember"]], "A personal obligation: [must remember]."],
  ["Passengers ___ (smoke) on the plane.", [["mustn't smoke", "must not smoke"]], "A rule against something: [mustn't smoke]."],
  ["You ___ (see) that film – it's brilliant!", [["must see"]], "A strong recommendation: [must see]."],
  ["We ___ (be) late for the exam.", [["mustn't be", "must not be"]], "Prohibition: [mustn't be]."],
  ["All students ___ (switch) off their phones during lessons.", [["must switch"]], "A rule: [must switch] off."],
  ["You ___ (forget) your passport!", [["mustn't forget", "must not forget"]], "[mustn't forget]."],
  ["I ___ (study) harder this year.", [["must study"]], "A personal obligation: [must study]."]
] });
P({ id: "must-errors", lesson: "must", type: "correct", belt: 2, items: [
  ["You must to wear a seat belt.", ["You must wear a seat belt."], "[must] + base form, no to."],
  ["She musts finish her homework.", ["She must finish her homework."], "No -s after a modal: [must]."],
  ["Do I must pay now?", ["Must I pay now?", "Do I have to pay now?"], "Questions: [Must I] …? or Do I have to …?"],
  ["Yesterday I must work late.", ["Yesterday I had to work late.", "I had to work late yesterday."], "must has no past: [had to]."],
  ["You don't must park here.", ["You mustn't park here.", "You must not park here."], "Prohibition: [mustn't], no don't."],
  ["We will must leave early tomorrow.", ["We will have to leave early tomorrow.", "We'll have to leave early tomorrow.", "We must leave early tomorrow."], "must has no future: [will have to]."],
  ["He must goes to the doctor.", ["He must go to the doctor."], "Base form: must [go]."],
  ["Students must wearing a uniform.", ["Students must wear a uniform."], "Base form: must [wear]."],
  ["I'm musting go now.", ["I must go now.", "I've got to go now.", "I have to go now."], "Modals have no -ing form: I [must go]."],
  ["You must not to shout in the library.", ["You must not shout in the library.", "You mustn't shout in the library."], "[must not] + base form."]
] });
P({ id: "must-translate", lesson: "must", type: "translate", belt: 2, items: [
  T("Devo chiamare mia madre.", "lo dico io", ["I must call my mother.", "I must call my mum.", "I must phone my mother.", "I must phone my mum."], "A personal obligation: [must]."),
  T("Non devi dirlo a nessuno.", "", ["You mustn't tell anyone.", "You must not tell anyone.", "You mustn't tell anybody."], "Prohibition: [mustn't]."),
  T("I passeggeri devono allacciare le cinture.", "", ["Passengers must fasten their seat belts.", "Passengers must wear their seat belts."], "A rule: [must]."),
  T("Devi assolutamente provare questa torta!", "", ["You must try this cake!"], "A strong recommendation: [must try]."),
  T("Non dobbiamo arrivare in ritardo.", "è vietato", ["We mustn't be late.", "We must not be late.", "We mustn't arrive late."], "[mustn't be late]."),
  T("Devo ricordarmi di comprare il pane.", "", ["I must remember to buy bread.", "I must remember to buy some bread."], "[must remember to]."),
  T("Gli studenti devono spegnere il telefono.", "", ["Students must switch off their phones.", "Students must turn off their phones.", "Students must switch their phones off.", "Students must turn their phones off."], "A rule: [must switch off]."),
  T("Non devi correre in piscina.", "", ["You mustn't run by the pool.", "You mustn't run in the swimming pool area.", "You must not run by the pool.", "You mustn't run near the pool."], "Prohibition: [mustn't run]."),
  T("Devi vedere quel film!", "", ["You must see that film!", "You must see that movie!", "You must watch that film!"], "Recommendation: [must see]."),
  T("Devo davvero andare adesso.", "", ["I really must go now.", "I must really go now.", "I really have to go now."], "[I really must go].")
] });

/* ---------- have to and have got to ---------- */
P({ id: "have-to-translate", lesson: "have-to", type: "translate", belt: 2, items: [
  T("Mio padre deve lavorare il sabato.", "", ["My father has to work on Saturdays.", "My dad has to work on Saturdays.", "My father has to work on Saturday.", "My dad has to work on Saturday."], "External obligation, he: [has to]."),
  T("Ieri abbiamo dovuto aspettare due ore.", "", ["Yesterday we had to wait two hours.", "We had to wait two hours yesterday.", "We had to wait for two hours yesterday.", "Yesterday we had to wait for two hours."], "Past: [had to] (must has no past)."),
  T("Devi indossare la divisa?", "", ["Do you have to wear a uniform?", "Have you got to wear a uniform?"], "Question: [Do you have to] …?"),
  T("Domani dovrò alzarmi presto.", "", ["I'll have to get up early tomorrow.", "I will have to get up early tomorrow.", "Tomorrow I'll have to get up early."], "Future: [will have to]."),
  T("Ho dovuto prendere un taxi.", "", ["I had to take a taxi.", "I had to get a taxi."], "Past: [had to]."),
  T("Ha dovuto andare a piedi a casa.", "lei", ["She had to walk home."], "Past: [had to walk]."),
  T("Deve farlo lui?", "", ["Does he have to do it?", "Has he got to do it?"], "Question, he: [Does he have to] …?"),
  T("Odio dover alzarmi presto.", "", ["I hate having to get up early."], "After hate: the -ing form [having to]."),
  T("Devo andare dal dentista.", "ho un appuntamento", ["I have to go to the dentist.", "I've got to go to the dentist.", "I have got to go to the dentist.", "I have to go to the dentist's."], "External obligation: [have to / have got to]."),
  T("Hai mai dovuto parlare in pubblico?", "", ["Have you ever had to speak in public?"], "Present perfect: [Have you ever had to] …?")
] });
P({ id: "have-to-order", lesson: "have-to", type: "order", belt: 2, items: [
  ["has / she / to / work / late", ["She has to work late.", "Has she to work late?"], "He / she: [has to] + base form."],
  ["do / have / we / to / go", ["Do we have to go?", "We do have to go."], "Question: [Do we have to] …?"],
  ["had / walk / to / we / home", ["We had to walk home."], "Past: [had to]."],
  ["doesn't / he / have / to / come", ["He doesn't have to come."], "Not necessary: [doesn't have to]."],
  ["got / I've / to / go", ["I've got to go."], "Informal: [I've got to] go."],
  ["will / have / you / to / wait", ["You will have to wait.", "Will you have to wait?"], "Future: [will have to]."],
  ["did / to / you / pay / have", ["Did you have to pay?"], "Past question: [Did you have to] …?"],
  ["having / hate / I / to / get / up / early", ["I hate having to get up early."], "After hate: [having to]."],
  ["have / everyone / to / a / wear / helmet / does", ["Does everyone have to wear a helmet?"], "Question: [Does everyone have to] …? (everyone is singular)."],
  ["to / had / the / buses / because / we / walk / were / on / strike", ["We had to walk because the buses were on strike."], "Past obligation: [had to walk]."]
] });

/* ---------- mustn't and don't have to ---------- */
P({ id: "mustnt-sort", lesson: "mustnt-dont-have-to", type: "sort", belt: 3, instr: "Mustn't or don't have to? Is it forbidden, or just not necessary?", cats: ["mustn't (it's forbidden)", "don't have to (it isn't necessary)"], items: [
  ["You ___ smoke in the hospital.", 0, "It's forbidden: [mustn't]."], ["It's Sunday, so we ___ get up early.", 1, "There's no need: [don't have to]."],
  ["You ___ touch the paintings in the museum.", 0, "It's forbidden: [mustn't]."], ["The museum is free – you ___ pay.", 1, "Not necessary: [don't have to]."],
  ["You ___ tell anyone our secret.", 0, "It's forbidden: [mustn't]."], ["You ___ bring food: there's a café.", 1, "Not necessary: [don't have to]."],
  ["Drivers ___ use their phones while driving.", 0, "It's against the law: [mustn't]."], ["We ___ take a taxi: the station is just round the corner.", 1, "Not necessary: [don't have to]."],
  ["You ___ park here: it's a fire exit.", 0, "It's forbidden: [mustn't]."], ["You ___ come if you don't want to.", 1, "It's your choice: [don't have to]."],
  ["Students ___ cheat in exams.", 0, "It's against the rules: [mustn't]."], ["I ___ wear a uniform at my new school.", 1, "Not necessary: [don't have to]."]
] });
P({ id: "mustnt-errors", lesson: "mustnt-dont-have-to", type: "correct", belt: 3, items: [
  ["You don't have to smoke here: it's a petrol station!", ["You mustn't smoke here: it's a petrol station!", "You must not smoke here: it's a petrol station!"], "It's forbidden: [mustn't]."],
  ["It's free! You mustn't pay.", ["It's free! You don't have to pay.", "It's free! You needn't pay.", "It's free! You don't need to pay."], "Not necessary: [don't have to]."],
  ["She mustn't wear a uniform at her school – it's optional.", ["She doesn't have to wear a uniform at her school – it's optional.", "She doesn't need to wear a uniform at her school – it's optional."], "Optional = not necessary: [doesn't have to]."],
  ["You don't have to cross the road here: it's dangerous.", ["You mustn't cross the road here: it's dangerous.", "You shouldn't cross the road here: it's dangerous."], "Dangerous, so forbidden: [mustn't]."],
  ["We mustn't hurry – the film starts at nine.", ["We don't have to hurry – the film starts at nine.", "We needn't hurry – the film starts at nine.", "We don't need to hurry – the film starts at nine."], "No need: [don't have to]."],
  ["He doesn't must come to the meeting.", ["He doesn't have to come to the meeting.", "He doesn't need to come to the meeting."], "Not necessary: [doesn't have to]."],
  ["Yesterday we didn't must wear a tie.", ["Yesterday we didn't have to wear a tie.", "We didn't have to wear a tie yesterday."], "Past, not necessary: [didn't have to]."],
  ["You don't have to tell Mum – it's a surprise!", ["You mustn't tell Mum – it's a surprise!", "You must not tell Mum – it's a surprise!"], "It would spoil the surprise: [mustn't]."]
] });
P({ id: "mustnt-translate", lesson: "mustnt-dont-have-to", type: "translate", belt: 3, items: [
  T("Non devi toccarlo: è caldo!", "", ["You mustn't touch it: it's hot!", "You mustn't touch it, it's hot!", "You must not touch it: it's hot!", "Don't touch it: it's hot!"], "Forbidden: [mustn't]."),
  T("Non è necessario che tu venga.", "", ["You don't have to come.", "You needn't come.", "You don't need to come."], "Not necessary: [don't have to]."),
  T("Domenica non devo alzarmi presto.", "", ["On Sunday I don't have to get up early.", "I don't have to get up early on Sunday.", "I don't have to get up early on Sundays.", "On Sundays I don't have to get up early."], "No obligation: [don't have to]."),
  T("Non si deve fumare qui.", "", ["You mustn't smoke here.", "You must not smoke here.", "Smoking is not allowed here."], "A rule against something: [mustn't]."),
  T("Non abbiamo dovuto pagare.", "", ["We didn't have to pay.", "We did not have to pay.", "We didn't need to pay."], "Past, not necessary: [didn't have to]."),
  T("Non deve indossare la divisa.", "lui, non è obbligatorio", ["He doesn't have to wear a uniform.", "He doesn't need to wear a uniform."], "Not obligatory: [doesn't have to]."),
  T("Non devi dirlo a nessuno.", "è un segreto", ["You mustn't tell anyone.", "You must not tell anyone.", "You mustn't tell anybody."], "Forbidden: [mustn't]."),
  T("Non devi rispondere subito.", "puoi pensarci", ["You don't have to answer now.", "You don't have to answer straight away.", "You don't have to answer immediately.", "You needn't answer now."], "Not necessary: [don't have to]."),
  T("Non si deve usare il telefono durante l'esame.", "", ["You mustn't use your phone during the exam.", "You must not use your phone during the exam.", "You mustn't use your phone in the exam."], "A rule: [mustn't]."),
  T("Non è necessario prenotare.", "", ["You don't have to book.", "You don't need to book.", "You needn't book.", "You don't have to book in advance."], "Not necessary: [don't have to].")
] });

/* ---------- need and needn't ---------- */
P({ id: "need-mc", lesson: "need", type: "mc", belt: 3, items: [
  ["I didn't ___ wait: the doctor saw me immediately.", ["need to", "needn't", "must"], 0, "Not necessary, and not done: [didn't need to]."],
  ["We've got plenty of time. We ___ to hurry.", ["don't need", "mustn't", "needn't"], 0, "[don't need to] (needn't has no to)."],
  ["You ___ bring anything – we've got everything.", ["needn't", "needn't to", "don't need"], 0, "Modal needn't + base form: [needn't bring]."],
  ["She ___ to see a doctor about that cough.", ["needs", "need", "needn't"], 0, "She: [needs to]."],
  ["___ I bring my passport?", ["Do I need to", "Do I need", "Need I to"], 0, "Question: [Do I need to] …?"],
  ["You ___ have bought me flowers – but they're lovely, thank you!", ["needn't", "mustn't", "couldn't"], 0, "Done, but unnecessary: [needn't have] + past participle."],
  ["The car ___ washing – it's really dirty.", ["needs", "need", "needs to"], 0, "Passive meaning: [needs] + -ing (= needs to be washed)."],
  ["He ___ come to the meeting: we can manage without him.", ["doesn't need to", "doesn't need", "needn't to"], 0, "[doesn't need to] + base form."],
  ["Will I ___ a coat? – Yes, it's cold outside.", ["need", "need to", "needs"], 0, "need + noun: [need] a coat."],
  ["We ___ to leave early: the traffic is terrible.", ["need", "needn't", "needs"], 0, "We: [need to]."],
  ["We've got plenty of time, so we ___ hurry.", ["needn't", "mustn't", "can't"], 0, "No necessity: [needn't] + base form."]
] });
P({ id: "need-errors", lesson: "need", type: "correct", belt: 3, items: [
  ["You needn't to worry.", ["You needn't worry.", "You don't need to worry."], "Modal needn't + base form, no to: [needn't worry]."],
  ["She need to rest.", ["She needs to rest."], "Ordinary verb: she [needs] to."],
  ["Do I need bring my ID?", ["Do I need to bring my ID?"], "[need to] + base form."],
  ["He doesn't needs to come.", ["He doesn't need to come."], "After doesn't: base form [need]."],
  ["I needn't to have worried.", ["I needn't have worried.", "I didn't need to worry."], "[needn't have] + past participle."],
  ["The walls need paint.", ["The walls need painting.", "The walls need to be painted."], "Passive meaning: need [painting] / need to be painted."],
  ["We don't need hurry.", ["We don't need to hurry.", "We needn't hurry."], "[don't need to] + base form."],
  ["Need you any help?", ["Do you need any help?"], "need + noun is an ordinary verb: [Do you need] …?"],
  ["They didn't needed to pay.", ["They didn't need to pay."], "After didn't: base form [need]."],
  ["You needn't bring an umbrella yesterday.", ["You didn't need to bring an umbrella yesterday.", "You needn't have brought an umbrella yesterday."], "Past: [didn't need to] or needn't have + past participle."]
] });
P({ id: "need-translate", lesson: "need", type: "translate", belt: 3, items: [
  T("Ho bisogno di riposare.", "", ["I need to rest.", "I need to have a rest.", "I need some rest."], "[need to] + base form."),
  T("Non c'è bisogno che urli.", "", ["You needn't shout.", "You don't need to shout.", "You don't have to shout."], "[needn't] + base form."),
  T("Devo portare qualcosa?", "", ["Do I need to bring anything?", "Should I bring anything?", "Do I have to bring anything?"], "Question: [Do I need to] …?"),
  T("Non avevi bisogno di comprarmi un regalo!", "ma l'hai fatto", ["You needn't have bought me a present!", "You needn't have bought me a gift!"], "Done, but unnecessary: [needn't have bought]."),
  T("Non ho dovuto aspettare.", "", ["I didn't need to wait.", "I didn't have to wait."], "Not necessary, not done: [didn't need to]."),
  T("La macchina ha bisogno di essere lavata.", "", ["The car needs washing.", "The car needs to be washed."], "[needs washing]."),
  T("Ha bisogno di aiuto.", "lei", ["She needs help.", "She needs some help."], "need + noun: [needs help]."),
  T("Non c'è bisogno di prenotare.", "", ["You don't need to book.", "You needn't book.", "There's no need to book.", "You don't have to book."], "[don't need to] / needn't."),
  T("Hai bisogno di una mano?", "", ["Do you need a hand?", "Do you need any help?", "Do you need help?"], "[Do you need] + noun?"),
  T("Dobbiamo parlare.", "", ["We need to talk."], "[need to talk].")
] });

/* ---------- should, ought to, had better ---------- */
P({ id: "review-green", lesson: "should", type: "dialogue", belt: 3, title: "Planning a holiday", instr: "Read the whole dialogue first, then complete each gap with should, shouldn't, ought to or 'd better (had better) and the verb in brackets. Sometimes more than one answer is possible.",
  parts: [
    ["Jasmine", "There are some cheap flights to Madrid for the first weekend in June."],
    ["Daniel", "Great! We {1} (book) them straight away – prices go up every day."],
    ["Jasmine", "Which hotel {2} (we / choose)? There are so many!"],
    ["Daniel", "We {3} (choose) one too far from the centre, or we'll spend all our money on taxis."],
    ["Jasmine", "True. And you {4} (bring) your student card: museums are cheaper for students."],
    ["Daniel", "Good idea. Do you think I {5} (learn) a few words of Spanish before we go?"],
    ["Jasmine", "Yes, you {6} (try). People always appreciate it."],
    ["Daniel", "And we {7} (forget) the adapters for our phones, like last time!"],
    ["Jasmine", "Definitely not. Oh – and we {8} (check) the weather. It can be very hot in June."]
  ],
  gaps: [
    [["'d better book", "had better book", "should book", "ought to book"], "Urgent advice, or a bad result will follow: [we'd better book]."],
    [["should we choose"], "Asking for advice: [should we choose]?"],
    [["shouldn't choose", "should not choose", "ought not to choose", "'d better not choose", "had better not choose"], "Negative advice: [shouldn't choose]."],
    [["should bring", "ought to bring", "'d better bring", "had better bring"], "Advice: [should bring]."],
    [["should learn", "ought to learn"], "Asking for an opinion: [should] I learn?"],
    [["should try", "ought to try"], "Advice: [should try]."],
    [["'d better not forget", "had better not forget", "shouldn't forget", "should not forget", "mustn't forget"], "Negative of had better: [we'd better not forget] (not hadn't better)."],
    [["should check", "ought to check", "'d better check", "had better check"], "Advice: [should check]."]
  ] });
P({ id: "should-gap", lesson: "should", type: "gap", belt: 3, instr: "Complete the sentences with should, shouldn't, ought to or 'd better (had better) and the verb in brackets. Sometimes more than one answer is possible.", items: [
  ["You look terrible. You ___ (go) to bed early tonight.", [["should go", "ought to go", "had better go", "'d better go"]], "Advice: [should go]."],
  ["Last year I booked too late. We ___ (book) as soon as possible this time.", [["should book", "had better book", "'d better book", "ought to book", "must book"]], "Advice: [should book]."],
  ["Prices go up every day. We ___ (book) the flights straight away.", [["'d better book", "had better book", "should book"]], "Urgent advice: [had better book]."],
  ["You ___ (eat) so much sugar – it's bad for your teeth.", [["shouldn't eat", "should not eat", "ought not to eat"]], "Negative advice: [shouldn't eat]."],
  ["It's going to rain. You ___ (take) an umbrella.", [["'d better take", "had better take", "should take", "ought to take"]], "Advice with a warning: ['d better take]."],
  ["We ___ (be) late again, or the teacher will be angry.", [["'d better not be", "had better not be", "shouldn't be", "should not be"]], "Negative of had better: [had better not be]."],
  ["I think you ___ (apologise) to her.", [["should apologise", "ought to apologise", "should apologize", "ought to apologize"]], "Advice: [should apologise]."],
  ["The train leaves at eight, so they ___ (arrive) by ten.", [["should arrive", "ought to arrive"]], "Expectation: [should arrive]."],
  ["___ (I / tell) him the truth?", [["Should I tell"]], "Asking for advice: [Should I tell] …?"],
  ["You ___ (work) so hard. Take a break!", [["shouldn't work", "should not work"]], "Negative advice: [shouldn't work]."]
] });
P({ id: "should-translate", lesson: "should", type: "translate", belt: 3, items: [
  T("Dovresti andare dal dentista.", "", ["You should go to the dentist.", "You ought to go to the dentist.", "You should see a dentist.", "You should go to the dentist's."], "Advice: [should] + base form."),
  T("Non dovresti mangiare così tanto.", "", ["You shouldn't eat so much.", "You should not eat so much.", "You ought not to eat so much."], "Negative advice: [shouldn't]."),
  T("Faresti meglio a sbrigarti.", "", ["You'd better hurry.", "You had better hurry.", "You'd better hurry up.", "You had better hurry up."], "Strong advice: [had better] + base form."),
  T("Cosa dovrei fare?", "", ["What should I do?", "What ought I to do?"], "[What should I do]?"),
  T("Dovrebbero arrivare presto: il volo è atterrato.", "", ["They should arrive soon: the flight has landed.", "They should be here soon: the flight has landed.", "They should arrive soon, the flight has landed."], "Expectation: [should arrive]."),
  T("Faresti meglio a non dirglielo.", "", ["You'd better not tell him.", "You had better not tell him.", "You'd better not tell her.", "You had better not tell her."], "Negative: [had better not]."),
  T("Dovresti provare questo ristorante.", "", ["You should try this restaurant."], "[should try]."),
  T("Pensi che dovrei chiamarla?", "", ["Do you think I should call her?", "Do you think I should phone her?", "Do you think I ought to call her?"], "[Do you think I should] …?"),
  T("Dovremmo partire alle sei.", "", ["We should leave at six.", "We ought to leave at six."], "[should leave]."),
  T("Non dovresti guidare così veloce.", "", ["You shouldn't drive so fast.", "You should not drive so fast."], "[shouldn't drive].")
] });

/* ---------- shall ---------- */
P({ id: "shall-match", lesson: "shall", type: "halves", belt: 2, instr: "Match each sentence with the best reply.",
  left: ["It's cold in here.", "I can't carry all these bags.", "Shall we go to the cinema tonight?", "What shall we have for dinner?", "Let's take a break, shall we?", "I haven't got any money.", "Shall I phone you later?", "Where shall we meet?"],
  right: ["Yes, call me after seven.", "Good idea – I'm exhausted.", "Shall I lend you some?", "Outside the station, at eight.", "Shall I close the window?", "Sorry, I've got homework. Maybe tomorrow?", "Shall I help you?", "How about pasta?"],
  answers: ["e", "g", "f", "h", "b", "c", "a", "d"],
  why: ["An offer: [Shall I] close the window?", "An offer: [Shall I] help you?", "A reply to a suggestion with Shall we: accepting or refusing politely.", "Asking for a suggestion: What [shall we] …? – How about …?", "A tag after Let's: [shall we]? – Good idea.", "An offer: [Shall I] lend you some?", "An offer: Shall I phone? – Yes, call me …", "Asking for a suggestion: Where [shall we] meet?"] });
P({ id: "shall-translate", lesson: "shall", type: "translate", belt: 2, items: [
  T("Ti aiuto?", "offerta", ["Shall I help you?"], "An offer: [Shall I] …?"),
  T("Andiamo al parco?", "proposta", ["Shall we go to the park?"], "A suggestion: [Shall we] …?"),
  T("Cosa facciamo stasera?", "", ["What shall we do tonight?", "What shall we do this evening?"], "Asking for a suggestion: [What shall we do]?"),
  T("Apro la finestra?", "", ["Shall I open the window?"], "An offer: [Shall I] …?"),
  T("Facciamo una pausa, va bene?", "", ["Let's take a break, shall we?", "Let's have a break, shall we?"], "Let's …, [shall we]?"),
  T("Dove ci vediamo?", "", ["Where shall we meet?"], "[Where shall we meet]?"),
  T("Ti chiamo domani?", "", ["Shall I call you tomorrow?", "Shall I phone you tomorrow?", "Shall I ring you tomorrow?"], "An offer: [Shall I call] you?"),
  T("A che ora partiamo?", "chiediamo un'opinione", ["What time shall we leave?", "When shall we leave?"], "[What time shall we] …?"),
  T("Ordiniamo una pizza?", "", ["Shall we order a pizza?", "Shall we order pizza?"], "[Shall we order] …?"),
  T("Ti porto qualcosa da bere?", "", ["Shall I get you something to drink?", "Shall I bring you something to drink?", "Shall I get you a drink?"], "An offer: [Shall I get] you …?")
] });

/* ---------- will and would ---------- */
P({ id: "will-would-translate", lesson: "will-would", type: "translate", belt: 3, items: [
  T("Ti aiuto io con i compiti.", "decido ora", ["I'll help you with your homework.", "I will help you with your homework.", "I'll help you with the homework."], "A decision made now: [I'll] help."),
  T("Ti andrebbe di venire a cena?", "", ["Would you like to come to dinner?", "Would you like to come for dinner?", "Would you like to come round for dinner?"], "Invitation: [Would you like to] …?"),
  T("La porta non si apre.", "", ["The door won't open.", "The door will not open."], "A thing that refuses: [won't open]."),
  T("Preferirei restare a casa.", "", ["I'd rather stay at home.", "I would rather stay at home.", "I'd prefer to stay at home.", "I would prefer to stay at home.", "I'd rather stay home."], "Preference: [would rather] + base form."),
  T("Mi chiudi la porta, per favore?", "", ["Will you close the door, please?", "Would you close the door, please?", "Could you close the door, please?", "Will you shut the door, please?", "Would you shut the door, please?"], "Request: [Will / Would you] …?"),
  T("Da bambino andavo sempre al mare con i nonni.", "", ["When I was a child I would always go to the seaside with my grandparents.", "When I was a child I always went to the seaside with my grandparents.", "When I was a child I used to go to the seaside with my grandparents.", "As a child I would always go to the seaside with my grandparents."], "Past habit: [would] (or used to)."),
  T("Non ha voluto dirmi niente.", "lui", ["He wouldn't tell me anything.", "He would not tell me anything.", "He refused to tell me anything."], "Past refusal: [wouldn't tell]."),
  T("Arriverò alle otto.", "", ["I'll arrive at eight.", "I will arrive at eight.", "I'll be there at eight.", "I will be there at eight."], "Future: [I'll arrive]."),
  T("Se avessi tempo, imparerei il giapponese.", "", ["If I had time, I would learn Japanese.", "If I had time, I'd learn Japanese.", "If I had the time, I would learn Japanese.", "If I had the time, I'd learn Japanese."], "Second conditional: [would learn]."),
  T("Prometto che non lo dirò a nessuno.", "", ["I promise I won't tell anyone.", "I promise I won't tell anybody.", "I promise I will not tell anyone.", "I promise not to tell anyone."], "Promise: [won't tell].")
] });
P({ id: "will-would-errors", lesson: "will-would", type: "correct", belt: 3, items: [
  ["I'd rather to stay at home.", ["I'd rather stay at home.", "I would rather stay at home."], "[would rather] + base form, no to."],
  ["Would you like come with us?", ["Would you like to come with us?"], "[Would you like to] + base form."],
  ["I will to call you tomorrow.", ["I will call you tomorrow.", "I'll call you tomorrow."], "[will] + base form, no to."],
  ["If I had more money, I will buy a car.", ["If I had more money, I would buy a car.", "If I had more money, I'd buy a car."], "Second conditional: [would buy]."],
  ["The car won't to start.", ["The car won't start.", "The car will not start."], "[won't] + base form."],
  ["Do you would like a drink?", ["Would you like a drink?"], "Question: [Would you like] …? – no do."],
  ["She wills be here soon.", ["She will be here soon.", "She'll be here soon."], "No -s after a modal: [will]."],
  ["I'd rather you don't smoke here.", ["I'd rather you didn't smoke here.", "I would rather you didn't smoke here."], "would rather + another person + past simple: [didn't smoke]."],
  ["Wait, I help you!", ["Wait, I'll help you!", "Wait, I will help you!"], "A decision or offer made now: [I'll] help."],
  ["Would you mind to open the window?", ["Would you mind opening the window?"], "[Would you mind] + -ing."]
] });

/* ---------- deduction in the present ---------- */
P({ id: "deduction-gap", lesson: "deduction", type: "gap", belt: 4, instr: "Complete the sentences with must, can't, may, might or could and the verb in brackets. Sometimes more than one answer is possible.", items: [
  ["I've been trying to call her all day. She ___ (be) very busy.", [["must be"]], "A confident conclusion: [must be]."],
  ["That ___ (be) John's sister: John doesn't have a sister.", [["can't be", "cannot be"]], "Impossible: [can't be]."],
  ["The lights are off and nobody answers. They ___ (be) out.", [["must be"]], "Strong evidence: [must be]."],
  ["I'm not sure where my keys are. They ___ (be) in the car.", [["might be", "may be", "could be"]], "Possibility: [might be]."],
  ["He's got a Ferrari. He ___ (earn) a lot of money.", [["must earn"]], "A logical conclusion: [must earn]."],
  ["You ___ (be) hungry already – you've just had lunch!", [["can't be", "cannot be"]], "Impossible: [can't be]."],
  ["Someone's at the door. It ___ (be) the postman, or maybe Grandma.", [["might be", "may be", "could be"]], "One of several possibilities: [might be]."],
  ["She's wearing a wedding ring. She ___ (be) married.", [["must be"]], "Strong evidence: [must be]."],
  ["They ___ (live) here: the house is empty and the garden is a jungle.", [["can't live", "cannot live", "can't be living"]], "Impossible: [can't live]."],
  ["Take your coat. It ___ (get) cold later.", [["might get", "may get", "could get"]], "Possibility: [might get]."]
] });
P({ id: "deduction-sort", lesson: "deduction", type: "sort", belt: 4, instr: "How sure is the speaker? Choose the meaning of the modal in each sentence.", cats: ["I'm sure it's true", "it's possible", "I'm sure it isn't true"], items: [
  ["She must be tired after the trip.", 0, "[must]: a confident conclusion."], ["He can't be at school: it's Sunday.", 2, "[can't]: impossible."],
  ["It might rain this afternoon.", 1, "[might]: possible."], ["That could be the answer.", 1, "[could]: possible."],
  ["You must be joking!", 0, "[must]: I'm sure (I can't believe it's serious)."], ["That can't be right.", 2, "[can't]: impossible."],
  ["She may be in the library.", 1, "[may]: possible."], ["They must have a lot of money.", 0, "[must]: a confident conclusion."],
  ["He might not know the way.", 1, "[might not]: it's possible that he doesn't."], ["This can't be the right house.", 2, "[can't]: impossible."],
  ["The keys must be in your bag.", 0, "[must]: I'm sure."], ["It could be dangerous.", 1, "[could]: possible."]
] });
P({ id: "deduction-errors", lesson: "deduction", type: "correct", belt: 4, items: [
  ["He mustn't be at home: his car isn't there.", ["He can't be at home: his car isn't there.", "He can't be at home, his car isn't there."], "The opposite of must in deduction is [can't], not mustn't."],
  ["She must to be very rich.", ["She must be very rich."], "[must] + base form."],
  ["It can rain later – take an umbrella.", ["It might rain later – take an umbrella.", "It may rain later – take an umbrella.", "It could rain later – take an umbrella."], "One particular possibility: [might / may / could], not can."],
  ["That can't is true.", ["That can't be true.", "That cannot be true."], "Base form: can't [be]."],
  ["They must are on holiday.", ["They must be on holiday."], "Base form: must [be]."],
  ["You must be joke!", ["You must be joking!"], "Something happening now: must be [joking]."],
  ["He doesn't can be the thief: he was with me.", ["He can't be the thief: he was with me.", "He can't be the thief, he was with me."], "[can't], no do."],
  ["She might is ill.", ["She might be ill.", "She may be ill."], "Base form: might [be]."]
] });

/* ---------- modal verbs in the past ---------- */
P({ id: "past-translate", lesson: "past-modals", type: "translate", belt: 4, items: [
  T("Deve aver perso il treno.", "lui", ["He must have missed the train."], "Certain about the past: [must have] + past participle."),
  T("Non può averlo detto lei.", "", ["She can't have said it.", "She can't have said that.", "She cannot have said that.", "She couldn't have said that."], "Impossible in the past: [can't have said]."),
  T("Avrei dovuto studiare di più.", "", ["I should have studied more.", "I ought to have studied more."], "Regret: [should have studied]."),
  T("Avresti potuto dirmelo!", "", ["You could have told me!"], "Criticism: [could have told]."),
  T("Forse si è dimenticato.", "lui", ["He might have forgotten.", "He may have forgotten.", "Maybe he forgot.", "Maybe he has forgotten."], "Past possibility: [might have forgotten]."),
  T("Non avresti dovuto urlare.", "", ["You shouldn't have shouted.", "You should not have shouted."], "Criticism: [shouldn't have shouted]."),
  T("Non c'era bisogno che cucinassi: avevamo già mangiato.", "", ["You needn't have cooked: we had already eaten.", "You needn't have cooked, we had already eaten.", "You didn't need to cook: we had already eaten."], "Done, but unnecessary: [needn't have cooked]."),
  T("Deve aver piovuto stanotte.", "", ["It must have rained last night.", "It must have rained during the night."], "[must have rained]."),
  T("Sarei potuto venire, ma nessuno mi ha invitato.", "", ["I could have come, but nobody invited me.", "I could have come but nobody invited me.", "I could have come, but no one invited me."], "A possibility that didn't happen: [could have come]."),
  T("Non possono averti visto.", "", ["They can't have seen you.", "They cannot have seen you.", "They couldn't have seen you."], "Impossible: [can't have seen].")
] });
