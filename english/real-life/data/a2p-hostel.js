/* Real-Life English · A2+ · Booking a weekend away */
RL.add({
  id: "a2p-hostel", band: "A2+", level: 2, theme: "Travel", time: 55,
  title: "Have you got any beds?",
  situation: "Martina is studying in Manchester for a year. She and three friends want to spend a weekend walking in the Lake District, so she phones a youth hostel to book.",
  skills: ["make a booking on the phone", "ask about prices, rooms and services", "spell names and give an email address", "check the details before you finish the call"],
  speakers: {
    Receptionist: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "works at the youth hostel" },
    Martina: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "student" }
  },
  lines: [
    ["Receptionist", "Good afternoon, Grasmere Youth Hostel, Tom speaking. {How can I help?}"],
    ["Martina", "Hi. {I'd like to book} some beds for next weekend, please. The Friday and Saturday night."],
    ["Receptionist", "Sure. How many people?"],
    ["Martina", "Four. Four students."],
    ["Receptionist", "Let me check… Yes, {we've got space}. You can have four beds in a shared dorm, or a private room for four."],
    ["Martina", "{What's the difference in price?}"],
    ["Receptionist", "In the dorm it's twenty-two pounds per person per night. The private room is a hundred and ten a night for the whole room."],
    ["Martina", "So that's… twenty-seven fifty each. Hmm. Are there other people in the dorm?"],
    ["Receptionist", "Yes, it's an eight-bed dorm, so you'd share with four other guests."],
    ["Martina", "{I think we'll take} the private room, then. {Is breakfast included?}"],
    ["Receptionist", "No, breakfast is extra: six pounds fifty. Or there's a kitchen, so you can cook your own food."],
    ["Martina", "Great, we'll probably cook. {Do you have} bikes to rent?"],
    ["Receptionist", "We do, yes, fifteen pounds a day. But {you need to book them in advance}. They're very popular at the weekend."],
    ["Martina", "OK, {could we book} two bikes for Saturday, then?"],
    ["Receptionist", "No problem. Can I have your name, please?"],
    ["Martina", "Martina Russo. That's R-U-double S-O."],
    ["Receptionist", "And an email address for the confirmation?"],
    ["Martina", "It's martina dot russo, all one word, at mail dot com."],
    ["Receptionist", "Lovely. You can cancel for free up to forty-eight hours before you arrive. Check-in is from three o'clock."],
    ["Martina", "{Just to check}: a private room for four, Friday and Saturday, and two bikes on Saturday?"],
    ["Receptionist", "{That's right.} You'll get an email in a few minutes."],
    ["Martina", "Brilliant. Thanks for your help!"],
    ["Receptionist", "{You're welcome. Enjoy your stay!}"]
  ],

  listening: [
    { type: "gaps", free: true, title: "The booking form", instr: "Listen and complete the receptionist's booking form.", items: [
      ["Nights: Friday and", ["Saturday"], "", "“The Friday and Saturday night.”", 1],
      ["Number of guests:", ["4", "four"], "", "“Four. Four students.”", 3],
      ["Room: a", ["private"], "room", "“I think we'll take the private room.”", 9],
      ["Price of the room: £", ["110", "a hundred and ten", "one hundred and ten"], "per night", "“…a hundred and ten a night for the whole room.”", 6],
      ["Surname:", ["Russo"], "", "“R-U-double S-O.”", 15],
      ["Extra:", ["2", "two"], "bikes on Saturday", "“…two bikes for Saturday.”", 13],
      ["Check-in from:", ["3", "three", "3 pm", "3.00", "15.00"], "o'clock", "“Check-in is from three o'clock.”", 18]
    ] },
    { type: "mc", title: "Listen for details", items: [
      ["How much is a bed in the dorm?", ["£22 per person per night.", "£27.50 per person per night.", "£110 per night."], 0, "“In the dorm it's twenty-two pounds per person per night.”"],
      ["Why does Martina choose the private room?", ["It's cheaper.", "They don't want to share with other guests.", "The dorm is full."], 1, "She asks about other people in the dorm; there would be four strangers. The private room costs only £5.50 more each."],
      ["What will they probably do for breakfast?", ["Pay £6.50 each.", "Cook their own food.", "Go to a café."], 1, "“Great, we'll probably cook.”"],
      ["Why should she book the bikes now?", ["They're cheaper online.", "They're very popular at the weekend.", "There are only two bikes."], 1, "“They're very popular at the weekend.”"],
      ["Until when can she cancel for free?", ["48 hours before arriving.", "24 hours before.", "Never."], 0, "“…up to forty-eight hours before you arrive.”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["The receptionist's name is Tom.", true, "“…Tom speaking.”"],
      ["The dorm has eight beds.", true, "“It's an eight-bed dorm.”"],
      ["Breakfast is included in the price.", false, "“No, breakfast is extra.”"],
      ["The hostel has a swimming pool.", null, "Not mentioned."],
      ["Martina's email address has a dot between her name and surname.", true, "“martina dot russo… at mail dot com” = martina.russo@mail.com."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", items: [
      ["Martina says “So that's… twenty-seven fifty each.” What is she doing?", ["Calculating the price per person of the private room.", "Complaining about the price.", "Asking for a discount."], 0, "£110 ÷ 4 = £27.50: she compares it with £22 in the dorm."],
      ["Martina says “Just to check: …” and repeats the booking. Why?", ["She forgot the details.", "To make sure there are no mistakes.", "To change the booking."], 1, "Repeating the key details is a good habit on the phone."],
      ["“Enjoy your stay!” is…", ["a typical friendly goodbye in hotels and hostels.", "an order.", "a question."], 0, "A standard wish to guests."]
    ] }
  ],

  vocab: [
    ["youth hostel", "ostello (della gioventù)", "Cheap accommodation, often with shared rooms and a kitchen.", "We stayed in youth hostels all over Scotland."],
    ["book", "prenotare", "I'd like to book some beds.", "Have you booked the tickets yet?"],
    ["dorm (dormitory)", "camerata", "A room with several beds for people who don't know each other.", "The dorm was noisy, but the beds were comfortable."],
    ["private room", "camera privata", "A room only for your group.", "A private room costs more, but you get more sleep!"],
    ["per person per night", "a persona a notte", "The way hotel prices are often given.", "It's £40 per person per night, breakfast included."],
    ["included / extra", "incluso / a parte", "Breakfast isn't included: it's extra.", "Is the Wi-Fi included or extra?"],
    ["rent / hire", "noleggiare", "Bikes to rent (British English also says hire).", "We hired a car for the weekend."],
    ["in advance", "in anticipo", "Book the bikes before you arrive.", "Buy your train tickets in advance: they're cheaper."],
    ["check-in", "arrivo, registrazione", "The time from which you can arrive and get your room.", "Check-in is from 2 pm and check-out is by 10 am."]
  ],

  expressions: [
    { fn: "Making a booking", note: "Say what you want, for when and for how many people.", items: [
      ["I'd like to book some beds for next weekend.", "what and when"],
      ["The Friday and Saturday night.", "which nights"],
      ["Have you got any beds / rooms?", "availability"],
      ["I think we'll take the private room.", "deciding: we'll take…"]
    ] },
    { fn: "Asking about prices and services", note: "Short questions with Is… included?, Do you have…?, What's the difference…?", items: [
      ["What's the difference in price?", "comparing"],
      ["Is breakfast included?", "what the price covers"],
      ["Do you have bikes to rent?", "services"],
      ["Could we book two bikes for Saturday?", "extra request"]
    ] },
    { fn: "Giving personal details on the phone", note: "Spell your surname; say email addresses as dot, at, all one word.", items: [
      ["Martina Russo. That's R-U-double S-O.", "spelling"],
      ["It's martina dot russo, all one word, at mail dot com.", "email address"],
      ["My number's oh-seven-seven…", "phone number: 0 = oh"]
    ] },
    { fn: "Checking and closing the call", note: "Repeat the important details before you finish.", items: [
      ["Just to check: a private room for four, Friday and Saturday?", "checking"],
      ["That's right.", "confirming"],
      ["Thanks for your help!", "thanking"],
      ["Enjoy your stay!", "the receptionist's goodbye"]
    ] }
  ],

  natural: [
    ["… speaking", "spoken English", "how people answer the phone at work: name + speaking", "Grasmere Youth Hostel, {Tom speaking}.", "Sono Tom. / Parla Tom.", "“Hello, Sarah {speaking}.”"],
    ["We've got space.", "spoken English", "there are free places", "Yes, {we've got space}.", "Abbiamo posto.", "Sorry, we haven't {got any space} this weekend."],
    ["We'll take…", "spoken English", "we choose / we'll buy…", "{I think we'll take} the private room.", "Prendiamo…", "That's a nice table. {We'll take} it."],
    ["all one word", "spoken English", "used when spelling email addresses or names: no spaces", "martina dot russo, {all one word}, at mail dot com", "tutto attaccato", "It's bluesky, {all one word}."],
    ["double (letters)", "spoken English", "two identical letters together, when you spell", "R-U-{double S}-O", "doppia", "Bennett: B-E-{double N}-E-{double T}."],
    ["Just to check…", "fixed phrase", "used before repeating information to be sure", "{Just to check}: a private room for four…?", "Solo per conferma…", "{Just to check}, the meeting's at nine, right?"]
  ],

  practice: [
    { type: "mc", kind: "bestResponse", title: "On the phone", instr: "Choose the best option.", items: [
      ["You want to reserve a room.", ["I'd like to book a room, please.", "I want a room booking me.", "Can I reserve me a room?"], 0, "I'd like to book…"],
      ["You want to know if breakfast is in the price.", ["Is breakfast included?", "Is breakfast inside?", "Breakfast is free?"], 0, "Included."],
      ["The receptionist asks for your surname, Bianchi.", ["Bianchi. B-I-A-N-C-H-I.", "Bianchi, as in Italian.", "Bianchi, it's easy."], 0, "Spell it."],
      ["Before the end of the call, you want to confirm.", ["Just to check: two nights, from the 5th?", "Repeat everything.", "Are you sure?"], 0, "Just to check + details."],
      ["Your email is anna_b@web.it. How do you say the _ ?", ["underscore", "line", "low dash"], 0, "_ = underscore; . = dot; @ = at."]
    ] },
    { type: "match", title: "Questions and answers", instr: "Match the questions with the answers.", options: [
      ["A", "It's £18 per person per night."], ["B", "No, it's extra: £5."], ["C", "From two o'clock."], ["D", "Yes, up to 24 hours before."], ["E", "Yes, we've got a double room."]
    ], items: [
      ["Have you got any rooms for Saturday?", "E", "Availability."],
      ["How much is it?", "A", "Price."],
      ["Is breakfast included?", "B", "Included / extra."],
      ["What time is check-in?", "C", "A time."],
      ["Can we cancel for free?", "D", "Conditions."]
    ] },
    { type: "rewrite", title: "Polite requests", instr: "Rewrite each sentence starting with the words given.", items: [
      ["I want to book two beds. → I'd like…", ["I'd like to book two beds.", "I would like to book two beds."], "I'd like to + verb."],
      ["Breakfast is in the price? → Is…", ["Is breakfast included?", "Is breakfast included in the price?"], "Is + subject + included?"],
      ["Book two bikes for us for Sunday. → Could we…", ["Could we book two bikes for Sunday?"], "Could we + verb?"],
      ["We choose the double room. → We'll…", ["We'll take the double room.", "We will take the double room."], "We'll take…"]
    ] }
  ],

  roleplays: [
    { title: "Booking a place to stay",
      situation: "Student A is planning a short trip with friends and phones a hostel, a campsite or a B&B. Student B is the receptionist. Sit back to back: on the phone you can't see each other.",
      goal: "A makes a booking that fits the group's budget and needs; B gives clear information and takes the details correctly.",
      roles: [
        { name: "The traveller", brief: ["Decide where, when, how many people and your budget per person.", "Ask about types of room, prices, what's included, extras (bikes, parking, towels).", "Spell your name and give an email address.", "Check all the details at the end."], secret: "One person in your group arrives late on the first night, after 11 pm." },
        { name: "The receptionist", brief: ["Answer with the name of the place and your name.", "Invent prices for two types of room and two extras.", "Write down the guest's name and email: ask them to spell.", "Explain the cancellation rules and check-in time."], secret: "Reception closes at 10 pm. Late arrivals need a code for the door." }
      ],
      twist: "When A repeats the details at the end, B discovers they've written the wrong date. Correct it.",
      language: ["I'd like to book…", "Have you got any…?", "What's the difference in price?", "Is… included?", "Do you have…?", "That's R-U-double S-O.", "all one word", "Just to check…", "That's right.", "Enjoy your stay!"],
      variant: "Booking a table for a class dinner: 12 people, one vegan, one with a nut allergy, and a small budget." }
  ]
});
