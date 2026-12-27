/* Verb Tenses Dojo — more exercises of each type for the contrasts (present and past), so that every
   battery practises one type only: word order, sentence building, transformation, translation, error
   correction and dialogue completion. Formats: see engine.js. */
(function (D) {
const Q = "Write a complete sentence with the words given. Use the correct tense.";

D.extend("ps-vs-pc", [
  ["q", 1, Q, "my brother / usually / walk / to school", ["My brother usually walks to school."], "‘Usually’: a habit, present simple."],
  ["q", 2, Q, "look! / it / snow", ["Look! It's snowing.", "Look! It is snowing."], "‘Look!’: happening now, present continuous."],
  ["q", 2, Q, "I / not / understand / this word", ["I don't understand this word.", "I do not understand this word."], "Understand is a state verb: present simple."],
  ["q", 2, Q, "this week / Dad / work / from home", ["This week Dad is working from home.", "Dad is working from home this week."], "A temporary situation: present continuous."],
  ["q", 3, Q, "what / you / usually / do / on Saturdays?", ["What do you usually do on Saturdays?"], "A routine: present simple question."],
  ["o", 1, "She plays tennis every Sunday.", [], "A routine: present simple; the time expression at the end."],
  ["o", 1, "They are watching a film now.", [], "Now: present continuous (be + -ing)."],
  ["o", 2, "Why are you wearing a coat today?", [], "Wh- word + are + subject + -ing."],
  ["o", 2, "We don't usually eat meat.", [], "Usually goes after don't, before the main verb."],
  ["o", 2, "What does this word mean?", [], "Mean is a state verb: does + subject + mean."]
]);

D.extend("pps-vs-ppc", [
  ["t", 2, "Rewrite the sentence with the present perfect continuous and for.", "I started waiting at two. It's four now.", "I ___ for two hours.", ["have been waiting"], "Duration up to now: present perfect continuous + for."],
  ["t", 3, "Rewrite the sentence with the present perfect simple.", "I've been reading the book. I've reached the end.", "I ___ the book.", ["have read", "have finished"], "A completed result: present perfect simple."],
  ["t", 3, "Rewrite the sentence with how long.", "She has been learning Chinese since 2020.", "How long ___ Chinese?", ["has she been learning"], "How long + present perfect continuous."],
  ["t", 3, "Rewrite the sentence with how many.", "He has written some emails this morning.", "How many emails ___ this morning?", ["has he written"], "How many: the result, present perfect simple."],
  ["t", 4, "Rewrite the sentence with since.", "We moved here five years ago and we still live here.", "We ___ here since we moved.", ["have lived", "have been living"], "Since + present perfect (live can be simple or continuous)."],
  ["i", 2, "Aspetto da un'ora.", "I ___ for an hour.", ["have been waiting"], "Da + duration with an action still going on: present perfect continuous."],
  ["i", 2, "Ho letto tre libri quest'estate.", "I ___ three books this summer.", ["have read"], "How many: present perfect simple."],
  ["i", 3, "Ci conosciamo da anni.", "We ___ each other for years.", ["have known"], "Know is a state verb: present perfect simple, not continuous."],
  ["i", 3, "Hai pianto? Hai gli occhi rossi.", "___ ? Your eyes are red.", ["Have you been crying"], "A visible side effect of an activity: present perfect continuous."],
  ["i", 4, "Lavoro qui da settembre.", "I ___ here since September.", ["have been working", "have worked"], "Da + a point in time: present perfect with since."],
  ["q", 2, Q, "I / paint / the kitchen / all morning", ["I've been painting the kitchen all morning.", "I have been painting the kitchen all morning."], "All morning: the activity, present perfect continuous."],
  ["q", 2, Q, "she / already / finish / her homework", ["She has already finished her homework.", "She's already finished her homework."], "Already: a result, present perfect simple."],
  ["q", 3, Q, "how long / you / study / English?", ["How long have you been studying English?", "How long have you studied English?"], "How long + present perfect (continuous)."],
  ["q", 3, Q, "they / not / sleep / well / recently", ["They haven't been sleeping well recently.", "They have not been sleeping well recently.", "They haven't slept well recently."], "Recently: present perfect (continuous)."]
]);

D.extend("pp-vs-ps", [
  ["q", 2, Q, "I / see / that film / last week", ["I saw that film last week."], "Last week: a finished time, past simple."],
  ["q", 2, Q, "you / ever / be / to Japan?", ["Have you ever been to Japan?"], "Ever: experience, present perfect."],
  ["q", 3, Q, "she / live / in Rome / since 2019", ["She has lived in Rome since 2019.", "She's lived in Rome since 2019.", "She has been living in Rome since 2019."], "Since: present perfect."],
  ["i", 2, "Ieri ho perso le chiavi.", "Yesterday I ___ my keys.", ["lost"], "Yesterday: past simple."],
  ["i", 2, "Non ho ancora finito.", "I ___ yet.", ["have not finished"], "Yet: present perfect."],
  ["i", 3, "Quando sei arrivato?", "When ___ ?", ["did you arrive"], "When asks about a finished time: past simple."],
  ["i", 3, "Sono già stato a Londra due volte.", "I ___ to London twice.", ["have already been", "have been"], "Experience: present perfect."],
  ["i", 4, "Ho conosciuto Marco nel 2015.", "I ___ Marco in 2015.", ["met"], "In 2015: past simple."],
  ["o", 2, "Have you finished your homework yet?", [], "Have + subject + past participle; yet at the end."],
  ["o", 2, "I lost my phone yesterday.", ["Yesterday I lost my phone."], "Yesterday: past simple."],
  ["o", 3, "She has never been to Paris.", [], "Never between has and the past participle."],
  ["o", 3, "When did you buy that jacket?", [], "When + did + subject + base form."],
  ["o", 3, "We have known each other since school.", [], "Since: present perfect."]
]);

D.extend("pst-vs-pcont", [
  ["e", 2, "[I was having] [a shower] [when the phone was ringing].", 2, ["when the phone rang"], "The short action that interrupts: past simple."],
  ["e", 3, "[While I walked] [home,] [I saw an accident].", 0, ["While I was walking"], "The longer background action: past continuous."],
  ["t", 2, "Join the sentences with when.", "I was cooking. The lights went out.", "I ___ when the lights went out.", ["was cooking"], "Background action: past continuous; interruption: past simple."],
  ["t", 3, "Join the sentences with while.", "She was reading. Her brother was playing video games.", "She was reading ___ video games.", ["while her brother was playing"], "Two actions in progress at the same time: while + past continuous."],
  ["t", 3, "Rewrite the sentence starting with While.", "The phone rang during my dinner.", "While ___ dinner, the phone rang.", ["I was having", "I was eating"], "While + past continuous for the background."],
  ["t", 3, "Rewrite the question about the background action.", "At eight o'clock he was in the middle of his homework.", "What ___ at eight o'clock?", ["was he doing"], "In progress at a past time: past continuous."],
  ["t", 4, "Join the sentences with as soon as.", "The film ended. We left.", "We ___ as soon as the film ended.", ["left"], "One action after the other: past simple."],
  ["q", 2, Q, "what / you / do / at ten last night?", ["What were you doing at ten last night?"], "At a past moment: past continuous."],
  ["q", 2, Q, "I / break / my arm / while / I / ski", ["I broke my arm while I was skiing."], "Short action: past simple; background: past continuous."],
  ["q", 3, Q, "when / I / arrive / everyone / dance", ["When I arrived, everyone was dancing.", "Everyone was dancing when I arrived."], "In progress when I arrived: past continuous."],
  ["q", 3, Q, "it / rain / so / we / stay / at home", ["It was raining, so we stayed at home."], "Background: past continuous; decision: past simple."],
  ["o", 2, "I was sleeping when you called.", [], "Background: was + -ing; interruption: past simple."],
  ["o", 2, "What were you doing at midnight?", [], "Wh- + were + subject + -ing."],
  ["o", 3, "While she was driving, it started to snow.", ["It started to snow while she was driving."], "While + past continuous."],
  ["o", 3, "He fell asleep while he was watching TV.", ["While he was watching TV, he fell asleep."], "Short action + while + past continuous."]
]);

D.extend("pst-vs-ppf", [
  ["t", 3, "Join the sentences with when. Use the past perfect.", "The train left. Then we arrived at the station.", "When we arrived at the station, the train ___.", ["had left", "had already left"], "First action: past perfect."],
  ["t", 3, "Join the sentences with because.", "She was tired. She hadn't slept the night before.", "She was tired because she ___ the night before.", ["had not slept"], "An earlier cause: past perfect."],
  ["t", 3, "Rewrite with never … before.", "It was my first time on a plane.", "I ___ on a plane before.", ["had never been", "had never flown"], "Experience up to a past moment: past perfect."],
  ["t", 4, "Join the sentences with after.", "I finished my homework. Then I went out.", "After I ___ my homework, I went out.", ["had finished", "finished"], "After: past perfect (or past simple, as the order is clear)."],
  ["t", 4, "Join the sentences with by the time.", "The film started. Then we got to the cinema.", "By the time we got to the cinema, the film ___.", ["had started", "had already started"], "By the time + past perfect in the main clause."],
  ["q", 3, Q, "when / I / get / home / everyone / go / to bed", ["When I got home, everyone had gone to bed."], "Earlier action: past perfect."],
  ["q", 3, Q, "I / not / recognise / him / because / he / grow / a beard", ["I didn't recognise him because he had grown a beard.", "I didn't recognize him because he had grown a beard."], "The cause happened before: past perfect."],
  ["q", 3, Q, "she / already / leave / when / I / phone", ["She had already left when I phoned.", "She'd already left when I phoned."], "Already: past perfect."],
  ["q", 4, Q, "we / never / see / such a beautiful beach", ["We had never seen such a beautiful beach."], "Experience up to that moment: past perfect."],
  ["o", 3, "When I arrived, the party had finished.", ["The party had finished when I arrived."], "Earlier action: had + past participle."],
  ["o", 3, "She had never seen snow before.", [], "Never between had and the past participle."],
  ["o", 3, "I realised I had left my keys at home.", [], "The earlier action: past perfect."],
  ["o", 4, "By the time we got there, the shop had closed.", ["The shop had closed by the time we got there."], "By the time + past perfect."]
]);

D.extend("pcont-vs-ppf", [
  ["j", 3, "When I arrived, she had been cooking for an hour.", true, [], "Correct: had been + -ing for an activity that lasted up to a past moment."],
  ["e", 3, "[He was tired] [because he was running] [for two hours].", 1, ["because he had been running"], "Duration up to a past moment: past perfect continuous."],
  ["e", 4, "[When I saw her,] [she was crying] [all morning].", 1, ["she had been crying"], "All morning, before I saw her: past perfect continuous."],
  ["t", 3, "Rewrite with for. Use the past perfect continuous.", "They started playing at three. At five the storm began.", "They ___ for two hours when the storm began.", ["had been playing"], "Duration up to a past moment."],
  ["t", 3, "Rewrite the cause with the past perfect continuous.", "His hands were dirty. He had spent the morning in the garden.", "His hands were dirty because he ___ in the garden.", ["had been working", "had been gardening", "had been digging"], "An earlier activity with a visible result."],
  ["t", 4, "Rewrite with while. Use the past continuous.", "The bell rang during her speech.", "While she ___, the bell rang.", ["was speaking", "was giving her speech", "was talking"], "In progress at that moment: past continuous."],
  ["t", 4, "Rewrite with how long.", "She had been waiting since nine when the bus came.", "How long ___ when the bus came?", ["had she been waiting"], "How long + past perfect continuous."],
  ["i", 3, "Quando sono arrivato, pioveva.", "When I arrived, it ___.", ["was raining"], "In progress at that moment: past continuous."],
  ["i", 3, "Pioveva da ore quando sono arrivato.", "It ___ for hours when I arrived.", ["had been raining"], "For hours, up to that moment: past perfect continuous."],
  ["i", 4, "Era stanca perché aveva studiato tutto il giorno.", "She was tired because she ___ all day.", ["had been studying"], "An earlier activity that explains the result."],
  ["i", 4, "Mentre guidavo, ascoltavo la radio.", "While I ___, I was listening to the radio.", ["was driving"], "Two actions in progress: past continuous."],
  ["d", 4, "Two friends are talking about a party.", [["Tom", "Why was Anna so upset at the party?"], ["Mia", "She ___ (wait) for her boyfriend for two hours, and when he finally arrived he ___ (laugh) with another girl."], ["Tom", "Oh no! What ___ (she / do) when you saw her?"], ["Mia", "She was sitting in the garden."]], [["had been waiting"], ["was laughing"], ["was she doing"]], "Duration before a past moment: past perfect continuous; in progress at that moment: past continuous."]
]);

D.extend("ppf-vs-ppfc", [
  ["e", 4, "[By noon] [she had been writing] [five emails].", 1, ["she had written"], "How many (five emails): past perfect simple."],
  ["j", 4, "We had been knowing each other for years when we got married.", false, ["We had known each other for years when we got married."], "Know is a state verb: past perfect simple, not continuous."],
  ["t", 4, "Rewrite with how many. Use the past perfect simple.", "By the end of the day he had made a lot of phone calls.", "How many phone calls ___ by the end of the day?", ["had he made"], "How many: the result, past perfect simple."],
  ["t", 4, "Rewrite with the past perfect continuous and for.", "She started running at six. She stopped at seven.", "She ___ for an hour when she stopped.", ["had been running"], "Duration of an activity: past perfect continuous."],
  ["t", 4, "Rewrite to focus on the result.", "I had been reading the report all afternoon, and I reached the last page at six.", "By six I ___ the report.", ["had read", "had finished"], "A completed result: past perfect simple."],
  ["t", 5, "Rewrite to focus on the activity.", "His face was red. He had done a lot of exercise.", "His face was red because he ___.", ["had been exercising", "had been doing exercise", "had been working out"], "A visible effect of an activity: past perfect continuous."],
  ["i", 4, "Aveva lavorato tutto il giorno ed era esausto.", "He ___ all day and he was exhausted.", ["had been working"], "Activity and its effect: past perfect continuous."],
  ["i", 4, "Avevamo visitato tre musei prima di pranzo.", "We ___ three museums before lunch.", ["had visited"], "How many: past perfect simple."],
  ["i", 5, "Si conoscevano da anni.", "They ___ each other for years.", ["had known"], "State verb: past perfect simple."],
  ["i", 5, "Nevicava da giorni quando siamo arrivati.", "It ___ for days when we arrived.", ["had been snowing"], "Duration: past perfect continuous."],
  ["d", 5, "Two colleagues are talking about yesterday.", [["Ben", "You looked exhausted when you got to the meeting."], ["Sara", "I was! I ___ (drive) for six hours, and I ___ (not / eat) anything since breakfast."], ["Ben", "And had you prepared the presentation?"], ["Sara", "Yes, I ___ (finish) it the night before, luckily."]], [["had been driving"], ["had not eaten"], ["had finished"]], "Duration: past perfect continuous; result and negative with since: past perfect simple."]
]);

})(window.TenseDojo);
