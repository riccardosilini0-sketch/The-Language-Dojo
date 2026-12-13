/* Real-Life English · A2+ · Joining the gym */
RL.add({
  id: "a2p-gym", band: "A2+", level: 2, theme: "Sport and health", time: 55,
  title: "How much is it for students?",
  situation: "Davide is in Cardiff for a semester. He wants to get fit, so he goes to the reception of a sports centre near his university to ask about membership.",
  skills: ["ask for information about a service", "understand prices and conditions", "compare options and ask about the details", "make a decision and say why"],
  speakers: {
    Receptionist: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "works at the sports centre" },
    Davide: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "exchange student" }
  },
  lines: [
    ["Receptionist", "Hi there. {Can I help you?}"],
    ["Davide", "Hi. Yes, {I'm interested in} joining the gym. {Could you tell me} about the membership?"],
    ["Receptionist", "Sure. Are you a student?"],
    ["Davide", "Yes, I'm at the university until June."],
    ["Receptionist", "Great, so you can have the student membership. It's twenty-four pounds a month, and you can use the gym and the swimming pool."],
    ["Davide", "{What about} the classes? I'd like to try yoga."],
    ["Receptionist", "Classes are extra: four pounds each. Or there's the student plus membership at thirty-two pounds a month, with all the classes included."],
    ["Davide", "Hmm. How many yoga classes are there?"],
    ["Receptionist", "Three a week: Monday and Wednesday evening, and Saturday morning."],
    ["Davide", "So if I go twice a week, that's about eight classes a month… {It's cheaper with} the student plus."],
    ["Receptionist", "{Exactly.}"],
    ["Davide", "{Do I have to} sign a contract for a year?"],
    ["Receptionist", "No, it's month by month. You can cancel any time, but you have to tell us thirty days before."],
    ["Davide", "OK. And {what are the opening hours}?"],
    ["Receptionist", "Six in the morning to ten at night on weekdays, and eight till six at the weekend."],
    ["Davide", "Great. {Is there anything else I need to know?}"],
    ["Receptionist", "Yes, before you start you need to do an induction. Someone shows you how to use the machines safely. It takes about forty-five minutes and it's free."],
    ["Davide", "{Sounds good.} Can I book it now?"],
    ["Receptionist", "Of course. Tomorrow at five?"],
    ["Davide", "Perfect. {I'll go for} the student plus, then."],
    ["Receptionist", "Lovely. I just need your student card and a bank card."]
  ],

  listening: [
    { type: "gaps", free: true, title: "Membership information", instr: "Listen and complete the information. Write numbers or one word.", items: [
      ["Student membership: £", ["24", "twenty-four"], "a month (gym and pool)", "“It's twenty-four pounds a month.”", 4],
      ["Classes: £", ["4", "four"], "each", "“Classes are extra: four pounds each.”", 6],
      ["Student plus: £", ["32", "thirty-two"], "a month, all classes included", "“…thirty-two pounds a month.”", 6],
      ["Yoga: Monday and Wednesday evening, and", ["Saturday"], "morning", "“…and Saturday morning.”", 8],
      ["To cancel, tell the centre", ["30", "thirty"], "days before", "“…you have to tell us thirty days before.”", 12],
      ["Induction: about", ["45", "forty-five"], "minutes, free", "“It takes about forty-five minutes.”", 16]
    ] },
    { type: "mc", title: "Davide's decision", items: [
      ["Why does Davide choose the student plus membership?", ["It includes the swimming pool.", "He wants to go to yoga often, so it's cheaper.", "The receptionist insists."], 1, "Eight classes at £4 = £32 on top of £24; the student plus costs only £32 in total."],
      ["Does he have to stay for a year?", ["Yes, he has to sign a contract for a year.", "No, he can cancel, but with thirty days' notice.", "No, he can stop any day without telling them."], 1, "“It's month by month. You can cancel any time, but you have to tell us thirty days before.”"],
      ["What is the induction?", ["A free lesson on how to use the machines safely.", "A fitness test.", "A yoga class."], 0, "“Someone shows you how to use the machines safely.”"],
      ["When is his induction?", ["Today at five.", "Tomorrow at five.", "On Saturday morning."], 1, "“Tomorrow at five?” “Perfect.”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["Davide is staying in Cardiff until June.", true, "“I'm at the university until June.”"],
      ["The gym opens at six in the morning at the weekend.", false, "At the weekend it's eight till six. It opens at six only on weekdays."],
      ["Davide lives very close to the sports centre.", null, "We only know that the sports centre is near his university, not where he lives."],
      ["He needs two cards to join.", true, "“I just need your student card and a bank card.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", items: [
      ["Davide says “Could you tell me about the membership?” Why does he use could?", ["To be polite.", "Because it's in the past.", "To show he's not sure."], 0, "Could you…? is a polite request."],
      ["Davide asks “Is there anything else I need to know?” Why?", ["To check he hasn't missed important information.", "To end the conversation.", "To complain."], 0, "A useful question before you decide."],
      ["“I'll go for the student plus, then.” What is Davide doing?", ["Asking a question.", "Making his decision.", "Refusing."], 1, "Go for = choose."]
    ] }
  ],

  vocab: [
    ["get fit", "mettersi in forma", "Davide wants to get fit.", "I want to get fit before the summer."],
    ["membership", "abbonamento, iscrizione", "Being a member of a gym or a club.", "Gym membership is cheaper for students."],
    ["join", "iscriversi a, entrare in", "Join the gym = become a member.", "She joined the drama club last year."],
    ["a month / a week", "al mese / alla settimana", "£24 a month: the price for each month.", "I go swimming twice a week."],
    ["contract", "contratto", "A legal agreement.", "Read the contract before you sign it."],
    ["cancel", "disdire, annullare", "Stop the membership.", "You can cancel online."],
    ["opening hours", "orari di apertura", "When a place is open.", "The opening hours are on the door."],
    ["induction", "introduzione, sessione di orientamento", "A short session for new members or new workers.", "All new staff have a two-day induction."],
    ["safely", "in sicurezza", "Use the machines without hurting yourself.", "Drive safely!"]
  ],

  expressions: [
    { fn: "Asking for information", note: "Could you tell me…? and I'm interested in… are polite ways to start.", items: [
      ["I'm interested in joining the gym.", "interested in + -ing"],
      ["Could you tell me about the membership?", "polite request"],
      ["What are the opening hours?", ""],
      ["Is there anything else I need to know?", "checking you have all the information"]
    ] },
    { fn: "Asking about conditions", note: "Do I have to…? asks about obligations. Is… included? asks about the price.", items: [
      ["Do I have to sign a contract for a year?", "obligation"],
      ["Can I cancel any time?", "possibility"],
      ["Are the classes included?", "price"],
      ["Can I book it now?", "booking"]
    ] },
    { fn: "Comparing options", note: "Calculate aloud: it shows the other person how you're thinking.", items: [
      ["What about the classes?", "asking about another option"],
      ["So if I go twice a week, that's about eight classes a month.", "calculating"],
      ["It's cheaper with the student plus.", "comparing"]
    ] },
    { fn: "Deciding", note: "Go for and take both mean choose.", items: [
      ["Sounds good.", "positive reaction"],
      ["I'll go for the student plus, then.", "decision"],
      ["I'll think about it.", "not deciding now"]
    ] }
  ],

  natural: [
    ["Can I help you?", "spoken English", "the standard question at a reception or in a shop", "Hi there. {Can I help you?}", "Posso aiutarla?", "“{Can I help you}?” “No thanks, I'm just looking.”"],
    ["month by month", "fixed phrase", "you pay every month, without a long contract", "No, it's {month by month}.", "di mese in mese", "I rent my flat {month by month}."],
    ["any time", "collocation", "at any moment, whenever you want", "You can cancel {any time}.", "in qualsiasi momento", "Call me {any time}."],
    ["go for", "phrasal verb", "choose", "{I'll go for} the student plus, then.", "scegliere, optare per", "I think I'll {go for} the pasta."],
    ["eight till six", "spoken English", "from eight to six (till = until, informal)", "…and {eight till six} at the weekend.", "dalle otto alle sei", "The shop's open {nine till five}."],
    ["Sounds good.", "spoken English", "that's a good idea / that's fine", "{Sounds good.} Can I book it now?", "Perfetto. / Mi va bene.", "“Let's meet at seven.” “{Sounds good}.”"]
  ],

  practice: [
    { type: "mc", title: "At reception", instr: "Choose the correct option.", items: [
      ["I'm interested ___ joining the swimming club.", ["in", "on", "to"], 0, "Interested in + -ing."],
      ["___ I have to pay for the towels?", ["Do", "Am", "Must"], 0, "Do I have to…?"],
      ["Could you tell me ___ the classes start?", ["when", "when do", "when are"], 0, "Indirect question: when the classes start."],
      ["It's £30 ___ month.", ["a", "for", "in"], 0, "A month = each month."],
      ["I'll go ___ the cheaper option.", ["for", "to", "on"], 0, "Go for = choose."]
    ] },
    { type: "rewrite", title: "Polite questions", instr: "Make the questions more polite, starting with the words given.", items: [
      ["When do the classes start? → Could you tell me…", ["Could you tell me when the classes start?"], "Indirect question: no do/does, subject before verb."],
      ["How much is it? → Could you tell me…", ["Could you tell me how much it is?"], "how much it is (not how much is it)."],
      ["Is there a pool? → Do you know if…", ["Do you know if there is a pool?", "Do you know if there's a pool?"], "if + statement order."],
      ["I want to join the gym. → I'm interested in…", ["I'm interested in joining the gym.", "I am interested in joining the gym."], "Interested in + -ing."]
    ] },
    { type: "order", title: "Joining a club", instr: "Put the conversation in order.", items: [
      ["Customer", "Hi. I'm interested in joining the tennis club. Could you tell me about it?"],
      ["Receptionist", "Sure. It's £20 a month, and you can play every day."],
      ["Customer", "Do I have to bring my own racket?"],
      ["Receptionist", "No, you can borrow one here."],
      ["Customer", "Great. Is there anything else I need to know?"],
      ["Receptionist", "Just that you need to book the courts online."],
      ["Customer", "Sounds good. I'll join, then."]
    ], why: "Interest → information → question about conditions → answer → anything else? → last detail → decision." }
  ],

  roleplays: [
    { title: "Which option is best?",
      situation: "Student A wants to join something: a gym, a dance school, a music school or a language course. Student B works at reception and explains the options.",
      goal: "A asks enough questions to choose the best option for their budget and timetable; B explains clearly and honestly.",
      roles: [
        { name: "The customer", brief: ["Decide your budget, when you are free, and what you want to do.", "Ask about prices, what's included, times, contract and cancellation.", "Calculate aloud and compare the options.", "Make a decision, or say you'll think about it, and explain why."], secret: "You can only go in the evening after 7 pm because of your part-time job." },
        { name: "The receptionist", brief: ["Invent two or three options with different prices and conditions.", "Answer A's questions and explain any extra costs.", "Mention one important condition A hasn't asked about (induction, joining fee, minimum contract)."], secret: "There's a special offer this week: no joining fee if A signs up today." }
      ],
      twist: "The receptionist realises that the timetable has just changed: the evening classes now start at 6.30.",
      language: ["I'm interested in…", "Could you tell me…?", "Do I have to…?", "Is… included?", "What about…?", "So if I…, that's…", "It's cheaper with…", "Is there anything else I need to know?", "I'll go for…", "I'll think about it."],
      variant: "Choosing a phone contract in a shop: data, minutes, length of the contract, price of the phone." }
  ]
});
