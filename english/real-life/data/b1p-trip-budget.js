/* Real-Life English · B1+ · Planning a trip on different budgets */
RL.add({
  id: "b1p-trip-budget", band: "B1+", level: 3, theme: "Travel", time: 65,
  title: "We can't all afford that",
  situation: "Three friends who have just finished school are planning ten days of travelling by train around Europe in August. They agree on where to go, but not on how much to spend.",
  skills: ["persuade others and give convincing reasons", "say what you can and can't afford without embarrassment", "react to persuasion: resist, concede, propose", "reach a compromise that works for everyone"],
  speakers: {
    Freya: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "wants comfort" },
    Jamal: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "has a small budget" },
    Ines: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "wants adventure" }
  },
  lines: [
    ["Freya", "OK, so: Amsterdam, Berlin, Prague and Vienna. Now, where are we staying? I found this lovely hotel in Amsterdam, right in the centre."],
    ["Jamal", "How much is it?"],
    ["Freya", "A hundred and twenty euros a night for the room. So forty each. {It's really worth it}, it's got a rooftop terrace."],
    ["Jamal", "{I'm going to be honest with you}: {that's way over my budget}. I've saved six hundred euros for the whole trip, train pass included."],
    ["Ines", "{Same here, more or less.} And {why pay for a hotel} when we can camp? There's a campsite just outside Amsterdam. Fifteen euros a night."],
    ["Freya", "Camping? {You've got to be kidding.} I'm not sleeping in a tent for ten days."],
    ["Ines", "{Come on, think about it}: we'd save a fortune, and it's an adventure. We could cook our own meals, too."],
    ["Freya", "{I see your point}, but what if it rains? And we'd have to carry a tent and sleeping bags on every train."],
    ["Jamal", "{She's got a point there}, Ines. Carrying all that stuff from city to city would be a nightmare."],
    ["Ines", "Fine. {How about} hostels, then? A bed in a dorm is about twenty-five euros, and most have kitchens."],
    ["Jamal", "That works for me. That's about two hundred and fifty for ten nights, so I'd still have money for food and museums."],
    ["Freya", "Dorms, though… I'd never sleep with eight strangers snoring."],
    ["Ines", "{What if} we booked private rooms in hostels? For three people, it's often not much more than a dorm."],
    ["Freya", "Hmm, {that could work}. As long as we've got our own bathroom."],
    ["Jamal", "Own bathroom is usually more expensive. {Could we compromise}? Own room, shared bathroom, and in one city, maybe Vienna, we treat ourselves to something nicer?"],
    ["Freya", "{I can live with that.} And {I'd be happy to} pay a bit more for my part of the nice place, if that helps."],
    ["Jamal", "{That's really kind}, but I'd rather we all paid the same. {Otherwise} it gets awkward."],
    ["Ines", "{Agreed.} So: private rooms in hostels, one treat in Vienna, and we cook together when we can."],
    ["Freya", "{Deal.} But I'm choosing the place in Vienna!"],
    ["Jamal", "{Fair enough.} Just remember: budget!"]
  ],

  listening: [
    { type: "match", title: "Who suggests what?", instr: "Match each idea with the person who suggests it.", options: [["F", "Freya"], ["J", "Jamal"], ["I", "Ines"]], items: [
      ["a hotel with a rooftop terrace", "F", "“I found this lovely hotel in Amsterdam.”"],
      ["camping", "I", "“Why pay for a hotel when we can camp?”"],
      ["private rooms in hostels", "I", "“What if we booked private rooms in hostels?”"],
      ["one nicer place in one city", "J", "“…in one city, maybe Vienna, we treat ourselves to something nicer?”"],
      ["paying more for her own part", "F", "“I'd be happy to pay a bit more for my part of the nice place.”"]
    ] },
    { type: "mc", title: "Listen for details", items: [
      ["How much has Jamal saved for the trip?", ["€600, including the train pass.", "€600, plus the train pass.", "€250."], 0, "“Six hundred euros for the whole trip, train pass included.”"],
      ["Why does Jamal agree with Freya about camping?", ["He hates tents.", "Carrying the equipment on trains would be very difficult.", "Campsites are expensive."], 1, "“Carrying all that stuff from city to city would be a nightmare.”"],
      ["Why doesn't Freya want a dorm?", ["She can't sleep with many strangers snoring.", "Dorms are too expensive.", "Dorms don't have kitchens."], 0, "“I'd never sleep with eight strangers snoring.”"],
      ["Why does Jamal refuse Freya's offer to pay more?", ["He's offended.", "He thinks it would make things awkward.", "He has enough money."], 1, "“I'd rather we all paid the same. Otherwise it gets awkward.”"],
      ["What is the final plan?", ["Hotels everywhere.", "Camping, with one hotel.", "Private hostel rooms, one treat in Vienna, cooking together."], 2, "Ines sums it up and the others agree."]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["They all agree on which cities to visit.", true, "The situation says they agree on where to go, and nobody discusses the cities."],
      ["The Amsterdam hotel costs €40 per person per night.", true, "“A hundred and twenty euros a night for the room. So forty each.”"],
      ["Ines has more money than Jamal.", null, "“Same here, more or less”: she has a similar budget, but we don't know exactly."],
      ["Freya will choose the hotel in Vienna.", true, "“But I'm choosing the place in Vienna!” “Fair enough.”"],
      ["They're going to Paris too.", false, "Amsterdam, Berlin, Prague and Vienna."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Persuading and resisting", instr: "What is the speaker doing?", items: [
      ["Freya: “It's really worth it, it's got a rooftop terrace.”", ["Persuading with an advantage.", "Complaining.", "Asking a question."], 0, "Worth it + a concrete advantage = persuasion."],
      ["Jamal: “I'm going to be honest with you: that's way over my budget.”", ["Admitting his limit openly, without embarrassment.", "Refusing to go on the trip.", "Criticising Freya."], 0, "Being clear about money early avoids problems later."],
      ["Freya: “You've got to be kidding.”", ["She's laughing at a joke.", "She strongly rejects the idea (informal).", "She agrees."], 1, "You've got to be kidding = you can't be serious."],
      ["Jamal: “She's got a point there, Ines.”", ["He partly supports Freya's argument.", "He's changing the subject.", "He's angry with Ines."], 0, "Supporting one point helps the group move on."]
    ] }
  ],

  vocab: [
    ["budget", "budget, disponibilità economica", "The money you can spend.", "We're on a tight budget this year."],
    ["afford", "permettersi", "Have enough money for something.", "I can't afford a new phone right now."],
    ["campsite", "campeggio", "A place where you can put up a tent.", "The campsite has hot showers and a small shop."],
    ["tent / sleeping bag", "tenda / sacco a pelo", "Camping equipment.", "It took us an hour to put up the tent."],
    ["snore", "russare", "Make a loud noise when you sleep.", "My dad snores so loudly the whole house can hear him."],
    ["compromise", "compromesso; trovare un compromesso", "A solution where everyone gives something.", "After a long discussion, we reached a compromise."],
    ["treat yourself (to)", "concedersi, regalarsi", "Do or buy something special for yourself.", "After the exams, I treated myself to a new jacket."],
    ["awkward", "imbarazzante, scomodo", "Uncomfortable, embarrassing.", "There was an awkward silence after his joke."]
  ],

  expressions: [
    { fn: "Persuading", note: "Give a concrete advantage, invite the others to imagine it, and answer objections.", items: [
      ["It's really worth it.", "it's good value"],
      ["Come on, think about it: we'd save a fortune.", "inviting to reconsider + advantage"],
      ["Why pay for a hotel when we can camp?", "rhetorical question"],
      ["What if we booked private rooms in hostels?", "tentative proposal"]
    ] },
    { fn: "Talking about money honestly", note: "Saying your limit clearly and early is normal and respectful.", items: [
      ["I'm going to be honest with you: that's way over my budget.", "stating your limit"],
      ["I've saved six hundred euros for the whole trip.", "facts"],
      ["That works for me.", "it fits my budget"],
      ["I'd rather we all paid the same.", "a fairness principle"]
    ] },
    { fn: "Resisting and conceding", note: "You can reject an idea strongly among friends, but concede good points.", items: [
      ["You've got to be kidding.", "strong rejection, informal"],
      ["I see your point, but what if it rains?", "concede + objection"],
      ["She's got a point there.", "supporting someone else's argument"],
      ["Fine.", "accepting, maybe reluctantly"]
    ] },
    { fn: "Reaching a compromise", note: "Propose a package, accept it, and summarise.", items: [
      ["Could we compromise?", "proposing"],
      ["That could work, as long as…", "conditional acceptance"],
      ["I can live with that.", "acceptance"],
      ["Agreed. So: …", "summarising"],
      ["Deal.", "closing"]
    ] }
  ],

  natural: [
    ["way over my budget", "spoken English", "much more than I can spend", "That's {way over my budget}.", "ben oltre il mio budget", "Those trainers are nice, but they're {way over my budget}."],
    ["You've got to be kidding.", "spoken English", "you can't be serious (strong, informal)", "Camping? {You've got to be kidding.}", "Stai scherzando?!", "“The bus is three hours late.” “{You've got to be kidding}!”"],
    ["save a fortune", "collocation", "save a lot of money", "We'd {save a fortune}.", "risparmiare un sacco di soldi", "Cooking at home, you {save a fortune}."],
    ["have a point", "idiom", "have a good argument", "{She's got a point there}, Ines.", "avere ragione (su un punto)", "You {have a point}: it's too far to walk."],
    ["a nightmare", "spoken English", "very difficult or unpleasant", "…would be {a nightmare}.", "un incubo", "Finding a parking space in the centre is {a nightmare}."],
    ["That works for me.", "spoken English", "that's fine for me / suits me", "{That works for me.}", "Per me va bene.", "“Friday at six?” “{That works for me}.”"],
    ["treat ourselves to", "collocation", "allow ourselves something special", "…we {treat ourselves to} something nicer?", "concederci", "Let's {treat ourselves to} a nice dinner."],
    ["I can live with that.", "spoken English", "it's not perfect, but I accept it", "{I can live with that.}", "Ci posso stare.", "“We'll leave at 6 am.” “Early, but {I can live with that}.”"]
  ],

  practice: [
    { type: "rewrite", title: "Persuade, concede, compromise", instr: "Rewrite each sentence using the words in brackets.", items: [
      ["It's expensive, but it's good value. (worth)", ["It's expensive, but it's worth it.", "It's expensive, but it's really worth it.", "It's worth it."], "It's worth it."],
      ["We could take the night train. (What if)", ["What if we took the night train?"], "What if + past simple."],
      ["I can't pay that much. (budget)", ["That's over my budget.", "That's way over my budget.", "It's way over my budget.", "It's over my budget."], "Over my budget."],
      ["Your argument is good. (point)", ["You've got a point.", "You have a point.", "You've got a point there."], "You've got a point."],
      ["It's not perfect, but I accept it. (live)", ["I can live with that.", "I can live with it."], "I can live with that."]
    ] },
    { type: "mc", kind: "bestResponse", title: "Money among friends", instr: "Choose the best reply.", items: [
      ["Your friends want a restaurant you can't afford.", ["I'm going to be honest: that's a bit over my budget. Could we find somewhere cheaper?", "You're all rich, I'm not.", "I'll just not come."], 0, "Honest, not dramatic, with a proposal."],
      ["A friend offers to pay for you, but you'd feel uncomfortable.", ["That's really kind, but I'd rather pay my share.", "No, never.", "OK, great, pay for everything!"], 0, "Thanks + I'd rather + reason."],
      ["A friend suggests sleeping in the car to save money.", ["You've got to be kidding!", "Yes, you've got to kid.", "You kid me?"], 0, "Correct form of the expression."],
      ["You partly agree with an objection.", ["I see your point, but…", "I see your points but no.", "I look your point."], 0, "I see your point, but…"]
    ] },
    { type: "order", title: "Choosing a restaurant", instr: "Put the conversation in order.", items: [
      ["A", "Let's go to that new sushi place. It's really worth it."],
      ["B", "I'm going to be honest, it's a bit over my budget."],
      ["A", "Oh, I see. What if we went there just for dessert?"],
      ["C", "Or we could get pizza first, and then dessert at the sushi place?"],
      ["B", "That works for me."],
      ["A", "Deal!"]
    ], why: "Proposal → honest limit → tentative alternative → compromise → agreement → close." }
  ],

  roleplays: [
    { title: "The class trip budget",
      situation: "Groups of three: you are organising a weekend away together (a city, the mountains or the sea). You must agree on transport, accommodation and activities. Each of you has a different budget and different priorities.",
      goal: "Agree on a complete plan that everyone can afford and is reasonably happy with. Nobody must feel embarrassed about money.",
      roles: [
        { name: "The comfort lover", brief: ["Budget: €300. You want comfort: a nice hotel, good restaurants.", "Persuade the others with concrete advantages.", "Concede at least one point."] },
        { name: "The careful saver", brief: ["Budget: €120 maximum. Say it clearly, without embarrassment.", "Refuse offers to pay for you (politely).", "Support good points from both sides."], secret: "You'd love to try one special thing (a concert, a spa, a boat trip). Mention it only if the plan becomes cheap enough." },
        { name: "The adventurer", brief: ["Budget: €150. You want something different: camping, hiking, cooking outdoors.", "Persuade with rhetorical questions and enthusiasm.", "Propose at least one compromise."] }
      ],
      twist: "Bad news: the trains are on strike that weekend. You need another way to travel, and it costs €40 more per person.",
      language: ["It's really worth it.", "Come on, think about it:…", "Why pay for… when…?", "I'm going to be honest:…", "That's way over my budget.", "You've got to be kidding.", "I see your point, but…", "She's got a point there.", "What if we…?", "Could we compromise?", "I can live with that.", "Deal."],
      variant: "Planning a birthday present for a teacher or friend with the whole class: everyone gives a different amount, and you must agree on what to buy." }
  ]
});
