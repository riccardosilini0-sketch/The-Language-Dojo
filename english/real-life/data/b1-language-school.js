/* Real-Life English · B1 · A phone call with misunderstandings */
RL.add({
  id: "b1-language-school", band: "B1", level: 3, theme: "Study abroad", time: 60,
  title: "Sorry, did you say fifteen or fifty?",
  situation: "Sofia wants to do a two-week English course in Brighton in July. She phones the language school to ask about courses and accommodation. The line isn't very good.",
  skills: ["make an enquiry on the phone", "deal with misunderstandings and a bad line", "check numbers, dates and spellings", "ask the other person to confirm in writing"],
  speakers: {
    Adviser: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "course adviser at the school" },
    Sofia: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "future student" }
  },
  lines: [
    ["Adviser", "Good morning, Sea View English, Daniel speaking."],
    ["Sofia", "Hello. {I'm calling to ask about} your summer courses. I'm interested in a two-week course in July."],
    ["Adviser", "Great. Is that general English or exam preparation?"],
    ["Sofia", "Exam preparation. I'm taking the B2 First exam in December."],
    ["Adviser", "OK. Our exam course has fifteen hours a week, in the mornings."],
    ["Sofia", "{Sorry, did you say} fifteen or fifty?"],
    ["Adviser", "Fifteen. One-five. Plus activities in the afternoon."],
    ["Sofia", "Right, that makes more sense! And when does it start?"],
    ["Adviser", "The July courses start on Mondays. You could start on the sixth or the twentieth."],
    ["Sofia", "Sorry, {you're breaking up a bit}. The sixth or the…?"],
    ["Adviser", "The twentieth. Two-zero. {Can you hear me better now?}"],
    ["Sofia", "Yes, much better, thanks. The sixth is better for me. And {what about} accommodation?"],
    ["Adviser", "Most students stay with a host family. It's a single room, with breakfast and dinner."],
    ["Sofia", "How far is it from the school, usually?"],
    ["Adviser", "Between twenty and forty minutes by bus. The bus pass is included."],
    ["Sofia", "OK. And how much is it altogether, the course and the family?"],
    ["Adviser", "For two weeks, it's one thousand three hundred and forty pounds."],
    ["Sofia", "{Let me just write that down.} One thousand three hundred and forty… {Does that include} the exam fee?"],
    ["Adviser", "No, {I'm afraid not}. The exam is booked separately, in your country."],
    ["Sofia", "I see. {Could you send me all this by email}, please? {Just so I've got it in writing.}"],
    ["Adviser", "Of course. What's your email address?"],
    ["Sofia", "It's sofia dot marino at… sorry, {that's M for Mike}, A-R-I-N-O, at mail dot it."],
    ["Adviser", "So that's sofia dot marino at mail dot I-T?"],
    ["Sofia", "{That's it.}"],
    ["Adviser", "Perfect. You'll get it this afternoon, with the booking form."],
    ["Sofia", "Brilliant. {Thanks for your patience}, Daniel."]
  ],

  listening: [
    { type: "gaps", free: true, title: "Sofia's notes", instr: "Listen and complete Sofia's notes.", items: [
      ["Course: exam preparation,", ["15", "fifteen"], "hours a week", "Fifteen, “one-five”.", 6],
      ["Start date: Monday", ["6", "6th", "sixth", "the sixth", "6 July"], "July", "“The sixth is better for me.”", 11],
      ["Accommodation: host family, single room, breakfast and", ["dinner"], "", "“…with breakfast and dinner.”", 12],
      ["Journey to school: 20 to", ["40", "forty"], "minutes by bus", "“Between twenty and forty minutes by bus.”", 14],
      ["Total price: £", ["1,340", "1340", "1.340"], "", "“one thousand three hundred and forty pounds”", 16],
      ["Not included: the exam", ["fee"], "", "“Does that include the exam fee?” “No.”", 17]
    ] },
    { type: "mc", title: "Understanding the call", items: [
      ["Why does Sofia want an exam course?", ["She has to pass a university entrance test.", "She's taking the B2 First exam in December.", "Her school requires it."], 1, "“I'm taking the B2 First exam in December.”"],
      ["Why does Sofia say “that makes more sense”?", ["Fifty hours a week would be too many.", "She prefers the afternoon.", "She understood the price."], 0, "Fifty hours of lessons a week would be impossible: fifteen is realistic."],
      ["What is the problem in the middle of the call?", ["The adviser speaks too fast.", "The line is bad.", "Sofia doesn't know the dates."], 1, "“Sorry, you're breaking up a bit.”"],
      ["Why does Sofia ask for an email?", ["To have the information in writing.", "Because she didn't understand anything.", "To complain."], 0, "“Just so I've got it in writing.”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["The afternoon activities are part of the course.", true, "“Plus activities in the afternoon.”"],
      ["Host families give students lunch.", false, "Breakfast and dinner."],
      ["Sofia has to pay for the bus separately.", false, "“The bus pass is included.”"],
      ["Sofia has studied at this school before.", null, "Not mentioned."],
      ["The booking form will arrive with the email.", true, "“…with the booking form.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Phone strategies", instr: "Why does the speaker say this?", items: [
      ["The adviser says “Fifteen. One-five.”", ["To avoid confusion between fifteen and fifty.", "To give a phone number.", "To correct Sofia's grammar."], 0, "Saying the digits separately removes the ambiguity."],
      ["Sofia says “Let me just write that down.”", ["To gain time and make sure she notes the price correctly.", "To end the call.", "To ask the adviser to write."], 0, "Writing and repeating numbers avoids mistakes."],
      ["Sofia says “M for Mike”.", ["Her father is called Mike.", "She uses a word to make the letter clear.", "She wants to speak to Mike."], 1, "On the phone, M and N can sound the same: a word makes the letter clear."],
      ["“Thanks for your patience.” Why does Sofia say this?", ["Because the call needed a lot of repeating and checking.", "Because the adviser was angry.", "Because she's going to call again."], 0, "A polite thanks after a long or difficult call."]
    ] }
  ],

  vocab: [
    ["enquiry", "richiesta di informazioni", "Sofia's call is an enquiry about courses.", "We received hundreds of enquiries after the advert."],
    ["exam preparation", "preparazione agli esami", "A course that prepares students for a specific exam.", "The school offers IELTS exam preparation."],
    ["the line", "la linea (telefonica)", "A bad line: you can't hear well.", "Sorry, the line's terrible, I'll call you back."],
    ["break up", "andare e venire, disturbare (la voce)", "You're breaking up: your voice is cutting in and out.", "You're breaking up, I can't hear you."],
    ["accommodation", "alloggio", "Where you stay. In British English it's uncountable.", "The price includes accommodation and meals."],
    ["bus pass", "abbonamento dell'autobus", "A card that lets you use the buses for a period.", "A weekly bus pass costs £18."],
    ["altogether", "in tutto, complessivamente", "The total price.", "That's £25 altogether."],
    ["fee", "tariffa, quota", "Money you pay for a service: the exam fee.", "The registration fee is £50."],
    ["booking form", "modulo di prenotazione", "The document you fill in to book.", "Please return the booking form by Friday."]
  ],

  expressions: [
    { fn: "Making an enquiry", note: "Introduce the reason for your call immediately.", items: [
      ["I'm calling to ask about your summer courses.", "reason for the call"],
      ["I'm interested in a two-week course in July.", "what you want"],
      ["What about accommodation?", "moving to a new topic"],
      ["Does that include the exam fee?", "checking the price"]
    ] },
    { fn: "Dealing with misunderstandings", note: "Numbers like fifteen/fifty and thirteen/thirty are easy to confuse: check them every time.", items: [
      ["Sorry, did you say fifteen or fifty?", "checking a number"],
      ["Fifteen. One-five.", "clarifying with digits"],
      ["Sorry, you're breaking up a bit.", "a bad line"],
      ["Can you hear me better now?", "checking the line"],
      ["That makes more sense!", "now I understand"]
    ] },
    { fn: "Spelling and noting details", note: "Use a word for difficult letters (M for Mike, B for Bravo) and repeat email addresses.", items: [
      ["That's M for Mike, A-R-I-N-O.", "spelling with words"],
      ["Let me just write that down.", "gaining time"],
      ["So that's sofia dot marino at mail dot I-T?", "checking"],
      ["That's it.", "confirming"]
    ] },
    { fn: "Getting it in writing and closing", note: "For anything important (prices, dates), ask for written confirmation.", items: [
      ["Could you send me all this by email, please?", ""],
      ["Just so I've got it in writing.", "giving the reason"],
      ["Thanks for your patience.", "after a difficult call"]
    ] }
  ],

  natural: [
    ["You're breaking up.", "spoken English", "your voice is cutting in and out (bad phone line)", "Sorry, {you're breaking up a bit}.", "Ti sento a tratti.", "{You're breaking up}, I'll call you back in a minute."],
    ["That makes more sense.", "spoken English", "now it's logical / now I understand", "Right, {that makes more sense}!", "Così ha più senso.", "Oh, it's in Oxford Street, not Oxford! {That makes more sense}."],
    ["M for Mike", "spoken English", "spelling with words to make letters clear", "It's sofia dot marino… {M for Mike}, A-R-I-N-O.", "M come Milano", "That's B {for Bravo}, not P {for Papa}."],
    ["in writing", "collocation", "written down (an email, a letter, a contract)", "Just so I've got it {in writing}.", "per iscritto", "Can you confirm the price {in writing}?"],
    ["I'm afraid not.", "spoken English", "no (polite)", "“Does that include the exam fee?” “No, {I'm afraid not}.”", "Purtroppo no.", "“Is there a later train?” “{I'm afraid not}.”"],
    ["Thanks for your patience.", "fixed phrase", "thank you for waiting or for being understanding", "{Thanks for your patience}, Daniel.", "Grazie per la pazienza.", "The website is back online. {Thanks for your patience}."]
  ],

  practice: [
    { type: "mc", title: "Numbers on the phone", instr: "You hear the number. How do you check it?", items: [
      ["You hear: “It costs thirty pounds.” You're not sure.", ["Sorry, did you say thirteen or thirty?", "Repeat.", "Is it thirty or what?"], 0, "Offer both options."],
      ["Someone gives you a phone number too fast.", ["Could you say that again, a bit more slowly?", "Slower!", "What number?"], 0, "Polite and clear."],
      ["You want to say 2020 as a year.", ["twenty twenty", "two thousand twenty-zero", "two-zero-two-zero"], 0, "Years: twenty twenty."],
      ["How do you say 0 in a British phone number?", ["oh", "nothing", "none"], 0, "Usually oh; zero is also possible."],
      ["You want to say 1,340 (a price in pounds).", ["one thousand three hundred and forty", "one thousand three hundred forty", "thirteen forty pounds"], 0, "British English uses and before the tens."]
    ] },
    { type: "rewrite", title: "On the phone", instr: "Write what you say in each situation, using the words in brackets.", items: [
      ["You can't hear the other person well. (breaking up)", ["Sorry, you're breaking up.", "You're breaking up.", "Sorry, you're breaking up a bit."], "You're breaking up."],
      ["You want to note down the price. (write)", ["Let me just write that down.", "Let me write that down."], "Let me (just) write that down."],
      ["You want the information by email. (could / send)", ["Could you send me the information by email?", "Could you send it to me by email?", "Could you send me this by email?", "Could you send me all this by email?", "Could you send me the information by email, please?"], "Could you send me… by email?"],
      ["Now you understand: it's 15 hours, not 50. (sense)", ["That makes more sense.", "Right, that makes more sense!", "That makes more sense!"], "That makes more sense."]
    ] },
    { type: "order", title: "A dentist's appointment", instr: "Put the phone call in order.", items: [
      ["Receptionist", "Good morning, Smile Dental, Kate speaking."],
      ["Caller", "Hi, I'm calling to book a check-up. Have you got anything on Thursday?"],
      ["Receptionist", "We've got two fifteen or four fifty."],
      ["Caller", "Sorry, did you say four fifteen or four fifty?"],
      ["Receptionist", "Four fifty. Ten to five."],
      ["Caller", "Perfect, I'll take that one."]
    ], why: "Greeting → request → options → checking → clarifying → decision." }
  ],

  roleplays: [
    { title: "A bad line",
      situation: "Student A phones to ask about a summer course, a camp or a sports holiday abroad. Student B works there. Sit back to back. B's line is bad: from time to time B must say only part of a sentence.",
      goal: "A gets precise information (dates, hours, prices, accommodation) and checks every number; B gives clear information despite the bad line.",
      roles: [
        { name: "The caller", brief: ["Explain what you're looking for and when.", "Ask about: hours, start dates, accommodation, what's included, total price.", "Check every number (fifteen or fifty?) and spell your surname and email with words (M for Mike).", "Ask for the information in writing."], secret: "You have a maximum budget of €1,200, including the flight." },
        { name: "The school or camp", brief: ["Invent the details: two possible start dates, hours, two types of accommodation, prices.", "Use numbers that are easy to confuse: 13/30, 14/40, 15/50.", "Two or three times, 'break up': say only half a sentence and wait for A to react."] }
      ],
      twist: "B suddenly remembers that the first start date is already full.",
      language: ["I'm calling to ask about…", "I'm interested in…", "Sorry, did you say… or…?", "You're breaking up.", "Can you hear me better now?", "Let me just write that down.", "That's M for Mike…", "Does that include…?", "Could you send me all this by email?", "Thanks for your patience."],
      variant: "A calls a friend's parent to arrange a sleepover: address, time, food allergies, pick-up time. The line keeps breaking up." }
  ]
});
