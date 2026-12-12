/* Verb Tenses — fill in the gaps for the comparisons, one battery for every level (December 2026).
   Each sentence makes the student choose between the tenses compared in the topic.
   Format reference: data/engine.js. Contractions typed by students are accepted automatically. */
(function (D) {
  "use strict";

  D.extend("ps-vs-pc", [
    ["g", 1, "My mum ___ (cook) dinner right now.", ["is cooking"], "Right now: present continuous."],
    ["g", 1, "We ___ (go) to the cinema every Saturday.", ["go"], "Every Saturday = a routine: present simple."],
    ["g", 1, "Listen! Someone ___ (knock) at the door.", ["is knocking"], "Listen! = happening now: present continuous."],
    ["g", 1, "Paul ___ (not / eat) fish. He doesn't like it.", ["does not eat"], "A general habit: present simple."],
    ["g", 1, "Be quiet, please. The baby ___ (sleep).", ["is sleeping"], "Happening at this moment: present continuous."],
    ["g", 2, "I usually ___ (walk) to school, but today I'm taking the bus.", ["walk"], "Usually = a habit: present simple."],
    ["g", 2, "What ___ (you / do)? – I'm looking for my glasses.", ["are you doing"], "A question about this moment: present continuous."],
    ["g", 2, "This week Anna ___ (work) at night, so she's very tired.", ["is working"], "This week = a temporary situation: present continuous."],
    ["g", 2, "___ (your dad / like) jazz?", ["does your dad like"], "Like is a state verb: present simple."],
    ["g", 3, "I ___ (think) about changing schools. What do you think?", ["am thinking"], "Think = consider (an activity): present continuous."],
    ["g", 3, "I ___ (think) you're right about the test.", ["think"], "Think = have an opinion (a state): present simple."],
    ["g", 3, "Why ___ (you / wear) a coat? It's really hot today!", ["are you wearing"], "What you are doing at this moment: present continuous."],
    ["g", 3, "My cousin ___ (live) in London, but at the moment she's staying in Rome.", ["lives"], "A permanent situation: present simple."],
    ["g", 3, "These biscuits ___ (smell) delicious. Can I have one?", ["smell"], "Smell = have a smell (a state): present simple."],
    ["g", 3, "Prices ___ (go) up again this month.", ["are going"], "A changing situation around now: present continuous."],
    ["g", 4, "She ___ (be) really difficult today – what's wrong with her?", ["is being"], "Be + adjective in the continuous = behaving in a certain way now."],
    ["g", 4, "The doctor ___ (see) a patient at the moment – can you wait?", ["is seeing"], "See = meet / visit (an activity): continuous is possible."],
    ["g", 4, "I ___ (see) what you mean now.", ["see"], "See = understand (a state): present simple."],
    ["g", 4, "He ___ (constantly / interrupt) me when I'm speaking!", ["is constantly interrupting"], "Constantly + present continuous: an irritating habit."],
    ["g", 4, "Water ___ (freeze) at 0°C.", ["freezes"], "A scientific fact: present simple."],
    ["g", 4, "The number of students who learn Chinese ___ (grow) every year.", ["is growing"], "A developing trend: present continuous."],
    ["g", 4, "This contract ___ (include) free repairs for two years.", ["includes"], "Include is a state verb: present simple."],
    ["g", 4, "We ___ (have) a party on Saturday – would you like to come?", ["are having"], "Have = organise (an activity), and an arrangement: present continuous."],
    ["g", 4, "Whenever I ___ (travel) by plane, I get nervous.", ["travel"], "Whenever = every time (a repeated situation): present simple."]
  ]);

  D.extend("pps-vs-ppc", [
    ["g", 4, "I ___ (write) three emails this morning, and I've still got two to do.", ["have written"], "A number of completed things: present perfect simple."],
    ["g", 4, "Your hands are covered in paint! What ___ (you / do)?", ["have you been doing"], "Evidence of a recent activity: present perfect continuous."],
    ["g", 4, "How long ___ (you / know) your best friend?", ["have you known"], "Know is a state verb: present perfect simple, not continuous."],
    ["g", 5, "Researchers ___ (study) the effects of the drug for a decade, and they still haven't reached a conclusion.", ["have been studying"], "An ongoing activity with its duration: continuous."],
    ["g", 5, "The team ___ (publish) over forty papers on the subject.", ["have published", "has published"], "A completed quantity: simple."],
    ["g", 5, "I ___ (try) to get through to customer service all morning – the line is always busy.", ["have been trying"], "A repeated, unfinished activity over a period: continuous."],
    ["g", 5, "She ___ (finally / make) up her mind: she's accepting the offer.", ["has finally made"], "A completed decision with a present result: simple."],
    ["g", 5, "The ground is soaking. It ___ (rain) all night.", ["has been raining"], "A long activity with visible results: continuous."],
    ["g", 5, "We ___ (renovate) the kitchen since May, and it's still not finished.", ["have been renovating"], "Unfinished activity + since: continuous."],
    ["g", 5, "We ___ (renovate) the kitchen, so now we're starting on the bathroom.", ["have renovated"], "The activity is complete: simple."],
    ["g", 5, "He ___ (own) the company since 2015.", ["has owned"], "Own is a state verb: simple, not continuous."],
    ["g", 5, "Sorry I'm out of breath – I ___ (run).", ["have been running"], "A recent activity explaining a present state: continuous."]
  ]);

  D.extend("pst-vs-pcont", [
    ["g", 2, "I ___ (watch) TV when the lights went out.", ["was watching"], "An action in progress interrupted by a short one."],
    ["g", 2, "She ___ (fall) and hurt her knee while she was running.", ["fell"], "The short action that interrupts: past simple."],
    ["g", 3, "At 9 o'clock last night we ___ (still / study).", ["were still studying"], "In progress at a precise past time: past continuous."],
    ["g", 3, "When the teacher came in, the students ___ (stop) talking.", ["stopped"], "One action after another (came in → stopped): past simple."],
    ["g", 3, "When the teacher came in, the students ___ (talk) loudly.", ["were talking"], "Already in progress when the teacher came in: past continuous."],
    ["g", 4, "While my parents ___ (sleep), my brother sneaked out of the house.", ["were sleeping"], "Background action in progress: past continuous."],
    ["g", 4, "I ___ (not / hear) the phone because I was listening to music.", ["did not hear"], "A single completed (non-)event: past simple."],
    ["g", 4, "She ___ (constantly / lose) her keys when she lived with us.", ["was constantly losing", "constantly lost"], "Constantly + past continuous: an irritating past habit."],
    ["g", 4, "It ___ (snow) heavily, so we decided to stay at home.", ["was snowing", "snowed"], "The background situation: past continuous."],
    ["g", 4, "I ___ (wonder) if you could help me with my essay.", ["was wondering"], "Past continuous for a polite request."],
    ["g", 4, "The phone rang three times while I ___ (have) a shower.", ["was having"], "A longer action in progress during the repeated short ones."],
    ["g", 4, "He ___ (open) the envelope, read the letter and burst into tears.", ["opened"], "A sequence of completed actions: past simple."],
    ["g", 4, "We ___ (drive) home when we saw the accident.", ["were driving"], "In progress when something happened."]
  ]);

  D.extend("pst-vs-ppf", [
    ["g", 4, "When I got to the cinema, the film ___ (already / start).", ["had already started"], "It started before I arrived: past perfect."],
    ["g", 4, "When I got to the cinema, I ___ (buy) a ticket and some popcorn.", ["bought"], "Actions in sequence after arriving: past simple."],
    ["g", 5, "It was only after he had left that I ___ (realise) who he was.", ["realised", "realized"], "The later action in the sequence: past simple."],
    ["g", 5, "She had barely finished her speech when the protesters ___ (start) shouting.", ["started"], "Barely … when: the second (later) action is past simple."],
    ["g", 5, "The police discovered that the suspect ___ (leave) the country a week earlier.", ["had left"], "An earlier past action reported later: past perfect."],
    ["g", 5, "Until that day, I ___ (never / see) such a beautiful sunset.", ["had never seen"], "Experience up to a past moment: past perfect."],
    ["g", 5, "He ___ (apologise) once he had calmed down.", ["apologised", "apologized"], "The later action (after calming down): past simple."],
    ["g", 5, "By the time the firefighters arrived, the building ___ (burn) to the ground.", ["had burnt", "had burned"], "Completed before they arrived: past perfect."],
    ["g", 5, "She told me she ___ (lose) her passport the week before.", ["had lost"], "Reported speech, earlier event: past perfect."],
    ["g", 5, "The museum ___ (close) in 1998 and never reopened.", ["closed"], "A past event with no earlier reference point: past simple."],
    ["g", 5, "Scarcely had we arrived when it ___ (begin) to pour.", ["began"], "Scarcely had … when + past simple."],
    ["g", 5, "I wish I ___ (listen) to your advice back then.", ["had listened"], "Wish + past perfect for a regret about the past."],
    ["g", 5, "The company ___ (go) bankrupt three years after it had been founded.", ["went"], "The main event in the narrative: past simple."],
    ["g", 5, "It was the first time he ___ (fly) in a helicopter.", ["had flown"], "It was the first time + past perfect."]
  ]);

  D.extend("pcont-vs-ppf", [
    ["g", 4, "When I saw her, she ___ (cry) – her eyes were full of tears.", ["was crying"], "In progress at that moment: past continuous."],
    ["g", 5, "When we arrived, the guests ___ (dance), so we joined in.", ["were dancing"], "In progress when we arrived: past continuous."],
    ["g", 5, "When we arrived, the guests ___ (leave), so the house was empty.", ["had left"], "Completed before we arrived: past perfect."],
    ["g", 5, "The road was blocked because a tree ___ (fall) across it.", ["had fallen"], "An earlier event that caused the situation: past perfect."],
    ["g", 5, "Snow ___ (fall) gently as we walked home.", ["was falling", "fell"], "Background in progress: past continuous."],
    ["g", 5, "I realised I ___ (leave) my umbrella on the train.", ["had left"], "An earlier action I realised later: past perfect."],
    ["g", 5, "Everyone was silent; the judge ___ (read) out the verdict.", ["was reading", "read"], "In progress at that moment: past continuous."],
    ["g", 5, "By midnight the party ___ (end) and the musicians were packing up.", ["had ended"], "Completed before midnight: past perfect."],
    ["g", 5, "The kitchen was a mess: the children ___ (bake) a cake and hadn't cleaned up.", ["had baked", "had been baking"], "A finished earlier action with a visible result."],
    ["g", 5, "I didn't hear the alarm because I ___ (vacuum) the living room.", ["was vacuuming"], "In progress at that moment: past continuous."],
    ["g", 5, "She ___ (just / hang) up when the phone rang again.", ["had just hung"], "Just completed before the next event: past perfect."],
    ["g", 5, "The audience ___ (still / applaud) when the curtain came down.", ["was still applauding", "were still applauding"], "Still in progress: past continuous."],
    ["g", 5, "Witnesses said the driver ___ (talk) on his phone at the time of the crash.", ["had been talking", "was talking"], "In progress at that moment (reported: past continuous or past perfect continuous)."]
  ]);

  D.extend("ppf-vs-ppfc", [
    ["g", 5, "She was exhausted because she ___ (work) twelve hours without a break.", ["had been working"], "A long activity explaining a past state: continuous."],
    ["g", 5, "By the end of the day, she ___ (answer) over a hundred emails.", ["had answered"], "A completed quantity: simple."],
    ["g", 6, "The witness admitted he ___ (drink) heavily before the accident.", ["had been drinking"], "An activity in progress up to the moment: continuous."],
    ["g", 6, "By the time the treaty was signed, the two sides ___ (negotiate) for over a decade.", ["had been negotiating"], "Duration up to a past point: continuous."],
    ["g", 6, "By the time the treaty was signed, they ___ (hold) more than forty rounds of talks.", ["had held"], "A completed number: simple."],
    ["g", 6, "Her voice was hoarse; she ___ (shout) instructions all afternoon.", ["had been shouting"], "A long activity with a visible effect: continuous."],
    ["g", 6, "He ___ (know) her for twenty years before he finally proposed.", ["had known"], "Know is a state verb: simple."],
    ["g", 6, "The auditors found that someone ___ (alter) the figures in three separate reports.", ["had altered"], "Completed actions, with a number: simple."],
    ["g", 6, "Prices ___ (rise) steadily for months, so the interest rate hike came as no surprise.", ["had been rising"], "A trend continuing up to that point: continuous."],
    ["g", 6, "She ___ (always / believe) that honesty pays, until that day.", ["had always believed"], "Believe is a state verb: simple."],
    ["g", 6, "The pitch was waterlogged because it ___ (pour) since dawn.", ["had been pouring"], "Weather continuing up to a past moment: continuous."],
    ["g", 6, "By the time he retired, he ___ (conduct) every major orchestra in Europe.", ["had conducted"], "Achievements completed by then: simple."],
    ["g", 6, "We ___ (wait) for over an hour when the announcement was finally made.", ["had been waiting"], "Duration up to a past event: continuous."],
    ["g", 6, "It turned out that the theory ___ (be) disproved decades earlier.", ["had been"], "A completed earlier event (passive): simple."]
  ]);

  D.extend("will-vs-going-to", [
    ["g", 2, "I've bought some paint. I ___ (paint) my bedroom blue.", ["am going to paint"], "A plan already made (I've bought paint): going to."],
    ["g", 2, "This box is heavy. – I ___ (help) you.", ["will help"], "An offer made now: will."],
    ["g", 2, "Be careful! You ___ (drop) those plates!", ["are going to drop"], "Present evidence: going to."],
    ["g", 3, "I think the Blues ___ (win) the league this year.", ["will win", "are going to win", "is going to win"], "A prediction based on opinion (I think): will."],
    ["g", 3, "We've decided: we ___ (move) to the countryside next year.", ["are going to move", "are moving"], "A decision already made: going to."],
    ["g", 3, "I'm cold. – I ___ (close) the window.", ["will close"], "An instant decision: will."],
    ["g", 4, "Look at the queue! We ___ (not / get) in before the show starts.", ["are not going to get", "will not get"], "A prediction from what we can see: going to."],
    ["g", 4, "I promise I ___ (not / tell) anyone your secret.", ["will not tell"], "A promise: will."],
    ["g", 4, "She's saved enough money: she ___ (buy) a car next month.", ["is going to buy", "is buying"], "An intention with evidence: going to."],
    ["g", 4, "Perhaps they ___ (change) their minds when they see the price.", ["will change"], "Perhaps + uncertain prediction: will."],
    ["g", 4, "The forecast says it ___ (be) sunny all weekend.", ["is going to be", "will be"], "A forecast: will and going to are both possible."],
    ["g", 4, "The doorbell's ringing. – Don't move, I ___ (get) it.", ["will get"], "A decision at the moment of speaking: will."]
  ]);

  D.extend("will-vs-pcont-future", [
    ["g", 2, "I ___ (meet) Jack at six – we've booked a table.", ["am meeting"], "An arrangement with a time and place: present continuous."],
    ["g", 2, "Wait, I ___ (carry) that bag for you.", ["will carry"], "An offer made now: will."],
    ["g", 2, "We ___ (fly) to Paris on Friday. Here are the tickets.", ["are flying", "are going to fly"], "An arrangement with tickets: present continuous."],
    ["g", 2, "I don't think it ___ (rain) tomorrow.", ["will rain", "is going to rain"], "A prediction (I don't think): will."],
    ["g", 2, "What ___ (you / do) this weekend? Any plans?", ["are you doing", "are you going to do"], "Asking about arrangements: present continuous."],
    ["g", 2, "I'm sure you ___ (pass) your driving test.", ["will pass", "are going to pass"], "A prediction (I'm sure): will."],
    ["g", 3, "My sister ___ (get) married in June – the invitations have gone out.", ["is getting", "is going to get"], "A fixed arrangement: present continuous."],
    ["g", 3, "I'm tired. I think I ___ (go) to bed early tonight.", ["will go", "am going to go"], "A decision made now: will."],
    ["g", 4, "Sorry, I can't come to the meeting – I ___ (see) the dentist at three.", ["am seeing"], "A fixed appointment: present continuous."],
    ["g", 4, "Do you think people ___ (live) on Mars one day?", ["will live", "are going to live", "will be living"], "A prediction about the distant future: will."],
    ["g", 4, "The band ___ (play) in Milan next Saturday – I've got tickets!", ["are playing", "are going to play"], "An arrangement: present continuous."],
    ["g", 4, "If you need anything, just call me. I ___ (be) at home all evening.", ["will be", "am going to be"], "A statement about the future (not an arrangement): will."],
    ["g", 4, "We ___ (have) a few friends round tonight – why don't you join us?", ["are having", "are going to have"], "A social arrangement: present continuous."],
    ["g", 4, "That's a great idea – I ___ (mention) it to the boss.", ["will mention"], "A decision made at the moment of speaking: will."],
    ["g", 4, "Hurry up! The taxi ___ (come) at eight.", ["is coming", "is going to come", "comes"], "An arrangement already booked: present continuous."],
    ["g", 5, "The minister ___ (open) the new hospital on Thursday morning.", ["is opening", "is going to open"], "An official arrangement: present continuous."],
    ["g", 5, "Few experts believe the merger ___ (benefit) consumers.", ["will benefit", "is going to benefit"], "A prediction: will."],
    ["g", 5, "I ___ (not / attend) the gala – I've already sent my apologies.", ["am not attending", "am not going to attend"], "A decision already arranged (apologies sent): present continuous."],
    ["g", 5, "Rest assured: we ___ (refund) the full amount.", ["will refund"], "A formal promise: will."],
    ["g", 5, "The orchestra ___ (perform) Mahler's Fifth at the festival this year.", ["is performing", "is going to perform"], "A programme already arranged: present continuous."],
    ["g", 5, "Without further investment, the project ___ (almost certainly / fail).", ["will almost certainly fail"], "A prediction with an adverb of certainty: will."],
    ["g", 5, "We ___ (launch) the new model in March – the date has been confirmed.", ["are launching", "are going to launch"], "A confirmed arrangement: present continuous."],
    ["g", 5, "Leave it with me; I ___ (look) into it first thing tomorrow.", ["will look"], "A spontaneous promise: will."],
    ["g", 5, "The CEO ___ (step) down at the end of the month, as announced yesterday.", ["is stepping", "is going to step"], "An announced arrangement: present continuous."],
    ["g", 5, "I doubt the weather ___ (improve) before the weekend.", ["will improve", "is going to improve"], "A prediction after I doubt: will."],
    ["g", 5, "Shall I tell her, or ___ (you / break) the news yourself?", ["will you break"], "Asking about willingness / a decision now: will."],
    ["g", 5, "Which hotel ___ (you / stay) at during the conference?", ["are you staying", "are you going to stay", "will you be staying"], "Asking about arrangements already made: present continuous."]
  ]);

  D.extend("will-vs-fcont", [
    ["g", 3, "This time tomorrow I ___ (lie) on a beach in Greece.", ["will be lying"], "In progress at a future time: future continuous."],
    ["g", 3, "I ___ (call) you when I get home.", ["will call"], "A single future action / promise: will."],
    ["g", 3, "Don't ring at eight – we ___ (watch) the match.", ["will be watching"], "In progress at that time: future continuous."],
    ["g", 5, "At midnight tonight, the world ___ (celebrate) the new year.", ["will be celebrating"], "In progress at a precise future time."],
    ["g", 5, "I'm sure the board ___ (approve) the proposal.", ["will approve", "is going to approve"], "A simple prediction: will."],
    ["g", 5, "___ (you / pass) the post office on your way? Could you post this?", ["will you be passing"], "Polite question about plans: future continuous."],
    ["g", 5, "Our guide ___ (meet) you at the airport and take you to the hotel.", ["will be meeting", "will meet"], "A routine arrangement: future continuous (or will)."],
    ["g", 5, "Ten years from now, robots ___ (do) most of the housework.", ["will be doing", "will do"], "An ongoing situation at a future time."],
    ["g", 5, "If you lend me the money, I ___ (pay) you back on Friday.", ["will pay"], "A promise: will."],
    ["g", 5, "Don't worry about the lights – I ___ (switch) them off.", ["will switch"], "An offer: will."],
    ["g", 5, "We ___ (stay) at the Grand Hotel, as we always do.", ["will be staying", "are staying", "will stay"], "Something that will happen in the normal course of events."],
    ["g", 5, "At this rate, we ___ (still / work) on the report at midnight.", ["will still be working"], "Still in progress at a future time."],
    ["g", 5, "Next week our team ___ (test) the new software all week, so we'll be busy.", ["will be testing"], "A continuous activity over a future period."],
    ["g", 5, "The results ___ (be) published on Monday.", ["will be", "are going to be"], "A future fact: will."],
    ["g", 5, "Mind you don't disturb him – he ___ (prepare) for tomorrow's exam all evening.", ["will be preparing", "is preparing"], "An activity in progress during a future period."]
  ]);

  D.extend("will-vs-fperf", [
    ["g", 5, "By the time you arrive, I ___ (finish) dinner.", ["will have finished"], "Completed before a future moment: future perfect."],
    ["g", 5, "I ___ (send) you the file as soon as it's ready.", ["will send"], "A simple future action / promise: will."],
    ["g", 5, "In June, my parents ___ (be) married for thirty years.", ["will have been"], "Up to a future point: future perfect."],
    ["g", 6, "By the time the report is published, the data ___ (become) obsolete.", ["will have become"], "Completed before a future moment."],
    ["g", 6, "I expect the committee ___ (reach) a decision by Friday.", ["will have reached"], "Completed by a future deadline (by Friday)."],
    ["g", 6, "Once the reforms take effect, prices ___ (fall), economists predict.", ["will fall", "are going to fall"], "A simple prediction: will."],
    ["g", 6, "By next spring, the bridge ___ (stand) for exactly a century.", ["will have stood", "will have been standing"], "Duration up to a future point: future perfect."],
    ["g", 6, "Don't phone at nine – the children ___ (not / go) to bed yet.", ["will not have gone"], "Not completed by a future time."],
    ["g", 6, "Rest assured, the matter ___ (be) dealt with promptly.", ["will be"], "A formal promise: will."],
    ["g", 6, "By the end of the decade, renewable sources ___ (overtake) fossil fuels.", ["will have overtaken"], "Completed before a future time: future perfect."],
    ["g", 6, "He ___ (forget) all about it by tomorrow, you'll see.", ["will have forgotten"], "Completed before tomorrow."],
    ["g", 6, "If prices keep rising, many families ___ (struggle) to pay their bills.", ["will struggle", "are going to struggle", "will be struggling"], "A simple prediction in a conditional: will."],
    ["g", 6, "She ___ (land) in Tokyo by now – let's check her flight.", ["will have landed"], "Future perfect for a deduction about the present."],
    ["g", 6, "When the auditors arrive, we ___ (prepare) all the documents they need.", ["will have prepared"], "Ready before the auditors arrive: future perfect."],
    ["g", 6, "I'm sure everything ___ (turn) out fine in the end.", ["will turn", "is going to turn"], "A reassuring prediction: will."]
  ]);

  D.extend("fperf-vs-fperfc", [
    ["g", 6, "By December, she ___ (teach) at the school for twenty-five years.", ["will have been teaching"], "Duration up to a future point: continuous."],
    ["g", 6, "By December, she ___ (teach) over three thousand students.", ["will have taught"], "A completed number: simple."],
    ["g", 6, "By the time they reach the summit, they ___ (climb) for eleven hours.", ["will have been climbing"], "Duration of the activity: continuous."],
    ["g", 6, "By the end of the trial, the jury ___ (hear) evidence from forty witnesses.", ["will have heard"], "A completed quantity: simple."]
  ]);

  D.extend("pp-vs-ps", [
    ["g", 2, "I ___ (lose) my phone. Have you seen it?", ["have lost"], "A past action with a result now (I can't find it): present perfect."],
    ["g", 2, "I ___ (lose) my phone yesterday, but I found it today.", ["lost"], "Yesterday = finished time: past simple."],
    ["g", 2, "___ (you / ever / eat) sushi?", ["have you ever eaten"], "Ever = experience up to now: present perfect."],
    ["g", 3, "Shakespeare ___ (write) about forty plays.", ["wrote"], "He is dead: his life is a finished period, past simple."],
    ["g", 3, "My favourite author ___ (write) six novels so far.", ["has written"], "So far = up to now (she's still writing): present perfect."],
    ["g", 3, "When ___ (you / start) learning English?", ["did you start"], "When asks about a finished time: past simple."],
    ["g", 3, "We ___ (live) here since 2019.", ["have lived", "have been living"], "Since + a point in the past up to now: present perfect."],
    ["g", 4, "I ___ (not / see) him for ages. Is he OK?", ["have not seen"], "For ages, up to now: present perfect."],
    ["g", 4, "I ___ (not / see) him at the party last night.", ["did not see"], "Last night = finished time: past simple."],
    ["g", 4, "This is the best pizza I ___ (ever / eat)!", ["have ever eaten"], "Superlative + ever: present perfect."],
    ["g", 4, "She ___ (work) in Berlin for three years, then she moved to Vienna.", ["worked"], "A finished period in the past: past simple."],
    ["g", 4, "She ___ (work) in Vienna for three years now.", ["has worked", "has been working"], "Still true now: present perfect."],
    ["g", 4, "Oh no! Somebody ___ (steal) my bike!", ["has stolen"], "News with a present result: present perfect."],
    ["g", 4, "The police ___ (arrest) the thief at the station this morning.", ["arrested"], "Details of the event (when, where): past simple."]
  ]);

  D.extend("will-vs-ps-timetable", [
    ["g", 2, "The train ___ (leave) at 7.45 tomorrow morning.", ["leaves"], "A timetable: present simple."],
    ["g", 2, "I think I ___ (take) the train – it's faster.", ["will take", "am going to take"], "A decision now: will."],
    ["g", 2, "What time ___ (the film / start)?", ["does the film start"], "A schedule: present simple question."],
    ["g", 2, "The shop ___ (close) at 6 on Saturdays.", ["closes"], "Fixed opening hours: present simple."],
    ["g", 2, "Don't worry, I ___ (not / be) late.", ["will not be"], "A promise: will."],
    ["g", 2, "Term ___ (start) on 12th September.", ["starts"], "An official calendar: present simple."],
    ["g", 2, "It's cold. I ___ (bring) a jacket.", ["will bring", "am going to bring"], "A decision made now: will."],
    ["g", 3, "Our flight ___ (arrive) in Dublin at 10.20 local time.", ["arrives"], "A timetable: present simple."],
    ["g", 3, "I'm sure the meeting ___ (not / last) long.", ["will not last", "is not going to last"], "A prediction: will."],
    ["g", 3, "The museum ___ (open) at 9 tomorrow, so let's get there early.", ["opens"], "Fixed opening times: present simple."],
    ["g", 4, "The exhibition ___ (run) until the end of March.", ["runs", "will run", "is running"], "A fixed programme: present simple."],
    ["g", 4, "Perhaps the traffic ___ (be) better after nine.", ["will be", "is going to be"], "A prediction with perhaps: will."],
    ["g", 4, "The next bus ___ (not / come) until half past ten.", ["does not come"], "A timetable: present simple."],
    ["g", 4, "I ___ (give) you a lift to the station if you like.", ["will give"], "An offer: will."],
    ["g", 4, "Hurry up – the last train ___ (go) in ten minutes!", ["goes", "leaves"], "A timetable: present simple."],
    ["g", 4, "When ___ (the course / finish)?", ["does the course finish"], "A fixed schedule: present simple question."],
    ["g", 4, "Do you think the concert ___ (sell) out?", ["will sell", "is going to sell"], "A prediction: will."],
    ["g", 5, "The ferry ___ (depart) at 06.15 and calls at three islands before Naxos.", ["departs"], "A published timetable: present simple."],
    ["g", 5, "The summit ___ (begin) on Monday with a speech by the Secretary-General.", ["begins", "will begin", "is beginning"], "An official programme: present simple."],
    ["g", 5, "I doubt the strike ___ (end) before the weekend.", ["will end", "is going to end"], "A prediction (I doubt): will."],
    ["g", 5, "Submissions ___ (close) at midnight on 30th April.", ["close", "will close"], "An official deadline: present simple."],
    ["g", 5, "With luck, the repairs ___ (not / take) more than a week.", ["will not take", "is not going to take"], "A hopeful prediction: will."],
    ["g", 5, "Your connecting flight ___ (leave) from Terminal 2.", ["leaves"], "Timetable information: present simple."],
    ["g", 5, "Market analysts reckon the euro ___ (strengthen) next quarter.", ["will strengthen", "is going to strengthen"], "A forecast: will."],
    ["g", 5, "The festival ___ (open) on Friday and closes on Sunday evening.", ["opens"], "A fixed programme: present simple."],
    ["g", 5, "Once the paperwork is done, we ___ (let) you know.", ["will let"], "A promise in the main clause: will."]
  ]);

  D.extend("past-narrative", [
    ["g", 2, "Yesterday I got up late and ___ (miss) the bus.", ["missed"], "Main events one after another: past simple."],
    ["g", 2, "It ___ (rain) when we left the house.", ["was raining"], "The background: past continuous."],
    ["g", 2, "We ___ (play) football when Tom hurt his ankle.", ["were playing"], "An action in progress interrupted: past continuous."],
    ["g", 2, "She ___ (open) the door and switched on the light.", ["opened"], "A sequence of events: past simple."],
    ["g", 2, "While I ___ (cook), my brother was setting the table.", ["was cooking"], "Two actions in progress at the same time: past continuous."],
    ["g", 2, "The sun ___ (shine) and children were playing in the park.", ["was shining"], "Description of the scene: past continuous."],
    ["g", 2, "Suddenly, a dog ___ (run) into the road.", ["ran"], "A sudden main event: past simple."],
    ["g", 2, "I ___ (not / sleep) well because the neighbours were having a party.", ["did not sleep"], "A completed fact: past simple."],
    ["g", 2, "When Mum came home, we ___ (watch) a film.", ["were watching"], "In progress when she arrived: past continuous."],
    ["g", 4, "By the time I reached the stadium, the match ___ (already / begin).", ["had already begun"], "An earlier past event: past perfect."],
    ["g", 4, "She looked tired because she ___ (not / sleep) the night before.", ["had not slept"], "An earlier event that explains the situation: past perfect."],
    ["g", 5, "The village lay silent under the snow; nothing ___ (move).", ["was moving", "moved"], "Scene-setting: past continuous (or past simple)."],
    ["g", 5, "He had been walking for hours when he finally ___ (spot) a light in the distance.", ["spotted"], "The main event that interrupts the long walk: past simple."],
    ["g", 5, "She suddenly remembered that she ___ (leave) the gas on.", ["had left"], "An earlier action she remembered: past perfect."],
    ["g", 5, "As the train ___ (pull) out of the station, she waved one last time.", ["was pulling", "pulled"], "Simultaneous action in progress: past continuous."],
    ["g", 5, "Rain ___ (lash) the windows as the detective studied the letter.", ["was lashing", "lashed"], "Atmosphere in progress: past continuous."],
    ["g", 5, "It turned out that the butler ___ (lie) all along.", ["had been lying"], "An activity continuing up to the past moment: past perfect continuous."],
    ["g", 5, "When the guests arrived, the host ___ (still / get) dressed.", ["was still getting"], "Still in progress at that moment: past continuous."],
    ["g", 5, "No one ___ (notice) the stranger until he spoke.", ["had noticed", "noticed"], "Up to that past moment: past perfect (or past simple)."],
    ["g", 5, "He ___ (search) for the key for twenty minutes before he found it in his pocket.", ["had been searching"], "Duration up to a past event: past perfect continuous."],
    ["g", 5, "The storm ___ (pass) by morning, and the sky was clear.", ["had passed"], "Completed before morning: past perfect."],
    ["g", 5, "Just as I ___ (fall) asleep, the alarm went off.", ["was falling"], "In progress when interrupted: past continuous."],
    ["g", 5, "Years later, she ___ (learn) the truth about her father.", ["learned", "learnt"], "A main event in the story: past simple."]
  ]);

  D.extend("future-forms", [
    ["g", 2, "Look at that car! It ___ (crash)!", ["is going to crash"], "Present evidence: going to."],
    ["g", 2, "I ___ (visit) my grandparents on Sunday – they're expecting me.", ["am visiting", "am going to visit"], "An arrangement: present continuous."],
    ["g", 2, "The film ___ (start) at 8.30.", ["starts"], "A timetable: present simple."],
    ["g", 2, "I'm hungry. – I ___ (make) you a sandwich.", ["will make"], "An offer made now: will."],
    ["g", 2, "We ___ (paint) the kitchen this summer – we've already bought the paint.", ["are going to paint", "are painting"], "An intention: going to."],
    ["g", 4, "Don't call at six – I ___ (drive) home then.", ["will be driving"], "In progress at a future time: future continuous."],
    ["g", 4, "By Friday, I ___ (finish) the project.", ["will have finished"], "Completed before a future time: future perfect."],
    ["g", 4, "The President ___ (visit) Japan next month, the White House announced.", ["is visiting", "will visit", "is going to visit"], "An official arrangement: present continuous (will / going to also possible)."],
    ["g", 4, "If you're free later, I ___ (show) you around the office.", ["will show"], "An offer: will."],
    ["g", 4, "Careful! You ___ (spill) your coffee.", ["are going to spill"], "Evidence now: going to."],
    ["g", 4, "Classes ___ (resume) on 8th January.", ["resume", "will resume"], "An official calendar: present simple."],
    ["g", 4, "This time next week we ___ (sail) around the Greek islands.", ["will be sailing"], "In progress at a future time."],
    ["g", 4, "I ___ (not / have) a party this year – I've told everyone already.", ["am not having", "am not going to have"], "A decision already arranged: present continuous."],
    ["g", 5, "By the time the new law comes in, many companies ___ (adapt) their contracts.", ["will have adapted"], "Completed before a future moment."],
    ["g", 5, "The Chancellor ___ (deliver) the budget on Wednesday.", ["is delivering", "will deliver", "delivers"], "A scheduled official event."],
    ["g", 5, "I'm sure you ___ (find) the course challenging but rewarding.", ["will find", "are going to find"], "A prediction: will."],
    ["g", 5, "We ___ (expand) into Asia – the plan was approved yesterday.", ["are going to expand", "are expanding"], "An approved intention / arrangement."],
    ["g", 5, "In 2040, she ___ (run) the company for twenty years.", ["will have been running"], "Duration up to a future point."],
    ["g", 5, "The ceremony ___ (begin) at 11 a.m. sharp.", ["begins", "will begin"], "A fixed programme: present simple."],
    ["g", 5, "Mind the step – you ___ (trip)!", ["are going to trip"], "Imminent, based on evidence: going to."],
    ["g", 5, "At midnight, the clocks ___ (go) back one hour.", ["go", "will go"], "A fixed, scheduled event."],
    ["g", 5, "Don't wait up – we ___ (probably / still / celebrate) at two in the morning.", ["will probably still be celebrating"], "In progress at a future time, with probably."],
    ["g", 5, "Leave the dishes; I ___ (do) them in the morning.", ["will do"], "A spontaneous offer: will."],
    ["g", 5, "Once the merger goes through, the new company ___ (employ) over 50,000 people.", ["will employ", "is going to employ", "will be employing"], "A future fact as a consequence: will."],
    ["g", 5, "Next year our school ___ (celebrate) its hundredth anniversary.", ["will celebrate", "is celebrating"], "A future event: will (or an arrangement)."]
  ]);
})(window.TenseDojo);
