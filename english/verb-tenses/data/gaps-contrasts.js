/* Verb Tenses — more gap-fill sentences and texts (3): contrasts.
   Format reference: data/engine.js. Contractions typed by students are accepted automatically. */
(function (D) {
  "use strict";

  D.extend("ps-vs-pc", [
    ["g", 1, "Listen! Someone ___ (sing) in the garden.", ["is singing"], "Listen! = happening now: present continuous."],
    ["g", 1, "My dad ___ (cook) dinner every Sunday.", ["cooks"], "Every Sunday = a habit: present simple."],
    ["g", 1, "Look! The dog ___ (chase) a cat.", ["is chasing"], "Look! = happening now."],
    ["g", 1, "We usually ___ (go) to school by bus.", ["go"], "Usually = a habit."],
    ["g", 1, "I ___ (not / watch) TV at the moment: I'm doing my homework.", ["am not watching"], "At the moment: present continuous."],
    ["g", 2, "She ___ (speak) three languages.", ["speaks"], "An ability, a permanent fact: present simple."],
    ["g", 2, "Shh! The baby ___ (sleep).", ["is sleeping"], "Happening now."],
    ["g", 2, "How often ___ (you / play) the guitar?", ["do you play"], "How often = frequency: present simple."],
    ["g", 2, "Why ___ (you / wear) a coat? It's hot today!", ["are you wearing"], "Now, today: present continuous."],
    ["g", 2, "Water ___ (freeze) at 0°C.", ["freezes"], "A scientific fact."],
    ["g", 3, "I ___ (stay) at a hotel until my flat is ready.", ["am staying"], "A temporary situation."],
    ["g", 3, "This soup ___ (taste) delicious.", ["tastes"], "Taste = have a flavour is a state verb: present simple."],
    ["g", 3, "I ___ (not / know) the answer.", ["do not know"], "Know is a state verb: never continuous."],
    ["g", 3, "My brother ___ (look) for a job at the moment.", ["is looking"], "At the moment: present continuous."],
    ["g", 4, "I ___ (think) about changing schools.", ["am thinking"], "Think about = consider: an activity, continuous."],
    ["g", 4, "I ___ (think) you're right.", ["think"], "Think = have an opinion: state verb, present simple."],
    ["p", 2, "A Saturday at home", [
      "It's Saturday morning and everybody in my family ___ (do) something different. My mum ___ (work) in the garden. She ___ (love) plants and she ___ (spend) every weekend outside.",
      "My dad usually ___ (go) running on Saturdays, but today he ___ (fix) the kitchen tap. My little sister ___ (watch) cartoons in the living room. And me? I ___ (write) this text — I ___ (not / like) homework, but it's due on Monday!"
    ], [["is doing"], ["is working"], ["loves"], ["spends"], ["goes"], ["is fixing"], ["is watching"], ["am writing"], ["do not like"]], [
      "Right now: present continuous.", "Happening now.", "Love is a state verb.", "Every weekend = a habit.", "Usually = a habit.",
      "Today, now: present continuous.", "Happening now.", "Happening now.", "Like is a state verb, negative."
    ], "Read Martina's text."]
  ]);

  D.extend("pps-vs-ppc", [
    ["g", 3, "I ___ (read) three books this month.", ["have read"], "A number of completed things: present perfect simple."],
    ["g", 3, "I ___ (read) this book all afternoon.", ["have been reading"], "All afternoon = duration of the activity: continuous."],
    ["g", 3, "She's tired because she ___ (clean) the house all day.", ["has been cleaning"], "A long activity that explains a present result."],
    ["g", 3, "She ___ (clean) the kitchen: it's spotless now.", ["has cleaned"], "The finished result: simple."],
    ["g", 3, "How many emails ___ (you / write) today?", ["have you written"], "How many = quantity: simple."],
    ["g", 3, "How long ___ (you / wait)?", ["have you been waiting"], "How long + an activity: continuous."],
    ["g", 3, "We ___ (know) each other for years.", ["have known"], "Know is a state verb: simple."],
    ["g", 4, "Your hands are dirty! What ___ (you / do)?", ["have you been doing"], "Evidence of a recent activity."],
    ["g", 4, "He ___ (lose) his wallet. He can't find it anywhere.", ["has lost"], "A single completed action with a result."],
    ["g", 4, "It ___ (rain) all day and the streets are flooded.", ["has been raining"], "All day: duration of the activity."],
    ["g", 4, "I ___ (try) to call you five times!", ["have tried"], "A number of times: simple."],
    ["g", 4, "I ___ (try) to call you all morning!", ["have been trying"], "All morning: duration, continuous."],
    ["g", 4, "They ___ (paint) the house, but they haven't finished yet.", ["have been painting"], "An unfinished activity: continuous."],
    ["g", 4, "They ___ (paint) the house: it looks great.", ["have painted"], "A finished job with a result: simple."],
    ["g", 5, "I ___ (own) this car since 2015.", ["have owned"], "Own is a state verb: simple."],
    ["g", 5, "Lately she ___ (work) very long hours.", ["has been working"], "Lately + an ongoing activity: continuous."],
    ["p", 4, "Renovation diary", [
      "We ___ (renovate) our old house since March and it ___ (be) exhausting! So far we ___ (replace) all the windows and we ___ (paint) three rooms.",
      "My dad ___ (work) on the bathroom for two weeks, but he ___ (not / finish) it yet. My mum ___ (choose) the new kitchen: it arrives next month. I ___ (help) every weekend, and I ___ (learn) a lot about DIY!"
    ], [["have been renovating"], ["has been"], ["have replaced"], ["have painted"], ["has been working"], ["has not finished"], ["has chosen"], ["have been helping"], ["have learned", "have learnt"]], [
      "Since March: an ongoing activity.", "Be is a state verb.", "So far + completed results.", "A number of rooms: completed.",
      "Duration, unfinished: continuous.", "Not finished yet: simple negative.", "A completed decision.", "A repeated activity up to now.", "A result: what I have learnt."
    ], "Read the diary."]
  ]);

  D.extend("pst-vs-pcont", [
    ["g", 2, "I ___ (have) a shower when the phone rang.", ["was having"], "The longer action in progress, interrupted."],
    ["g", 2, "When the phone rang, I ___ (answer) it immediately.", ["answered"], "A sequence of completed actions."],
    ["g", 2, "While we were walking home, it ___ (start) to rain.", ["started"], "The short action that interrupts."],
    ["g", 2, "What ___ (you / do) when the lights went out?", ["were you doing"], "In progress when something happened."],
    ["g", 2, "She ___ (break) her arm while she was skiing.", ["broke"], "The short completed event."],
    ["g", 2, "They ___ (watch) TV when I arrived.", ["were watching"], "In progress at the moment of my arrival."],
    ["g", 3, "He ___ (open) the door and went out.", ["opened"], "Completed actions one after the other."],
    ["g", 3, "The sun was shining and the birds ___ (sing).", ["were singing"], "Background description."],
    ["g", 3, "I ___ (see) Mark while I was waiting for the bus.", ["saw"], "The short event during the longer one."],
    ["g", 3, "We ___ (drive) along the motorway when a tyre burst.", ["were driving"], "The longer action, interrupted."],
    ["g", 3, "When she heard the news, she ___ (start) crying.", ["started"], "One action after another."],
    ["g", 3, "Yesterday I ___ (work) in the garden from two to five.", ["was working", "worked"], "A period of time: both forms are possible (continuous stresses the activity)."],
    ["g", 3, "While I ___ (do) the dishes, my brother was watching TV.", ["was doing"], "Two actions in progress at the same time."],
    ["g", 4, "I ___ (walk) past the baker's, so I bought some bread.", ["was walking", "walked"], "The situation in progress when I decided."],
    ["g", 4, "He ___ (fall) asleep while he was reading.", ["fell"], "The short event during the longer one."],
    ["g", 4, "At 10 p.m. last night I ___ (still / revise) for the test.", ["was still revising"], "In progress at a specific past time."],
    ["p", 2, "An embarrassing moment", [
      "Last week something embarrassing ___ (happen) to me. I ___ (walk) down the main street and I ___ (talk) to my friend on the phone. I ___ (not / look) where I was going.",
      "Suddenly I ___ (walk) straight into a lamp post! Some teenagers who ___ (stand) at the bus stop ___ (start) laughing. I ___ (feel) so stupid! While I ___ (pick) up my phone, an old lady asked me if I was OK."
    ], [["happened"], ["was walking"], ["was talking"], ["was not looking"], ["walked"], ["were standing"], ["started"], ["felt"], ["was picking"]], [
      "A completed event.", "Background in progress.", "In progress at the same time.", "In progress, negative.",
      "The sudden event.", "Background: they were there.", "Their reaction.", "A completed feeling.", "In progress when the lady spoke."
    ], "Read the story."]
  ]);

  D.extend("pst-vs-ppf", [
    ["g", 3, "When I got to the cinema, the film ___ (already / start).", ["had already started"], "It started before I arrived: past perfect."],
    ["g", 3, "When the film ended, we ___ (go) home.", ["went"], "One event after another: past simple."],
    ["g", 3, "She ___ (be) nervous because she had never flown before.", ["was"], "The situation at that moment: past simple."],
    ["g", 3, "I ___ (not / recognise) him because he had grown a beard.", ["did not recognise", "did not recognize"], "The main past event."],
    ["g", 3, "By the time we arrived, everybody ___ (leave).", ["had left"], "By the time + the earlier action."],
    ["g", 3, "I ___ (phone) her as soon as I heard the news.", ["phoned"], "A sequence: past simple."],
    ["g", 3, "He told me he ___ (lose) his job.", ["had lost"], "The earlier event in reported speech."],
    ["g", 3, "We ___ (have) dinner and then watched a film.", ["had"], "A simple sequence (and then): past simple."],
    ["g", 4, "After she ___ (finish) her homework, she went out.", ["had finished", "finished"], "After makes the order clear: both are correct."],
    ["g", 4, "I was sure I ___ (see) that man before.", ["had seen"], "Before a past moment."],
    ["g", 4, "When I opened the fridge, I ___ (find) that someone had eaten my cake.", ["found"], "The event at that moment."],
    ["g", 4, "The house was quiet: everyone ___ (go) to bed.", ["had gone"], "Earlier than the moment described."],
    ["g", 4, "They ___ (move) to Rome in 2015.", ["moved"], "A date: past simple."],
    ["g", 4, "It was the first time I ___ (eat) sushi.", ["had eaten", "had ever eaten"], "It was the first time + past perfect."],
    ["g", 4, "When we got home, we ___ (discover) that someone had broken in.", ["discovered"], "The event at that moment."],
    ["g", 4, "She couldn't pay because she ___ (leave) her purse at home.", ["had left"], "The earlier cause."],
    ["p", 3, "The surprise party", [
      "Last Saturday was my mum's fortieth birthday. My dad ___ (plan) a surprise party for weeks, but my mum ___ (not / know) anything about it. When she came home from work, all the guests ___ (already / arrive).",
      "We ___ (turn) on the lights and ___ (shout) “Surprise!”. Mum couldn't believe it: she ___ (think) everyone ___ (forget) her birthday! Later she ___ (tell) us it was the best day she ___ (ever / have)."
    ], [["had planned", "had been planning"], ["did not know"], ["had already arrived"], ["turned"], ["shouted"], ["thought", "had thought"], ["had forgotten"], ["told"], ["had ever had"]], [
      "Before the party.", "The situation at that time.", "Before she came home.", "A sequence of actions.", "A sequence of actions.",
      "Her belief at that time.", "Earlier than her thinking.", "A later event.", "Superlative + ever in the past."
    ], "Read the story."]
  ]);

  D.extend("pcont-vs-ppf", [
    ["g", 3, "When I arrived, they ___ (have) dinner, so I joined them.", ["were having"], "In progress when I arrived: I could join them."],
    ["g", 3, "When I arrived, they ___ (already / have) dinner, so I ate alone.", ["had already had"], "Finished before I arrived."],
    ["g", 3, "When we got to the beach, it ___ (rain), so we stayed in the car.", ["was raining"], "In progress at that moment."],
    ["g", 3, "When we got to the beach, it ___ (stop) raining, so we went for a swim.", ["had stopped"], "Finished before we arrived."],
    ["g", 3, "When I phoned her, she ___ (cook): I could hear the pans.", ["was cooking"], "In progress during the call."],
    ["g", 3, "When I phoned her, she ___ (go) out: there was no answer.", ["had gone"], "Already gone before the call."],
    ["g", 3, "When the teacher came in, the students ___ (talk) loudly.", ["were talking"], "In progress at that moment."],
    ["g", 3, "When the teacher came in, the students ___ (finish) the test and were waiting quietly.", ["had finished"], "Finished before she came in."],
    ["g", 4, "By the time the firefighters arrived, the fire ___ (destroy) the roof.", ["had destroyed"], "Completed before their arrival."],
    ["g", 4, "As I walked past the window, I saw that they ___ (watch) a film.", ["were watching"], "In progress at that moment."],
    ["g", 4, "I didn't need to buy a ticket: my friend ___ (already / buy) one for me.", ["had already bought"], "Done before."],
    ["g", 4, "At midnight the neighbours ___ (still / play) loud music.", ["were still playing"], "In progress at midnight."],
    ["g", 4, "She was upset because someone ___ (take) her bike.", ["had taken"], "An earlier completed action."],
    ["g", 4, "While she ___ (wait) for the bus, she read the newspaper.", ["was waiting"], "In progress: while."],
    ["g", 4, "The roads were wet: it ___ (rain) during the night.", ["had rained", "had been raining"], "Earlier than the moment described."],
    ["g", 4, "When I looked out of the window, the sun ___ (shine).", ["was shining"], "In progress at that moment."],
    ["p", 4, "Back from holiday", [
      "When we got back from our holiday, we had a shock. Someone ___ (break) into our house! The front door was open and the lights were on. In the kitchen, the tap ___ (run): someone ___ (leave) it on.",
      "Our neighbour ___ (water) her plants in the garden when we arrived, so we asked her if she ___ (see) anything. She said she ___ (not / notice) anything strange. Luckily, the burglars ___ (not / take) much — just an old radio!"
    ], [["had broken"], ["was running"], ["had left"], ["was watering"], ["had seen"], ["had not noticed"], ["had not taken"]], [
      "Before we got back.", "In progress when we came in.", "Done before.", "In progress when we arrived.", "Before we asked.", "Before she spoke.", "Before we got back."
    ], "Read the story."]
  ]);

  D.extend("ppf-vs-ppfc", [
    ["g", 4, "She was out of breath because she ___ (run).", ["had been running"], "A recent activity that explains a past result."],
    ["g", 4, "She ___ (run) five kilometres before breakfast.", ["had run"], "A completed distance: simple."],
    ["g", 4, "We ___ (wait) for two hours when the doctor finally saw us.", ["had been waiting"], "Duration of the activity: continuous."],
    ["g", 4, "By the time I arrived, they ___ (eat) all the cake.", ["had eaten"], "A completed result: simple."],
    ["g", 4, "His clothes were dirty because he ___ (work) in the garden.", ["had been working"], "Evidence of an activity."],
    ["g", 4, "He ___ (plant) twenty trees by the end of the day.", ["had planted"], "A number: simple."],
    ["g", 4, "I ___ (know) him for years before we became friends.", ["had known"], "Know is a state verb: simple."],
    ["g", 4, "They ___ (argue): their faces were still red.", ["had been arguing"], "Evidence of a recent activity."],
    ["g", 5, "By 2010 she ___ (write) three novels.", ["had written"], "A number of completed works."],
    ["g", 5, "She ___ (write) her novel for years before she found a publisher.", ["had been writing"], "Duration of the activity."],
    ["g", 5, "The ground was wet: it ___ (rain) all night.", ["had been raining", "had rained"], "All night: duration."],
    ["g", 5, "By the time the police arrived, the thieves ___ (disappear).", ["had disappeared"], "A completed action."],
    ["g", 5, "I ___ (try) to contact him for weeks before he replied.", ["had been trying"], "Duration: for weeks."],
    ["g", 5, "I ___ (call) him six times before he answered.", ["had called"], "A number of times: simple."],
    ["g", 5, "We ___ (drive) for hours and we were all exhausted.", ["had been driving"], "Duration that explains the result."],
    ["g", 5, "When I got to the airport, the plane ___ (take) off.", ["had taken"], "A completed action."],
    ["p", 5, "The marathon", [
      "When Paolo crossed the finish line, he ___ (run) for almost four hours. He ___ (train) for this race since January and he ___ (lose) six kilos.",
      "His family ___ (wait) at the finish for hours, and his little daughter ___ (make) a big sign with his name on it. By the end of the day, Paolo ___ (receive) dozens of messages from friends who ___ (follow) the race online."
    ], [["had been running"], ["had been training"], ["had lost"], ["had been waiting"], ["had made"], ["had received"], ["had been following"]], [
      "Duration up to that moment.", "Since January: duration.", "A completed result (six kilos).", "Duration.", "A completed object.", "A completed total.", "An activity in progress before."
    ], "Read the article."]
  ]);

  D.extend("will-vs-going-to", [
    ["g", 2, "I've bought some paint: I ___ (decorate) my bedroom.", ["am going to decorate"], "A plan decided before: going to."],
    ["g", 2, "The phone's ringing. — OK, I ___ (get) it.", ["will get"], "A decision made now: will."],
    ["g", 2, "Look at that car! It ___ (crash)!", ["is going to crash"], "A prediction from evidence."],
    ["g", 2, "I'm thirsty. — I ___ (get) you a glass of water.", ["will get"], "An offer made now."],
    ["g", 2, "We ___ (have) a party on Saturday. We've already sent the invitations.", ["are going to have", "are having"], "A plan already made."],
    ["g", 2, "I think Italy ___ (win) the World Cup one day.", ["will win", "are going to win", "is going to win"], "An opinion about the future: will."],
    ["g", 3, "She's saved a lot of money: she ___ (buy) a car.", ["is going to buy", "is buying"], "An intention."],
    ["g", 3, "This bag is heavy. — Give it to me, I ___ (carry) it.", ["will carry"], "An offer made on the spot."],
    ["g", 3, "The sky is completely black: there ___ (be) a storm.", ["is going to be"], "Evidence now."],
    ["g", 3, "What are your plans? — I ___ (study) law.", ["am going to study", "am studying"], "A plan."],
    ["g", 3, "I'm sure you ___ (enjoy) the film.", ["will enjoy", "are going to enjoy"], "I'm sure + will."],
    ["g", 3, "Oh no, I've forgotten my wallet! — Don't worry, I ___ (lend) you some money.", ["will lend"], "An offer made now."],
    ["g", 4, "Why are you filling the bucket? — I ___ (wash) the car.", ["am going to wash"], "An intention already decided."],
    ["g", 4, "I promise I ___ (be) on time tomorrow.", ["will be"], "A promise."],
    ["g", 4, "He's been feeling ill all week. I don't think he ___ (come) to school tomorrow.", ["will come", "is going to come"], "I don't think + will."],
    ["g", 4, "Mind the step! You ___ (trip)!", ["are going to trip"], "Evidence now."],
    ["p", 3, "Moving house", [
      "Next month my family ___ (move) to a new flat. We decided last year and we've already found one. My parents ___ (paint) all the rooms before we move in, and I ___ (choose) the colour of my bedroom.",
      "Yesterday my dad was carrying boxes and said, “These are really heavy!” I said, “Wait, I ___ (help) you.” I'm sure we ___ (be) happy there. Look at all these boxes, though: it ___ (take) us weeks to unpack!"
    ], [["are going to move", "are moving"], ["are going to paint"], ["am going to choose"], ["will help"], ["will be"], ["is going to take"]], [
      "A decided plan.", "A plan.", "An intention.", "An offer made on the spot.", "I'm sure + will.", "A prediction from evidence (the boxes)."
    ], "Read the text."]
  ]);

  D.extend("will-vs-pcont-future", [
    ["g", 2, "I ___ (meet) Sara at the station at five. We arranged it yesterday.", ["am meeting", "am going to meet"], "An arrangement: present continuous."],
    ["g", 2, "I think it ___ (be) sunny tomorrow.", ["will be", "is going to be"], "A prediction."],
    ["g", 2, "What ___ (you / do) on Friday evening?", ["are you doing", "are you going to do"], "Asking about arrangements."],
    ["g", 2, "We ___ (have) dinner with my grandparents on Sunday: they've invited us.", ["are having", "are going to have"], "An arrangement."],
    ["g", 2, "I'm sure she ___ (like) your present.", ["will like", "is going to like"], "A prediction."],
    ["g", 3, "The doorbell! — I ___ (go).", ["will go"], "A decision made now."],
    ["g", 3, "My sister ___ (get) married next June; the church is booked.", ["is getting", "is going to get"], "A fixed arrangement."],
    ["g", 3, "I ___ (not / work) tomorrow: I've taken the day off.", ["am not working", "am not going to work"], "An arrangement."],
    ["g", 3, "In the future, people ___ (live) on Mars.", ["will live", "are going to live", "will be living"], "A prediction."],
    ["g", 3, "Can you help me tomorrow? — Sorry, I ___ (play) in a match.", ["am playing", "am going to play"], "An arrangement."],
    ["g", 3, "It's cold in here. — I ___ (turn) on the heating.", ["will turn"], "A decision made now."],
    ["g", 3, "Our teacher ___ (leave) the school at the end of the year; she's got a new job.", ["is leaving", "is going to leave"], "A fixed arrangement."],
    ["g", 4, "Do you think he ___ (remember) my name?", ["will remember", "is going to remember"], "A prediction."],
    ["g", 4, "I ___ (see) the doctor at 4.30, so I'll be late.", ["am seeing", "am going to see"], "An appointment."],
    ["g", 4, "Don't worry about the washing-up: I ___ (do) it later.", ["will do"], "An offer."],
    ["g", 4, "They ___ (fly) to New York on the 10th; they booked months ago.", ["are flying", "are going to fly"], "An arrangement."],
    ["p", 3, "Weekend plans", [
      "Hi Tom! This weekend is going to be great. On Saturday morning I ___ (play) football with the school team — the match is at ten. In the afternoon my cousins ___ (come) round for lunch.",
      "On Sunday we ___ (go) to the lake with my parents. I hope it ___ (not / rain)! Do you want to come? I'm sure my parents ___ (not / mind). Let me know and I ___ (ask) them tonight."
    ], [["am playing"], ["are coming"], ["are going"], ["will not rain", "does not rain"], ["will not mind"], ["will ask"]], [
      "An arrangement (a match at ten).", "An arrangement.", "An arrangement.", "I hope + will (or present simple).", "I'm sure + will.", "A promise / decision now."
    ], "Read Luca's message."]
  ]);

  D.extend("will-vs-fcont", [
    ["g", 3, "This time next week I ___ (lie) on a beach in Greece.", ["will be lying"], "In progress at a future time."],
    ["g", 3, "I think I ___ (buy) the blue one.", ["will buy"], "A decision now."],
    ["g", 3, "Don't phone at eight: I ___ (watch) the match.", ["will be watching"], "In progress at eight."],
    ["g", 3, "At midnight we ___ (still / dance).", ["will still be dancing"], "In progress at midnight."],
    ["g", 3, "Wait here: I ___ (be) back in five minutes.", ["will be"], "A simple future fact / promise."],
    ["g", 3, "In twenty years' time, people ___ (live) on another planet.", ["will be living", "will live"], "A situation at a future time (both are possible)."],
    ["g", 3, "OK, I ___ (send) you the file right now.", ["will send"], "A decision made now."],
    ["g", 4, "When you arrive, we ___ (have) dinner, so come straight to the dining room.", ["will be having"], "In progress when you arrive."],
    ["g", 4, "I promise I ___ (call) you as soon as I land.", ["will call"], "A promise: single action."],
    ["g", 4, "___ (you / use) the printer this afternoon? I need to print something.", ["will you be using"], "A polite question about plans."],
    ["g", 4, "Don't worry, I'm sure the train ___ (arrive) on time.", ["will arrive", "is going to arrive"], "A prediction: single event."],
    ["g", 4, "Tomorrow at ten I ___ (sit) my driving test.", ["will be sitting"], "In progress at ten."],
    ["g", 4, "That box looks heavy. I ___ (help) you with it.", ["will help"], "An offer made now."],
    ["g", 4, "From 9 to 11 tomorrow I ___ (teach), so I can't answer the phone.", ["will be teaching"], "In progress during that period."],
    ["g", 4, "If you need me, I ___ (work) in the library all afternoon.", ["will be working"], "In progress all afternoon."],
    ["g", 4, "I'm sure you ___ (find) the exam easy.", ["will find", "are going to find"], "A prediction."],
    ["p", 4, "A day in space", [
      "Tomorrow will be a special day for astronaut Lisa Kerr. At six in the morning she ___ (wake) up in her small cabin. At eight o'clock she ___ (check) the equipment, as she does every day.",
      "At ten, while millions of people ___ (watch) on TV, she ___ (step) out of the space station for the first time. “I'm sure it ___ (be) the most exciting moment of my life,” she said. And at dinnertime? She ___ (probably / eat) pasta — from a bag!"
    ], [["will wake"], ["will be checking"], ["will be watching"], ["will step"], ["will be"], ["will probably be eating"]], [
      "A single future event.", "In progress at eight.", "In progress at ten.", "A single event.", "A prediction.", "In progress at dinnertime."
    ], "Read the article."]
  ]);

  D.extend("will-vs-fperf", [
    ["g", 4, "Call me at nine: I ___ (finish) my homework by then.", ["will have finished"], "Completed by then: future perfect."],
    ["g", 4, "I ___ (call) you when I get home.", ["will call"], "A single future action."],
    ["g", 4, "By the end of the year, I ___ (read) twenty books.", ["will have read"], "A total completed by a future time."],
    ["g", 4, "I think it ___ (snow) tonight.", ["will snow", "is going to snow"], "A prediction."],
    ["g", 4, "Hurry up! By the time we get there, the show ___ (start).", ["will have started"], "Completed before we arrive."],
    ["g", 4, "Don't worry, I ___ (help) you tomorrow.", ["will help"], "A promise."],
    ["g", 4, "By 2030, the population of the city ___ (double).", ["will have doubled"], "Completed by a future year."],
    ["g", 4, "The new bridge ___ (open) next spring.", ["will open", "is opening", "is going to open", "opens"], "A future event."],
    ["g", 5, "By the time you read this letter, I ___ (leave) the country.", ["will have left"], "Completed before you read it."],
    ["g", 5, "I ___ (be) there at six — don't be late!", ["will be", "am going to be"], "A simple future fact."],
    ["g", 5, "Next month we ___ (be) married for ten years.", ["will have been"], "Duration up to a future point."],
    ["g", 5, "She ___ (probably / phone) you later.", ["will probably phone", "is probably going to phone"], "A prediction."],
    ["g", 5, "By Friday the builders ___ (finish) the roof.", ["will have finished"], "Completed by Friday."],
    ["g", 5, "The parcel ___ (arrive) tomorrow morning.", ["will arrive", "is arriving", "is going to arrive", "arrives"], "A future event."],
    ["g", 5, "By lunchtime the guests ___ (go) home.", ["will have gone", "will have left"], "Completed by lunchtime."],
    ["g", 5, "Ask me again tomorrow: I ___ (make) a decision by then.", ["will have made"], "Completed by then."],
    ["p", 5, "Countdown to the wedding", [
      "The wedding is in three weeks and there is still a lot to do. By next Friday, my sister ___ (choose) the flowers and we ___ (send) all the invitations. The caterers ___ (come) on Tuesday to discuss the menu.",
      "By the day of the wedding, my mum ___ (make) the cake herself — she's an amazing cook! I'm sure everything ___ (be) perfect. And by midnight, I bet the guests ___ (eat) every last crumb!"
    ], [["will have chosen"], ["will have sent"], ["will come", "are coming"], ["will have made"], ["will be"], ["will have eaten"]], [
      "Completed by Friday.", "Completed by Friday.", "A single future event (or an arrangement).", "Completed by the wedding day.", "A prediction.", "Completed by midnight."
    ], "Read the text."]
  ]);

  D.extend("fperf-vs-fperfc", [
    ["g", 5, "By June I ___ (write) three chapters of my book.", ["will have written"], "A number completed: simple."],
    ["g", 5, "By June I ___ (write) my book for two years.", ["will have been writing"], "Duration of the activity: continuous."],
    ["g", 5, "By the time we arrive, they ___ (wait) for an hour.", ["will have been waiting"], "Duration: continuous."],
    ["g", 5, "By the end of the day, we ___ (walk) twenty kilometres.", ["will have walked"], "A distance completed: simple."],
    ["g", 5, "By 6 p.m. she ___ (work) for ten hours straight.", ["will have been working"], "Duration."],
    ["g", 5, "By next year, he ___ (visit) every country in Europe.", ["will have visited"], "A completed total."],
    ["g", 5, "When the film ends, we ___ (sit) here for three hours!", ["will have been sitting"], "Duration."],
    ["g", 5, "By the end of the season, the team ___ (win) twenty matches.", ["will have won"], "A number: simple."],
    ["g", 6, "By Christmas, they ___ (build) the new stadium.", ["will have built"], "A finished result."],
    ["g", 6, "By Christmas, they ___ (build) the stadium for four years.", ["will have been building"], "Duration of the activity."],
    ["g", 6, "By the end of the course, you ___ (learn) about 2,000 words.", ["will have learned", "will have learnt"], "A quantity: simple."],
    ["g", 6, "By the time she retires, she ___ (teach) for forty years.", ["will have been teaching"], "Duration."],
    ["g", 6, "By midnight I ___ (drive) 600 kilometres.", ["will have driven"], "A distance: simple."],
    ["g", 6, "In March they ___ (go) out together for a year.", ["will have been going"], "Go out = date someone: duration of a relationship."],
    ["g", 6, "By the end of the week, the volunteers ___ (collect) two tons of rubbish.", ["will have collected"], "A quantity: simple."],
    ["g", 6, "I'll be exhausted when I get home: I ___ (travel) since 5 a.m.", ["will have been travelling", "will have been traveling"], "Duration that explains a future state."],
    ["p", 5, "Around Italy by bike", [
      "Next Sunday Anna will finish her ride around Italy. By then she ___ (cycle) for forty days and she ___ (cover) more than 4,000 kilometres. She ___ (raise) over 20,000 euros for charity.",
      "By the time she reaches Rome, she ___ (ride) through twenty regions and she ___ (sleep) in tents for most of the trip. Her parents ___ (follow) her journey online every day, and they ___ (prepare) a big party for her return."
    ], [["will have been cycling"], ["will have covered"], ["will have raised"], ["will have ridden"], ["will have been sleeping", "will have slept"], ["will have been following"], ["will have prepared"]], [
      "Duration: forty days.", "A distance completed.", "A total completed.", "A number of regions completed.", "Duration (the simple form is also possible).", "A repeated activity over a period.", "A completed job."
    ], "Read the article."]
  ]);

  D.extend("pp-vs-ps", [
    ["g", 2, "I ___ (see) that film last week.", ["saw"], "Last week = finished time: past simple."],
    ["g", 2, "I ___ (see) that film three times.", ["have seen"], "Experience, no time given: present perfect."],
    ["g", 2, "She ___ (live) in Paris since 2019.", ["has lived", "has been living"], "Since + still true now."],
    ["g", 2, "She ___ (live) in Paris from 2015 to 2019.", ["lived"], "A finished period."],
    ["g", 2, "___ (you / ever / be) to Ireland?", ["have you ever been"], "Ever: life experience."],
    ["g", 2, "When ___ (you / go) to Ireland?", ["did you go"], "When asks about a finished time: past simple."],
    ["g", 3, "I ___ (lose) my keys. I can't find them anywhere.", ["have lost"], "A result now."],
    ["g", 3, "I ___ (lose) my keys yesterday, but I found them in my coat.", ["lost"], "Yesterday: finished time."],
    ["g", 3, "Shakespeare ___ (write) many plays.", ["wrote"], "A person who is dead: past simple."],
    ["g", 3, "My favourite author ___ (write) a new novel: it's just come out.", ["has written", "has just written", "wrote", "has just published"], "Recent news with a present result."],
    ["g", 3, "We ___ (not / have) a holiday this year.", ["have not had"], "This year is not finished."],
    ["g", 3, "We ___ (not / have) a holiday last year.", ["did not have"], "Last year is finished."],
    ["g", 4, "How long ___ (you / know) Marco?", ["have you known"], "Up to now: present perfect."],
    ["g", 4, "How long ___ (you / stay) in Berlin last summer?", ["did you stay"], "A finished period: past simple."],
    ["g", 4, "It's the first time I ___ (drive) on the left.", ["have driven"], "It's the first time + present perfect."],
    ["g", 4, "I ___ (just / hear) the news. Is it true?", ["have just heard"], "Just: very recent."],
    ["p", 3, "My summer job", [
      "Last summer I ___ (work) in a hotel in Rimini. It ___ (be) hard work, but I ___ (meet) lots of interesting people. One day a famous singer ___ (stay) at the hotel!",
      "Since then I ___ (have) two more summer jobs. This year I ___ (already / save) enough money for a new laptop. I ___ (never / enjoy) a job as much as that first one, though. ___ (you / ever / work) in a hotel?"
    ], [["worked"], ["was"], ["met"], ["stayed"], ["have had"], ["have already saved"], ["have never enjoyed"], ["have you ever worked"]], [
      "Last summer: finished time.", "Finished time.", "Finished time.", "One day (last summer).", "Since then: up to now.", "This year + already.", "Never: life experience.", "Ever: experience question."
    ], "Read the text."]
  ]);

  D.extend("will-vs-ps-timetable", [
    ["g", 2, "The train ___ (leave) at 8.45 tomorrow.", ["leaves"], "A timetable: present simple."],
    ["g", 2, "I think it ___ (be) cold tomorrow.", ["will be", "is going to be"], "A prediction: will."],
    ["g", 2, "I ___ (phone) you when I arrive.", ["will phone"], "The main clause: will."],
    ["g", 2, "I'll phone you when I ___ (arrive).", ["arrive"], "Time clause: present simple."],
    ["g", 3, "The film ___ (start) at nine, so let's meet at half past eight.", ["starts"], "A programme: present simple."],
    ["g", 3, "If you ___ (need) help, call me.", ["need"], "If + present simple."],
    ["g", 3, "If you need help, I ___ (come) at once.", ["will come"], "Main clause: will."],
    ["g", 3, "As soon as the bell ___ (ring), you can leave.", ["rings"], "As soon as + present simple."],
    ["g", 3, "What time ___ (the plane / land)?", ["does the plane land"], "A timetable question."],
    ["g", 3, "I'm sure the plane ___ (land) on time.", ["will land", "is going to land"], "A prediction."],
    ["g", 4, "We ___ (not / leave) until everyone is ready.", ["will not leave"], "Main clause: will."],
    ["g", 4, "We won't leave until everyone ___ (be) ready.", ["is"], "Until + present simple."],
    ["g", 4, "The conference ___ (begin) on Monday at 9 a.m.", ["begins"], "An official programme."],
    ["g", 4, "I ___ (lend) you my notes if you want.", ["will lend"], "An offer."],
    ["g", 5, "The new law ___ (come) into force on 1 January.", ["comes", "will come"], "An official date: present simple (will is also possible)."],
    ["g", 5, "Before the meeting ___ (end), I'll present the figures.", ["ends"], "Before + present simple."],
    ["p", 3, "Information for new students", [
      "Welcome to the summer school! Lessons ___ (start) at 9.00 every morning and ___ (finish) at 13.00. Tomorrow the welcome party ___ (begin) at 18.00 in the main hall.",
      "When you ___ (arrive), please go to the reception desk. If you ___ (have) any problems, our staff ___ (help) you. We're sure you ___ (enjoy) your stay!"
    ], [["start"], ["finish"], ["begins"], ["arrive"], ["have"], ["will help"], ["will enjoy"]], [
      "A timetable.", "A timetable.", "A programme.", "Time clause: present simple.", "If + present simple.", "Main clause: will.", "We're sure + will."
    ], "Read the information."]
  ]);

  D.extend("past-narrative", [
    ["g", 2, "I ___ (walk) home when I saw a strange light in the sky.", ["was walking"], "Background in progress: past continuous."],
    ["g", 2, "The light ___ (disappear) after a few seconds.", ["disappeared"], "A completed event: past simple."],
    ["g", 3, "When I got home, I realised I ___ (drop) my phone.", ["had dropped"], "Earlier than realising: past perfect."],
    ["g", 3, "It ___ (snow) heavily and the streets were empty.", ["was snowing"], "Background description."],
    ["g", 3, "She ___ (open) the box and found a letter inside.", ["opened"], "A sequence of events."],
    ["g", 3, "The letter ___ (be) from a man she had never met.", ["was"], "The situation at that moment."],
    ["g", 3, "Everyone ___ (leave) by the time I got to the party.", ["had left"], "Before I arrived."],
    ["g", 3, "While the guests ___ (dance), the lights suddenly went out.", ["were dancing"], "In progress: while."],
    ["g", 3, "He ___ (wake) up and looked at the clock.", ["woke"], "A sequence of events."],
    ["g", 3, "It was three o'clock: he ___ (sleep) for only an hour.", ["had slept", "had been sleeping"], "Duration before that moment."],
    ["g", 4, "The detective ___ (examine) the room carefully.", ["examined"], "A completed action in the story."],
    ["g", 4, "Someone ___ (move) the furniture: the sofa was on the other side.", ["had moved"], "Earlier than the scene."],
    ["g", 4, "Outside, a dog ___ (bark) and a car alarm was ringing.", ["was barking"], "Background in progress."],
    ["g", 4, "She suddenly ___ (realise) that she had seen the man before.", ["realised", "realized"], "The event in the story."],
    ["g", 4, "As we ___ (cross) the bridge, it began to shake.", ["were crossing"], "In progress when it began to shake."],
    ["g", 4, "By the time help arrived, the storm ___ (pass).", ["had passed"], "Before help arrived."],
    ["p", 3, "The lost ring", [
      "Last summer my aunt ___ (lose) her wedding ring on the beach. She ___ (swim) in the sea all morning, and when she came out of the water she noticed that the ring ___ (disappear).",
      "We ___ (search) the sand for hours, but we couldn't find it. Two days later, while my cousin ___ (build) a sandcastle, he ___ (find) something shiny. It was the ring! The waves ___ (carry) it back to the beach."
    ], [["lost"], ["had been swimming", "had swum", "was swimming"], ["had disappeared"], ["searched"], ["was building"], ["found"], ["had carried"]], [
      "A completed event.", "Duration before she came out.", "Before she noticed.", "A completed action.", "In progress: while.", "The event during it.", "Before he found it."
    ], "Read the story."]
  ]);

  D.extend("future-forms", [
    ["g", 2, "Look at those clouds. It ___ (rain).", ["is going to rain"], "Evidence now: going to."],
    ["g", 2, "The bus ___ (leave) at 7.10 tomorrow.", ["leaves"], "A timetable: present simple."],
    ["g", 2, "I ___ (meet) Paul at the cinema tonight. We've booked the tickets.", ["am meeting", "am going to meet"], "An arrangement: present continuous."],
    ["g", 2, "I'm hungry. — I ___ (make) you a sandwich.", ["will make"], "An offer made now: will."],
    ["g", 2, "I think the team ___ (win) the league.", ["will win", "is going to win"], "An opinion about the future: will."],
    ["g", 2, "I ___ (start) a new diet on Monday. I've decided.", ["am going to start"], "An intention: going to."],
    ["g", 3, "What time ___ (the lesson / begin) tomorrow?", ["does the lesson begin"], "A timetable question."],
    ["g", 3, "We ___ (have) a barbecue on Saturday; we've invited everyone.", ["are having", "are going to have"], "An arrangement or plan."],
    ["g", 3, "I promise I ___ (not / be) late again.", ["will not be"], "A promise: will."],
    ["g", 3, "Watch out! You ___ (spill) your coffee!", ["are going to spill"], "Evidence now."],
    ["g", 3, "I'll text you as soon as I ___ (get) there.", ["get"], "Time clause: present simple."],
    ["g", 3, "My cousin ___ (come) to stay next week; she's booked her flight.", ["is coming", "is going to come"], "An arrangement."],
    ["g", 3, "Shall I help you? — No thanks, I ___ (manage).", ["will manage"], "A decision now / confident statement."],
    ["g", 3, "The museum ___ (close) at five today.", ["closes"], "Official times."],
    ["g", 3, "She ___ (be) a great doctor one day, I'm sure.", ["will be", "is going to be"], "A prediction with I'm sure."],
    ["g", 3, "When ___ (you / tell) him the news? Have you decided?", ["are you going to tell", "are you telling"], "Asking about an intention."],
    ["p", 2, "A message to a friend", [
      "Hi Jess! Guess what? I ___ (go) to Dublin next month! I booked the flight yesterday. The plane ___ (leave) Milan at 6.30 in the morning — so early!",
      "I ___ (visit) Trinity College and I ___ (see) a concert — I've already got the ticket. I think it ___ (be) a fantastic trip. If you want, I ___ (bring) you a souvenir. I ___ (send) you some photos when I ___ (get) there!"
    ], [["am going", "am going to go"], ["leaves"], ["am going to visit"], ["am seeing", "am going to see"], ["will be"], ["will bring"], ["will send"], ["get"]], [
      "An arrangement (flight booked).", "A timetable.", "An intention.", "An arrangement (ticket bought).", "I think + will.", "An offer.", "A promise.", "Time clause: present simple."
    ], "Read Sara's message."]
  ]);
})(window.TenseDojo);
