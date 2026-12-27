/* Verb Tenses Dojo — more exercises of each type for the future contrasts, the mixed tenses, the challenges
   and the tenses that had too few of a type for a battery of its own. Formats: see engine.js. */
(function (D) {
const Q = "Write a complete sentence with the words given. Use the correct tense.";

D.extend("will-vs-going-to", [
  ["i", 2, "Che freddo! Chiudo la finestra.", "It's so cold! I ___ the window.", ["will close", "will shut"], "A decision made now: will."],
  ["i", 2, "Quest'estate andremo in Spagna: abbiamo già prenotato.", "This summer we ___ to Spain: we've already booked.", ["are going to go", "are going"], "A plan already made: going to (or present continuous)."],
  ["i", 3, "Guarda quelle nuvole! Sta per piovere.", "Look at those clouds! It ___ rain.", ["is going to"], "A prediction from present evidence: going to."],
  ["i", 3, "Penso che vincerà l'Italia.", "I think Italy ___.", ["will win"], "An opinion about the future: I think + will."],
  ["q", 2, Q, "I / help / you / with those bags", ["I'll help you with those bags.", "I will help you with those bags."], "An offer made now: will."],
  ["q", 2, Q, "we / visit / our grandparents / next weekend (plan)", ["We're going to visit our grandparents next weekend.", "We are going to visit our grandparents next weekend."], "A plan: going to."],
  ["q", 3, Q, "be careful! / you / fall", ["Be careful! You're going to fall.", "Be careful! You are going to fall."], "Evidence now: going to."],
  ["q", 3, Q, "I'm sure / you / pass / the exam", ["I'm sure you'll pass the exam.", "I'm sure you will pass the exam."], "A prediction based on opinion: will."],
  ["o", 2, "I think it will rain tomorrow.", [], "I think + will."],
  ["o", 2, "We are going to buy a new car.", [], "A plan: be going to + base form."],
  ["o", 3, "Are you going to tell her the truth?", [], "Question: are + subject + going to."],
  ["o", 3, "I'll call you when I get home.", [], "A promise: will; when + present simple."]
]);

D.extend("will-vs-pcont-future", [
  ["e", 2, "[I will meet] [Sara at six] [– we arranged it yesterday].", 0, ["I am meeting"], "A fixed arrangement: present continuous."],
  ["e", 3, "[What are you doing] [tonight?] [– I don't know, maybe I'm watching a film].", 2, ["I don't know, maybe I'll watch a film"], "No arrangement, a decision maybe: will."],
  ["e", 3, "[Wait,] [I'm helping you] [with that box].", 1, ["I'll help you"], "An offer made now: will."],
  ["i", 2, "Domani sera vado al cinema con Luca.", "Tomorrow evening I ___ to the cinema with Luca.", ["am going"], "An arrangement with someone: present continuous."],
  ["i", 2, "Ti presto io i soldi.", "I ___ you the money.", ["will lend"], "An offer: will."],
  ["i", 3, "A che ora parti domani?", "What time ___ tomorrow?", ["are you leaving"], "An arrangement: present continuous."],
  ["i", 3, "Probabilmente arriverò tardi.", "I ___ late.", ["will probably be", "will probably arrive"], "A prediction: will probably (probably after will)."],
  ["q", 2, Q, "I / play / tennis / with Tom / on Saturday (arranged)", ["I'm playing tennis with Tom on Saturday.", "I am playing tennis with Tom on Saturday."], "Arrangement: present continuous."],
  ["q", 3, Q, "don't worry / I / not / tell / anyone", ["Don't worry, I won't tell anyone.", "Don't worry, I will not tell anyone."], "A promise: won't."],
  ["q", 3, Q, "they / get / married / in June", ["They're getting married in June.", "They are getting married in June."], "A fixed plan: present continuous."],
  ["q", 3, Q, "the phone's ringing / I / answer / it", ["The phone's ringing. I'll answer it.", "The phone's ringing, I'll answer it."], "A decision now: will."],
  ["d", 3, "Two friends are making plans.", [["Ana", "___ (you / do) anything on Friday evening?"], ["Ben", "Yes, I ___ (have) dinner with my parents. Why?"], ["Ana", "Oh, never mind. I ___ (ask) Carlo, then."]], [["Are you doing"], ["am having"], ["will ask"]], "Arrangements: present continuous; a decision made now: will."]
]);

D.extend("will-vs-fcont", [
  ["e", 3, "[Don't call me at nine:] [I will watch] [the match].", 1, ["I will be watching"], "In progress at a future moment: future continuous."],
  ["e", 3, "[This time tomorrow] [we will lie] [on the beach].", 1, ["we will be lying"], "In progress at a future time: future continuous."],
  ["e", 4, "[At this time next week] [I'll lie] [on a beach in Greece].", 1, ["I'll be lying", "I will be lying"], "In progress at a future time: future continuous."],
  ["t", 3, "Rewrite with the future continuous.", "At eight tomorrow I'll be in the middle of my exam.", "At eight tomorrow I ___ my exam.", ["will be taking", "will be doing", "will be sitting"], "In progress at a future moment."],
  ["t", 3, "Make a polite question about plans.", "Are you going to use the car tonight?", "___ the car tonight?", ["Will you be using"], "Future continuous for polite questions about plans."],
  ["t", 4, "Rewrite with will (a decision now).", "I've decided at this moment to go with you.", "OK, I ___ with you.", ["will go", "will come"], "Decision now: will."],
  ["t", 4, "Rewrite with the future continuous.", "Our plane leaves at six and lands at ten. At eight…", "At eight we ___ over the Alps.", ["will be flying"], "In progress at a future time."],
  ["d", 4, "Two colleagues are talking.", [["Lisa", "Can I call you tomorrow at ten?"], ["Mark", "Better not – I ___ (drive) to Milan then. But I ___ (call) you as soon as I arrive."], ["Lisa", "Great. ___ (you / go) past the office on your way back?"]], [["will be driving"], ["will call"], ["Will you be going"]], "In progress then: future continuous; a promise: will; a question about plans: future continuous."]
]);

D.extend("will-vs-fperf", [
  ["e", 4, "[By the time you arrive,] [I will finish] [the report].", 1, ["I will have finished"], "Completed before a future moment: future perfect."],
  ["e", 4, "[By next June] [they will build] [the new bridge].", 1, ["they will have built"], "By + future time: future perfect."],
  ["e", 4, "[Call me tomorrow] [and I will have told] [you the news].", 1, ["and I will tell"], "A simple future action, not completed before another: will."],
  ["t", 4, "Rewrite with the future perfect.", "I'll finish the book before Friday.", "By Friday I ___ the book.", ["will have finished", "will have read"], "By + future time: future perfect."],
  ["t", 4, "Rewrite with the future perfect.", "They will leave before we get there.", "When we get there, they ___.", ["will have left"], "Completed before another future moment."],
  ["t", 4, "Rewrite with by the end of the year.", "She'll save 2,000 euros this year.", "By the end of the year she ___ 2,000 euros.", ["will have saved"], "Future perfect for a total."],
  ["t", 5, "Rewrite with the future perfect.", "In June it will be ten years since we got married.", "In June we ___ married for ten years.", ["will have been"], "Duration up to a future moment."],
  ["i", 4, "Entro domani avrò finito.", "By tomorrow I ___.", ["will have finished"], "Entro + future: future perfect."],
  ["i", 4, "Ti chiamo appena arrivo.", "I ___ you as soon as I arrive.", ["will call"], "A promise: will."],
  ["i", 5, "Quando arriverai, la festa sarà già finita.", "When you arrive, the party ___.", ["will have already finished", "will already have finished", "will have finished", "will have ended"], "Completed before a future moment: future perfect."],
  ["i", 5, "Per le otto avrà cucinato la cena.", "By eight she ___ dinner.", ["will have cooked", "will have made"], "By eight: future perfect."],
  ["d", 5, "Two students are talking about the summer.", [["Leo", "Will you be free in August?"], ["Ana", "Yes! By then I ___ (finish) all my exams, so I ___ (have) lots of time."], ["Leo", "Great. I ___ (send) you the details of the trip tonight."]], [["will have finished"], ["will have"], ["will send"]], "Completed before August: future perfect; simple future: will."]
]);

D.extend("fperf-vs-fperfc", [
  ["e", 5, "[By next month] [I will have been working] [here for ten projects].", 1, ["I will have worked on"], "How many (ten projects): future perfect simple."],
  ["e", 5, "[In May] [she will have taught] [here for twenty years, and she's still teaching].", 1, ["she will have been teaching"], "Duration of an activity that continues: future perfect continuous."],
  ["e", 5, "[By the time he retires,] [he will have been writing] [thirty books].", 1, ["he will have written"], "A number (thirty books): future perfect simple."],
  ["t", 5, "Rewrite with the future perfect continuous and for.", "I started studying at nine. At midnight I'll still be studying.", "At midnight I ___ for three hours.", ["will have been studying"], "Duration up to a future moment."],
  ["t", 5, "Rewrite to focus on the result.", "By the end of the course she'll be able to say that she read all twelve books.", "By the end of the course she ___ all twelve books.", ["will have read"], "A result with a number: future perfect simple."],
  ["t", 5, "Rewrite with how long.", "In June he will have been living in Rome for a year.", "How long ___ in Rome by June?", ["will he have been living", "will he have lived"], "How long + future perfect continuous."],
  ["t", 6, "Rewrite with the future perfect simple.", "By Friday the team will finish the last of the five reports.", "By Friday the team ___ all five reports.", ["will have finished", "will have written"], "Completed total: future perfect simple."],
  ["i", 5, "A dicembre lavorerò qui da cinque anni.", "In December I ___ here for five years.", ["will have been working", "will have worked"], "Duration up to a future moment."],
  ["i", 5, "Per stasera avrò corretto tutti i compiti.", "By tonight I ___ all the homework.", ["will have marked", "will have corrected"], "A completed result: future perfect simple."],
  ["i", 6, "Quando arriveremo, avremo guidato per dieci ore.", "When we arrive, we ___ for ten hours.", ["will have been driving"], "Duration: future perfect continuous."],
  ["i", 6, "Entro il 2030 avranno costruito tre nuovi ospedali.", "By 2030 they ___ three new hospitals.", ["will have built"], "A number: future perfect simple."],
  ["d", 6, "A runner is talking about a race.", [["Reporter", "How will you feel at the finish line?"], ["Runner", "Exhausted! By then I ___ (run) for over four hours, and I ___ (drink) about three litres of water."]], [["will have been running"], ["will have drunk"]], "Duration: future perfect continuous; an amount: future perfect simple."]
]);

D.extend("will-vs-ps-timetable", [
  ["e", 2, "[The train] [will leave] [at 7.15 tomorrow, according to the timetable].", 1, ["leaves"], "A timetable: present simple."],
  ["e", 3, "[The film] [is starting] [at eight every evening].", 1, ["starts"], "A regular timetable: present simple."],
  ["e", 3, "[I think] [it rains] [tomorrow].", 1, ["it will rain"], "A prediction: will."],
  ["i", 2, "Il negozio apre alle nove.", "The shop ___ at nine.", ["opens"], "Opening hours: present simple."],
  ["i", 2, "Il volo parte alle sei domattina.", "The flight ___ at six tomorrow morning.", ["leaves", "departs"], "A timetable: present simple."],
  ["i", 3, "Credo che ti piacerà.", "I think you ___ it.", ["will like"], "An opinion about the future: will."],
  ["i", 3, "A che ora finisce la lezione?", "What time ___ ?", ["does the lesson finish", "does the lesson end"], "A timetable: present simple."],
  ["q", 2, Q, "the concert / start / at nine", ["The concert starts at nine."], "A timetable: present simple."],
  ["q", 3, Q, "the bus / arrive / at 8.40 / tomorrow", ["The bus arrives at 8.40 tomorrow."], "A timetable: present simple even for the future."],
  ["q", 3, Q, "I'm sure / the weather / be / nice", ["I'm sure the weather will be nice."], "A prediction: will."],
  ["q", 3, Q, "when / the museum / close / on Sundays?", ["When does the museum close on Sundays?"], "Opening hours: present simple."],
  ["d", 3, "Two friends are planning a trip.", [["Ella", "What time ___ (our train / leave) on Saturday?"], ["Max", "At 6.30. And it ___ (arrive) in Rome at ten."], ["Ella", "So early! I ___ (set) two alarms!"]], [["does our train leave"], ["arrives"], ["will set"]], "Timetables: present simple; a decision now: will."]
]);

D.extend("all-present", [
  ["t", 2, "Rewrite with the present continuous.", "Right now my sister is in the shower.", "Right now my sister ___ a shower.", ["is having", "is taking"], "In progress now."],
  ["t", 3, "Rewrite with for. Use the present perfect.", "I bought this phone two years ago and I still use it.", "I ___ this phone for two years.", ["have had"], "Have is a state verb: present perfect simple + for."],
  ["t", 3, "Rewrite with the present perfect continuous.", "She started learning the piano at ten. She's fifteen now.", "She ___ the piano for five years.", ["has been learning", "has been playing"], "Duration up to now."],
  ["t", 3, "Rewrite with never.", "This is my first time in London.", "I ___ to London before.", ["have never been"], "Experience: present perfect."],
  ["t", 4, "Rewrite with usually.", "Most days I take the bus, but today I'm walking.", "I ___ the bus, but today I'm walking.", ["usually take"], "A habit: present simple."],
  ["q", 2, Q, "my dad / cook / dinner / at the moment", ["My dad is cooking dinner at the moment."], "At the moment: present continuous."],
  ["q", 2, Q, "she / work / in a hospital", ["She works in a hospital."], "A permanent situation: present simple."],
  ["q", 3, Q, "I / just / finish / my homework", ["I've just finished my homework.", "I have just finished my homework."], "Just: present perfect."],
  ["q", 3, Q, "how long / you / wait?", ["How long have you been waiting?"], "How long + present perfect continuous."],
  ["q", 4, Q, "we / not / see / each other / since Christmas", ["We haven't seen each other since Christmas.", "We have not seen each other since Christmas."], "Since: present perfect."]
]);

D.extend("all-past", [
  ["t", 3, "Join the sentences with when.", "I was walking home. I met an old friend.", "I ___ home when I met an old friend.", ["was walking"], "Background: past continuous."],
  ["t", 3, "Join the sentences with because. Use the past perfect.", "She missed the bus. She had got up late.", "She missed the bus because she ___ late.", ["had got up", "had woken up"], "The earlier cause: past perfect."],
  ["t", 3, "Rewrite with used to.", "When I was a child, I played in the street every day.", "When I was a child, I ___ in the street.", ["used to play"], "A past habit: used to."],
  ["t", 4, "Rewrite with the past perfect continuous.", "They started waiting at two. The doctor saw them at five.", "They ___ for three hours when the doctor saw them.", ["had been waiting"], "Duration up to a past moment."],
  ["t", 4, "Rewrite with didn't use to.", "In the past I never liked vegetables, but now I do.", "I ___ vegetables.", ["did not use to like"], "A past state that has changed: didn't use to."],
  ["q", 2, Q, "we / go / to the beach / yesterday", ["We went to the beach yesterday.", "Yesterday we went to the beach."], "Yesterday: past simple."],
  ["q", 3, Q, "what / you / do / when / the lights / go out?", ["What were you doing when the lights went out?"], "In progress when something happened: past continuous."],
  ["q", 3, Q, "when / we / arrive / the film / already / start", ["When we arrived, the film had already started.", "The film had already started when we arrived."], "Earlier action: past perfect."],
  ["q", 3, Q, "my grandad / use to / work / in a factory", ["My grandad used to work in a factory."], "A past state: used to."],
  ["q", 4, Q, "she / be / tired / because / she / work / all day", ["She was tired because she had been working all day."], "Activity up to a past moment: past perfect continuous."]
]);

D.extend("all-future", [
  ["t", 2, "Rewrite with going to.", "We have decided to paint the kitchen next weekend.", "We ___ the kitchen next weekend.", ["are going to paint"], "A plan: going to."],
  ["t", 3, "Rewrite with the present continuous.", "I've arranged to meet the dentist at four tomorrow.", "I ___ the dentist at four tomorrow.", ["am seeing", "am meeting"], "An arrangement: present continuous."],
  ["t", 3, "Rewrite with the future continuous.", "At nine tomorrow I'll be in the middle of my flight.", "At nine tomorrow I ___.", ["will be flying"], "In progress at a future moment."],
  ["t", 4, "Rewrite with the future perfect.", "I'll finish this book before the weekend.", "By the weekend I ___ this book.", ["will have finished", "will have read"], "Completed by a future time."],
  ["t", 4, "Rewrite with the present simple.", "According to the timetable, the train's departure is at 9.10.", "The train ___ at 9.10.", ["leaves", "departs"], "A timetable: present simple."],
  ["q", 2, Q, "I think / you / like / this film", ["I think you'll like this film.", "I think you will like this film."], "An opinion: will."],
  ["q", 2, Q, "look out! / that glass / fall", ["Look out! That glass is going to fall."], "Evidence now: going to."],
  ["q", 3, Q, "what time / the next bus / leave?", ["What time does the next bus leave?"], "A timetable: present simple."],
  ["q", 3, Q, "we / have / a party / on Saturday (arranged)", ["We're having a party on Saturday.", "We are having a party on Saturday."], "An arrangement: present continuous."],
  ["q", 4, Q, "by 2030 / they / build / a new stadium", ["By 2030 they will have built a new stadium."], "By + future time: future perfect."]
]);

D.extend("present-past-mixed", [
  ["t", 2, "Rewrite with the past simple.", "I have seen that film. It was last Sunday.", "I ___ that film last Sunday.", ["saw"], "A finished time: past simple."],
  ["t", 3, "Rewrite with the present perfect and since.", "She arrived in London in 2020 and she still lives there.", "She ___ in London since 2020.", ["has lived", "has been living"], "Since: present perfect."],
  ["t", 3, "Rewrite with the present perfect.", "Is this your first visit to Spain?", "___ to Spain before?", ["Have you been", "Have you ever been"], "Experience: present perfect."],
  ["t", 3, "Rewrite with ago.", "I have known Sara for ten years.", "I met Sara ten years ___.", ["ago"], "Ago: past simple."],
  ["t", 4, "Rewrite with the past continuous.", "During my phone call the doorbell rang.", "While I ___ on the phone, the doorbell rang.", ["was talking", "was speaking"], "Background: past continuous."],
  ["q", 2, Q, "I / lose / my keys / yesterday", ["I lost my keys yesterday.", "Yesterday I lost my keys."], "Yesterday: past simple."],
  ["q", 2, Q, "she / usually / get up / at seven", ["She usually gets up at seven."], "A habit: present simple."],
  ["q", 3, Q, "you / ever / meet / a famous person?", ["Have you ever met a famous person?"], "Ever: present perfect."],
  ["q", 3, Q, "they / watch / TV / when / I / come in", ["They were watching TV when I came in."], "In progress: past continuous."],
  ["q", 4, Q, "I / not / hear / from him / since last summer", ["I haven't heard from him since last summer.", "I have not heard from him since last summer."], "Since: present perfect."]
]);

D.extend("challenge-intermediate", [
  ["t", 3, "Rewrite with the present perfect and for.", "We moved here three years ago.", "We ___ here for three years.", ["have lived", "have been living"], "For + present perfect."],
  ["t", 3, "Join the sentences with when.", "I was having lunch. My boss called.", "I ___ lunch when my boss called.", ["was having", "was eating"], "Background: past continuous."],
  ["t", 3, "Rewrite with going to.", "Look at those black clouds – rain is coming.", "Look at those black clouds – it ___.", ["is going to rain"], "Evidence: going to."],
  ["t", 4, "Rewrite with the past perfect.", "First the guests arrived, then I finished cooking.", "When I finished cooking, the guests ___.", ["had arrived", "had already arrived"], "The earlier action: past perfect."],
  ["q", 3, Q, "I / study / English / for six years", ["I've been studying English for six years.", "I have been studying English for six years.", "I've studied English for six years."], "For: present perfect (continuous)."],
  ["q", 3, Q, "when / she / call / I / have / a shower", ["When she called, I was having a shower.", "I was having a shower when she called."], "Background: past continuous."],
  ["q", 3, Q, "the shop / close / at seven / on Saturdays", ["The shop closes at seven on Saturdays."], "A timetable: present simple."],
  ["q", 4, Q, "I / never / see / such a big dog", ["I've never seen such a big dog.", "I have never seen such a big dog."], "Experience: present perfect."],
  ["o", 3, "I have been waiting for twenty minutes.", [], "Have been + -ing + for."],
  ["o", 3, "She was reading when I arrived.", ["When I arrived, she was reading."], "Background: past continuous."],
  ["o", 3, "Are you going to stay at home tonight?", [], "Going to: a plan."],
  ["o", 4, "They had already left when we arrived.", ["When we arrived, they had already left."], "Already: past perfect."]
]);

D.extend("challenge-upper", [
  ["t", 4, "Rewrite with the future perfect.", "The builders will finish before the end of May.", "By the end of May the builders ___.", ["will have finished"], "By + future time."],
  ["t", 4, "Rewrite with the past perfect continuous.", "He started working at seven and was still working when I phoned at noon.", "When I phoned at noon, he ___ since seven.", ["had been working"], "Duration up to a past moment."],
  ["t", 5, "Rewrite with the future continuous.", "Don't phone at eight: that's when I'll be in the middle of dinner.", "Don't phone at eight: I ___ dinner.", ["will be having", "will be eating"], "In progress at a future time."],
  ["i", 4, "Abito qui da cinque anni.", "I ___ here for five years.", ["have lived", "have been living"], "Da + duration: present perfect."],
  ["i", 4, "Quando sono arrivato, avevano già mangiato.", "When I arrived, they ___.", ["had already eaten", "had eaten"], "The earlier action: past perfect."],
  ["i", 5, "Domani a quest'ora sarò in volo.", "This time tomorrow I ___.", ["will be flying"], "Future continuous."],
  ["i", 5, "Entro giugno avrò risparmiato mille euro.", "By June I ___ a thousand euros.", ["will have saved"], "Future perfect."],
  ["q", 4, Q, "by the time / we / arrive / the film / start", ["By the time we arrived, the film had started.", "By the time we arrived, the film had already started."], "By the time + past perfect."],
  ["q", 4, Q, "she / look / for a job / since she left school", ["She has been looking for a job since she left school.", "She's been looking for a job since she left school."], "Since: present perfect continuous."],
  ["q", 5, Q, "this time next week / we / lie / on a beach", ["This time next week we'll be lying on a beach.", "This time next week we will be lying on a beach."], "Future continuous."],
  ["q", 5, Q, "I / not / realise / that / I / leave / my wallet at home", ["I didn't realise that I had left my wallet at home.", "I didn't realize that I had left my wallet at home."], "Earlier action: past perfect."]
]);

D.extend("challenge-advanced", [
  ["t", 5, "Rewrite with the future perfect continuous.", "In September it will be ten years since she started working here, and she will still be here.", "In September she ___ here for ten years.", ["will have been working"], "Duration up to a future moment."],
  ["t", 5, "Rewrite with the past perfect.", "It was the first time I had seen such a storm.", "I ___ such a storm before.", ["had never seen"], "Experience up to a past moment."],
  ["t", 6, "Rewrite with the present perfect continuous.", "Her eyes are red because of a long period of crying.", "Her eyes are red because she ___.", ["has been crying"], "A present result of a recent activity."],
  ["q", 5, Q, "by the time / he / retire / he / work / here / for forty years", ["By the time he retires, he will have worked here for forty years.", "By the time he retires, he will have been working here for forty years."], "By the time + present simple; future perfect."],
  ["q", 5, Q, "I / wish / I / not / say / that", ["I wish I hadn't said that.", "I wish I had not said that."], "Regret about the past: wish + past perfect."],
  ["q", 5, Q, "they / be / married / for fifty years / next month", ["They'll have been married for fifty years next month.", "They will have been married for fifty years next month.", "Next month they'll have been married for fifty years."], "Future perfect with be."],
  ["q", 6, Q, "hardly / we / sit down / when / the phone / ring", ["We had hardly sat down when the phone rang.", "Hardly had we sat down when the phone rang."], "Past perfect + when + past simple."]
]);

/* ---------- tenses with too few exercises of one type ---------- */
D.extend("present-perfect-continuous", [
  ["o", 3, "How long have you been learning the guitar?", [], "How long + have + subject + been + -ing."],
  ["o", 3, "It has been raining all day.", [], "Has been + -ing."]
]);
D.extend("past-continuous", [
  ["o", 2, "What were you doing at nine o'clock?", [], "Were + subject + -ing."],
  ["o", 2, "The children were playing in the garden.", [], "Were + -ing."]
]);
D.extend("past-perfect-simple", [
  ["o", 3, "I had never eaten sushi before that day.", [], "Had + never + past participle."],
  ["o", 3, "Had you met him before the party?", [], "Had + subject + past participle."]
]);
D.extend("past-perfect-continuous", [
  ["o", 4, "She had been working there for ten years.", [], "Had been + -ing + for."],
  ["o", 4, "How long had they been waiting?", [], "How long + had + subject + been + -ing."],
  ["o", 4, "We had been driving all night.", [], "Had been + -ing."]
]);
D.extend("used-to", [
  ["i", 2, "Da bambina avevo un gatto.", "When I was a child, I ___ a cat.", ["used to have"], "A past state: used to."],
  ["i", 2, "Non mi piaceva il pesce.", "I ___ fish.", ["did not use to like", "never used to like"], "Negative: didn't use to."],
  ["i", 3, "Dove abitavi prima?", "Where ___ live before?", ["did you use to"], "Question: did + subject + use to."],
  ["t", 2, "Rewrite with used to.", "When I was young, I went fishing with my dad every Sunday.", "When I was young, I ___ fishing with my dad.", ["used to go"], "A past habit: used to."],
  ["t", 2, "Rewrite with didn't use to.", "In the past he wasn't interested in politics.", "He ___ interested in politics.", ["did not use to be"], "A past state, negative."],
  ["t", 3, "Rewrite with used to.", "There was a cinema here, but it closed.", "There ___ a cinema here.", ["used to be"], "There used to be."]
]);
D.extend("future-simple", [
  ["o", 2, "I will help you with your homework.", [], "Will + base form."],
  ["o", 2, "Will you be at home tonight?", [], "Will + subject + base form."]
]);
D.extend("present-continuous-future", [
  ["i", 2, "Sabato andiamo a una festa.", "On Saturday we ___ to a party.", ["are going"], "An arrangement: present continuous."],
  ["i", 3, "Cosa fai stasera?", "What ___ tonight?", ["are you doing"], "Asking about arrangements."],
  ["t", 2, "Rewrite with the present continuous.", "I've arranged to see the doctor tomorrow.", "I ___ the doctor tomorrow.", ["am seeing"], "An arrangement."],
  ["t", 3, "Make a question about the arrangement.", "My sister is meeting someone at six.", "Who ___ at six?", ["is your sister meeting"], "Question with the present continuous."],
  ["o", 2, "We are flying to Paris on Friday.", [], "Arrangement: are + -ing."],
  ["o", 2, "What are you doing this weekend?", [], "What + are + subject + -ing."]
]);
D.extend("present-simple-future", [
  ["o", 2, "The train leaves at half past six.", [], "A timetable: present simple."],
  ["o", 3, "What time does the film start?", [], "Does + subject + base form."]
]);
D.extend("future-continuous", [
  ["o", 3, "This time tomorrow I will be flying to New York.", [], "Will be + -ing."],
  ["o", 3, "Will you be using the car tonight?", [], "Polite question: will + subject + be + -ing."]
]);
D.extend("future-perfect-simple", [
  ["o", 4, "By next year I will have finished school.", ["I will have finished school by next year."], "Will have + past participle."],
  ["o", 4, "Will you have finished by six?", [], "Will + subject + have + past participle."],
  ["o", 4, "They will have left by the time we arrive.", ["By the time we arrive, they will have left."], "Future perfect."]
]);
D.extend("future-perfect-continuous", [
  ["q", 5, Q, "in June / I / live / here / for ten years", ["In June I'll have been living here for ten years.", "In June I will have been living here for ten years."], "Duration up to a future moment."],
  ["q", 5, Q, "by midnight / we / drive / for twelve hours", ["By midnight we'll have been driving for twelve hours.", "By midnight we will have been driving for twelve hours."], "Future perfect continuous."],
  ["o", 5, "By June she will have been working here for a year.", ["She will have been working here for a year by June."], "Will have been + -ing."],
  ["o", 5, "How long will you have been studying by then?", [], "How long + will + subject + have been + -ing."],
  ["o", 5, "Next month they will have been travelling for a year.", ["They will have been travelling for a year next month."], "Will have been + -ing."]
]);

})(window.TenseDojo);

(function (D) {
D.extend("future-in-past", [
  ["i", 4, "Stavo per uscire quando ha squillato il telefono.", "I ___ go out when the phone rang.", ["was about to", "was going to"], "The future seen from the past: was about to / was going to."],
  ["i", 4, "Sapevo che avrebbe vinto.", "I knew he ___.", ["would win", "was going to win"], "Future in the past: would."]
]);
D.extend("future-other", [
  ["e", 4, "[Hurry up!] [The train is about] [leaving].", 2, ["to leave"], "be about + to + base form."],
  ["e", 5, "[The new law] [is due] [to come into force in May, so it is bound happen].", 2, ["to come into force in May, so it is bound to happen"], "be bound + to + base form."]
]);
})(window.TenseDojo);
