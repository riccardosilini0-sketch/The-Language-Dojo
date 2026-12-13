/* Real-Life English · A2 · Lost on the Underground */
RL.add({
  id: "a2-the-tube", band: "A2", level: 2, theme: "Travel", time: 50,
  title: "Which line do I take?",
  situation: "Lucia is on a school trip to London. She has lost her group at King's Cross St Pancras Underground station and has to meet them at the Science Museum at eleven. She asks a station assistant for help.",
  skills: ["ask a stranger for help politely", "ask how to get somewhere by public transport", "check that you have understood", "thank someone for their help"],
  speakers: {
    Lucia: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "student on a school trip" },
    Assistant: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "works at the station" }
  },
  lines: [
    ["Lucia", "Excuse me, {sorry to bother you}. Can you help me?"],
    ["Assistant", "Of course. What's the problem?"],
    ["Lucia", "{I need to get to} the Science Museum. My school group is meeting there at eleven."],
    ["Assistant", "OK, that's easy. {Take} the Piccadilly line and {get off at} South Kensington."],
    ["Lucia", "Sorry, {could you say that again}, a bit more slowly?"],
    ["Assistant", "Sure. The Piccadilly line. It's the dark blue one on the map. Go westbound, in the direction of Heathrow."],
    ["Lucia", "Dark blue, towards Heathrow. And where do I get off?"],
    ["Assistant", "At South Kensington."],
    ["Lucia", "{How do you spell that?}"],
    ["Assistant", "K-E-N-S-I-N-G-T-O-N. Most people just say “South Ken”."],
    ["Lucia", "Great. {Do I need to change?}"],
    ["Assistant", "No, it's direct. It takes about twenty minutes."],
    ["Lucia", "And what about tickets? I've only got cash."],
    ["Assistant", "Then you can buy a paper ticket from the machines over there. They take coins and notes. It's quite expensive, {I'm afraid}."],
    ["Lucia", "That's OK. And when I get to South Kensington, which way do I go?"],
    ["Assistant", "{Follow the signs} for the museums. There's a tunnel that takes you there. It's about five minutes' walk."],
    ["Lucia", "So… Piccadilly line, towards Heathrow, get off at South Kensington, then follow the signs. {Is that right?}"],
    ["Assistant", "{That's right.} You'll be there before eleven, {no problem}."],
    ["Lucia", "Thank you so much. {You've been really helpful.}"],
    ["Assistant", "{You're welcome.} Enjoy the museum!"]
  ],

  listening: [
    { type: "mc", title: "First listening: Lucia's problem", items: [
      ["What is Lucia's problem?", ["She has lost her ticket.", "She has lost her school group.", "She has lost her map."], 1, "She needs to get to the Science Museum because “My school group is meeting there at eleven”: she isn't with them now."],
      ["Which line does she need?", ["The dark blue one.", "The dark green one.", "The light blue one."], 0, "“The Piccadilly line. It's the dark blue one on the map.”"],
      ["How long is the journey?", ["About five minutes.", "About ten minutes.", "About twenty minutes."], 2, "“It takes about twenty minutes.” Five minutes is the walk from the station to the museum."],
      ["Why can't she use a card at the gate?", ["Her card is broken.", "She has only got cash.", "Cards are not accepted."], 1, "“I've only got cash.” So she has to buy a paper ticket from a machine."],
      ["How does she get from the station to the museum?", ["She takes a bus.", "She walks through a tunnel.", "She changes to another line."], 1, "“There's a tunnel that takes you there. It's about five minutes' walk.”"]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["Lucia has to meet her group at eleven o'clock.", true, "“My school group is meeting there at eleven.”"],
      ["She has to go eastbound, towards Heathrow.", false, "Westbound: “Go westbound, in the direction of Heathrow.”"],
      ["She has to change trains once.", false, "“Do I need to change?” “No, it's direct.”"],
      ["The ticket machines only take coins.", false, "“They take coins and notes.”"],
      ["Lucia has been to London before.", null, "Nobody talks about this."],
      ["The assistant thinks Lucia will arrive late.", false, "“You'll be there before eleven, no problem.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", instr: "Think about what the speaker wants to do with these words.", items: [
      ["Lucia starts with “Excuse me, sorry to bother you.” Why?", ["To stop a stranger politely.", "To say sorry for a mistake.", "To complain about the service."], 0, "Before asking a stranger for help we say Excuse me and often Sorry to bother you: it's polite, not a real apology."],
      ["Lucia asks “How do you spell that?” Why?", ["She can't remember the line.", "She wants to be sure about the name of the station.", "She doesn't know how to say “Kensington”."], 1, "Spelling a name is a way to check you have understood it correctly."],
      ["Lucia repeats all the instructions and asks “Is that right?” Why?", ["She thinks the assistant is wrong.", "She is checking that she has understood.", "She wants the assistant to come with her."], 1, "Repeating the information and asking Is that right? is a very good strategy to check understanding."],
      ["The assistant says the ticket is “quite expensive, I'm afraid”. What does “I'm afraid” show?", ["He is frightened.", "He is giving bad news politely.", "He doesn't know the price."], 1, "“I'm afraid” here means “I'm sorry to tell you”: it makes bad news sound polite."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap. Tap the speaker to hear the line again.", items: [
      ["Take the Piccadilly line and get", ["off"], "at South Kensington.", "Get off (a train, a bus) = leave it. The opposite is get on.", 3],
      ["Sorry, could you say that", ["again"], ", a bit more slowly?", "Could you say that again? asks someone to repeat.", 4],
      ["Great. Do I need to", ["change"], "?", "Change (trains/lines) = get off one train and take another.", 10],
      ["Follow the", ["signs"], "for the museums.", "Follow the signs = go where the signs show.", 15],
      ["Thank you so much. You've been really", ["helpful"], ".", "Helpful = useful and kind.", 18]
    ] }
  ],

  vocab: [
    ["line", "linea (della metropolitana)", "The Underground has lines with names and colours: the Piccadilly line is dark blue.", "Take the Central line, it's the red one."],
    ["westbound / eastbound", "in direzione ovest / est", "On the London Underground, platforms are marked with the direction: westbound, eastbound, northbound, southbound.", "The westbound platform is on the left."],
    ["direct", "diretto (senza cambi)", "The train goes all the way to South Kensington: no need to change.", "Is there a direct train to Oxford?"],
    ["change (trains)", "cambiare (treno, linea)", "Lucia asks if she has to change: get off one train and take another.", "You have to change at Green Park."],
    ["cash", "contanti", "Lucia has only got cash, so she can't touch a card on the reader.", "Can I pay in cash or do you need a card?"],
    ["coins and notes", "monete e banconote", "The machines take both.", "I've only got a twenty-pound note."],
    ["sign", "cartello, indicazione", "In the station, signs show the way to the museums.", "Follow the signs for the exit."],
    ["walk (noun)", "camminata, tragitto a piedi", "It's about five minutes' walk: five minutes on foot.", "The beach is a ten-minute walk from the hotel."]
  ],

  expressions: [
    { fn: "Asking a stranger for help", note: "Start with Excuse me. Sorry to bother you makes it softer. Then say what you need.", items: [
      ["Excuse me, sorry to bother you.", "polite opener"],
      ["Can you help me?", "simple and direct"],
      ["I need to get to the Science Museum.", "say where you want to go"],
      ["Could you tell me how to get to…?", "more formal"]
    ] },
    { fn: "Asking about public transport", note: "Ask one thing at a time: the line, where to get off, changes, time, tickets.", items: [
      ["Which line do I take?", "or: Which bus / train do I take?"],
      ["Where do I get off?", "the stop or station"],
      ["Do I need to change?", "is it direct?"],
      ["How long does it take?", "the time of the journey"],
      ["Which way do I go?", "when you come out of the station"]
    ] },
    { fn: "Checking that you have understood", note: "It's normal not to understand everything. Ask the person to repeat or spell, then repeat the information yourself.", items: [
      ["Sorry, could you say that again?", "ask for repetition"],
      ["Could you speak a bit more slowly, please?", "ask for slower speech"],
      ["How do you spell that?", "for names"],
      ["Sorry, did you say South Kensington?", "check one word"],
      ["So… Piccadilly line, then South Kensington. Is that right?", "repeat and check"]
    ] },
    { fn: "Thanking and answering thanks", note: "When someone has helped you a lot, say more than just thanks.", items: [
      ["Thank you so much.", "stronger than thanks"],
      ["You've been really helpful.", "thanks for good information"],
      ["You're welcome.", "neutral answer"],
      ["No problem. / Enjoy the museum!", "friendly answer"]
    ] }
  ],

  natural: [
    ["sorry to bother you", "fixed phrase", "a polite way to start talking to a stranger or someone who is busy", "Excuse me, {sorry to bother you}. Can you help me?", "scusi il disturbo", "{Sorry to bother you}, but do you know where the toilets are?"],
    ["get off / get on", "phrasal verb", "leave / enter a bus, train, plane or tram", "Take the Piccadilly line and {get off} at South Kensington.", "scendere / salire", "We {got on} the bus at the station and {got off} in the main square."],
    ["take (a line, a bus, a train)", "collocation", "use a type of transport", "{Take} the Piccadilly line.", "prendere (la metro, l'autobus)", "It's quicker to {take} a taxi."],
    ["in the direction of / towards", "collocation", "going to a place (the last station of the line)", "Go westbound, {in the direction of} Heathrow.", "in direzione di", "Take the train {towards} Brighton and get off at the third stop."],
    ["I'm afraid…", "spoken English", "a polite way to give bad news or say no", "It's quite expensive, {I'm afraid}.", "purtroppo, mi dispiace ma…", "{I'm afraid} the museum is closed on Mondays."],
    ["five minutes' walk", "collocation", "the time it takes on foot", "It's about {five minutes' walk}.", "a cinque minuti a piedi", "Our school is {ten minutes' walk} from the station."]
  ],

  practice: [
    { type: "mc", kind: "bestResponse", title: "What do you say?", instr: "Choose the most natural thing to say in each situation.", items: [
      ["You want to ask a busy person in the street for help.", ["Hey, you! Help me.", "Excuse me, sorry to bother you.", "Sorry, I bother you."], 1, "Excuse me + sorry to bother you is polite. “Sorry, I bother you” is not correct English."],
      ["Someone gives you directions too fast.", ["Could you say that again, a bit more slowly?", "Repeat, please, slow.", "What do you say?"], 0, "Could you say that again…? is polite and complete."],
      ["You don't know if you have to take two trains.", ["Do I need to change?", "Must I to change?", "Is it necessary changing?"], 0, "Do I need to change? is the natural question. After must there is no to."],
      ["You want to check the name of a station.", ["How do you write it?", "How do you spell that?", "How do you say the letters?"], 1, "How do you spell that? is the standard question."],
      ["Someone has given you lots of useful information.", ["You've been really helpful.", "You were very kind to me, thank you a lot.", "Thanks for your helping."], 0, "“Thank you a lot” and “your helping” are not correct. You've been really helpful is natural."],
      ["Someone thanks you for your help.", ["Please.", "You're welcome.", "Nothing."], 1, "Prego is not “Please” and Di niente is not “Nothing”: say You're welcome or No problem."]
    ] },
    { type: "match", title: "Questions and answers", instr: "Match each question with the right answer.", options: [
      ["A", "About twenty minutes."], ["B", "No, it's direct."], ["C", "At South Kensington."], ["D", "The Piccadilly line."], ["E", "Follow the signs for the exit, then turn left."], ["F", "From the machine over there."]
    ], items: [
      ["Which line do I take?", "D", "A line is the answer to Which line…?"],
      ["Where do I get off?", "C", "Get off at + station."],
      ["Do I need to change?", "B", "Yes/No question: No, it's direct."],
      ["How long does it take?", "A", "How long → a period of time."],
      ["Which way do I go when I come out?", "E", "Which way → a direction."],
      ["Where can I buy a ticket?", "F", "Where → a place."]
    ] },
    { type: "order", title: "At a bus stop in Edinburgh", instr: "Put the conversation in order: tap the lines one after the other.", items: [
      ["A", "Excuse me, sorry to bother you. Does this bus go to the castle?"],
      ["B", "No, I'm afraid it doesn't. You need the number 23."],
      ["A", "Sorry, did you say 23?"],
      ["B", "That's right. It stops here too, every ten minutes."],
      ["A", "And where do I get off?"],
      ["B", "Get off at The Mound. Then it's five minutes' walk up the hill."],
      ["A", "Great. Thank you so much."],
      ["B", "You're welcome."]
    ], why: "Question → answer with bad news → check one word → confirm → next question → answer → thanks." }
  ],

  roleplays: [
    { title: "At the information desk",
      situation: "Student A is in a city they don't know and needs to get to a place by public transport. Student B works at the information desk of the main station.",
      goal: "A must get all the information needed (line or bus, where to get off, changes, time, ticket, last part of the way) and check it at the end.",
      roles: [
        { name: "The traveller", brief: ["Choose where you want to go: a football stadium, a concert hall or the airport.", "Explain why you're in a hurry.", "Ask one question at a time. Ask B to repeat or spell at least once.", "At the end, repeat everything and ask “Is that right?”"], secret: "You haven't got a smartphone: your battery is dead." },
        { name: "The information desk", brief: ["Give clear information, but speak at a normal speed: don't simplify too much.", "Invent the details: line or bus number, where to change, how long it takes, the price.", "Answer politely, and correct A if they repeat something wrong."], secret: "The direct line is closed today for repairs: A must change once." }
      ],
      twist: "When A repeats the information at the end, B realises they made a mistake (the wrong platform or stop) and must correct it.",
      language: ["Excuse me, sorry to bother you.", "I need to get to…", "Which line / bus do I take?", "Where do I get off?", "Do I need to change?", "Could you say that again?", "How do you spell that?", "Is that right?", "I'm afraid…", "You've been really helpful."],
      variant: "On the phone: A calls a friend who lives in the city to ask how to get to their house from the station. It's harder because you can't see each other." }
  ]
});
