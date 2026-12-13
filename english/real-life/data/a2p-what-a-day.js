/* Real-Life English · A2+ · Telling a story */
RL.add({
  id: "a2p-what-a-day", band: "A2+", level: 2, theme: "Social life", time: 55,
  title: "You won't believe my day!",
  situation: "It's Friday evening. Holly meets her friend Sam at a café. She had a terrible morning on the way to an important exam, and she tells him what happened.",
  skills: ["tell a short story in the past", "say what was happening when something happened", "react to someone's story", "show interest and ask follow-up questions"],
  speakers: {
    Holly: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "had a bad morning" },
    Sam: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "her friend" }
  },
  lines: [
    ["Sam", "Hey, Holly! {You look tired.} How was the exam?"],
    ["Holly", "Oh, Sam, {you won't believe my day}!"],
    ["Sam", "Why? {What happened?}"],
    ["Holly", "Well, first my alarm didn't go off. I woke up at eight, and the exam started at nine!"],
    ["Sam", "{Oh no!}"],
    ["Holly", "So I got dressed really quickly and ran to the bus stop. {While I was running}, it started to rain. And I didn't have an umbrella, of course."],
    ["Sam", "{Typical!}"],
    ["Holly", "Then, when I was getting on the bus, my phone fell out of my pocket and landed in a puddle."],
    ["Sam", "{You're joking!} Is it OK?"],
    ["Holly", "No, the screen's completely broken. But that's not the worst part."],
    ["Sam", "{Go on…}"],
    ["Holly", "The bus was stuck in traffic for twenty minutes, so I got off and walked. {In the end}, I arrived at the exam room at twenty past nine, completely wet."],
    ["Sam", "{Poor you!} Did they let you in?"],
    ["Holly", "Yes, but I only had an hour and ten minutes instead of an hour and a half. I was so stressed."],
    ["Sam", "{I bet.} So how did it go?"],
    ["Holly", "Well, {that's the funny thing}. The questions were really easy! I finished early, and I think it went quite well."],
    ["Sam", "{No way!} {That's brilliant.}"],
    ["Holly", "I know! And guess what? On the way home, I found five pounds on the pavement."],
    ["Sam", "{What a day!} So… are you buying the coffees, then?"],
    ["Holly", "{Nice try!} The five pounds is for a new phone case."]
  ],

  listening: [
    { type: "order", kind: "listeningOrder", title: "The story", instr: "Put the events of Holly's morning in order: tap them one after the other.", items: [
      ["", "Her alarm didn't go off."],
      ["", "It started to rain while she was running to the bus stop."],
      ["", "Her phone fell into a puddle."],
      ["", "She got off the bus and walked."],
      ["", "She arrived at the exam twenty minutes late."],
      ["", "She found five pounds on the way home."]
    ], why: "This is the order of the story: alarm, rain, phone, walk, exam, money." },
    { type: "mc", title: "Listen for details", items: [
      ["What time did Holly wake up?", ["At seven.", "At eight.", "At nine."], 1, "“I woke up at eight, and the exam started at nine!”"],
      ["Why did she get off the bus?", ["It was full.", "It was stuck in traffic.", "Her phone broke."], 1, "“The bus was stuck in traffic for twenty minutes, so I got off and walked.”"],
      ["How long did she have for the exam?", ["An hour and a half.", "An hour and ten minutes.", "Twenty minutes."], 1, "“I only had an hour and ten minutes instead of an hour and a half.”"],
      ["How does she think the exam went?", ["Badly.", "Quite well.", "She doesn't know."], 1, "“I think it went quite well.”"],
      ["What will she do with the five pounds?", ["Buy coffees.", "Buy a phone case.", "Give it to Sam."], 1, "“The five pounds is for a new phone case.”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["Holly had an umbrella with her.", false, "“I didn't have an umbrella, of course.”"],
      ["Her phone still works perfectly.", false, "“The screen's completely broken.”"],
      ["The exam was a maths exam.", null, "The subject of the exam isn't mentioned."],
      ["The questions were difficult.", false, "“The questions were really easy!”"],
      ["Sam offers to pay for the coffees.", false, "He jokes that Holly should pay; she says “Nice try!”"]
    ] },
    { type: "match", kind: "listeningIntent", title: "Sam's reactions", instr: "Match Sam's reactions with what they show.", options: [
      ["A", "surprise and disbelief"], ["B", "sympathy for Holly"], ["C", "asking her to continue the story"], ["D", "this always happens in bad situations"], ["E", "happiness for good news"]
    ], items: [
      ["“Typical!”", "D", "When everything goes wrong, of course you don't have an umbrella."],
      ["“You're joking!”", "A", "I can't believe it!"],
      ["“Go on…”", "C", "Continue, tell me more."],
      ["“Poor you!”", "B", "I'm sorry for you."],
      ["“That's brilliant.”", "E", "Great news."]
    ] }
  ],

  vocab: [
    ["alarm", "sveglia", "Her alarm didn't go off: it didn't ring.", "I set my alarm for six."],
    ["go off", "suonare (di una sveglia, un allarme)", "The alarm didn't go off.", "The fire alarm went off in the middle of the lesson."],
    ["get dressed", "vestirsi", "Holly got dressed quickly.", "Get dressed, we're leaving in five minutes!"],
    ["puddle", "pozzanghera", "Water on the ground after rain.", "The children love jumping in puddles."],
    ["screen", "schermo", "The screen of her phone is broken.", "I dropped my tablet and cracked the screen."],
    ["stuck in traffic", "bloccato nel traffico", "The bus couldn't move.", "Sorry I'm late, I was stuck in traffic."],
    ["instead of", "invece di", "An hour and ten minutes instead of an hour and a half.", "Can I have tea instead of coffee?"],
    ["pavement", "marciapiede", "Holly found money on the pavement (American English: sidewalk).", "Walk on the pavement, not in the road!"]
  ],

  expressions: [
    { fn: "Starting a story", note: "Get the listener's attention first.", items: [
      ["You won't believe my day!", "a dramatic start"],
      ["Guess what?", "introducing surprising news"],
      ["Well, first…", "beginning the sequence"]
    ] },
    { fn: "Telling the story in order", note: "Use past simple for the events, past continuous (was/were + -ing) for the background, and linking words for the order.", items: [
      ["First my alarm didn't go off.", "first event"],
      ["While I was running, it started to rain.", "background + event"],
      ["Then, when I was getting on the bus, my phone fell out of my pocket.", "next event"],
      ["In the end, I arrived at twenty past nine.", "the final result"],
      ["But that's not the worst part.", "building suspense"]
    ] },
    { fn: "Reacting to a story", note: "Good listeners react all the time. Use short reactions to show surprise, sympathy or happiness.", items: [
      ["Oh no! / Typical!", "bad news"],
      ["You're joking! / No way!", "surprise"],
      ["Poor you!", "sympathy"],
      ["That's brilliant! / What a day!", "good news / summing up"]
    ] },
    { fn: "Showing interest", note: "Ask questions to keep the story going.", items: [
      ["What happened?", ""],
      ["Go on…", "continue"],
      ["Is it OK?", "a follow-up question"],
      ["So how did it go?", "asking about the result"]
    ] }
  ],

  natural: [
    ["You won't believe…", "spoken English", "what I'm going to tell you is very surprising", "Oh, Sam, {you won't believe my day}!", "Non ci crederai…", "{You won't believe} who I saw at the station!"],
    ["Typical!", "spoken English", "this always happens when things go badly", "And I didn't have an umbrella, of course. – {Typical!}", "Tipico!", "The bus came as soon as I started walking. {Typical!}"],
    ["You're joking! / No way!", "spoken English", "I can't believe it! (surprise)", "{You're joking!} Is it OK?", "Ma dai! / Non ci credo!", "“I won the competition!” “{No way!}”"],
    ["Poor you!", "spoken English", "I'm sorry for you (sympathy)", "{Poor you!} Did they let you in?", "Poverino/a!", "“I've got the flu.” “Oh, {poor you}!”"],
    ["I bet.", "spoken English", "I can imagine; I'm sure that's true", "“I was so stressed.” “{I bet.}”", "Immagino.", "“I was so hungry after the match!” “{I bet}.”"],
    ["Nice try!", "spoken English", "a good attempt (to get something), but no", "“Are you buying the coffees, then?” “{Nice try!}”", "Bel tentativo!", "“Can I have your chocolate?” “{Nice try}!”"]
  ],

  practice: [
    { type: "mc", title: "Past simple or past continuous?", instr: "Choose the correct form.", items: [
      ["While I ___ to school, I saw an accident.", ["walked", "was walking", "am walking"], 1, "Past continuous for the background action."],
      ["My phone ___ out of my pocket.", ["fell", "was falling", "falls"], 0, "Past simple for a short, complete event."],
      ["It ___ when we left the house.", ["was raining", "rained", "rains"], 0, "Background situation."],
      ["When I ___ home, my mum was cooking dinner.", ["got", "was getting", "get"], 0, "Past simple for the event (arriving home); the past continuous (was cooking) is the background."],
      ["I ___ dinner when you called.", ["cooked", "was cooking", "cook"], 1, "An action in progress interrupted by another."]
    ] },
    { type: "match", kind: "bestResponse", title: "React!", instr: "Match each piece of news with the best reaction.", options: [
      ["A", "Poor you!"], ["B", "No way! Congratulations!"], ["C", "Typical!"], ["D", "Go on… what happened next?"], ["E", "I bet."]
    ], items: [
      ["“I broke my arm playing football.”", "A", "Sympathy."],
      ["“I passed my driving test first time!”", "B", "Surprise and happiness."],
      ["“As soon as I washed the car, it started to rain.”", "C", "It always happens!"],
      ["“So I opened the door, and guess who was there…”", "D", "Asking to continue."],
      ["“I was so nervous before the interview.”", "E", "I can imagine."]
    ] },
    { type: "gaps", kind: "gapDialogue", title: "A bad day at the beach", instr: "Complete the story with one word in each gap.", items: [
      ["A: You won't", ["believe"], "what happened at the beach!", "You won't believe…"],
      ["A: While we", ["were"], "swimming, a dog took our sandwiches.", "While + past continuous."],
      ["B: No", ["way"], "!", "No way! = surprise."],
      ["A: Then, when we were walking back to the car, it", ["started", "began"], "to rain.", "Past simple for the event."],
      ["B: Oh no! Poor", ["you"], "!", "Poor you!"],
      ["A: In the", ["end"], ", we ate pizza at home. It was fun!", "In the end = finally."]
    ] }
  ],

  roleplays: [
    { title: "What a day!",
      situation: "Student A had a very unlucky (or very lucky) day and tells Student B about it. B is a good listener.",
      goal: "A tells a story of at least five events in order; B reacts at least five times and asks at least three questions.",
      roles: [
        { name: "The storyteller", brief: ["Prepare your story: five or six things that happened, in order. Use key words, not sentences.", "Start with: You won't believe… / Guess what?", "Use while/when with the past continuous at least twice.", "Finish with a surprise ending."] },
        { name: "The listener", brief: ["React all the time: Oh no! Typical! You're joking! Poor you! No way!", "Ask questions: What happened? Then what? How did you feel?", "At the end, tell A a short story of your own (two or three sentences)."] }
      ],
      twist: "B doesn't believe one part of the story and says so: A must convince B it's true.",
      language: ["You won't believe…", "Guess what?", "First,… Then,… In the end,…", "While I was…", "When I was…", "But that's not the worst part.", "Oh no! / Typical!", "You're joking! / No way!", "Poor you!", "Go on…", "What a day!"],
      variant: "A lucky day: everything went perfectly. B is jealous and keeps asking for more details." }
  ]
});
