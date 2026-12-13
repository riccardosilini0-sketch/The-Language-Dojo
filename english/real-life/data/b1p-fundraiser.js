/* Real-Life English · B1+ · The fundraising meeting */
RL.add({
  id: "b1p-fundraiser", band: "B1+", level: 3, theme: "School and community", time: 65,
  title: "How are we going to raise the money?",
  situation: "The student council of a sixth-form college in Leeds wants to raise £1,500 so that every student in Year 12 can go on the class trip to Berlin, including those whose families can't afford it. Priya chairs the meeting; Tom and Fran have ideas of their own.",
  skills: ["lead a short meeting", "put forward a proposal and defend it", "object without blocking the discussion", "build on other people's ideas and reach a compromise"],
  speakers: {
    Priya: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "chair of the student council" },
    Tom: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "council member, full of ideas" },
    Fran: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "council member, very practical" }
  },
  lines: [
    ["Priya", "OK, {let's get started}. We need fifteen hundred pounds by the end of March. {Has anyone come up with} anything?"],
    ["Tom", "I have. {I'd like to put forward} a quiz night. We sell tickets at five pounds, teams of four, and we run a bar with snacks and soft drinks."],
    ["Fran", "{I see what you mean, but} we did a quiz last year and we only made about three hundred pounds."],
    ["Tom", "Yes, but last year nobody knew about it until the day before. If we {get the word out} properly, on social media and in assembly…"],
    ["Fran", "Even so, we'd need five quiz nights to reach the target. {The thing is}, we haven't got that much time."],
    ["Priya", "{That's a fair point.} Fran, what were you thinking of?"],
    ["Fran", "A second-hand sale. Everyone's got clothes, books and games they never use. People give them to us for free, so everything we make is profit."],
    ["Tom", "{Hang on}, who's going to buy second-hand stuff from their classmates? It's a bit embarrassing, isn't it?"],
    ["Fran", "{Not really.} Vintage is really popular at the moment. And we could invite parents and people from the neighbourhood, not just students."],
    ["Priya", "{Can I just come in here?} I think both ideas could work, but neither of them will get us to fifteen hundred on its own."],
    ["Tom", "So {what are you suggesting}?"],
    ["Priya", "{What if we combined them?} One big event on a Saturday: the sale in the afternoon, the quiz in the evening. Same people, same publicity, two ways to make money."],
    ["Fran", "{I like that.} And the people who come for the sale might stay for the quiz."],
    ["Tom", "{I'd go along with that}, as long as we don't leave everything to the last minute again."],
    ["Fran", "We'd need permission to use the sports hall, though."],
    ["Priya", "Leave that to me, I'll talk to Mrs Okafor tomorrow. Tom, could you {take care of} the quiz: questions, tickets, prizes?"],
    ["Tom", "{Count me in.} I'll ask some local shops to donate prizes, too."],
    ["Fran", "And I'll organise the collection of things for the sale. I can {rope in} a few Year 13s to help."],
    ["Priya", "Brilliant. {So, to sum up}: one event, Saturday the thirteenth of March, sale and quiz. Let's meet again next Tuesday to {see how we're getting on}."],
    ["Tom", "Fifteen hundred pounds… {Do you really think we can pull it off}?"],
    ["Priya", "If we all do our part, {I don't see why not}."]
  ],

  listening: [
    { type: "mc", title: "First listening: the decision", items: [
      ["Why does the council need to raise money?", ["To buy equipment for the sports hall.", "To help all Year 12 students go on a trip.", "To pay for a party at the end of the year."], 1, "So that every student can go to Berlin, “including those whose families can't afford it” (the situation) – £1,500 by the end of March."],
      ["What is Fran's main objection to the quiz?", ["Nobody likes quizzes.", "It won't make enough money in the time available.", "It's too expensive to organise."], 1, "Last year it made about £300: they would need five quiz nights."],
      ["What is Tom's objection to the second-hand sale?", ["People might feel embarrassed buying from classmates.", "Second-hand clothes are dirty.", "It's against school rules."], 0, "“Who's going to buy second-hand stuff from their classmates? It's a bit embarrassing.”"],
      ["What do they decide in the end?", ["To do only the quiz.", "To do only the sale.", "To do both on the same day."], 2, "Priya: “What if we combined them? One big event on a Saturday.”"],
      ["How does Priya feel about reaching the target?", ["Doubtful.", "Optimistic, if everybody works.", "Sure it's impossible."], 1, "“If we all do our part, I don't see why not.”"]
    ] },
    { type: "match", title: "Who will do what?", instr: "Match each task with the person who takes it on.", options: [["P", "Priya"], ["T", "Tom"], ["F", "Fran"]], items: [
      ["ask Mrs Okafor about the sports hall", "P", "“Leave that to me, I'll talk to Mrs Okafor tomorrow.”"],
      ["write the quiz questions", "T", "Priya asks Tom to take care of the quiz: questions, tickets, prizes."],
      ["ask local shops for prizes", "T", "“I'll ask some local shops to donate prizes, too.”"],
      ["collect things to sell", "F", "“I'll organise the collection of things for the sale.”"],
      ["find older students to help", "F", "“I can rope in a few Year 13s to help.”"]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["Last year's quiz was advertised well in advance.", false, "“Last year nobody knew about it until the day before.”"],
      ["Fran thinks the sale will be popular partly because vintage is fashionable.", true, "“Vintage is really popular at the moment.”"],
      ["Priya agrees completely with Tom's original idea.", false, "She thinks neither idea is enough “on its own”."],
      ["Tom accepts the plan with one condition.", true, "“…as long as we don't leave everything to the last minute again.”"],
      ["Mrs Okafor has already given permission for the sports hall.", false, "Priya will talk to her tomorrow."],
      ["The event will take place on a Saturday in March.", true, "“Saturday the thirteenth of March.”"],
      ["Fran has organised a sale before.", null, "Nobody says this."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Managing the discussion", instr: "What is the speaker doing?", items: [
      ["Priya: “Can I just come in here?”", ["Asking permission to enter the room.", "Politely interrupting to give her opinion.", "Asking Tom to repeat."], 1, "Come in (here) = join the discussion. A polite way to take the floor."],
      ["Fran: “I see what you mean, but…”", ["Agreeing completely.", "Showing she understands before disagreeing.", "Asking for an explanation."], 1, "Acknowledge first, then object: the disagreement sounds less confrontational."],
      ["Priya: “That's a fair point.”", ["She accepts that Fran's objection is reasonable.", "She thinks the quiz is fair.", "She's ending the meeting."], 0, "That's a fair point = what you say is reasonable."],
      ["Priya: “So, to sum up…”", ["She introduces a new idea.", "She repeats the decisions to close the meeting.", "She asks for a vote."], 1, "To sum up = to give a short summary."]
    ] }
  ],

  vocab: [
    ["raise money", "raccogliere fondi", "The council needs to raise £1,500 for the trip. Raise, not “collect” or “gather”, is the usual verb.", "They raised £2,000 for the local hospital."],
    ["afford", "permettersi (economicamente)", "Some families can't afford the trip: they haven't got enough money for it.", "We can't afford a new car this year."],
    ["target", "obiettivo", "The amount they want to reach: £1,500.", "We reached our sales target in October."],
    ["profit", "guadagno, profitto", "The money left after paying costs. At the sale, everything is profit because the things are free.", "The café made a small profit in its first year."],
    ["second-hand", "di seconda mano, usato", "Clothes, books and games that someone has already used.", "I bought a second-hand bike for forty pounds."],
    ["publicity", "pubblicità, promozione", "Information that makes people know about an event.", "The concert got a lot of publicity on social media."],
    ["permission", "permesso, autorizzazione", "They need the school's permission to use the sports hall.", "You need permission from your parents to go on the trip."],
    ["donate", "donare, regalare", "Local shops may donate prizes: give them for free.", "She donates blood twice a year."],
    ["assembly", "riunione di tutta la scuola", "In British schools, a meeting of many students and teachers, often in the morning.", "The head announced the results in assembly."]
  ],

  expressions: [
    { fn: "Chairing a meeting", note: "The chair opens, gives people the floor, keeps the discussion moving and closes with a summary.", items: [
      ["Let's get started.", "opening"],
      ["Has anyone come up with anything?", "inviting ideas"],
      ["Fran, what were you thinking of?", "giving someone the floor"],
      ["So, to sum up: …", "summarising"],
      ["Let's meet again next Tuesday to see how we're getting on.", "closing and planning"]
    ] },
    { fn: "Putting forward a proposal", note: "Present the idea, then the details that make it convincing (numbers, how it works).", items: [
      ["I'd like to put forward a quiz night.", "formal-ish"],
      ["What if we combined them?", "What if + past simple: tentative"],
      ["We could invite parents, not just students.", "building on an idea"],
      ["Same people, same publicity, two ways to make money.", "a short, persuasive summary"]
    ] },
    { fn: "Objecting without blocking", note: "Acknowledge the other person's idea first, then give a concrete reason. Even so introduces a second objection.", items: [
      ["I see what you mean, but…", "acknowledge + object"],
      ["The thing is, we haven't got that much time.", "introducing the key problem"],
      ["Even so, we'd need five quiz nights.", "objection that remains"],
      ["It's a bit embarrassing, isn't it?", "softened objection"],
      ["Not really.", "short, polite contradiction"]
    ] },
    { fn: "Interrupting and taking the floor", note: "Interrupting is normal in meetings if you do it politely and briefly.", items: [
      ["Can I just come in here?", "polite"],
      ["Hang on, …", "informal, slightly urgent"],
      ["So what are you suggesting?", "asking someone to be precise"]
    ] },
    { fn: "Agreeing, with or without conditions", note: "You can accept a plan and still set a condition with as long as.", items: [
      ["That's a fair point.", "accepting an argument"],
      ["I like that.", "simple agreement"],
      ["I'd go along with that, as long as…", "conditional agreement"],
      ["Count me in.", "I want to take part"],
      ["I don't see why not.", "yes, it's possible"]
    ] }
  ],

  natural: [
    ["come up with", "phrasal verb", "think of an idea, a plan or a solution", "Has anyone {come up with} anything?", "farsi venire in mente, proporre", "We need to {come up with} a name for the team."],
    ["get the word out", "idiom", "make sure many people know about something", "If we {get the word out} properly…", "spargere la voce", "We {got the word out} through Instagram and the school newsletter."],
    ["The thing is,…", "spoken English", "introduces the main problem or the real reason", "{The thing is}, we haven't got that much time.", "Il punto è che…", "I'd love to come. {The thing is}, I've got an exam on Monday."],
    ["go along with", "phrasal verb", "accept a plan or idea, sometimes without enthusiasm", "{I'd go along with that}, as long as…", "accettare, stare a (un'idea)", "I didn't like the plan, but I {went along with} it."],
    ["Count me in.", "spoken English", "I want to be part of this", "{Count me in.} I'll ask some local shops…", "Ci sto. / Contate su di me.", "“We're going climbing on Sunday.” “{Count me in}!”"],
    ["rope someone in", "phrasal verb", "persuade someone to help you, often a little reluctantly", "I can {rope in} a few Year 13s to help.", "coinvolgere, tirare dentro", "My mum {roped me in} to help at the school fair."],
    ["pull it off", "phrasal verb", "succeed in doing something difficult", "Do you really think we can {pull it off}?", "farcela, riuscirci", "Nobody thought they could win, but they {pulled it off}."],
    ["leave something to the last minute", "idiom", "wait until it's almost too late to do something", "…as long as we don't {leave everything to the last minute} again.", "ridursi all'ultimo momento", "I always {leave my packing to the last minute}."]
  ],

  practice: [
    { type: "match", title: "What are they doing?", instr: "Match each sentence with its function in a meeting.", options: [
      ["A", "opening the meeting"], ["B", "objecting politely"], ["C", "interrupting"], ["D", "making a tentative proposal"], ["E", "agreeing with a condition"], ["F", "summarising"]
    ], items: [
      ["“Right, shall we make a start?”", "A", "Make a start = get started."],
      ["“I take your point, but the hall isn't free that day.”", "B", "I take your point, but… = I see what you mean, but…"],
      ["“Sorry to butt in, but…”", "C", "Butt in = interrupt (informal); sorry makes it polite."],
      ["“What if we asked the parents' association for help?”", "D", "What if + past simple."],
      ["“Fine by me, as long as it's not on a Sunday.”", "E", "As long as = only if."],
      ["“So, just to recap: …”", "F", "Recap = sum up."]
    ] },
    { type: "rewrite", title: "Same meaning, more natural", instr: "Rewrite each sentence using the word in brackets.", items: [
      ["Has anyone thought of an idea? (come)", ["Has anyone come up with an idea?", "Has anyone come up with anything?", "Has anybody come up with an idea?", "Has anyone come up with any ideas?"], "Come up with = think of (an idea)."],
      ["I'll accept your plan if we start tomorrow. (long)", ["I'll go along with your plan as long as we start tomorrow.", "As long as we start tomorrow, I'll go along with your plan.", "I'll accept your plan as long as we start tomorrow.", "I'd go along with your plan as long as we start tomorrow."], "As long as = on condition that."],
      ["I understand your point, but it's too expensive. (see)", ["I see what you mean, but it's too expensive.", "I see your point, but it's too expensive."], "I see what you mean / I see your point, but…"],
      ["Do you think we can succeed? (pull)", ["Do you think we can pull it off?", "Do you really think we can pull it off?"], "Pull it off = succeed in something difficult."],
      ["I want to take part! (count)", ["Count me in!", "Count me in."], "Count me in = include me."],
      ["Let's do the sale and the quiz together. (What if)", ["What if we combined the sale and the quiz?", "What if we did the sale and the quiz together?", "What if we combined them?"], "What if + past simple for a tentative proposal."]
    ] },
    { type: "mc", kind: "naturalEnglish", title: "Choose the natural word", instr: "Choose the option that a native speaker would use.", items: [
      ["We need to ___ £500 for the new library.", ["raise", "collect up", "gain"], 0, "Raise money is the standard collocation for charity and events."],
      ["Many students can't ___ a week abroad.", ["afford", "permit", "allow"], 0, "Afford = have enough money for."],
      ["We sold everything, so the ___ was over £400.", ["profit", "gain", "earning"], 0, "Profit = money made after costs."],
      ["Let's ___ a vote.", ["have", "do", "make"], 0, "Have (or hold / take) a vote: not do or make."],
      ["I'll ___ care of the tickets.", ["take", "have", "make"], 0, "Take care of = be responsible for."]
    ] }
  ],

  roleplays: [
    { title: "The council meeting",
      situation: "Your student council has 2,000 euros from the school budget. It can be spent on only one project. Groups of three or four: one chair and two or three members, each with a different proposal.",
      goal: "Discuss the proposals, object constructively, and reach one decision (or a combination) that everybody can accept. The chair sums up at the end.",
      roles: [
        { name: "The chair", brief: ["Open the meeting, give everyone the floor and keep to time (8 minutes).", "Don't impose your opinion: ask questions to find the weak points of each idea.", "If no one agrees, propose a compromise.", "Sum up the decision and who will do what."] },
        { name: "Proposal 1: a new relaxation area", brief: ["You want sofas, plants and a coffee machine in an unused classroom.", "Arguments: stress, nowhere to sit at break.", "Prepare an answer to “Who will keep it clean?”"] },
        { name: "Proposal 2: a scholarship for school trips", brief: ["You want a fund for students who can't afford trips.", "Arguments: fairness, everyone should have the same chances.", "Prepare an answer to “How do we decide who gets it?”"], secret: "You know a student who couldn't go on last year's trip for this reason." },
        { name: "Proposal 3: a recording studio (optional)", brief: ["You want equipment for a music and podcast room.", "Arguments: creativity, a school radio, skills for the future.", "Prepare an answer to “Isn't 2,000 euros too little?”"] }
      ],
      twist: "Ten minutes before the end, the head announces that the budget has been cut to 1,200 euros.",
      language: ["Let's get started.", "I'd like to put forward…", "I see what you mean, but…", "The thing is,…", "Can I just come in here?", "What if we…?", "That's a fair point.", "I'd go along with that, as long as…", "Count me in.", "So, to sum up…"],
      variant: "Neighbourhood meeting: residents decide how to use an empty piece of land (a park, a car park, a sports court)." }
  ]
});
