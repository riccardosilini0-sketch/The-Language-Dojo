/* Verb Tenses — more gap-fill sentences and texts (1): present and past tenses, used to.
   Format reference: data/engine.js. Contractions typed by students are accepted automatically. */
(function (D) {
  "use strict";

  D.extend("present-simple", [
    ["g", 1, "My sister ___ (work) in a bank.", ["works"], "A permanent situation: present simple, -s with she."],
    ["g", 1, "We ___ (not / own) a car.", ["do not own"], "Present simple negative: do not + base form."],
    ["g", 1, "___ (your brother / speak) French?", ["does your brother speak"], "Question with he / she / it: does + subject + base form."],
    ["g", 1, "The shop ___ (open) at nine every morning.", ["opens"], "A regular event: present simple."],
    ["g", 1, "Cats ___ (not / like) water.", ["do not like"], "A general fact, negative: don't like."],
    ["g", 1, "He ___ (watch) TV every evening.", ["watches"], "Verbs ending in -ch add -es: watches."],
    ["g", 1, "She ___ (go) to the gym twice a week.", ["goes"], "Go → goes with he / she / it."],
    ["g", 1, "My dad ___ (fix) bikes in his free time.", ["fixes"], "Verbs ending in -x add -es: fixes."],
    ["g", 2, "How often ___ (you / see) your cousins?", ["do you see"], "How often + do + subject + base form."],
    ["g", 2, "The baby ___ (cry) when she is hungry.", ["cries"], "Consonant + y → -ies: cries."],
    ["g", 2, "Water ___ (boil) at 100 degrees Celsius.", ["boils"], "A scientific fact: present simple."],
    ["g", 2, "What time ___ (the shop / shut) on Sundays?", ["does the shop shut"], "Present simple question: does + subject + base form."],
    ["g", 2, "Tom ___ (not / eat) meat: he's a vegetarian.", ["does not eat"], "Negative with he: doesn't + base form."],
    ["g", 2, "I ___ (not / remember) his surname.", ["do not remember"], "Present simple negative: do not + base form."],
    ["g", 3, "This bag ___ (belong) to my teacher.", ["belongs"], "Belong is a state verb: present simple."],
    ["g", 3, "The train ___ (leave) at 6.15 every day.", ["leaves"], "A regular timetable: present simple."],
    ["g", 3, "She rarely ___ (complain) about anything.", ["complains"], "Adverb of frequency (rarely) + present simple."],
    ["g", 3, "Who ___ (live) in that big house?", ["lives"], "Question about the subject: no does. Who lives…?"],
    ["g", 4, "What ___ (this symbol / mean)?", ["does this symbol mean"], "Mean is a state verb: present simple question."],
    ["g", 4, "Whenever it ___ (rain), the river floods the fields.", ["rains"], "Whenever = every time: a repeated situation, present simple."],
    ["p", 1, "My best friend", [
      "My best friend ___ (be) called Leo. He ___ (live) near my school and he ___ (have) two sisters. Every morning he ___ (get) up at seven and ___ (walk) to school with me.",
      "Leo ___ (love) sport. He ___ (play) basketball on Tuesdays and Thursdays, but he ___ (not / like) football. At the weekend we often ___ (watch) films together. ___ (you / have) a best friend too?"
    ], [["is"], ["lives"], ["has"], ["gets"], ["walks"], ["loves"], ["plays"], ["does not like"], ["watch"], ["do you have"]], [
      "Be with he / she: is.", "A permanent situation: lives.", "Have → has with he.", "A daily routine: gets.", "A routine: walks.",
      "Love is a state verb: loves.", "A regular activity: plays.", "Negative: doesn't like.", "Often + present simple; subject we: watch.", "Question: Do you have…?"
    ], "Read Marco's description of his best friend."]
  ]);

  D.extend("present-continuous", [
    ["g", 1, "Be quiet! The baby ___ (sleep).", ["is sleeping"], "Happening now: present continuous."],
    ["g", 1, "Look! It ___ (snow).", ["is snowing"], "Look! shows something happening now."],
    ["g", 1, "They ___ (dig) a hole in the garden right now.", ["are digging"], "Present continuous: dig → digging (one vowel + one consonant: double the g)."],
    ["g", 1, "She ___ (not / listen) to me.", ["is not listening"], "Negative: isn't + -ing."],
    ["g", 1, "What ___ (you / do)? It smells delicious!", ["are you doing"], "Question about now: are you + -ing."],
    ["g", 1, "Mum ___ (talk) on the phone at the moment.", ["is talking"], "At the moment: present continuous."],
    ["g", 2, "Why ___ (you / laugh)? What's so funny?", ["are you laughing"], "An action happening as we speak."],
    ["g", 2, "We ___ (wait) for the bus. It's late again.", ["are waiting"], "In progress now: are waiting."],
    ["g", 2, "I can't come now: I ___ (have) a shower.", ["am having"], "Have a shower is an action: it can be continuous."],
    ["g", 2, "My parents ___ (not / commute) this week; they're on holiday.", ["are not commuting"], "Present continuous for a temporary situation: commute → commuting (drop the final e)."],
    ["g", 3, "More and more people ___ (buy) electric cars.", ["are buying"], "A changing situation, a trend: present continuous."],
    ["g", 3, "The climate ___ (change) quickly.", ["is changing"], "A situation that is developing."],
    ["g", 3, "I ___ (stay) with my aunt until I find a flat.", ["am staying"], "A temporary arrangement."],
    ["g", 3, "This term we ___ (revise) for our final exams.", ["are revising"], "Present continuous for a temporary activity this term: revise → revising."],
    ["g", 3, "___ (anyone / sit) here?", ["is anyone sitting"], "Question about now: Is anyone + -ing?"],
    ["g", 4, "He ___ (always / borrow) my charger without asking!", ["is always borrowing"], "Present continuous with always for an annoying habit."],
    ["g", 4, "You ___ (be) very rude tonight. What's wrong?", ["are being"], "Be + -ing: temporary behaviour."],
    ["g", 4, "Prices ___ (rise) faster than salaries.", ["are rising"], "A trend in progress."],
    ["p", 2, "A message from the beach", [
      "Hi Sara! I ___ (write) to you from the beach. The sun ___ (shine) and the sea is beautiful. Right now my brother ___ (swim) and my parents ___ (sit) under an umbrella.",
      "Dad ___ (read) a newspaper and Mum ___ (not / read): she ___ (sleep)! What ___ (you / do) at the moment? ___ (you / study) for the exam? I ___ (not / think) about school at all!"
    ], [["am writing"], ["is shining"], ["is swimming"], ["are sitting"], ["is reading"], ["is not reading"], ["is sleeping"], ["are you doing"], ["are you studying"], ["am not thinking"]], [
      "Happening as she writes.", "Now: is shining.", "Right now: is swimming.", "Now: are sitting.", "Now: is reading.",
      "Negative, now: isn't reading.", "Now: is sleeping.", "At the moment: What are you doing?", "A temporary activity: Are you studying?", "Negative, now: I'm not thinking."
    ], "Read Giulia's message."]
  ]);

  D.extend("present-perfect-simple", [
    ["g", 2, "I ___ (never / be) to Japan.", ["have never been"], "An experience in my life up to now: present perfect with never."],
    ["g", 2, "She ___ (drop) her phone in the river.", ["has dropped"], "Present perfect: drop → dropped (double the p)."],
    ["g", 2, "___ (you / ever / eat) octopus?", ["have you ever eaten"], "Experience question: Have you ever + past participle?"],
    ["g", 2, "We ___ (just / tidy) the kitchen.", ["have just tidied"], "Present perfect with just: tidy → tidied (consonant + y → ied)."],
    ["g", 2, "They ___ (not / call) us yet.", ["have not called"], "Yet in negatives: present perfect."],
    ["g", 2, "My brother ___ (break) his leg, so he can't play tomorrow.", ["has broken"], "A past action with a present result."],
    ["g", 2, "I ___ (already / see) this film twice.", ["have already seen"], "Already + present perfect; twice = experience up to now."],
    ["g", 2, "How many countries ___ (you / visit)?", ["have you visited"], "Experiences in your life (no finished time)."],
    ["g", 3, "He ___ (know) her since they were children.", ["has known"], "Know is a state verb: present perfect simple with since."],
    ["g", 3, "We ___ (live) here for ten years.", ["have lived", "have been living"], "A situation from the past up to now (for)."],
    ["g", 3, "This is the best pizza I ___ (ever / taste).", ["have ever tasted"], "Superlative + present perfect with ever."],
    ["g", 3, "It's the first time she ___ (fly).", ["has flown"], "It's the first time + present perfect."],
    ["g", 3, "Prices ___ (go) up a lot this year.", ["have gone"], "This year is not finished: present perfect."],
    ["g", 3, "___ (it / stop) raining yet?", ["has it stopped"], "Yet in questions: present perfect."],
    ["g", 3, "Sorry, I ___ (forget) your name.", ["have forgotten", "forgot"], "The result is now: I can't remember it."],
    ["g", 4, "The company ___ (open) three new shops since January.", ["has opened"], "Since + a number of completed actions: present perfect simple."],
    ["g", 4, "I ___ (not / see) him since last summer.", ["have not seen"], "Negative + since: present perfect."],
    ["g", 4, "She ___ (publish) four novels so far.", ["has published"], "So far: present perfect."],
    ["g", 5, "This is the third time you ___ (ask) me that question.", ["have asked"], "This is the third time + present perfect."],
    ["p", 3, "News from Tokyo", [
      "Dear Grandma, I ___ (be) in Tokyo for two weeks now and I ___ (already / learn) a few words of Japanese! I ___ (visit) three temples and I ___ (eat) sushi every day.",
      "I ___ (not / see) Mount Fuji yet, because it ___ (be) cloudy since I arrived. My host family ___ (be) very kind: they ___ (show) me lots of places. ___ (you / ever / travel) to Asia? It's the most amazing place I ___ (ever / visit)!"
    ], [["have been"], ["have already learned", "have already learnt"], ["have visited"], ["have eaten"], ["have not seen"], ["has been"], ["have been"], ["have shown"], ["have you ever travelled", "have you ever traveled"], ["have ever visited"]], [
      "Duration up to now with for: have been.", "Already + present perfect.", "Experiences so far.", "A repeated action up to now.", "Yet in a negative sentence.",
      "Since + present perfect.", "A situation up to now.", "Recent actions with a result.", "Ever: an experience question.", "Superlative + ever."
    ], "Read Luca's email from Japan."]
  ]);

  D.extend("present-perfect-continuous", [
    ["g", 3, "I ___ (wait) for you for an hour!", ["have been waiting"], "An activity from the past up to now, with its duration."],
    ["g", 3, "It ___ (pour) all morning.", ["has been pouring"], "A continuous activity up to now: present perfect continuous."],
    ["g", 3, "How long ___ (you / learn) English?", ["have you been learning"], "How long + present perfect continuous for an ongoing activity."],
    ["g", 3, "She's tired because she ___ (work) in the garden.", ["has been working"], "A recent activity that explains a present situation."],
    ["g", 3, "They ___ (talk) on the phone since eight o'clock.", ["have been talking"], "Since + an activity that is still going on."],
    ["g", 3, "We ___ (search) for a new flat for months.", ["have been searching"], "For + period up to now: present perfect continuous."],
    ["g", 3, "He ___ (not / sleep) well lately.", ["has not been sleeping"], "Lately + present perfect continuous."],
    ["g", 4, "Somebody ___ (use) my computer: the settings are different.", ["has been using"], "Evidence of a recent activity."],
    ["g", 4, "I ___ (think) about what you said.", ["have been thinking"], "Think = consider is an activity: it can be continuous."],
    ["g", 4, "Why are you out of breath? ___ (you / jog)?", ["Have you been jogging"], "A recent activity with a visible result: present perfect continuous; jog → jogging."],
    ["g", 4, "The kids ___ (play) video games all afternoon.", ["have been playing"], "All afternoon: duration of an activity."],
    ["g", 4, "Prices ___ (rise) steadily since 2020.", ["have been rising"], "A continuing process up to now."],
    ["g", 4, "She ___ (train) for the marathon since January.", ["has been training"], "Since + an ongoing activity."],
    ["g", 4, "My phone ___ (ring) all day. What's going on?", ["has been ringing"], "A repeated activity up to now."],
    ["g", 4, "There's paint on your shirt. ___ (you / paint) the kitchen?", ["have you been painting"], "Evidence of a recent activity."],
    ["g", 5, "I ___ (mean) to call you for weeks.", ["have been meaning"], "Have been meaning to: an intention that has lasted until now."],
    ["g", 5, "The government ___ (consider) the proposal for months.", ["has been considering"], "A long process that is not finished."],
    ["g", 5, "Lately, more people ___ (choose) to work from home.", ["have been choosing"], "Lately + a recent trend."],
    ["g", 5, "We ___ (not / get) on very well recently.", ["have not been getting"], "Recently + an ongoing situation, negative."],
    ["p", 4, "Why I'm exhausted", [
      "I'm exhausted! I ___ (study) for my exams since seven o'clock this morning. On top of that, my neighbours ___ (build) an extension to their house for three weeks, and the noise ___ (drive) me crazy.",
      "My sister ___ (help) me with maths lately, which is great, but we ___ (argue) a lot too. And my phone ___ (buzz) all day because my friends ___ (plan) a party. How long ___ (you / prepare) for your exams? I ___ (think) of taking a day off!"
    ], [["have been studying"], ["have been building"], ["has been driving"], ["has been helping"], ["have been arguing"], ["has been buzzing"], ["have been planning"], ["have you been preparing"], ["have been thinking"]], [
      "Since + an activity still in progress.", "For three weeks: an ongoing activity.", "A continuing effect up to now.", "Lately + continuous.",
      "A repeated activity recently.", "All day: duration.", "An ongoing activity that explains the buzzing.", "How long + continuous.", "Think of = consider: an activity."
    ], "Read Sofia's message."]
  ]);

  D.extend("past-continuous", [
    ["g", 2, "I ___ (iron) my shirt when you called.", ["was ironing"], "Past continuous for an action in progress."],
    ["g", 2, "Why ___ (you / cry) when I came in?", ["were you crying"], "Past continuous question for an action in progress."],
    ["g", 2, "It ___ (rain) when we left the cinema.", ["was raining"], "Background situation in progress."],
    ["g", 2, "They ___ (not / pay) attention when the teacher explained the rules.", ["were not paying"], "Past continuous negative: pay → paying."],
    ["g", 2, "While I ___ (cook), the phone rang.", ["was cooking"], "While + past continuous for the longer action."],
    ["g", 2, "The children ___ (skip) in the playground when it started to rain.", ["were skipping"], "Past continuous for the background action: skip → skipping."],
    ["g", 2, "She ___ (wear) a red dress when I saw her at the party.", ["was wearing"], "A description of the scene at that moment."],
    ["g", 3, "I saw an accident while I ___ (cycle) to work.", ["was cycling"], "While + past continuous: cycle → cycling."],
    ["g", 3, "The sun ___ (shine) and the birds were singing.", ["was shining"], "Background description in a story."],
    ["g", 3, "He ___ (not / look) where he was going and walked into a door.", ["was not looking"], "The situation in progress when the accident happened."],
    ["g", 3, "Why ___ (you / run) when I saw you this morning?", ["were you running"], "In progress when I saw you."],
    ["g", 3, "We ___ (talk) about you when you came in!", ["were talking"], "Interrupted by your arrival."],
    ["g", 3, "My brother ___ (study) while I was watching TV.", ["was studying"], "Two actions in progress at the same time."],
    ["g", 4, "I ___ (think) of calling you when you rang.", ["was thinking"], "A mental activity in progress at that moment."],
    ["g", 4, "She ___ (forever / moan) about her job.", ["was forever moaning"], "Past continuous with forever for an annoying habit."],
    ["g", 4, "We ___ (wonder) if you could help us.", ["were wondering"], "Past continuous for a polite request."],
    ["g", 4, "This time last year I ___ (live) in Dublin.", ["was living"], "A temporary situation at a past time."],
    ["g", 4, "Where ___ (you / go) when I saw you yesterday?", ["were you going"], "In progress when I saw you."],
    ["g", 4, "At midnight people ___ (still / celebrate) in the street.", ["were still celebrating"], "Past continuous for an action in progress at a past time: celebrate → celebrating."],
    ["p", 2, "A strange evening", [
      "Last Friday evening I ___ (sit) in the living room. My dad ___ (read) the newspaper and my mum ___ (talk) on the phone. Outside it ___ (rain) hard and the wind ___ (blow).",
      "Suddenly the lights went out! My little brother ___ (have) a bath and he started to shout. We ___ (look) for a torch when the lights came back on. My parents ___ (laugh), but my brother ___ (not / laugh) at all!"
    ], [["was sitting"], ["was reading"], ["was talking"], ["was raining"], ["was blowing"], ["was having"], ["were looking"], ["were laughing"], ["was not laughing"]], [
      "Background: in progress.", "In progress at the same time.", "In progress at the same time.", "Description of the weather.", "Description of the weather.",
      "In progress when the lights went out.", "Interrupted by the lights coming back.", "In progress at that moment.", "Negative, in progress."
    ], "Read the story."]
  ]);

  D.extend("past-perfect-simple", [
    ["g", 3, "When we arrived, the band ___ (already / play) their best song.", ["had already played"], "The earlier action: past perfect."],
    ["g", 3, "She was nervous because she ___ (never / fly) before.", ["had never flown"], "Experience before a past moment."],
    ["g", 3, "He ___ (not / finish) his homework when his friends called.", ["had not finished"], "Not completed before that past moment."],
    ["g", 3, "We were hungry because we ___ (not / eat) all day.", ["had not eaten"], "An earlier situation that explains the hunger."],
    ["g", 3, "___ (you / ever / see) snow before you went to Canada?", ["had you ever seen"], "Experience before a past moment: past perfect question."],
    ["g", 3, "The train ___ (leave) when we got to the station, so we took a taxi.", ["had left"], "It left before we arrived."],
    ["g", 4, "I recognised him because I ___ (meet) him before.", ["had met"], "Before a past moment: past perfect."],
    ["g", 4, "They told me they ___ (sell) their house.", ["had sold"], "Reported speech: present perfect / past simple → past perfect."],
    ["g", 4, "She asked me if I ___ (see) her brother.", ["had seen"], "Reported question: past perfect."],
    ["g", 4, "When I got home, I realised I ___ (leave) my phone at work.", ["had left"], "The earlier action: past perfect."],
    ["g", 4, "He was tired because he ___ (work) a double shift.", ["had worked", "had been working"], "An earlier completed action (or activity) explains the tiredness."],
    ["g", 4, "After she ___ (read) the letter, she burst into tears.", ["had read", "read"], "After makes the order clear: past perfect (or past simple)."],
    ["g", 5, "If I ___ (know), I would have helped you.", ["had known"], "Third conditional: if + past perfect."],
    ["g", 5, "I wish I ___ (not / shout) at her.", ["had not shouted"], "Wish about the past: past perfect."],
    ["g", 5, "No sooner ___ (we / sit) down than the phone rang.", ["had we sat"], "No sooner + inverted past perfect + than."],
    ["g", 5, "Hardly ___ (she / arrive) when the meeting started.", ["had she arrived"], "Hardly + inverted past perfect + when."],
    ["g", 5, "Until that moment I ___ (not / realise) how serious it was.", ["had not realised", "had not realized"], "Up to a past moment: past perfect."],
    ["p", 3, "The day everything went wrong", [
      "Last Monday was a disaster. When I woke up, I saw that my alarm ___ (not / ring). I ran to the bus stop, but the bus ___ (already / leave). When I finally got to school, the test ___ (start) twenty minutes earlier.",
      "My teacher asked me why I ___ (not / tell) her I would be late. I sat down and realised that I ___ (forget) my pencil case at home. I couldn't answer the questions because I ___ (not / study) the right chapter. At lunch I discovered that somebody ___ (eat) my sandwich! By the end of the day I ___ (have) enough."
    ], [["had not rung"], ["had already left"], ["had started"], ["had not told"], ["had forgotten"], ["had not studied"], ["had eaten"], ["had had"]], [
      "Before I woke up: past perfect.", "Before I arrived at the stop.", "Before I got to school.", "Before the teacher asked.",
      "Before I sat down.", "Before the test.", "Before lunch.", "Have enough = be tired of something: past perfect of have is had had."
    ], "Read Anna's story."]
  ]);

  D.extend("past-perfect-continuous", [
    ["g", 4, "She was hot and red because she ___ (sunbathe).", ["had been sunbathing"], "Past perfect continuous with a visible result: sunbathe → sunbathing."],
    ["g", 4, "We ___ (wait) for an hour when the bus finally arrived.", ["had been waiting"], "Duration of an activity up to a past moment."],
    ["g", 4, "His hands were dirty: he ___ (repair) his bike.", ["had been repairing"], "Evidence of an earlier activity."],
    ["g", 4, "It ___ (snow) all night, so the roads were blocked.", ["had been snowing"], "A long activity before a past situation."],
    ["g", 4, "They ___ (not / work) there long when the company closed.", ["had not been working"], "Duration (not long) before a past event."],
    ["g", 4, "I ___ (try) to call you for days before you answered.", ["had been trying"], "A repeated activity before a past moment."],
    ["g", 5, "She ___ (feel) ill for weeks before she saw a doctor.", ["had been feeling"], "Duration before a past event."],
    ["g", 5, "He ___ (drive) for six hours, so he stopped for a coffee.", ["had been driving"], "Duration of an activity up to a past moment."],
    ["g", 5, "We ___ (plan) the trip for months, so we were disappointed when it was cancelled.", ["had been planning"], "A long activity before a past event."],
    ["g", 5, "Her eyes were red: she ___ (cry).", ["had been crying"], "Evidence of an earlier activity."],
    ["g", 5, "The company ___ (lose) money for years before it went bankrupt.", ["had been losing"], "A process before a past event."],
    ["g", 5, "I ___ (not / sleep) well, which explains why I made so many mistakes.", ["had not been sleeping"], "An earlier activity that explains a past result."],
    ["g", 5, "When I met him, he ___ (teach) for twenty years.", ["had been teaching"], "Duration up to a past moment."],
    ["g", 6, "By the time the rescue team arrived, the climbers ___ (shelter) in the cave for two days.", ["had been sheltering"], "By the time + duration up to a past moment."],
    ["g", 6, "The tension ___ (build) for weeks before the strike was called.", ["had been building"], "A gradual process before a past event."],
    ["g", 6, "Had I known you ___ (wait), I would have hurried.", ["had been waiting"], "Inverted conditional; the waiting was in progress before that moment."],
    ["g", 6, "They ___ (negotiate) for months when talks broke down.", ["had been negotiating"], "Duration up to a past event."],
    ["g", 6, "He admitted that he ___ (take) money from the till for years.", ["had been taking"], "Reported speech: a repeated activity before the admission."],
    ["p", 5, "The interview", [
      "By the time Maria was called into the interview room, she ___ (sit) in the corridor for over an hour. She ___ (prepare) for this moment for weeks and she ___ (practise) her answers in front of the mirror every evening.",
      "The manager apologised: they ___ (run) late all day because the computer system ___ (not / work) properly. Maria smiled, but she was exhausted, as she ___ (travel) since five in the morning. She got the job — and later she discovered that the other candidates ___ (wait) even longer!"
    ], [["had been sitting"], ["had been preparing"], ["had been practising", "had been practicing"], ["had been running"], ["had not been working"], ["had been travelling", "had been traveling"], ["had been waiting"]], [
      "Duration up to the moment she was called.", "A long activity before the interview.", "A repeated activity before the interview.",
      "Run late: an ongoing situation that day.", "An ongoing problem.", "Since + duration before that moment.", "Duration before that moment."
    ], "Read the story."]
  ]);

  D.extend("used-to", [
    ["g", 2, "I ___ (climb) trees when I was a child.", ["used to climb"], "Used to for a past habit."],
    ["g", 2, "She ___ (wear) glasses, but now she has contact lenses.", ["used to wear"], "Used to for a past situation that has changed."],
    ["g", 2, "We ___ (not / own) a TV when I was young.", ["did not use to own"], "Negative: did not use to + base form."],
    ["g", 2, "___ (you / use to / collect) stickers at school?", ["Did you use to collect"], "Question: did + subject + use to."],
    ["g", 2, "My grandparents ___ (walk) to school every day.", ["used to walk", "walked"], "A past habit."],
    ["g", 2, "He ___ (not / like) vegetables, but now he loves them.", ["did not use to like", "used not to like", "did not like"], "A past state that has changed, negative."],
    ["g", 2, "I ___ (hate) vegetables when I was little.", ["used to hate"], "Used to for a past state."],
    ["g", 3, "Where ___ (you / use to / go) on holiday when you were a child?", ["did you use to go"], "Wh- question: Where did you use to…?"],
    ["g", 3, "Before the internet, people ___ (send) postcards instead of photos.", ["used to send"], "Used to for a past habit."],
    ["g", 3, "This building ___ (be) a factory.", ["used to be"], "A past state: it is no longer a factory."],
    ["g", 3, "My dad ___ (smoke), but he gave up years ago.", ["used to smoke", "smoked"], "A past habit that has stopped."],
    ["g", 3, "We ___ (spend) every summer at the lake when I was a kid.", ["used to spend", "spent"], "A repeated past action."],
    ["g", 3, "She ___ (not / speak) up in class.", ["did not use to speak"], "Negative: did not use to + base form."],
    ["g", 3, "Our old teacher ___ (give) us a test every Friday.", ["used to give", "gave"], "A past habit."],
    ["g", 3, "People ___ (travel) much less in the past.", ["used to travel"], "Used to for a general past situation."],
    ["g", 3, "I ___ (collect) stamps when I was a teenager.", ["used to collect", "collected"], "A past hobby."],
    ["g", 3, "___ (trams / use to / run) through your town?", ["Did trams use to run"], "Question with used to."],
    ["g", 3, "They ___ (argue) all the time, but now they get on well.", ["used to argue", "argued"], "A past habit contrasted with now."],
    ["g", 3, "When I was young, my mum ___ (not / let) me stay out late.", ["did not use to let", "used not to let", "did not let"], "A past rule, negative."],
    ["p", 2, "When my grandmother was young", [
      "When my grandmother was young, life ___ (be) very different. She ___ (live) on a farm and she ___ (get) up at five every morning to help her parents. There ___ (not / be) any electricity in the village, so people ___ (read) by candlelight.",
      "The children ___ (walk) three kilometres to school. They ___ (not / have) many toys, but they ___ (play) outside all day. ___ (people / use to / be) happier then? My grandmother says yes!"
    ], [["used to be", "was"], ["used to live", "lived"], ["used to get", "got"], ["did not use to be", "used not to be", "was not"], ["used to read", "read"], ["used to walk", "walked"], ["did not use to have", "used not to have", "did not have"], ["used to play", "played"], ["did people use to be"]], [
      "A past situation.", "A past situation.", "A past habit.", "A past situation, negative.", "A past habit.",
      "A past habit.", "A past situation, negative.", "A past habit.", "Question: Did people use to be…?"
    ], "Read the text."]
  ]);
})(window.TenseDojo);
