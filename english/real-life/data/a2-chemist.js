/* Real-Life English · A2 · At the chemist's */
RL.add({
  id: "a2-chemist", band: "A2", level: 2, theme: "Health", time: 50,
  title: "I don't feel very well",
  situation: "Marco, seventeen, is on a language course in Brighton. He woke up with a sore throat and a headache. Before school he goes into a chemist's and talks to the pharmacist.",
  skills: ["say how you feel and describe symptoms", "answer questions about your health", "understand instructions for medicine", "ask what to do if you don't get better"],
  speakers: {
    Pharmacist: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "works at the chemist's" },
    Marco: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "student on a language course" }
  },
  lines: [
    ["Pharmacist", "Good morning. {What can I do for you?}"],
    ["Marco", "Hi. {I don't feel very well.} {I've got a sore throat} and a headache."],
    ["Pharmacist", "Oh dear. {How long have you had them?}"],
    ["Marco", "Since this morning. When I woke up, it hurt to swallow."],
    ["Pharmacist", "Have you got a temperature?"],
    ["Marco", "{I don't think so.} I feel a bit hot, but I haven't checked."],
    ["Pharmacist", "OK. Any other symptoms? A cough, a runny nose?"],
    ["Marco", "{A bit of} a runny nose, yes. No cough."],
    ["Pharmacist", "{It sounds like} a cold. How old are you?"],
    ["Marco", "Seventeen."],
    ["Pharmacist", "And {are you allergic to anything}?"],
    ["Marco", "No, nothing."],
    ["Pharmacist", "Are you taking any other medicine at the moment?"],
    ["Marco", "No."],
    ["Pharmacist", "Right. You can take these paracetamol tablets for the headache. Take one or two tablets every four to six hours, but {no more than} eight tablets in twenty-four hours."],
    ["Marco", "Sorry, {could you say that again}? One or two…?"],
    ["Pharmacist", "One or two tablets, every four to six hours. Not more than eight in a day. It's written on the box, too."],
    ["Marco", "OK, thanks. And for my throat?"],
    ["Pharmacist", "These throat lozenges are good. Suck one slowly every two or three hours. And drink lots of water."],
    ["Marco", "Great. {What should I do if} I don't feel better?"],
    ["Pharmacist", "If you still feel ill in a week, or if you get a high temperature, {see a doctor}."],
    ["Marco", "OK. How much is that?"],
    ["Pharmacist", "That's four pounds twenty altogether. {I hope you feel better soon.}"],
    ["Marco", "Thank you very much."]
  ],

  listening: [
    { type: "mc", title: "First listening: Marco's problem", items: [
      ["What are Marco's main problems?", ["A sore throat and a headache.", "A cough and a temperature.", "A stomach ache."], 0, "“I've got a sore throat and a headache.”"],
      ["When did the problems start?", ["Yesterday evening.", "This morning.", "Three days ago."], 1, "“Since this morning.”"],
      ["What does the pharmacist think it is?", ["Flu.", "An allergy.", "A cold."], 2, "“It sounds like a cold.”"],
      ["What does Marco buy?", ["Tablets and lozenges.", "Only tablets.", "Cough medicine."], 0, "Paracetamol tablets for the headache and lozenges for the throat."],
      ["When should he see a doctor?", ["Today.", "If he isn't better in a week or has a high temperature.", "Never."], 1, "“If you still feel ill in a week, or if you get a high temperature, see a doctor.”"]
    ] },
    { type: "gaps", free: true, title: "The instructions", instr: "Listen and complete the instructions. Write a number or one word in each gap.", items: [
      ["Paracetamol: take one or", ["two", "2"], "tablets", "“Take one or two tablets…”", 14],
      ["… every four to", ["six", "6"], "hours", "“…every four to six hours.”", 14],
      ["Maximum:", ["eight", "8"], "tablets in 24 hours", "“…no more than eight tablets in twenty-four hours.”", 14],
      ["Lozenges: one every two or", ["three", "3"], "hours", "“Suck one slowly every two or three hours.”", 18],
      ["Drink lots of", ["water"], "", "“And drink lots of water.”", 18],
      ["Total price: £", ["4.20", "4,20", "4.2"], "", "“That's four pounds twenty altogether.”", 22]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["Marco has measured his temperature.", false, "“I haven't checked.”"],
      ["He has got a cough.", false, "“No cough.”"],
      ["He is allergic to some medicines.", false, "“Are you allergic to anything?” “No, nothing.”"],
      ["The instructions are also on the box.", true, "“It's written on the box, too.”"],
      ["Marco is going to stay at home today.", null, "The situation says he goes to the chemist's before school; nobody says whether he will stay at home."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", items: [
      ["The pharmacist asks “How old are you?” and “Are you taking any other medicine?” Why?", ["She's curious.", "She needs to know which medicine is safe for him.", "She wants to fill in a form for the school."], 1, "Age, allergies and other medicines decide which medicine and dose are right."],
      ["Marco says “Sorry, could you say that again?” Why?", ["He wants to be sure about the dose.", "He didn't hear the price.", "He doesn't agree."], 0, "With medicine, it's important to check the instructions."],
      ["“I hope you feel better soon.” What is the pharmacist doing?", ["Giving an instruction.", "Wishing him well.", "Asking a question."], 1, "A kind, standard wish to someone who is ill."]
    ] }
  ],

  vocab: [
    ["chemist's", "farmacia", "In British English the shop is the chemist's (or pharmacy); the person is the pharmacist.", "Is there a chemist's near the station?"],
    ["sore throat", "mal di gola", "Marco's throat hurts.", "I've got a sore throat from shouting at the match."],
    ["headache", "mal di testa", "-ache: pain (headache, toothache, stomach ache).", "Turn the music down, I've got a headache."],
    ["swallow", "deglutire, inghiottire", "It hurts when he swallows.", "Swallow the tablet with water."],
    ["temperature", "febbre (temperatura)", "Have you got a temperature? = have you got a fever?", "She stayed in bed because she had a high temperature."],
    ["runny nose", "naso che cola", "A typical symptom of a cold.", "Have you got a tissue? I've got a runny nose."],
    ["tablet", "compressa, pastiglia", "Take one or two tablets.", "Take the tablets after meals."],
    ["lozenge", "pastiglia per la gola", "A sweet with medicine that you suck slowly.", "These lozenges taste of honey and lemon."]
  ],

  expressions: [
    { fn: "Saying how you feel", note: "I've got + symptom is the most common structure in British English.", items: [
      ["I don't feel very well.", "general"],
      ["I've got a sore throat and a headache.", "symptoms"],
      ["It hurts to swallow.", "describing pain"],
      ["I feel a bit hot.", "a feeling"],
      ["A bit of a runny nose, yes.", "a mild symptom"]
    ] },
    { fn: "What the pharmacist or doctor asks", note: "Expect these questions, and answer them precisely.", items: [
      ["What can I do for you?", "opening"],
      ["How long have you had them?", "since when?"],
      ["Have you got a temperature?", "fever"],
      ["Are you allergic to anything?", "allergies"],
      ["Are you taking any other medicine at the moment?", "other medicines"]
    ] },
    { fn: "Understanding and checking instructions", note: "Always check doses: ask the person to repeat, and read the box.", items: [
      ["Take one or two tablets every four to six hours.", "the dose"],
      ["No more than eight tablets in twenty-four hours.", "the limit"],
      ["Sorry, could you say that again?", "checking"],
      ["What should I do if I don't feel better?", "asking for advice"],
      ["If you still feel ill in a week, see a doctor.", "advice for later"]
    ] },
    { fn: "Wishing someone well", note: "Common, kind closing phrases.", items: [
      ["I hope you feel better soon.", "formal and friendly"],
      ["Get well soon!", "informal, often written"]
    ] }
  ],

  natural: [
    ["What can I do for you?", "spoken English", "How can I help you? (in shops and offices)", "Good morning. {What can I do for you?}", "Desidera? / Come posso aiutarla?", "“{What can I do for you?}” “I'd like to buy a stamp.”"],
    ["Oh dear.", "spoken English", "a reaction to small bad news, showing sympathy", "“I've got a sore throat.” “{Oh dear.}”", "Oh, mi dispiace. / Poverino.", "“I've lost my keys again!” “{Oh dear}.”"],
    ["It sounds like…", "fixed phrase", "from what you say, it seems to be…", "{It sounds like} a cold.", "Sembra…", "{It sounds like} a great party!"],
    ["a bit of", "spoken English", "a little; makes something sound less serious", "{A bit of} a runny nose, yes.", "un po' di", "I've got {a bit of} a cold."],
    ["no more than", "fixed phrase", "a maximum of", "{No more than} eight tablets in twenty-four hours.", "non più di", "Speak for {no more than} two minutes."],
    ["see a doctor", "collocation", "go to a doctor and ask for help", "If you still feel ill in a week, {see a doctor}.", "andare dal medico", "You should {see a doctor} about that pain."]
  ],

  practice: [
    { type: "mc", kind: "naturalEnglish", title: "Talking about health", instr: "Choose the correct option.", items: [
      ["My head hurts. I've got a ___.", ["headache", "head pain", "sick head"], 0, "Headache."],
      ["I ___ a temperature.", ["have got", "am", "make"], 0, "Have (got) a temperature."],
      ["I don't feel very ___.", ["good", "well", "fine health"], 1, "Feel well (healthy); feel good = feel happy, positive."],
      ["How long ___ had this cough?", ["do you", "have you", "are you"], 1, "Present perfect with how long: How long have you had…?"],
      ["Take the tablets ___ four hours.", ["every", "each of", "all"], 0, "Every + period of time."]
    ] },
    { type: "match", title: "Problems and advice", instr: "Match each problem with the best advice.", options: [
      ["A", "Put some ice on it and rest."], ["B", "Drink lots of water and try these lozenges."], ["C", "Go to bed early and turn off your phone."], ["D", "Don't eat anything heavy today."], ["E", "See a doctor today."]
    ], items: [
      ["“I've got a sore throat.”", "B", "Lozenges are for the throat."],
      ["“I hurt my ankle playing football.”", "A", "Ice and rest for a small injury."],
      ["“I've got a stomach ache.”", "D", "Light food."],
      ["“I can't sleep at night.”", "C", "Sleep advice."],
      ["“I've had a high temperature for four days.”", "E", "A long, high fever needs a doctor."]
    ] },
    { type: "gaps", kind: "gapDialogue", title: "At the doctor's reception", instr: "Complete the conversation with one word in each gap.", items: [
      ["Receptionist: Good morning. What can I", ["do"], "for you?", "What can I do for you?"],
      ["Patient: I don't feel very", ["well"], ". I'd like to see a doctor.", "Feel well."],
      ["Receptionist: What's the", ["problem", "matter"], "?", "What's the problem / matter?"],
      ["Patient: I've", ["got", "had"], "a bad cough and a temperature.", "I've got a cough."],
      ["Receptionist: How long have you", ["had"], "it?", "How long have you had it?"],
      ["Receptionist: OK, the doctor can see you at eleven. I hope you feel better", ["soon"], ".", "I hope you feel better soon."]
    ] }
  ],

  roleplays: [
    { title: "At the chemist's",
      situation: "Student A is abroad and doesn't feel well. Student B is the pharmacist. Choose a problem: a cold, a stomach ache, an insect bite, or sunburn.",
      goal: "A explains the problem and leaves with the right product and clear instructions; B asks the right questions before giving anything.",
      roles: [
        { name: "The customer", brief: ["Describe your symptoms: what, since when, how bad.", "Answer B's questions.", "Ask B to repeat the instructions, and ask what to do if you don't get better."], secret: "You're allergic to aspirin. Say it only if B asks about allergies." },
        { name: "The pharmacist", brief: ["Ask: since when, other symptoms, temperature, age, allergies, other medicines.", "Suggest a product and give clear instructions (how many, how often, maximum).", "Say when A should see a doctor."] }
      ],
      twist: "B realises that the product chosen isn't suitable for A (because of A's age or an allergy) and must suggest something else.",
      language: ["I don't feel very well.", "I've got a…", "It hurts when I…", "How long have you had…?", "Are you allergic to anything?", "Take… every… hours.", "No more than…", "Could you say that again?", "What should I do if…?", "I hope you feel better soon."],
      variant: "On the phone: A calls the reception of a doctor's surgery to book an appointment and explains the problem." }
  ]
});
