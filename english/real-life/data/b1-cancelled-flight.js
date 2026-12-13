/* Real-Life English · B1 · A cancelled flight */
RL.add({
  id: "b1-cancelled-flight", band: "B1", level: 3, theme: "Travel", time: 60,
  title: "Your flight has been cancelled",
  situation: "Chiara is at Dublin Airport, waiting to fly home to Bologna. Her sister graduates tomorrow morning. Suddenly the screen shows CANCELLED next to her flight, and she goes to the airline's service desk.",
  skills: ["explain a problem and why it matters to you", "ask about the options and compare them", "insist politely when the first answer isn't good enough", "ask “what if…?” questions"],
  speakers: {
    Agent: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "works at the airline desk" },
    Chiara: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "passenger" }
  },
  lines: [
    ["Agent", "Next, please. Hi there, how can I help?"],
    ["Chiara", "Hi. My flight to Bologna has just been cancelled, and the screen says to come to this desk."],
    ["Agent", "I'm sorry about that. Can I have your boarding pass and passport, please?"],
    ["Chiara", "Here you are. {Do you know what happened?}"],
    ["Agent", "There's a technical problem with the aircraft, {I'm afraid}. It won't be ready to fly tonight."],
    ["Chiara", "Oh no. {What are my options?}"],
    ["Agent", "Well, the next flight to Bologna is tomorrow at ten to seven, landing at twenty to eleven. I can {put you on} that one."],
    ["Chiara", "Tomorrow? {That's a real problem.} My sister's graduation is tomorrow at ten. {I really need to be there.}"],
    ["Agent", "{I understand.} {Let me see what else I can do.} … OK, there's a flight to Milan tonight at a quarter past nine, with one of our partner airlines. There are two seats left."],
    ["Chiara", "Milan? What time does it land?"],
    ["Agent", "A quarter to one in the morning, local time."],
    ["Chiara", "That's very late, but from Milan I could get an early train to Bologna. {Would that cost me anything extra?}"],
    ["Agent", "Not for the flight, no. The train isn't included, though."],
    ["Chiara", "Hmm. {Is there any way} you could cover the train? {After all}, it's not my fault the flight was cancelled."],
    ["Agent", "I can't do that here, {I'm afraid}, but if you keep the receipt, you can {claim it back} online. I'll give you a leaflet with the details."],
    ["Chiara", "OK, {that's better than nothing}. And {what about} my suitcase? I've already checked it in."],
    ["Agent", "{Good question.} It'll be transferred to the Milan flight. I'll print a new bag tag with your boarding pass."],
    ["Chiara", "And {what if} the Milan flight is delayed too?"],
    ["Agent", "Then come straight back to us and we'll {look after} you: meals, a hotel if necessary. But it's {on time} at the moment."],
    ["Chiara", "Right. {Let's do that, then.} {Sorry if I sounded a bit stressed} before."],
    ["Agent", "{Not at all}, it's completely understandable. Here's your boarding pass. Gate 14, boarding at half past eight."],
    ["Chiara", "Thanks so much. You've been really helpful."],
    ["Agent", "You're welcome. I hope you {make it} to the graduation!"]
  ],

  listening: [
    { type: "mc", title: "First listening: the problem and the solution", items: [
      ["Why was the flight cancelled?", ["Bad weather.", "A problem with the plane.", "A strike."], 1, "“There's a technical problem with the aircraft.”"],
      ["Why can't Chiara take the first flight the agent offers?", ["It's too expensive.", "It arrives after her sister's graduation starts.", "It's full."], 1, "It lands at 10.40, and the graduation is at ten."],
      ["What does she decide to do?", ["Fly to Milan tonight and take a train.", "Wait for the morning flight.", "Stay in Dublin for the night."], 0, "She accepts the Milan flight: “Let's do that, then.”"],
      ["Who will pay for the train?", ["The airline pays at the desk.", "Chiara pays, then she can ask the airline for the money online.", "Her sister."], 1, "“If you keep the receipt, you can claim it back online.”"],
      ["How does the agent react when Chiara apologises?", ["He is offended.", "He says her reaction was normal.", "He doesn't answer."], 1, "“Not at all, it's completely understandable.”"]
    ] },
    { type: "gaps", free: true, title: "Times and numbers", instr: "Listen and complete the notes. Write the times in numbers (e.g. 7.30).", items: [
      ["Next flight to Bologna: departs", ["6.50", "06.50", "6:50", "06:50"], "", "“ten to seven” = 6.50", 6],
      ["… lands at", ["10.40", "10:40"], "", "“twenty to eleven” = 10.40", 6],
      ["Graduation starts at", ["10", "10.00", "10:00", "ten"], "", "“My sister's graduation is tomorrow at ten.”", 7],
      ["Milan flight departs at", ["9.15", "21.15", "9:15", "21:15"], "", "“a quarter past nine”", 8],
      ["Seats left on the Milan flight:", ["2", "two"], "", "“There are two seats left.”", 8],
      ["Milan flight lands at", ["0.45", "00.45", "00:45", "12.45", "12:45", "0:45"], "(local time)", "“A quarter to one in the morning” = 00.45", 10],
      ["Gate:", ["14", "fourteen"], "", "“Gate 14”", 20]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["The plane will be repaired in time to leave tonight.", false, "“It won't be ready to fly tonight.”"],
      ["The Milan flight is with a different airline.", true, "“…with one of our partner airlines.”"],
      ["Chiara has to pay extra for the Milan flight.", false, "“Not for the flight, no.”"],
      ["Chiara's suitcase is still with her.", false, "“I've already checked it in.” It will be transferred."],
      ["Chiara has been to Milan before.", null, "Not mentioned."],
      ["The Milan flight is delayed at the moment.", false, "“It's on time at the moment.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Strategies", instr: "Why does the speaker say this?", items: [
      ["Chiara: “My sister's graduation is tomorrow at ten. I really need to be there.”", ["She is chatting about her family.", "She explains why the first option is not acceptable.", "She is asking for a discount."], 1, "Giving a strong personal reason encourages the agent to look for other solutions."],
      ["Chiara: “After all, it's not my fault the flight was cancelled.”", ["She gives a reason why the airline should pay.", "She accuses the agent personally.", "She apologises."], 0, "After all introduces an argument that supports her request."],
      ["Chiara: “OK, that's better than nothing.”", ["She is very happy.", "She accepts a solution that isn't perfect.", "She refuses the offer."], 1, "Better than nothing = not ideal, but acceptable."],
      ["The agent: “Let me see what else I can do.”", ["He wants to end the conversation.", "He shows he is willing to look for alternatives.", "He needs to ask his manager."], 1, "A typical customer-service phrase to show goodwill."]
    ] }
  ],

  vocab: [
    ["boarding pass", "carta d'imbarco", "The document you need to get on the plane.", "You can show your boarding pass on your phone."],
    ["aircraft", "aereo, velivolo", "A more formal word for plane, used by airline staff.", "The aircraft is waiting for a new part."],
    ["land / take off", "atterrare / decollare", "The Milan flight lands at a quarter to one.", "We took off an hour late but landed on time."],
    ["graduation", "cerimonia di laurea / diploma", "The ceremony when students receive their degree.", "Her parents flew in from Rome for her graduation."],
    ["cover (a cost)", "coprire, pagare (una spesa)", "Chiara asks if the airline can cover the train: pay for it.", "Does the insurance cover lost luggage?"],
    ["receipt", "ricevuta, scontrino", "The paper that proves you have paid (the p is silent: /rɪˈsiːt/).", "Keep the receipt in case you want to return it."],
    ["leaflet", "volantino, opuscolo", "A printed sheet with information.", "There's a leaflet about passenger rights at the desk."],
    ["check in (a bag)", "imbarcare (un bagaglio)", "Give your suitcase to the airline so it travels in the hold.", "I only have hand luggage, so I don't need to check anything in."],
    ["delayed", "in ritardo", "A delayed flight leaves later than planned.", "Our train was delayed by forty minutes."]
  ],

  expressions: [
    { fn: "Explaining a problem and why it matters", note: "Describe the facts, then give the personal reason: it makes the other person more willing to help.", items: [
      ["My flight has just been cancelled.", "the fact"],
      ["That's a real problem.", "showing the impact"],
      ["My sister's graduation is tomorrow at ten. I really need to be there.", "the personal reason"]
    ] },
    { fn: "Asking about options", note: "Open questions get more information than yes/no questions.", items: [
      ["What are my options?", "open question"],
      ["What time does it land?", "detail"],
      ["Would that cost me anything extra?", "would: hypothetical, polite"],
      ["What about my suitcase?", "changing to a new point"],
      ["What if the Milan flight is delayed too?", "a possible problem"]
    ] },
    { fn: "Insisting politely", note: "If the answer isn't good enough, ask again with a softer structure and give an argument. Don't repeat the same request louder.", items: [
      ["Is there any way you could cover the train?", "very polite request"],
      ["After all, it's not my fault.", "an argument"],
      ["Is there anything else you can do?", "asking for alternatives"],
      ["OK, that's better than nothing.", "accepting a partial solution"]
    ] },
    { fn: "Customer service language", note: "Recognise what staff say: they often apologise, show understanding and announce what they are doing.", items: [
      ["I'm sorry about that.", "apology"],
      ["I understand.", "empathy"],
      ["Let me see what else I can do.", "goodwill"],
      ["I can't do that here, I'm afraid, but…", "refusal + alternative"],
      ["Good question.", "acknowledging"]
    ] },
    { fn: "Closing and apologising for your tone", note: "If you got upset, a short apology at the end leaves a good impression.", items: [
      ["Let's do that, then.", "making a decision"],
      ["Sorry if I sounded a bit stressed before.", "apologising for your tone"],
      ["Not at all, it's completely understandable.", "answering the apology"]
    ] }
  ],

  natural: [
    ["put someone on (a flight / train)", "phrasal verb", "book a place for someone on a flight or train", "I can {put you on} that one.", "metterti su (un volo)", "They {put us on} an earlier train because ours was full."],
    ["claim something back", "phrasal verb", "ask for money that you have spent to be returned", "You can {claim it back} online.", "farsi rimborsare", "You can {claim back} the VAT at the airport."],
    ["better than nothing", "fixed phrase", "not good, but at least it's something", "OK, {that's better than nothing}.", "meglio di niente", "It's only a small discount, but it's {better than nothing}."],
    ["look after someone", "phrasal verb", "take care of someone", "We'll {look after} you: meals, a hotel if necessary.", "occuparsi di qualcuno", "Who's {looking after} the kids this weekend?"],
    ["on time", "collocation", "at the planned time, not late", "It's {on time} at the moment.", "in orario", "The trains here are always {on time}."],
    ["make it (to)", "spoken English", "succeed in arriving somewhere or in doing something", "I hope you {make it} to the graduation!", "farcela (ad arrivare)", "The traffic was terrible, but we {made it} just before the film started."],
    ["After all,…", "spoken English", "introduces a reason that supports what you have just said", "{After all}, it's not my fault the flight was cancelled.", "Dopotutto, in fondo", "Let him choose the restaurant. {After all}, it's his birthday."]
  ],

  practice: [
    { type: "mc", kind: "bestResponse", title: "At the desk", instr: "Choose the best thing to say.", items: [
      ["You want to know all the possible solutions.", ["What are my options?", "What must I do now?", "Tell me the solution."], 0, "What are my options? invites the agent to explain several possibilities."],
      ["The agent's first offer is not good for you. You want something else.", ["No. Give me something better.", "Is there anything else you can do?", "That's stupid."], 1, "Ask for alternatives politely."],
      ["You want the airline to pay for your taxi.", ["You must pay my taxi.", "Is there any way you could cover the taxi?", "Pay the taxi, please."], 1, "Is there any way you could…? is a very polite request."],
      ["The agent offers a voucher for €10. It's not much, but you accept.", ["OK, that's better than nothing.", "That's nothing.", "Better nothing."], 0, "That's better than nothing accepts a partial solution."],
      ["You were angry before, and now you feel bad about it.", ["Sorry if I sounded a bit stressed before.", "Sorry for my angry.", "I was nervous, it's your fault."], 0, "Apologise for your tone. (Remember: nervous in English isn't arrabbiato.)"]
    ] },
    { type: "rewrite", title: "Ask more politely", instr: "Rewrite each request using the words in brackets.", items: [
      ["Pay for my hotel. (Is there any way)", ["Is there any way you could pay for my hotel?", "Is there any way you could cover my hotel?", "Is there any way you could pay for the hotel?"], "Is there any way you could + verb?"],
      ["Will I pay more? (Would)", ["Would that cost me anything extra?", "Would I have to pay more?", "Would I have to pay anything extra?", "Would it cost me anything extra?", "Would I pay more?"], "Would makes the question hypothetical and polite."],
      ["Maybe the train is late. What do I do then? (What if)", ["What if the train is late?", "What if the train is delayed?"], "What if + present: asking about a possible problem."],
      ["Book me on the next flight. (Could you put)", ["Could you put me on the next flight?", "Could you put me on the next flight, please?"], "Put someone on a flight."]
    ] },
    { type: "order", title: "A lost suitcase", instr: "Put the conversation in order: tap the lines one after the other.", items: [
      ["Passenger", "Hi. My suitcase didn't arrive on the flight from Paris."],
      ["Agent", "I'm sorry about that. Have you got your baggage tag?"],
      ["Passenger", "Yes, here you are. What happens now?"],
      ["Agent", "We'll find it and deliver it to your hotel, probably tomorrow."],
      ["Passenger", "Tomorrow? But all my clothes are in it. Is there anything else you can do?"],
      ["Agent", "I can give you fifty euros for things you need tonight. Keep the receipts."],
      ["Passenger", "OK, that's better than nothing. Thanks."]
    ], why: "Problem → document → question → first answer → insisting → alternative → accepting." }
  ],

  roleplays: [
    { title: "Things go wrong",
      situation: "Student A is travelling and something has gone wrong. Student B works for the company. Choose one situation: (1) the train has been cancelled; (2) the hotel has no record of the booking; (3) the rental car isn't available.",
      goal: "A must get the best possible solution without being rude; B must be helpful but follow the company's rules.",
      roles: [
        { name: "The traveller", brief: ["Explain the problem clearly, and why it matters to you (invent an important reason).", "Ask about all the options and compare them.", "Insist politely at least once, with an argument (After all…).", "Accept a solution, even if it's not perfect."], secret: "Your phone has 5% battery and your contact details are on it." },
        { name: "The company employee", brief: ["Apologise and show you understand.", "Offer a first solution that isn't very good for A.", "If A insists politely, find a better one. If A is rude, stay calm but don't give more.", "You can't give money back here: only on the website."], secret: "You have one excellent solution (an upgrade, a free taxi…), but you can only offer it if A is polite." }
      ],
      twist: "Halfway through, B receives a message: the solution just agreed is no longer available. Start again.",
      language: ["What are my options?", "That's a real problem.", "I really need to…", "Is there any way you could…?", "After all,…", "What if…?", "That's better than nothing.", "Let me see what else I can do.", "I'm afraid…", "Sorry if I sounded…"],
      variant: "Online order: A ordered a present that arrived broken the day before the birthday. A calls customer service (B)." }
  ]
});
