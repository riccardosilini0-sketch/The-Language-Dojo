/* Real-Life English · A2 · Making plans */
RL.add({
  id: "a2-saturday", band: "A2", level: 2, theme: "Free time", time: 50,
  title: "Are you free on Saturday?",
  situation: "Ben phones his classmate Asha. A group of friends wants to go ice skating at the weekend, and he wants to know if she can come.",
  skills: ["invite someone and answer an invitation", "say why you can't and suggest another time", "agree a time and a place to meet", "check the plan at the end"],
  speakers: {
    Ben: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "classmate" },
    Asha: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "classmate" }
  },
  lines: [
    ["Asha", "Hi, Ben!"],
    ["Ben", "Hi, Asha. {Are you free on Saturday?} Some of us are going ice skating. {Do you want to come?}"],
    ["Asha", "Ooh, {I'd love to}. What time?"],
    ["Ben", "In the morning. The rink opens at ten, so we're meeting at quarter to."],
    ["Asha", "Oh no. {I'm afraid I can't} in the morning. I work at my aunt's café on Saturdays until one."],
    ["Ben", "{What a shame.} Hmm… {What about} the afternoon? I can ask the others."],
    ["Asha", "That would be great. {I'm free from two o'clock.}"],
    ["Ben", "OK, {hang on}, I'm looking at the website… There's a session at half past two. Is that OK?"],
    ["Asha", "{Perfect.} Who's coming?"],
    ["Ben", "Me, Lily, Josh and maybe Kemal. He's not sure yet."],
    ["Asha", "Great. How much does it cost?"],
    ["Ben", "Eight pounds with a student card, and that includes the skates."],
    ["Asha", "That's not bad. {I've never been ice skating}, though. I'm probably going to fall over a lot!"],
    ["Ben", "{Don't worry}, everyone falls over the first time. It's part of the fun."],
    ["Asha", "OK! So {where shall we meet}?"],
    ["Ben", "{Let's meet} outside the rink, by the main entrance, at twenty past two."],
    ["Asha", "Twenty past two, by the main entrance. {Got it.}"],
    ["Ben", "Oh, and bring some gloves. Your hands get really cold on the ice."],
    ["Asha", "Good idea. Thanks for asking me, Ben. {See you on Saturday!}"],
    ["Ben", "{See you then.} Bye!"]
  ],

  listening: [
    { type: "mc", title: "First listening: the plan", items: [
      ["Why does Ben call Asha?", ["To invite her to go ice skating.", "To ask her for help with homework.", "To ask about her job."], 0, "“Some of us are going ice skating. Do you want to come?”"],
      ["Why can't Asha go in the morning?", ["She has a lesson.", "She works at her aunt's café.", "She has to look after her brother."], 1, "“I work at my aunt's café on Saturdays until one.”"],
      ["What time does the afternoon session start?", ["At 2.00.", "At 2.20.", "At 2.30."], 2, "“There's a session at half past two.”"],
      ["Where are they going to meet?", ["At the café.", "At the main entrance of the rink.", "At the bus stop."], 1, "“Let's meet outside the rink, by the main entrance.”"],
      ["What does Ben tell Asha to bring?", ["Skates.", "Gloves.", "Her student card and a coat."], 1, "“Bring some gloves.” The skates are included in the price."]
    ] },
    { type: "gaps", free: true, title: "Complete Asha's notes", instr: "Listen and complete the notes. Write a word or a number in each gap.", items: [
      ["Ice skating on", ["Saturday"], "afternoon", "“Are you free on Saturday?”", 1],
      ["Session starts at", ["2.30", "2:30", "half past two"], "", "“…a session at half past two.”", 7],
      ["Price with a student card: £", ["8", "eight"], "", "“Eight pounds with a student card.”", 11],
      ["Meet at", ["2.20", "2:20", "twenty past two"], "by the main entrance", "“…at twenty past two.”", 15],
      ["Bring:", ["gloves"], "", "“Bring some gloves.”", 17]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["Asha works at the café every day.", false, "Only on Saturdays: “I work at my aunt's café on Saturdays.”"],
      ["Kemal is sure he's coming.", false, "“…maybe Kemal. He's not sure yet.”"],
      ["Asha has been ice skating before.", false, "“I've never been ice skating.”"],
      ["Ben thinks it's normal to fall over the first time.", true, "“Everyone falls over the first time.”"],
      ["Lily is a very good skater.", null, "Nothing is said about Lily's skating."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", items: [
      ["Ben says “What a shame.” How does he feel?", ["Sorry that Asha can't come in the morning.", "Angry with Asha.", "Embarrassed."], 0, "What a shame = what a pity: you're sorry about a situation."],
      ["Ben says “What about the afternoon?” What is he doing?", ["Asking about the weather.", "Suggesting another time.", "Ending the call."], 1, "What about + time/thing makes a suggestion."],
      ["Asha repeats “Twenty past two, by the main entrance.” Why?", ["She didn't hear.", "To check the plan.", "She thinks it's too early."], 1, "Repeating times and places is a good way to check."],
      ["Asha says “Got it.” What does it mean?", ["I've understood.", "I've bought it.", "I've arrived."], 0, "Got it (informal) = I understand."]
    ] }
  ],

  vocab: [
    ["ice skating", "pattinaggio sul ghiaccio", "Go ice skating: the activity. The place is an ice rink.", "We went ice skating in the park at Christmas."],
    ["rink", "pista (di pattinaggio)", "The rink opens at ten.", "The new ice rink is next to the shopping centre."],
    ["session", "turno, sessione", "A period of time for an activity: the 2.30 session.", "The swimming pool has an evening session for adults."],
    ["skates", "pattini", "The price includes the skates: you don't need your own.", "Can I hire skates there?"],
    ["fall over", "cadere (per terra)", "Asha thinks she's going to fall over a lot.", "He fell over on the ice and hurt his arm."],
    ["entrance", "ingresso", "They meet by the main entrance.", "Let's meet at the entrance of the museum."],
    ["gloves", "guanti", "Your hands get cold on the ice.", "I've lost one of my gloves again."],
    ["student card", "tessera studentesca", "It gives you a discount.", "Show your student card and you pay half price."]
  ],

  expressions: [
    { fn: "Inviting", note: "Ask if the person is free, then invite. Do you want to…? is informal; Would you like to…? is more polite.", items: [
      ["Are you free on Saturday?", "checking first"],
      ["Do you want to come?", "informal invitation"],
      ["Would you like to come with us?", "more polite"]
    ] },
    { fn: "Accepting and refusing", note: "If you refuse, give a reason and, if you can, suggest another time.", items: [
      ["I'd love to.", "accepting with enthusiasm"],
      ["I'm afraid I can't in the morning.", "refusing politely"],
      ["I work at my aunt's café on Saturdays.", "the reason"],
      ["I'm free from two o'clock.", "giving your availability"]
    ] },
    { fn: "Reacting and suggesting", note: "React to the news, then suggest a solution.", items: [
      ["What a shame.", "sorry about it"],
      ["What about the afternoon?", "suggesting another time"],
      ["Is that OK?", "checking the suggestion"],
      ["Perfect. / That would be great.", "agreeing"]
    ] },
    { fn: "Arranging where and when to meet", note: "Shall we…? asks for a suggestion; Let's… makes one. Repeat time and place to check.", items: [
      ["Where shall we meet?", "asking"],
      ["Let's meet outside the rink at twenty past two.", "suggesting"],
      ["Twenty past two, by the main entrance. Got it.", "checking"],
      ["See you on Saturday! / See you then.", "ending"]
    ] }
  ],

  natural: [
    ["I'd love to.", "spoken English", "yes, with enthusiasm, to an invitation", "Ooh, {I'd love to}. What time?", "Molto volentieri!", "“Do you want to come to my party?” “{I'd love to}!”"],
    ["What a shame.", "spoken English", "I'm sorry about that (a disappointing situation)", "{What a shame.} Hmm… What about the afternoon?", "Che peccato.", "“The concert's cancelled.” “Oh, {what a shame}.”"],
    ["hang on", "phrasal verb", "wait a moment (informal)", "OK, {hang on}, I'm looking at the website…", "aspetta un attimo", "{Hang on}, I'll ask my mum."],
    ["fall over", "phrasal verb", "fall to the ground", "I'm probably going to {fall over} a lot!", "cadere", "Be careful, don't {fall over}!"],
    ["Got it.", "spoken English", "I understand / I've noted it", "Twenty past two, by the main entrance. {Got it.}", "Capito. / Ricevuto.", "“The password is Blue22.” “{Got it}.”"],
    ["It's part of the fun.", "spoken English", "it's a normal, enjoyable part of the experience", "Everyone falls over the first time. {It's part of the fun.}", "Fa parte del divertimento.", "Getting lost in a new city? {It's part of the fun}!"]
  ],

  practice: [
    { type: "mc", kind: "bestResponse", title: "Invitations", instr: "Choose the best answer.", items: [
      ["“Do you want to come to the cinema tonight?” (You want to go.)", ["I'd love to!", "I love.", "Yes, I want come."], 0, "I'd love to: a natural, enthusiastic yes."],
      ["“Are you free on Friday?” (You have a guitar lesson.)", ["No.", "I'm afraid I can't. I've got a guitar lesson.", "I'm not free because no."], 1, "Refuse politely and give a reason."],
      ["Your friend can't come on Sunday morning. You suggest the afternoon.", ["What about the afternoon?", "What for the afternoon?", "How the afternoon?"], 0, "What about + time."],
      ["You want to decide where to meet.", ["Where we meet?", "Where shall we meet?", "Where do we meeting?"], 1, "Where shall we…? asks for a suggestion."],
      ["Your friend can't come to your party.", ["What a shame.", "What shame.", "It's shame."], 0, "What a shame (with a)."]
    ] },
    { type: "rewrite", title: "Say it another way", instr: "Rewrite each sentence using the words in brackets.", items: [
      ["I can't come, sorry. (afraid)", ["I'm afraid I can't come.", "I'm afraid I can't."], "I'm afraid = I'm sorry, but…"],
      ["Let's go in the evening. (What about)", ["What about the evening?", "What about going in the evening?"], "What about + noun or -ing."],
      ["We can meet at the station. (Let's)", ["Let's meet at the station.", "Let us meet at the station."], "Let's + verb."],
      ["Yes, I really want to come! (love)", ["I'd love to!", "I'd love to come!", "I would love to come!", "I would love to!"], "I'd love to."]
    ] },
    { type: "order", title: "A football match", instr: "Put the conversation in order.", items: [
      ["A", "Hi, Tom. Are you free on Sunday afternoon?"],
      ["B", "I think so. Why?"],
      ["A", "There's a football match in the park. Do you want to play?"],
      ["B", "I'd love to. What time?"],
      ["A", "At three. Let's meet at the café opposite the park at quarter to."],
      ["B", "Quarter to three, at the café. Got it. See you then!"]
    ], why: "Free? → why → invitation → yes + question → time and place → check and close." }
  ],

  roleplays: [
    { title: "This weekend",
      situation: "Student A wants to organise something with Student B this weekend. Both of you are quite busy.",
      goal: "Find a day, a time and a place that work for both of you, and check the plan at the end.",
      roles: [
        { name: "The organiser", brief: ["Choose an activity: bowling, a concert in the park, a bike ride, a pizza with friends.", "You are free on Saturday morning and all day Sunday.", "Invite B, answer B's questions (price, who's coming, what to bring)."] },
        { name: "The friend", brief: ["You'd like to go, but you're busy on Saturday morning (decide why) and on Sunday until four.", "Refuse politely, give reasons and suggest other times.", "Ask questions: who's coming, how much, what to bring.", "At the end, repeat the plan to check."], secret: "Your parents want you home by eight on Sunday evening." }
      ],
      twist: "B's phone rings: their cousin is arriving on Sunday afternoon. Change the plan again.",
      language: ["Are you free on…?", "Do you want to come?", "I'd love to.", "I'm afraid I can't…", "What a shame.", "What about…?", "Where shall we meet?", "Let's meet…", "Got it.", "See you then."],
      variant: "Plan a study session for a test with a classmate: when, where (library? your house?), and what to bring." }
  ]
});
