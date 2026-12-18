/* Real-Life English · B1 · Living together */
RL.add({
  id: "b1-house-share", band: "B1", level: 3, theme: "Home", time: 60,
  title: "Have you got a minute?",
  situation: "Hannah, a British student, shares a flat in Manchester with Matteo, an Italian student on an Erasmus year. A few things have started to annoy her, and she decides to talk to him about them.",
  skills: ["raise a problem without sounding aggressive", "apologise and explain", "make a complaint of your own", "negotiate a solution that is fair to both"],
  speakers: {
    Hannah: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "second-year student" },
    Matteo: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "Erasmus student" }
  },
  lines: [
    ["Hannah", "Matteo, {have you got a minute}? There's something I'd like to talk about."],
    ["Matteo", "Sure. Is everything OK?"],
    ["Hannah", "Yeah, it's nothing serious. {It's just that}… the kitchen. There were dirty pans in the sink again this morning, and they've been there since Sunday."],
    ["Matteo", "Oh. Sorry, those are mine. I was going to wash them, honestly, but I've had three deadlines this week."],
    ["Hannah", "I know you're busy, but we all are. And when the sink's full, nobody else can cook."],
    ["Matteo", "{Fair enough.} {I didn't realise} it was such a problem. I'll do them tonight."],
    ["Hannah", "Thanks. And there's one more thing, {if you don't mind}. The music late at night. My room's next to yours, and last night it was on until two."],
    ["Matteo", "Was it that loud? {I'm really sorry.} I study better with music, but I didn't think you could hear it."],
    ["Hannah", "The walls are really thin in this house. And I've got lectures at nine, so…"],
    ["Matteo", "OK, {that's not fair on you}. {From now on} I'll use headphones after eleven. Is that OK?"],
    ["Hannah", "That would be great. {Thanks for being so understanding.}"],
    ["Matteo", "No problem. Actually, since we're talking about it, {can I mention something too}?"],
    ["Hannah", "{Go ahead.}"],
    ["Matteo", "Well, it's about the bathroom. {I feel like} I'm the only one who ever cleans it. And Josh is here almost every night now, and he has really long showers…"],
    ["Hannah", "Ah. Right. I suppose he is here quite a lot."],
    ["Matteo", "Look, I don't mind him being here, he's a nice guy. It's just that the electricity bill was really high last month."],
    ["Hannah", "No, {you've got a point}. {What if} he paid a bit towards the bills? I'll talk to him about it."],
    ["Matteo", "That sounds fair. And for the cleaning, {why don't we} make a rota? Kitchen and bathroom, a week each."],
    ["Hannah", "Good idea. Let's put it on the fridge so nobody forgets."],
    ["Matteo", "{Deal.} I'm glad we've {sorted this out}."],
    ["Hannah", "Me too. Honestly, I was a bit nervous about {bringing it up}."]
  ],

  listening: [
    { type: "mc", title: "First listening: the problems", items: [
      ["How does Hannah start the conversation?", ["She complains immediately.", "She asks if Matteo has time to talk.", "She sends him a message."], 1, "“Have you got a minute? There's something I'd like to talk about.”"],
      ["Why haven't the pans been washed?", ["Matteo didn't know they were his.", "Matteo has been very busy with university work.", "The sink is broken."], 1, "“I was going to wash them, honestly, but I've had three deadlines this week.”"],
      ["Why does the music bother Hannah?", ["She doesn't like Matteo's music.", "The walls are thin and she has early lectures.", "She is trying to study."], 1, "“The walls are really thin… And I've got lectures at nine.”"],
      ["What is Matteo's complaint?", ["Hannah never cooks.", "Hannah's boyfriend is rude.", "He cleans the bathroom alone and the bills are higher."], 2, "He is “the only one who ever cleans” the bathroom, and the electricity bill was high because of Josh's long showers."],
      ["How do they feel at the end?", ["Both are relieved.", "Hannah is still angry.", "Matteo feels hurt."], 0, "“I'm glad we've sorted this out.” “Me too.”"]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["The dirty pans have been in the sink for several days.", true, "“They've been there since Sunday.”"],
      ["Matteo knew that Hannah could hear his music.", false, "“I didn't think you could hear it.”"],
      ["Matteo will stop listening to music at night.", false, "He will listen with headphones after eleven, not stop."],
      ["Josh is Hannah's boyfriend.", null, "The speakers never say who Josh is: he is someone who comes to see Hannah almost every night, but the relationship is not stated. Be careful not to add information that isn't in the conversation."],
      ["Matteo wants Josh to stop coming to the flat.", false, "“I don't mind him being here, he's a nice guy.”"],
      ["Each flatmate will clean the kitchen and bathroom every other week.", true, "“Kitchen and bathroom, a week each.” So each person does them one week in two."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "How do they keep it friendly?", instr: "Choose the best explanation of what the speaker is doing.", items: [
      ["Hannah says “It's nothing serious. It's just that…”", ["She is making the problem sound smaller so Matteo doesn't feel attacked.", "She thinks the problem isn't important.", "She has changed her mind."], 0, "Minimising (“nothing serious”, “just”) is a typical British strategy to raise a problem gently."],
      ["Matteo says “Fair enough. I didn't realise it was such a problem.”", ["He refuses the criticism.", "He accepts the criticism and explains he wasn't aware.", "He is being sarcastic."], 1, "He accepts Hannah's point and shows he didn't mean to cause problems."],
      ["Matteo says “Actually, since we're talking about it…”", ["He wants to change the subject completely.", "He uses the moment to raise his own problem.", "He wants to end the conversation."], 1, "Since we're talking about it = this is a good moment to mention something connected."],
      ["Hannah says “I suppose he is here quite a lot.”", ["She admits that Matteo is partly right.", "She is angry with Josh.", "She doesn't believe Matteo."], 0, "I suppose + the stressed auxiliary (he is) shows she reluctantly accepts the point."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["Fair enough. I didn't", ["realise", "realize"], "it was such a problem.", "Realise = understand, become aware. Not the same as Italian realizzare.", 5],
      ["OK, that's not fair", ["on"], "you.", "Not fair on someone = it causes them a problem they don't deserve.", 9],
      ["From now", ["on"], "I'll use headphones after eleven.", "From now on = starting now and continuing in the future.", 9],
      ["What if he paid a bit", ["towards"], "the bills?", "Pay towards = give part of the money.", 16],
      ["Honestly, I was a bit nervous about", ["bringing it up", "bringing it"], ".", "Bring something up = start talking about a subject.", 20]
    ] }
  ],

  vocab: [
    ["share a flat", "condividere un appartamento", "Hannah and Matteo share a flat: each has a bedroom, and the kitchen and bathroom are shared.", "I shared a flat with three other students in my first year."],
    ["flatmate", "coinquilino/a", "The person you share a flat with (American English: roommate).", "My flatmates are from Spain and Poland."],
    ["deadline", "scadenza", "The day or time by which you must finish a piece of work.", "The deadline for the essay is Friday at noon."],
    ["the sink", "il lavello", "Where you wash the dishes in the kitchen.", "Don't leave dirty cups in the sink."],
    ["lecture", "lezione (universitaria)", "A talk given to many students at university. A lettura is a reading.", "I missed the lecture because my train was late."],
    ["understanding (adj.)", "comprensivo", "Hannah thanks Matteo for being understanding: he accepts her problem without getting angry.", "My boss was very understanding when my son was ill."],
    ["bill", "bolletta; conto", "The electricity bill: the money you pay every month or every quarter.", "The gas bill is much higher in winter."],
    ["rota", "turni (di pulizie, lavoro…)", "A list that shows who does a job and when (American English: schedule).", "There's a cleaning rota on the fridge."]
  ],

  expressions: [
    { fn: "Raising a problem gently", note: "Ask for time first, then make the problem sound small. It's just that… introduces the real point without sounding aggressive.", items: [
      ["Have you got a minute?", "asking for time to talk"],
      ["There's something I'd like to talk about.", "announcing a topic"],
      ["It's nothing serious. It's just that…", "softening"],
      ["There's one more thing, if you don't mind.", "adding a second problem"],
      ["Can I mention something too?", "raising your own point"]
    ] },
    { fn: "Apologising and explaining", note: "A good apology accepts responsibility, gives a short reason (not an excuse) and promises a change.", items: [
      ["Sorry, those are mine.", "accepting responsibility"],
      ["I didn't realise it was such a problem.", "showing you weren't aware"],
      ["I didn't think you could hear it.", "explaining"],
      ["That's not fair on you.", "recognising the other person's point of view"],
      ["From now on, I'll…", "promising a change"]
    ] },
    { fn: "Making a complaint of your own", note: "Separate the person from the problem: say something positive first, then use It's just that… or I feel like…", items: [
      ["I feel like I'm the only one who ever cleans it.", "talking about your feelings, not attacking"],
      ["I don't mind him being here. It's just that…", "positive point first"],
      ["The bill was really high last month.", "giving a concrete fact"]
    ] },
    { fn: "Finding a solution", note: "Use questions to propose solutions: they invite the other person to agree. What if + past simple is a tentative suggestion.", items: [
      ["What if he paid a bit towards the bills?", "What if + past simple: soft suggestion"],
      ["Why don't we make a rota?", "suggestion"],
      ["You've got a point.", "accepting the other person's argument"],
      ["That sounds fair.", "agreeing to a solution"],
      ["Deal. / I'm glad we've sorted this out.", "closing the agreement"]
    ] }
  ],

  natural: [
    ["Have you got a minute?", "spoken English", "Can I talk to you now? (often before something a little delicate)", "Matteo, {have you got a minute}?", "Hai un minuto?", "“{Have you got a minute}?” “Sure, what's up?”"],
    ["realise", "false friend", "understand or become aware of something; it doesn't mean to make something happen (= carry out, achieve)", "{I didn't realise} it was such a problem.", "rendersi conto", "I didn't {realise} it was so late!"],
    ["not fair on someone", "collocation", "causing a problem for someone who doesn't deserve it", "{That's not fair on you.}", "non è giusto nei tuoi confronti", "It's {not fair on} the others if you always arrive late."],
    ["You've got a point.", "spoken English", "what you say is reasonable; I partly agree", "No, {you've got a point}.", "Hai ragione, su questo.", "“The trip is too expensive.” “Hmm, {you've got a point}.”"],
    ["sort something out", "phrasal verb", "solve a problem or organise a situation", "I'm glad we've {sorted this out}.", "risolvere, sistemare", "There was a problem with my bill, but they {sorted it out} quickly."],
    ["bring something up", "phrasal verb", "start talking about a subject, especially a difficult one", "I was a bit nervous about {bringing it up}.", "tirare fuori (un argomento)", "Don't {bring up} politics at dinner with my parents!"],
    ["Deal.", "spoken English", "I agree to this arrangement", "“Why don't we make a rota?” … “{Deal.}”", "Affare fatto. / D'accordo.", "“You cook, I'll wash up.” “{Deal.}”"],
    ["Go ahead.", "spoken English", "yes, you can (start to speak, do something)", "“Can I mention something too?” “{Go ahead.}”", "Prego, dimmi pure.", "“Can I open the window?” “{Go ahead}.”"]
  ],

  practice: [
    { type: "mc", kind: "naturalEnglish", title: "Gentle or rude?", instr: "Choose the most tactful way to say it to a flatmate.", items: [
      ["You want to talk about the noise.", ["Your music is terrible and too loud.", "Have you got a minute? It's about the music at night.", "Stop the music now."], 1, "Ask for time and introduce the topic neutrally."],
      ["You want to point out that the bathroom is always dirty.", ["You never clean anything.", "I feel like I'm always the one who cleans the bathroom.", "The bathroom is disgusting because of you."], 1, "I feel like… talks about your experience instead of accusing."],
      ["Your flatmate complains that you leave the lights on. You accept.", ["So what?", "Fair enough. I didn't realise.", "Everybody does it."], 1, "Accept and show you weren't aware."],
      ["You want to suggest that a friend who often stays over pays something.", ["Your friend must pay.", "What if he paid a bit towards the bills?", "He pays or he goes."], 1, "What if + past simple sounds tentative and open."],
      ["You've reached an agreement.", ["I'm glad we've sorted this out.", "Finally you understand.", "OK, you lose."], 0, "End positively."]
    ] },
    { type: "match", title: "Problem and reply", instr: "Match each complaint with the best reply.", options: [
      ["A", "Oh, sorry! I didn't realise you could hear it. I'll turn it down."],
      ["B", "You've got a point. Why don't we make a shopping list together?"],
      ["C", "Fair enough. From now on I'll take it out on Mondays."],
      ["D", "I'm really sorry, I'll replace it tomorrow."],
      ["E", "Sure, go ahead."]
    ], items: [
      ["“It's just that the TV is quite loud when I'm trying to sleep.”", "A", "Noise → apologise and turn it down."],
      ["“We keep buying the same things twice.”", "B", "A problem of organisation → a practical suggestion."],
      ["“The rubbish has been there all weekend.”", "C", "From now on promises a change."],
      ["“I think you finished my milk again.”", "D", "Replace = buy another one."],
      ["“Can I mention something too?”", "E", "Go ahead = yes, tell me."]
    ] },
    { type: "rewrite", title: "Soften it", instr: "Make each sentence more tactful using the words given.", items: [
      ["Your shoes are always in the hall. (It's just that)", ["It's just that your shoes are always in the hall.", "It's just that your shoes are always in the hall…"], "It's just that… introduces the problem gently."],
      ["Your friend should pay for the hot water. (What if)", ["What if your friend paid for the hot water?", "What if your friend paid for some of the hot water?", "What if your friend paid a bit towards the hot water?"], "What if + past simple (paid), even if we're talking about the future."],
      ["I didn't know it was a problem. (realise)", ["I didn't realise it was a problem.", "I didn't realize it was a problem.", "I didn't realise that it was a problem.", "I didn't realize that it was a problem."], "Realise = become aware."],
      ["I'll use headphones starting from today. (from now on)", ["From now on I'll use headphones.", "I'll use headphones from now on.", "From now on, I'll use headphones."], "From now on = starting now and in the future."],
      ["Let's solve this problem. (sort out)", ["Let's sort this problem out.", "Let's sort out this problem.", "Let's sort the problem out.", "Let's sort out the problem.", "Let's sort that problem out.", "Let's sort out that problem.", "Let's sort this out.", "Let's sort it out."], "Sort something out; with it/this the object goes in the middle: sort it out."]
    ] }
  ],

  roleplays: [
    { title: "Flat meeting",
      situation: "Two (or three) students share a flat. Each of you has a problem with the other, and you have decided to talk before things get worse.",
      goal: "Raise your problem tactfully, listen to the other person, and agree on at least two concrete changes.",
      roles: [
        { name: "Flatmate A", brief: ["Your problems: B often has friends over until late on weekdays; B uses your food without asking.", "Start the conversation: ask for a minute, and make the problem sound smaller.", "Accept criticism if it's fair, and promise a change."], secret: "You have an important exam on Friday and you're very stressed." },
        { name: "Flatmate B", brief: ["Your problems: A never pays the bills on time, so you always pay first; A's long phone calls in the kitchen.", "React to A's problems honestly: apologise for what is true, explain the rest.", "Raise your own problems when the moment is right (“Since we're talking about it…”)."], secret: "You're having friends over because you feel lonely: you've just moved to this city." }
      ],
      twist: "In the middle of the conversation, the landlord sends a message: the rent will go up by 50 euros a month from next month. You must decide together what to do.",
      language: ["Have you got a minute?", "It's nothing serious. It's just that…", "I didn't realise…", "That's not fair on you.", "From now on, I'll…", "Since we're talking about it…", "I feel like…", "You've got a point.", "What if we…?", "Deal.", "I'm glad we've sorted this out."],
      variant: "At home with your family: you want more freedom (coming home later at weekends), and your parent wants more help with housework. Negotiate an exchange." }
  ]
});
