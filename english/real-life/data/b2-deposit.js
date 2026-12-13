/* Real-Life English · B2 · The deposit dispute */
RL.add({
  id: "b2-deposit", band: "B2", level: 4, theme: "Housing and money", time: 70,
  title: "About the deposit…",
  situation: "Sara has just moved out of the London flat she rented for three years. Her landlord, Graham Hughes, has emailed to say he wants to keep £450 of her £1,200 deposit. She phones him to discuss it.",
  skills: ["challenge a decision firmly but politely", "support your position with evidence", "concede a point to gain another", "negotiate a compromise and confirm it"],
  speakers: {
    Graham: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "landlord" },
    Sara: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "former tenant" }
  },
  lines: [
    ["Graham", "Hello, Graham Hughes."],
    ["Sara", "Hi Graham, it's Sara, from Elm Road. {I'm calling about} your email, the deductions from the deposit. {Is now a good time?}"],
    ["Graham", "Yes, fine. Look, {I'll be straight with you}: the flat wasn't in the condition I'd expect. I've listed everything."],
    ["Sara", "I've read the list, and {to be fair}, some of it {makes sense}. The blind in the bedroom broke while I was there, so I'm happy to pay for that. But {I'm not sure I agree with} the rest."],
    ["Graham", "Go on."],
    ["Sara", "Well, first, the stain on the living room carpet. It was already there when I moved in. It's in the check-in inventory: “slight discolouration near the window”."],
    ["Graham", "Hmm. That was three years ago. {I can't say I remember} it."],
    ["Sara", "{I appreciate that}, but it's {in black and white}. I can send you the page, and the photos I took on the first day."],
    ["Graham", "{All right, fair enough}, if it's in the inventory, I'll take the carpet off the list. What about the cleaning, though? The oven was filthy. I had to get professionals in."],
    ["Sara", "I did clean the whole flat before I left. I've got photos of every room. {I'll admit} I didn't do the oven properly. I ran out of time."],
    ["Graham", "Well, there you are, then."],
    ["Sara", "But a hundred and eighty pounds for the oven alone seems a lot, {with all due respect}. Most of that bill must be for rooms that were already clean."],
    ["Graham", "{I take your point.} And the painting? There are marks all over the hall."],
    ["Sara", "{That's where I really have to disagree.} After three years, a few marks on the walls are normal. {That's fair wear and tear}, and repainting between tenants is usually the landlord's responsibility."],
    ["Graham", "{That's not quite how I see it.} Those marks didn't appear by themselves."],
    ["Sara", "No, but {they're the kind of thing} that happens in any home that people actually live in. Look, {I'd rather not} go through the deposit scheme's dispute service, it takes weeks for both of us. {Can we meet halfway?}"],
    ["Graham", "{What did you have in mind?}"],
    ["Sara", "I pay for the blind in full, sixty pounds, and half the cleaning, ninety. That's a hundred and fifty. The carpet and the painting come off."],
    ["Graham", "So I give you back one thousand and fifty."],
    ["Sara", "That's right."],
    ["Graham", "… {I can live with that.} You've always paid the rent on time, I'll give you that."],
    ["Sara", "Thank you, I appreciate it. Could you {confirm it by email}, just {for the record}?"],
    ["Graham", "Sure. I'll send it this afternoon, and you'll have the money within ten days."],
    ["Sara", "Perfect. {Thanks for being reasonable about this}, Graham."]
  ],

  listening: [
    { type: "mc", title: "First listening: the negotiation", items: [
      ["How does Sara open the conversation?", ["She threatens legal action.", "She states the reason for the call and checks it's a good moment.", "She apologises for the state of the flat."], 1, "“I'm calling about your email… Is now a good time?”"],
      ["Which deduction does Sara accept immediately?", ["The cleaning.", "The broken blind.", "The painting."], 1, "“The blind in the bedroom broke while I was there, so I'm happy to pay for that.”"],
      ["What convinces Graham to drop the carpet charge?", ["Sara's photos of the oven.", "The check-in inventory.", "The deposit scheme."], 1, "“If it's in the inventory, I'll take the carpet off the list.”"],
      ["Why does Sara mention the deposit scheme's dispute service?", ["To show there's an alternative if they can't agree, without making a direct threat.", "Because she has already contacted it.", "To ask Graham how it works."], 0, "She says she would rather not use it: a polite way of reminding him that she has options."],
      ["How much of the deposit does Sara get back?", ["£750", "£1,050", "£1,200"], 1, "£1,200 – £150 (£60 blind + £90 half the cleaning) = £1,050."]
    ] },
    { type: "match", title: "The four deductions", instr: "What happens to each item in the end?", options: [
      ["A", "Sara pays all of it."], ["B", "Sara pays half of it."], ["C", "Removed: it was already in the inventory."], ["D", "Removed: it's normal wear and tear."]
    ], items: [
      ["the bedroom blind", "A", "“I pay for the blind in full, sixty pounds.”"],
      ["the professional cleaning", "B", "“…and half the cleaning, ninety.”"],
      ["the carpet stain", "C", "The inventory says “slight discolouration near the window”."],
      ["repainting the hall", "D", "“That's fair wear and tear”; in the final deal “the carpet and the painting come off”."]
    ] },
    { type: "tf", ns: true, title: "Read between the lines", instr: "Some answers are not said directly: think about what the speakers mean.", items: [
      ["Graham remembers the carpet stain from three years ago.", false, "“I can't say I remember it.”"],
      ["Sara admits that part of Graham's complaint about the cleaning is justified.", true, "“I'll admit I didn't do the oven properly.”"],
      ["Graham accepts the final offer with great enthusiasm.", false, "“I can live with that” = it's acceptable, but not what he wanted."],
      ["Graham has a good opinion of Sara as a tenant, at least in one respect.", true, "“You've always paid the rent on time, I'll give you that.” I'll give you that = I admit this positive point."],
      ["Graham has had problems with tenants before.", null, "Nothing in the conversation tells us this."],
      ["Sara wants the agreement in writing.", true, "“Could you confirm it by email, just for the record?”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Tone and tactics", instr: "Choose the best interpretation.", items: [
      ["Sara starts by agreeing that the blind is her responsibility. What's the effect?", ["She appears weak.", "She shows she is fair, which makes her objections more credible.", "She ends the negotiation."], 1, "Conceding a small, clear point early builds trust for the harder points."],
      ["Graham says “I'll be straight with you.” What does it signal?", ["He is going to be direct and possibly critical.", "He is going to tell a joke.", "He is going to agree."], 0, "I'll be straight with you = I'm going to be honest and direct."],
      ["Sara says “with all due respect” before criticising the bill. Why?", ["To show deep respect.", "To soften a disagreement with someone in a stronger position.", "To end the call."], 1, "With all due respect prepares the listener for a disagreement: careful, it can sound cold if overused."],
      ["Graham's question “What did you have in mind?” shows that…", ["he refuses to negotiate.", "he is open to hearing an offer.", "he hasn't understood."], 1, "He invites Sara to make a concrete proposal."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one to three words in each gap.", items: [
      ["I appreciate that, but it's in black and", ["white"], ".", "In black and white = in writing, so it can be proved.", 7],
      ["I'll", ["admit"], "I didn't do the oven properly.", "I'll admit… = I accept this point against me.", 9],
      ["That's fair", ["wear and tear"], ", and repainting between tenants is usually the landlord's responsibility.", "Fair wear and tear = the normal damage caused by everyday use.", 13],
      ["Can we meet", ["halfway"], "?", "Meet (someone) halfway = make a compromise in which both people give something.", 15],
      ["I can live", ["with"], "that.", "I can live with that = it's acceptable to me.", 20],
      ["Could you confirm it by email, just for the", ["record"], "?", "For the record = so there's an official, written version.", 21]
    ] }
  ],

  vocab: [
    ["deposit", "deposito cauzionale, caparra", "Money paid at the start of a tenancy, returned at the end minus any justified costs.", "We paid a deposit of five weeks' rent."],
    ["deduction", "trattenuta, detrazione", "An amount taken away from the deposit.", "There were deductions for cleaning and a broken chair."],
    ["landlord / tenant", "padrone di casa / inquilino", "The person who owns and rents out the flat / the person who rents it.", "The tenants complained to the landlord about the heating."],
    ["inventory", "inventario (verbale di consegna)", "A document listing everything in the flat and its condition at the start: very important in disputes.", "Check the inventory carefully before you sign it."],
    ["stain", "macchia", "A mark that's hard to remove, on a carpet or clothes.", "There's a coffee stain on my shirt."],
    ["filthy", "sudicio, lurido", "Extremely dirty (stronger than dirty).", "After the party the kitchen was filthy."],
    ["blind", "tenda avvolgibile, veneziana", "A covering for a window that you pull down.", "Can you pull the blind down? The sun's in my eyes."],
    ["dispute", "controversia, contestazione", "A serious disagreement, especially an official one.", "The dispute was settled without going to court."],
    ["reasonable", "ragionevole, disponibile", "Fair and sensible; ready to accept a fair solution.", "That's a reasonable price for a flat in the centre."]
  ],

  expressions: [
    { fn: "Opening a difficult conversation", note: "State the topic clearly and give the other person a choice of timing: it's direct but respectful.", items: [
      ["I'm calling about your email.", "stating the topic"],
      ["Is now a good time?", "checking the moment"],
      ["I'll be straight with you.", "announcing directness (more typical of the stronger party)"]
    ] },
    { fn: "Conceding", note: "Conceding a point you can't win makes you more credible on the others. Use the emphatic did (I did clean) to stress what you did do.", items: [
      ["To be fair, some of it makes sense.", "partial agreement"],
      ["I'm happy to pay for that.", "accepting responsibility"],
      ["I'll admit I didn't do the oven properly.", "conceding a weak point"],
      ["I take your point.", "I accept your argument (but…)"],
      ["…, I'll give you that.", "admitting something positive about the other person"]
    ] },
    { fn: "Disagreeing firmly but politely", note: "Disagreement is stronger when it's calm and specific. Combine a softener with a clear reason or evidence.", items: [
      ["I'm not sure I agree with the rest.", "soft"],
      ["With all due respect, … seems a lot.", "formal softener before criticism"],
      ["That's where I really have to disagree.", "firm"],
      ["That's not quite how I see it.", "polite but clear"]
    ] },
    { fn: "Using evidence", note: "Refer to documents, dates and photos. Evidence moves the discussion from opinion to fact.", items: [
      ["It's in the check-in inventory.", "a document"],
      ["It's in black and white.", "in writing"],
      ["I can send you the photos I took on the first day.", "offering proof"],
      ["I appreciate that, but…", "accepting the other person's difficulty, then insisting"]
    ] },
    { fn: "Negotiating a compromise and confirming it", note: "Propose a concrete package with numbers. Once you agree, ask for written confirmation.", items: [
      ["I'd rather not go through the dispute service.", "mentioning an alternative without threatening"],
      ["Can we meet halfway?", "proposing a compromise"],
      ["What did you have in mind?", "inviting a proposal"],
      ["I can live with that.", "accepting, without enthusiasm"],
      ["Could you confirm it by email, just for the record?", "getting it in writing"]
    ] }
  ],

  natural: [
    ["I'll be straight with you.", "spoken English", "I'm going to be honest and direct, even if you won't like it", "Look, {I'll be straight with you}: the flat wasn't in the condition I'd expect.", "Sarò franco.", "{I'll be straight with you}: your project isn't ready."],
    ["in black and white", "idiom", "in writing, so it's clear and can be proved", "It's {in black and white}.", "nero su bianco", "I want the offer {in black and white} before I accept."],
    ["fair wear and tear", "collocation", "the normal damage caused by everyday use over time, which tenants don't usually pay for", "{That's fair wear and tear}.", "normale usura", "Small scratches on the floor count as {fair wear and tear}."],
    ["with all due respect", "fixed phrase", "a formal phrase used before disagreeing or criticising", "A hundred and eighty pounds seems a lot, {with all due respect}.", "con tutto il rispetto", "{With all due respect}, I don't think you've read my report."],
    ["meet someone halfway", "idiom", "reach a compromise in which both people give something", "{Can we meet halfway?}", "venirsi incontro", "I can't pay the full price, but I'm happy to {meet you halfway}."],
    ["I can live with that.", "spoken English", "it's not perfect, but I accept it", "… {I can live with that.}", "Mi sta bene. / Posso accettarlo.", "“We'll leave at six instead of five.” “{I can live with that}.”"],
    ["I'll give you that.", "spoken English", "I admit that this (positive) point is true", "You've always paid the rent on time, {I'll give you that}.", "Questo te lo concedo.", "It's expensive, but it's beautiful, {I'll give you that}."],
    ["for the record", "fixed phrase", "so that it's officially stated or written down", "Could you confirm it by email, just {for the record}?", "per la cronaca, a verbale", "{For the record}, I never agreed to this."],
    ["get someone in", "phrasal verb", "ask a professional to come and do a job in your home", "I had to {get professionals in}.", "chiamare (un tecnico, una ditta)", "We had to {get a plumber in} to fix the leak."]
  ],

  practice: [
    { type: "match", title: "Reading the tone", instr: "How does each sentence sound? Match it with the best description.", options: [
      ["A", "firm disagreement, still polite"], ["B", "partial agreement before a 'but'"], ["C", "accepting a compromise without enthusiasm"], ["D", "inviting the other person to make an offer"], ["E", "formal softener before criticism"], ["F", "announcing a direct, possibly unwelcome message"]
    ], items: [
      ["“I take your point, but…”", "B", "Accept the argument, then object."],
      ["“That's where I really have to disagree.”", "A", "Clear and firm, without insults."],
      ["“I can live with that.”", "C", "Acceptable, not ideal."],
      ["“What did you have in mind?”", "D", "An invitation to propose."],
      ["“With all due respect, …”", "E", "Prepares the listener for criticism."],
      ["“I'll be straight with you.”", "F", "Honest, direct message coming."]
    ] },
    { type: "rewrite", title: "From blunt to diplomatic", instr: "Rewrite each blunt sentence so it's firm but polite, using the words in brackets.", items: [
      ["You're wrong about the painting. (quite / see)", ["That's not quite how I see it.", "That's not quite how I see the painting.", "That isn't quite how I see it."], "That's not quite how I see it: polite, clear disagreement."],
      ["OK, you're right about the blind. (fair)", ["To be fair, you're right about the blind.", "To be fair, you've got a point about the blind.", "Fair enough, you're right about the blind."], "To be fair / Fair enough introduce a concession."],
      ["Let's both give something. (halfway)", ["Can we meet halfway?", "Could we meet halfway?", "Let's meet halfway."], "Meet halfway = compromise."],
      ["Write it down so we have proof. (record)", ["Could you confirm it in writing, just for the record?", "Could you confirm it by email, just for the record?", "Could you put it in writing, just for the record?", "Can you confirm it by email for the record?", "Could you write it down, just for the record?"], "Just for the record = so there's an official version."],
      ["I didn't clean the oven well, it's true. (admit)", ["I'll admit I didn't clean the oven well.", "I'll admit I didn't clean the oven properly.", "I admit I didn't clean the oven well.", "I'll admit that I didn't clean the oven well."], "I'll admit… concedes a point."]
    ] },
    { type: "mc", kind: "bestResponse", title: "Your move", instr: "You are the tenant. Choose the most effective reply.", items: [
      ["Landlord: “I'm keeping £300 for repainting the whole flat.”", ["That's ridiculous. You're a thief.", "After three years, some marks are fair wear and tear. Repainting is normally the landlord's cost.", "OK, no problem."], 1, "Calm, specific, based on a principle."],
      ["Landlord: “I don't remember any damage to the sofa when you moved in.”", ["You have a bad memory.", "I appreciate that, but it's in the inventory, and I have photos from the first day.", "Maybe, I don't know."], 1, "Acknowledge, then use evidence."],
      ["Landlord: “The carpet is ruined.”", ["I'll admit there's a coffee stain, but 'ruined' isn't fair: it's one small mark.", "It's not my problem.", "No, it's perfect."], 0, "Concede the fact, challenge the exaggeration."],
      ["Landlord: “Fine. I'll return £900.” (You expected £1,000.)", ["Great, thanks!", "Could we meet halfway: £950?", "I'll call my lawyer."], 1, "A small, concrete counter-offer keeps the negotiation alive."]
    ] }
  ],

  roleplays: [
    { title: "Negotiating the deposit",
      situation: "Student A is a tenant who has just moved out. Student B is the landlord, who wants to keep part of the deposit. They meet at the flat to discuss the list of deductions.",
      goal: "Reach an agreement on every item on the list, with a final figure that both of you accept and confirm.",
      roles: [
        { name: "The tenant", brief: ["Deposit: €1,000. The landlord wants to keep €420: €150 cleaning, €120 a burnt kitchen worktop, €100 a broken lamp, €50 a missing key.", "Decide which items are fair and which you will challenge, and why.", "Concede at least one point to gain credibility.", "Propose a concrete compromise with numbers. Ask for written confirmation."], secret: "You have photos from the first day showing the worktop was already burnt, but they're on an old phone at home." },
        { name: "The landlord", brief: ["You need the money: the flat needs work before the next tenant arrives next week.", "Defend each deduction, but be ready to drop one if A has real evidence.", "You don't want a long official dispute.", "Accept only a compromise that gives you at least €250."], secret: "You found the missing key in a drawer this morning, but you haven't said so yet." }
      ],
      twist: "The new tenant arrives during the conversation and says: “Oh, the lamp works fine, I just changed the bulb.” React.",
      language: ["I'll be straight with you.", "To be fair,…", "I'll admit…", "I take your point, but…", "With all due respect,…", "That's where I really have to disagree.", "It's in black and white.", "Can we meet halfway?", "What did you have in mind?", "I can live with that.", "Just for the record,…"],
      variant: "A returns a second-hand laptop bought online, which doesn't work as described. B is the seller, who says it was working when it was sent." }
  ]
});
