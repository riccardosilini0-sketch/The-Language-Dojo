/* Real-Life English · B1+ · A tactful confrontation */
RL.add({
  id: "b1p-neighbours", band: "B1+", level: 3, theme: "Home", time: 65,
  title: "Sorry to bother you, but…",
  situation: "Lucy, a university student, has her final exams in two weeks. For the third weekend in a row, the people in the flat upstairs have had loud parties until three in the morning. On Sunday afternoon she knocks on their door. Callum opens it.",
  skills: ["raise a problem with a stranger tactfully", "stay calm when the other person gets defensive", "explain the impact of a problem on you", "propose a practical agreement"],
  speakers: {
    Lucy: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "lives in the flat below" },
    Callum: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "lives upstairs" }
  },
  lines: [
    ["Callum", "Hi. Can I help you?"],
    ["Lucy", "Hi, I'm Lucy, from the flat downstairs. {Sorry to bother you}, {have you got a couple of minutes}?"],
    ["Callum", "Er, sure. What's up?"],
    ["Lucy", "{It's a bit awkward, but} it's about the noise at the weekends. The music's been really loud, until about three in the morning."],
    ["Callum", "Oh. Right. {Well, it's the weekend.} People are allowed to have fun, aren't they?"],
    ["Lucy", "{Absolutely}, {I'm not asking you to stop} having parties. {It's just that} the floors are really thin, and the bass comes straight through my ceiling."],
    ["Callum", "Hmm. Nobody's ever complained before."],
    ["Lucy", "{I should probably have said something earlier.} But I've got my final exams in two weeks, and {I'm finding it really hard to} sleep. Last night I was still awake at four."],
    ["Callum", "Four? {I didn't realise it was that bad}. We thought it was fine, because we close the windows."],
    ["Lucy", "{I'm sure you didn't mean any harm.} The windows help with the street, but the sound goes down through the floor."],
    ["Callum", "OK, {fair enough}. So, {what would work for you}?"],
    ["Lucy", "{Would it be possible to} turn the music down after midnight? Maybe move the speaker off the floor? I think that's where most of the bass comes from."],
    ["Callum", "Yeah, it's on the floor at the moment. We can put it on a table. Midnight's a bit early on a Saturday, though."],
    ["Lucy", "{What about} half past twelve, and just for the next two weekends? After my exams, {I'll be much more relaxed about it}, I promise."],
    ["Callum", "{That sounds reasonable.} I'll tell my flatmates."],
    ["Lucy", "Thanks, {I really appreciate it}. And {if it's ever a problem}, could I send you a message instead of coming up? It might be less awkward."],
    ["Callum", "Good idea. Here, let me give you my number. And {sorry about the last few weeks}. Seriously."],
    ["Lucy", "{No worries.} Thanks for being so nice about it. {I was dreading this conversation}, to be honest!"],
    ["Callum", "{Ha, I bet.} Good luck with the exams!"]
  ],

  listening: [
    { type: "mc", title: "First listening", items: [
      ["Why does Lucy knock on Callum's door?", ["To invite him to a party.", "To talk about the noise from his flat.", "To borrow something."], 1, "“It's about the noise at the weekends.”"],
      ["What is Callum's first reaction?", ["He apologises immediately.", "He's a bit defensive.", "He gets very angry."], 1, "“Well, it's the weekend. People are allowed to have fun, aren't they?”"],
      ["Why is the noise a particular problem now?", ["Lucy has her final exams soon.", "Lucy works night shifts.", "Lucy has a new baby."], 0, "“I've got my final exams in two weeks.”"],
      ["What do they agree?", ["No more parties.", "Music down after 12.30 for two weekends and the speaker off the floor.", "Lucy will move flat."], 1, "Speaker on a table; half past twelve for the next two weekends."],
      ["How will Lucy contact Callum in future?", ["By message.", "By knocking on the door.", "Through the landlord."], 0, "“Could I send you a message instead of coming up?”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["The parties have been happening for three weekends.", true, "The situation: “for the third weekend in a row”."],
      ["Other neighbours have complained before.", false, "“Nobody's ever complained before.”"],
      ["Callum knew how bad the noise was.", false, "“I didn't realise it was that bad.”"],
      ["Callum accepts midnight immediately.", false, "“Midnight's a bit early on a Saturday, though.”"],
      ["Callum's flatmates will agree with the plan.", null, "He says he'll tell them, but we don't know how they'll react."],
      ["Lucy was nervous before the conversation.", true, "“I was dreading this conversation.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Tact and tactics", instr: "Why does Lucy say this?", items: [
      ["“Absolutely, I'm not asking you to stop having parties.”", ["To reassure Callum that her request is limited and reasonable.", "To invite herself to the next party.", "To be sarcastic."], 0, "When people get defensive, saying what you're NOT asking helps."],
      ["“I should probably have said something earlier.”", ["She accepts part of the responsibility, which makes Callum less defensive.", "She's apologising for the noise.", "She's criticising Callum."], 0, "A small self-criticism reduces tension."],
      ["“I'm sure you didn't mean any harm.”", ["She shows she doesn't think he did it on purpose.", "She thinks he's dangerous.", "She's asking a question."], 0, "Separating the action from the intention."],
      ["“What about half past twelve, and just for the next two weekends?”", ["A compromise: a time in between and a time limit.", "An ultimatum.", "A new complaint."], 0, "She meets him halfway and limits the request in time."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["Sorry to bother you, have you got a couple of", ["minutes"], "?", "Have you got a couple of minutes? asks for time politely.", 1],
      ["I'm finding it really", ["hard"], "to sleep.", "I'm finding it hard to + verb.", 7],
      ["I didn't realise it was that", ["bad"], ".", "That + adjective = so (informal).", 8],
      ["Would it be possible to turn the music", ["down"], "after midnight?", "Turn down = reduce the volume.", 11],
      ["I was", ["dreading"], "this conversation, to be honest!", "Dread = be very worried about something in the future.", 17]
    ] }
  ],

  vocab: [
    ["in a row", "di fila", "Three weekends in a row: one after another.", "Our team has lost four matches in a row."],
    ["downstairs / upstairs", "di sotto / di sopra", "Lucy lives in the flat downstairs.", "The neighbours upstairs have a big dog."],
    ["bass", "bassi (della musica)", "The low sounds in music, which travel through floors (pronounced like base).", "Turn the bass down, the windows are shaking!"],
    ["ceiling", "soffitto", "The bass comes through Lucy's ceiling.", "There's a crack in the bathroom ceiling."],
    ["defensive", "sulla difensiva", "Reacting as if you're being attacked.", "He gets defensive when you criticise his cooking."],
    ["speaker", "cassa (dell'impianto audio)", "The device the music comes out of.", "I bought a waterproof speaker for the beach."],
    ["reasonable", "ragionevole", "Fair and sensible.", "That's a reasonable price for a used bike."],
    ["dread", "temere, avere il terrore di", "Feel very worried about something that is going to happen.", "I'm dreading the maths exam."]
  ],

  expressions: [
    { fn: "Opening a difficult conversation with a stranger", note: "Introduce yourself, apologise for interrupting, signal that the topic is delicate.", items: [
      ["Hi, I'm Lucy, from the flat downstairs.", "who you are"],
      ["Sorry to bother you, have you got a couple of minutes?", "asking for time"],
      ["It's a bit awkward, but it's about the noise.", "signalling a delicate topic"]
    ] },
    { fn: "Explaining the impact", note: "Talk about facts and their effect on you, not about the other person's character.", items: [
      ["The music's been really loud, until about three in the morning.", "facts"],
      ["It's just that the floors are really thin.", "a neutral cause"],
      ["I'm finding it really hard to sleep.", "the impact"],
      ["Last night I was still awake at four.", "a concrete example"]
    ] },
    { fn: "Handling defensiveness", note: "Agree with what is reasonable, clarify what you're not asking, and accept some responsibility.", items: [
      ["Absolutely, I'm not asking you to stop having parties.", "limiting the request"],
      ["I should probably have said something earlier.", "self-criticism"],
      ["I'm sure you didn't mean any harm.", "assuming good intentions"]
    ] },
    { fn: "Proposing and agreeing", note: "Would it be possible to…? is a very polite request. Offer something in return.", items: [
      ["Would it be possible to turn the music down after midnight?", "polite request"],
      ["What about half past twelve, and just for the next two weekends?", "compromise"],
      ["What would work for you?", "asking the other side"],
      ["That sounds reasonable.", "agreeing"],
      ["I really appreciate it.", "thanking"]
    ] }
  ],

  natural: [
    ["Have you got a couple of minutes?", "spoken English", "can we talk briefly?", "Sorry to bother you, {have you got a couple of minutes}?", "Hai un paio di minuti?", "“{Have you got a couple of minutes}?” “Sure, come in.”"],
    ["It's a bit awkward, but…", "spoken English", "this is a delicate topic", "{It's a bit awkward, but} it's about the noise.", "È un po' imbarazzante, ma…", "{It's a bit awkward, but} you still owe me twenty euros."],
    ["that bad", "spoken English", "so bad (that + adjective, informal)", "I didn't realise it was {that bad}.", "così grave", "The film wasn't {that bad}, actually."],
    ["not mean any harm", "fixed phrase", "not intend to hurt or cause problems", "I'm sure you {didn't mean any harm}.", "non avere cattive intenzioni", "The dog's big, but he {doesn't mean any harm}."],
    ["turn down", "phrasal verb", "reduce the volume or heat", "…{turn the music down} after midnight?", "abbassare", "Can you {turn the TV down}? I'm on the phone."],
    ["Would it be possible to…?", "fixed phrase", "a very polite request", "{Would it be possible to} turn the music down?", "Sarebbe possibile…?", "{Would it be possible to} change my seat?"],
    ["dread", "collocation", "feel very anxious about something in the future", "{I was dreading this conversation}, to be honest!", "temere", "I'm {dreading} Monday morning."]
  ],

  practice: [
    { type: "mc", kind: "naturalEnglish", title: "Tactful or not?", instr: "Choose the most tactful option.", items: [
      ["You want to raise the noise problem.", ["Your music is unbearable.", "Sorry to bother you. It's a bit awkward, but it's about the music at night.", "Stop it, or I'll call the police."], 1, "Apology + signal + topic."],
      ["Your neighbour says: “Nobody has complained before.”", ["Well, I'm complaining now!", "I should probably have said something earlier. It's just that my bedroom is right below yours.", "You're lying."], 1, "Self-criticism + neutral fact."],
      ["You want them to stop playing music at 1 am.", ["Would it be possible to turn it down after midnight?", "You will stop at midnight.", "Music after midnight is forbidden."], 0, "Very polite request."],
      ["They agree.", ["Finally.", "Thanks, I really appreciate it.", "Good, you should."], 1, "Thank them."],
      ["They offer a time you think is too late.", ["What about half past twelve?", "No.", "That's ridiculous."], 0, "A counter-proposal keeps the conversation open."]
    ] },
    { type: "rewrite", title: "Make it more diplomatic", instr: "Rewrite each sentence using the words in brackets.", items: [
      ["Turn down the music after midnight. (Would it be possible)", ["Would it be possible to turn down the music after midnight?", "Would it be possible to turn the music down after midnight?"], "Would it be possible to + verb?"],
      ["I can't sleep because of the noise. (finding it hard)", ["I'm finding it hard to sleep because of the noise.", "I'm finding it really hard to sleep because of the noise.", "I'm finding it hard to sleep."], "I'm finding it hard to + verb."],
      ["I know you didn't do it on purpose. (mean any harm)", ["I know you didn't mean any harm.", "I'm sure you didn't mean any harm."], "Didn't mean any harm."],
      ["I'm very worried about talking to my boss tomorrow. (dreading)", ["I'm dreading talking to my boss tomorrow.", "I'm dreading the conversation with my boss tomorrow."], "Dread + noun or -ing."],
      ["What time is good for you? (work)", ["What would work for you?", "What time would work for you?", "What works for you?"], "What would work for you?"]
    ] },
    { type: "match", title: "Problem, request, offer", instr: "Match each problem with the best tactful request.", options: [
      ["A", "Would it be possible to keep your bike in the shed instead of the hall?"], ["B", "Would you mind not smoking right under my window?"], ["C", "Could you possibly bring the bins in after collection day?"], ["D", "Would it be possible to park a bit further down the road?"]
    ], items: [
      ["Your neighbour's car often blocks your garage.", "D", "Park elsewhere."],
      ["Their bins stay on the pavement all week.", "C", "Bring the bins in."],
      ["Their bike is always in the shared hall.", "A", "The shed is an alternative."],
      ["Cigarette smoke comes into your bedroom.", "B", "Would you mind not + -ing."]
    ] }
  ],

  roleplays: [
    { title: "Knock, knock",
      situation: "Student A has a problem with a neighbour (Student B): loud music, a barking dog, smoke coming through the window, a car always blocking the drive, rubbish left in the shared hall. They have never really talked before.",
      goal: "A raises the problem tactfully and reaches a concrete agreement; B reacts realistically: first defensive, then willing to find a solution, but not at any price.",
      roles: [
        { name: "The neighbour with the problem", brief: ["Introduce yourself and ask for a couple of minutes.", "Explain facts and their impact on you, with an example.", "When B gets defensive, stay calm: agree with what is fair, say what you're NOT asking.", "Propose a specific solution and accept a compromise."] },
        { name: "The other neighbour", brief: ["You didn't know there was a problem.", "React defensively at first (It's my home, isn't it? Nobody's complained before).", "Then ask what would work, and negotiate: accept part of the request, not all."], secret: "You have a good reason for the situation (decide: a new job with night shifts, a dog that's sick, a broken car…). Explain it only if A is polite." }
      ],
      twist: "A third neighbour walks past and says they've also had problems for months. How do A and B handle it?",
      language: ["Sorry to bother you, have you got a couple of minutes?", "It's a bit awkward, but…", "It's just that…", "I'm finding it really hard to…", "I'm not asking you to…", "I should probably have said something earlier.", "I'm sure you didn't mean any harm.", "Would it be possible to…?", "What would work for you?", "That sounds reasonable.", "I really appreciate it."],
      variant: "At school: a classmate always talks loudly during your study period in the library. You ask them to stop, tactfully." }
  ]
});
