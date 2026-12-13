/* Real-Life English · B1+ · Escalating a complaint */
RL.add({
  id: "b1p-complaint", band: "B1+", level: 3, theme: "Consumer rights", time: 65,
  title: "It still doesn't work",
  situation: "Kemal bought a laptop online four months ago. The screen started flickering, and the shop repaired it. Three weeks later the same problem is back. He phones customer service, and this time he doesn't want another repair.",
  skills: ["make a complaint clearly and calmly", "insist on what you want and give reasons", "ask to speak to someone with more authority", "get a reference number and a written confirmation"],
  speakers: {
    Agent: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "customer service" },
    Kemal: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "customer" },
    Supervisor: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "customer service supervisor" }
  },
  lines: [
    ["Agent", "Thank you for calling TechHub. My name's Lewis. How can I help?"],
    ["Kemal", "Hi, Lewis. {I'd like to make a complaint} about a laptop I bought from you. {This is the second time} I've had the same problem."],
    ["Agent", "I'm sorry to hear that. Could I have your order number?"],
    ["Kemal", "Yes, it's T-H four-four-nine-one-seven. The screen keeps flickering. It was repaired last month, and now it's doing it again."],
    ["Agent", "OK, I can see the repair here. {What I can do} is send you a box, and we'll repair it again, free of charge."],
    ["Kemal", "{I appreciate that, but} I don't want another repair. It's already been away for two weeks. I need it for my studies, and {I can't keep going round in circles}."],
    ["Agent", "I understand. Unfortunately, the procedure is to try a second repair first."],
    ["Kemal", "{With respect}, I've checked my rights. If a repair doesn't fix the problem, {I'm entitled to} a refund or a replacement. {I'd like a full refund}, please."],
    ["Agent", "I'm afraid I'm not able to authorise refunds myself."],
    ["Kemal", "{I understand it's not your fault}, Lewis. {In that case}, {could I speak to someone who can}?"],
    ["Agent", "Of course. Please hold, and I'll put you through to my supervisor."],
    ["Supervisor", "Hello, Mr Aydin, this is Grace, the customer service supervisor. Lewis has explained the situation. I'm sorry for all the trouble."],
    ["Kemal", "Thank you. {To be honest}, I've been patient, but {this is the last straw}. I've paid nine hundred pounds for a laptop I can't rely on."],
    ["Supervisor", "{That's completely understandable.} {You're right}: as the repair failed, you can choose a refund or a new laptop of the same model. Which would you prefer?"],
    ["Kemal", "A refund, please. {I'd rather not risk} the same model again."],
    ["Supervisor", "{That's fine.} We'll send you a prepaid label to return it, and the refund will be processed once we receive it."],
    ["Kemal", "How long will that take?"],
    ["Supervisor", "Normally five to seven working days after it arrives at our warehouse."],
    ["Kemal", "OK. {Could I have a reference number}, please? {And would you mind} confirming all this by email?"],
    ["Supervisor", "Certainly. Your reference is C-R-two-zero-eight-five. You'll get an email within the hour."],
    ["Kemal", "Thank you, Grace. {I really appreciate your help}. And thanks to Lewis, too."],
    ["Supervisor", "You're welcome. Again, {apologies for the inconvenience}."]
  ],

  listening: [
    { type: "mc", title: "First listening", items: [
      ["What is wrong with Kemal's laptop?", ["The battery doesn't charge.", "The screen keeps flickering.", "The keyboard is broken."], 1, "“The screen keeps flickering.”"],
      ["What does Lewis offer first?", ["A refund.", "A second free repair.", "A discount."], 1, "“…we'll repair it again, free of charge.”"],
      ["Why can't Lewis give a refund?", ["The law doesn't allow it.", "He isn't authorised to.", "Kemal bought it too long ago."], 1, "“I'm not able to authorise refunds myself.”"],
      ["What does Kemal choose in the end?", ["A new laptop of the same model.", "A refund.", "Another repair."], 1, "“A refund, please.”"],
      ["How will Kemal get confirmation?", ["By letter.", "By email within the hour.", "He won't get any."], 1, "“You'll get an email within the hour.”"]
    ] },
    { type: "gaps", free: true, title: "The case notes", instr: "Complete the supervisor's notes.", items: [
      ["Order number: TH", ["44917"], "", "“T-H four-four-nine-one-seven.”", 3],
      ["The laptop was away for", ["2", "two"], "weeks for the first repair", "“It's already been away for two weeks.”", 5],
      ["Price paid: £", ["900", "nine hundred"], "", "“I've paid nine hundred pounds.”", 12],
      ["Refund time:", ["5", "five"], "to 7 working days after it arrives", "“Normally five to seven working days…”", 17],
      ["Reference: CR", ["2085"], "", "“C-R-two-zero-eight-five.”", 19]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["Kemal is rude to Lewis.", false, "He says “I understand it's not your fault, Lewis” and thanks him at the end."],
      ["Kemal has read about his consumer rights.", true, "“I've checked my rights.”"],
      ["Grace agrees that Kemal has the right to a refund.", true, "“You're right: as the repair failed, you can choose a refund or a new laptop.”"],
      ["Kemal has to pay to send the laptop back.", false, "“We'll send you a prepaid label.”"],
      ["Kemal is going to buy a laptop from a different brand.", null, "He doesn't want the same model again, but he doesn't say what he will buy."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Complaint strategies", instr: "Why does Kemal say it?", items: [
      ["“I appreciate that, but I don't want another repair.”", ["He thanks Lewis, then clearly refuses the offer.", "He accepts the repair.", "He's being sarcastic."], 0, "Acknowledge the offer, then refuse with reasons."],
      ["“I understand it's not your fault, Lewis.”", ["He separates the person from the problem to keep the conversation calm.", "He's blaming the supervisor.", "He's apologising."], 0, "Staff who feel respected are more willing to help."],
      ["“Could I speak to someone who can?”", ["He's escalating the complaint politely.", "He wants to end the call.", "He's threatening Lewis."], 0, "Asking for someone with authority, without aggression."],
      ["“Could I have a reference number?”", ["To be able to prove the agreement later.", "To pay.", "To call Lewis again."], 0, "A reference number and an email are evidence."]
    ] }
  ],

  vocab: [
    ["flicker", "sfarfallare, tremolare", "The screen keeps flickering: the image goes on and off.", "The lights flickered during the storm."],
    ["free of charge", "gratuitamente", "Without paying.", "Delivery is free of charge for orders over £50."],
    ["procedure", "procedura", "The official way of doing something.", "The procedure is to fill in a form first."],
    ["be entitled to", "avere diritto a", "Have the right to something.", "You're entitled to 28 days' holiday a year."],
    ["refund / replacement", "rimborso / sostituzione", "Money back / a new product of the same kind.", "They offered me a replacement, but I wanted a refund."],
    ["authorise", "autorizzare", "Give official permission.", "Only the manager can authorise discounts."],
    ["put someone through", "passare (al telefono)", "Connect a caller to another person.", "Please hold, I'll put you through."],
    ["rely on", "contare su, fare affidamento su", "Trust something or someone to work.", "I can't rely on this old car any more."],
    ["warehouse", "magazzino", "A large building where goods are stored.", "The order left our warehouse this morning."]
  ],

  expressions: [
    { fn: "Making a complaint", note: "State the problem, the history and what you want, calmly and precisely.", items: [
      ["I'd like to make a complaint about a laptop I bought from you.", "opening"],
      ["This is the second time I've had the same problem.", "the history"],
      ["The screen keeps flickering.", "keep + -ing: a repeated problem"],
      ["I'd like a full refund, please.", "what you want"]
    ] },
    { fn: "Insisting politely", note: "Thank the person, then repeat your position with a reason. Avoid insults: they make staff less willing to help.", items: [
      ["I appreciate that, but…", "acknowledging, then refusing"],
      ["With respect, I've checked my rights.", "formal disagreement"],
      ["I'm entitled to a refund or a replacement.", "referring to your rights"],
      ["I can't keep going round in circles.", "showing your frustration calmly"],
      ["This is the last straw.", "the limit has been reached"]
    ] },
    { fn: "Escalating", note: "Separate the person from the problem, then ask for someone with authority.", items: [
      ["I understand it's not your fault.", "keeping the tone positive"],
      ["In that case, could I speak to someone who can?", "asking for a supervisor"],
      ["Please hold, and I'll put you through.", "the agent's answer"]
    ] },
    { fn: "Getting it confirmed", note: "Always end a complaint call with a reference number and written confirmation.", items: [
      ["Could I have a reference number, please?", ""],
      ["Would you mind confirming all this by email?", "Would you mind + -ing"],
      ["How long will that take?", ""],
      ["I really appreciate your help.", "closing positively"]
    ] },
    { fn: "What customer service says", note: "Recognise these formulas: they often come before a no or a solution.", items: [
      ["What I can do is…", "an offer, often a limited one"],
      ["I'm afraid I'm not able to…", "a polite no"],
      ["That's completely understandable.", "empathy"],
      ["Apologies for the inconvenience.", "formal apology"]
    ] }
  ],

  natural: [
    ["go round in circles", "idiom", "keep doing the same thing without making progress", "I can't keep {going round in circles}.", "girare a vuoto", "We've been discussing this for an hour and we're {going round in circles}."],
    ["the last straw", "idiom", "the final problem that makes a situation impossible to accept", "{This is the last straw.}", "la goccia che fa traboccare il vaso", "When he was late again, it was {the last straw}."],
    ["What I can do is…", "spoken English", "introduces what someone is able to offer (often less than you asked)", "{What I can do} is send you a box.", "Quello che posso fare è…", "I can't give you a discount. {What I can do is} offer free delivery."],
    ["be entitled to", "collocation", "have the legal or official right to", "{I'm entitled to} a refund or a replacement.", "avere diritto a", "Students {are entitled to} a discount."],
    ["put someone through", "phrasal verb", "connect someone on the phone", "I'll {put you through} to my supervisor.", "passare qualcuno (al telefono)", "Could you {put me through} to the sales department?"],
    ["Would you mind + -ing?", "fixed phrase", "a very polite request", "{Would you mind} confirming all this by email?", "Le dispiacerebbe…?", "{Would you mind} closing the window?"],
    ["Apologies for the inconvenience.", "fixed phrase", "a formal apology, typical of companies", "Again, {apologies for the inconvenience}.", "Ci scusiamo per il disagio.", "The lift is out of order. {Apologies for the inconvenience}."]
  ],

  practice: [
    { type: "mc", kind: "naturalEnglish", title: "Calm and firm", instr: "Choose the most effective way to complain.", items: [
      ["Your new phone has stopped working.", ["Your phones are rubbish!", "I'd like to make a complaint. The phone I bought last week has stopped working.", "Give me my money now."], 1, "Clear, calm, factual."],
      ["The agent offers a voucher, but you want a refund.", ["I appreciate that, but I'd prefer a refund.", "A voucher? Are you joking?", "OK, whatever."], 0, "Acknowledge, then insist."],
      ["The agent can't help you.", ["Then you're useless.", "I understand it's not your fault. Could I speak to someone who can help?", "I'll never buy from you again."], 1, "Escalate politely."],
      ["You want proof of the agreement.", ["Could I have a reference number, please?", "Write it down.", "Remember this."], 0, "Reference number."],
      ["Your train is cancelled for the third time this week.", ["This is the last straw.", "This is the last hay.", "This is the final grass."], 0, "The last straw (idiom)."]
    ] },
    { type: "rewrite", title: "More polite, still firm", instr: "Rewrite each sentence using the words in brackets.", items: [
      ["Confirm it by email. (Would you mind)", ["Would you mind confirming it by email?", "Would you mind confirming it by email, please?", "Would you mind confirming this by email?"], "Would you mind + -ing?"],
      ["I have the right to a refund. (entitled)", ["I'm entitled to a refund.", "I am entitled to a refund."], "Be entitled to."],
      ["Let me talk to your manager. (Could I speak)", ["Could I speak to your manager?", "Could I speak to your manager, please?", "Could I speak to the manager?"], "Could I speak to…?"],
      ["The printer stops working all the time. (keeps)", ["The printer keeps stopping.", "The printer keeps stopping working.", "The printer keeps breaking down."], "Keep + -ing for a repeated problem."],
      ["Connect me to the sales department. (put / through)", ["Could you put me through to the sales department?", "Can you put me through to the sales department?", "Could you put me through to sales?", "Please put me through to the sales department."], "Put someone through to…"]
    ] },
    { type: "order", title: "A wrong bill", instr: "Put the conversation in order.", items: [
      ["Customer", "Hi, I'd like to make a complaint. I've been charged twice for the same order."],
      ["Agent", "I'm sorry to hear that. What I can do is give you a voucher for the amount."],
      ["Customer", "I appreciate that, but I'd like the money back on my card, please."],
      ["Agent", "I'm afraid I'm not able to do refunds myself."],
      ["Customer", "I understand. In that case, could I speak to someone who can?"],
      ["Agent", "Of course. Please hold, I'll put you through."]
    ], why: "Complaint → limited offer → insisting → refusal → escalating → transfer." }
  ],

  roleplays: [
    { title: "Customer service",
      situation: "Student A has a problem with something bought recently: a phone that keeps switching off, concert tickets that never arrived, a hotel room that was dirty, a delivery that came damaged. Student B works in customer service; Student C (optional) is the supervisor.",
      goal: "A gets a fair solution (refund, replacement or compensation) without becoming rude, and leaves with a reference number. B and C follow company rules but must treat A fairly.",
      roles: [
        { name: "The customer", brief: ["Explain the problem, the history and what you want.", "If B offers less, acknowledge it and insist with reasons.", "Separate the person from the problem.", "If B can't help, escalate politely. Get a reference number and written confirmation."], secret: "You've already called twice and nobody called you back." },
        { name: "The agent", brief: ["Apologise and ask for the order number.", "Offer something limited first (What I can do is…).", "You can't authorise refunds: say so politely.", "If A is polite, put them through to the supervisor."] },
        { name: "The supervisor (optional)", brief: ["Listen to the summary, apologise, show empathy.", "Offer a fair solution and explain the next steps and times.", "Give a reference number."], secret: "You can also offer a small extra (a voucher, free delivery) if A has been patient and polite." }
      ],
      twist: "The supervisor discovers that the order was made more than a year ago. Does this change the solution?",
      language: ["I'd like to make a complaint about…", "This is the second time…", "It keeps + -ing", "I appreciate that, but…", "With respect,…", "I'm entitled to…", "I understand it's not your fault.", "Could I speak to someone who can…?", "Could I have a reference number?", "Would you mind…?"],
      variant: "Writing then speaking: A writes a short complaint email (5 sentences), then B phones A to discuss it." }
  ]
});
