/* Real-Life English · A2 · Returning something to a shop */
RL.add({
  id: "a2-headphones", band: "A2", level: 2, theme: "Shopping", time: 50,
  title: "They don't work properly",
  situation: "Nina bought some wireless headphones last week. Now the left side doesn't work. She takes them back to the electronics shop.",
  skills: ["explain what is wrong with something you bought", "answer the shop assistant's questions", "choose between a refund and an exchange", "say what you prefer politely"],
  speakers: {
    Assistant: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "works in the shop" },
    Nina: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "customer" }
  },
  lines: [
    ["Assistant", "Hi. Are you OK there?"],
    ["Nina", "Hi. I bought these headphones here last Saturday, and {they don't work properly}."],
    ["Assistant", "Oh, I'm sorry about that. {What's wrong with them?}"],
    ["Nina", "The left side stopped working on Tuesday. I can only hear music on the right."],
    ["Assistant", "Hmm. Have you tried charging them?"],
    ["Nina", "Yes, I charged them all night. And I tried them with two different phones. {It's the same problem.}"],
    ["Assistant", "OK. {Have you got the receipt?}"],
    ["Nina", "Yes, {here you are}. I paid by card."],
    ["Assistant", "Thanks. Let me just check them… {You're right}, there's no sound on the left. {Would you like} a refund or an exchange?"],
    ["Nina", "{I'd like} an exchange, please. The same model, in black."],
    ["Assistant", "{Let me have a look.} … I'm afraid we haven't got any more in black. We've only got white or blue."],
    ["Nina", "Oh. Hmm, white gets dirty really quickly. What about the blue ones? Can I see them?"],
    ["Assistant", "Sure. Here you go. They're exactly the same, just a different colour."],
    ["Nina", "{To be honest}, I'm not sure about the colour. {I'd rather have} my money back."],
    ["Assistant", "{No problem.} I'll refund it to your card. Can you put it in the machine, please?"],
    ["Nina", "Sure."],
    ["Assistant", "OK, that's done. The money will be back in your account in three to five days."],
    ["Nina", "Three to five days? Not today?"],
    ["Assistant", "No, sorry, it's the bank. {It usually takes a few days.} Here's your receipt for the refund."],
    ["Nina", "OK, {that's fine}. Thanks for your help."],
    ["Assistant", "{You're welcome.} Sorry again about the headphones."]
  ],

  listening: [
    { type: "mc", title: "First listening: what happens?", items: [
      ["What is the problem with the headphones?", ["They don't charge.", "One side doesn't work.", "They are too big."], 1, "“The left side stopped working… I can only hear music on the right.”"],
      ["What does Nina ask for first?", ["Her money back.", "The same headphones in another colour.", "The same model in black."], 2, "“I'd like an exchange, please. The same model, in black.”"],
      ["Why can't she have the black ones?", ["They are more expensive.", "There aren't any more in the shop.", "They are broken too."], 1, "“I'm afraid we haven't got any more in black.”"],
      ["What does she decide in the end?", ["To take the blue ones.", "To take the white ones.", "To get a refund."], 2, "“I'd rather have my money back.”"],
      ["When will the money be in her account?", ["Today.", "In three to five days.", "Next Saturday."], 1, "“The money will be back in your account in three to five days.”"]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["Nina bought the headphones last Saturday.", true, "“I bought these headphones here last Saturday.”"],
      ["She tried the headphones with only one phone.", false, "“I tried them with two different phones.”"],
      ["She paid in cash.", false, "“I paid by card.”"],
      ["The blue headphones are more expensive.", false, "“They're exactly the same, just a different colour.”"],
      ["Nina thinks white headphones get dirty quickly.", true, "“White gets dirty really quickly.”"],
      ["Nina will buy different headphones in another shop.", null, "She doesn't say what she will do after the refund."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", items: [
      ["The assistant asks “Have you tried charging them?” Why?", ["He thinks Nina is lying.", "He wants to check if there is a simple solution.", "He wants to sell her a charger."], 1, "Shop assistants often check the simple things first."],
      ["Nina says “It's the same problem.” What does she mean?", ["She has already checked: the problem isn't the phone or the battery.", "She had the same problem before with other headphones.", "She agrees with the assistant."], 0, "She explains that she has already tried the obvious solutions."],
      ["Nina says “To be honest, I'm not sure about the colour.” What is she doing?", ["Saying politely that she doesn't want the blue ones.", "Asking for a different price.", "Saying she likes them."], 0, "To be honest + I'm not sure is a soft way to say no."],
      ["Nina says “Three to five days? Not today?” How does she feel?", ["Angry.", "A bit surprised.", "Happy."], 1, "She repeats the information as a question: she expected the money today."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one word in each gap. Tap the speaker to hear the line again.", items: [
      ["I bought these headphones here last Saturday, and they don't work", ["properly"], ".", "Properly = in the right way, correctly.", 1],
      ["Have you got the", ["receipt"], "?", "Receipt: the paper that shows what you paid (the p is silent).", 6],
      ["Would you like a refund or an", ["exchange"], "?", "Exchange = change the product for another one.", 8],
      ["I'd rather have my", ["money"], "back.", "I'd rather = I'd prefer.", 13],
      ["It usually", ["takes"], "a few days.", "It takes + time.", 18]
    ] }
  ],

  vocab: [
    ["headphones", "cuffie", "Nina's headphones are wireless: they connect to the phone without a cable.", "I can't find my headphones anywhere!"],
    ["properly", "bene, come si deve", "They don't work properly: they work, but not in the right way.", "Close the door properly, it's cold."],
    ["charge", "caricare (una batteria)", "Nina charged the headphones all night.", "I need to charge my phone, the battery's almost dead."],
    ["receipt", "scontrino, ricevuta", "You usually need it to return something. Pronunciation /rɪˈsiːt/: the p is silent.", "Keep the receipt in case it doesn't fit."],
    ["refund", "rimborso", "Money that a shop gives back to you.", "The concert was cancelled, so we got a full refund."],
    ["exchange", "cambio, sostituzione", "Taking a product back and getting another one instead.", "Can I exchange this shirt for a bigger size?"],
    ["model", "modello", "The same type of product, made by the same company.", "This is the newest model of the phone."],
    ["account", "conto (in banca)", "The money goes back to the bank account connected to her card.", "I've got a savings account at the post office."]
  ],

  expressions: [
    { fn: "Explaining what is wrong", note: "Say when and where you bought it, then describe the problem simply.", items: [
      ["I bought these headphones here last Saturday.", "when and where"],
      ["They don't work properly.", "general problem"],
      ["The left side stopped working on Tuesday.", "precise problem"],
      ["I've tried them with two different phones.", "what you have already done"],
      ["It's the same problem.", "the problem hasn't changed"]
    ] },
    { fn: "What the shop assistant says", note: "These questions and offers are very common in British shops.", items: [
      ["Are you OK there?", "Can I help you? (informal)"],
      ["What's wrong with them?", "asking about the problem"],
      ["Have you got the receipt?", "proof that you bought it"],
      ["Would you like a refund or an exchange?", "offering two options"],
      ["I'm afraid we haven't got any more in black.", "bad news, polite"]
    ] },
    { fn: "Saying what you want and what you prefer", note: "I'd like and I'd rather are both polite. I'd rather + base form (no to).", items: [
      ["I'd like an exchange, please.", "a request"],
      ["Can I see them?", "asking to look"],
      ["I'd rather have my money back.", "a preference: I'd rather + verb"],
      ["To be honest, I'm not sure about the colour.", "refusing an offer gently"]
    ] },
    { fn: "Accepting and closing", note: "End positively, even if the result isn't perfect.", items: [
      ["OK, that's fine.", "accepting"],
      ["Thanks for your help.", "thanking"],
      ["You're welcome.", "answer to thanks"]
    ] }
  ],

  natural: [
    ["Are you OK there?", "spoken English", "a friendly way for shop staff to ask if you need help", "Hi. {Are you OK there?}", "Posso aiutarla?", "“{Are you OK there?}” “Yes, thanks, I'm just looking.”"],
    ["Here you are. / Here you go.", "spoken English", "what you say when you give something to someone", "Yes, {here you are}. I paid by card.", "Ecco.", "“Can I see your ticket?” “{Here you go}.”"],
    ["I'd rather…", "fixed phrase", "I would prefer to… (+ base form, without to)", "{I'd rather have} my money back.", "preferirei…", "“Shall we take the bus?” “{I'd rather} walk.”"],
    ["get your money back", "collocation", "receive a refund", "I'd rather {have my money back}.", "farsi ridare i soldi", "If it breaks in the first year, you {get your money back}."],
    ["pay by card / in cash", "collocation", "the two ways to pay; note the prepositions", "I {paid by card}.", "pagare con carta / in contanti", "Can I {pay in cash}?"],
    ["Let me have a look.", "spoken English", "I'll check", "{Let me have a look.} … I'm afraid we haven't got any more in black.", "Faccio un controllo.", "“Is there a problem with my order?” “{Let me have a look}.”"]
  ],

  practice: [
    { type: "mc", kind: "bestResponse", title: "In the shop", instr: "Choose the most natural thing to say.", items: [
      ["You want to explain that your new phone case is broken.", ["I bought this case here on Monday, and it's broken.", "This case is broke from Monday.", "I have bought this case here Monday and it breaks."], 0, "Past simple for the purchase (I bought); it's broken describes the state now."],
      ["The assistant asks for the receipt. You give it.", ["Take.", "Here you are.", "This is for you."], 1, "Here you are / Here you go."],
      ["You prefer money, not another product.", ["I'd rather have my money back.", "I prefer have the money.", "I'd rather to have my money back."], 0, "I'd rather + base form, no to."],
      ["The assistant offers a green T-shirt. You don't like green.", ["Green is ugly.", "To be honest, I'm not sure about the colour.", "No green."], 1, "Soft refusal."],
      ["You want to pay with money, not a card.", ["Can I pay by cash?", "Can I pay in cash?", "Can I pay with the cash?"], 1, "In cash, but by card."]
    ] },
    { type: "match", title: "Questions and answers", instr: "Match each question with the right answer.", options: [
      ["A", "Yes, here you go."], ["B", "An exchange, please. The same size."], ["C", "The zip is broken."], ["D", "On Saturday, I think."], ["E", "By card."]
    ], items: [
      ["What's wrong with it?", "C", "The problem."],
      ["When did you buy it?", "D", "A time."],
      ["Have you got the receipt?", "A", "Yes + here you go."],
      ["Would you like a refund or an exchange?", "B", "One of the two options."],
      ["How did you pay?", "E", "By card / in cash."]
    ] },
    { type: "order", title: "A jacket that's too small", instr: "Put the conversation in order: tap the lines one after the other.", items: [
      ["Customer", "Hi. I bought this jacket yesterday, but it's too small."],
      ["Assistant", "Oh, sorry about that. Have you got the receipt?"],
      ["Customer", "Yes, here you are."],
      ["Assistant", "Thanks. Would you like a bigger size or a refund?"],
      ["Customer", "A bigger size, please. A medium."],
      ["Assistant", "Let me have a look… Here you go."],
      ["Customer", "Great, thanks for your help."]
    ], why: "Problem → receipt → options → choice → solution → thanks." }
  ],

  roleplays: [
    { title: "Back to the shop",
      situation: "Student A bought something last week and there is a problem with it. Choose: trainers with a hole, a phone charger that doesn't charge, or a game with a missing piece. Student B works in the shop.",
      goal: "A explains the problem and leaves the shop with a solution; B follows the shop's rules but is helpful.",
      roles: [
        { name: "The customer", brief: ["Say when you bought it and what is wrong.", "Say what you have already tried.", "Ask for an exchange first. If that's not possible, decide what you'd rather have."], secret: "You can't find the receipt, but you have a photo of the payment on your banking app." },
        { name: "The shop assistant", brief: ["Ask what's wrong and when A bought it.", "Ask for the receipt.", "Offer a refund or an exchange."], secret: "The same product is out of stock. You can offer a similar one that costs a little more, or a refund." }
      ],
      twist: "Your manager says that refunds today can only be in cash, not on the card. Explain this to the customer.",
      language: ["I bought… here on…", "It doesn't work properly.", "I've tried…", "Have you got the receipt?", "Here you are.", "Would you like a refund or an exchange?", "I'm afraid we haven't got…", "I'd rather…", "To be honest,…"],
      variant: "Online: A calls the customer service of a website because they received the wrong size." }
  ]
});
