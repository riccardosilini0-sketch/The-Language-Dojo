/* Real-Life English · B2 · The project is behind schedule */
RL.add({
  id: "b2-behind-schedule", band: "B2", level: 4, theme: "Work", time: 75,
  title: "We're behind schedule",
  situation: "A small digital agency in Manchester is building a booking app for a chain of climbing gyms. The launch is in three weeks, but the project is late. Rachel, the project manager, calls an urgent meeting with Dev, the developer, and Nadia, the designer.",
  skills: ["interrupt and take the floor in a meeting", "react to criticism without becoming defensive", "propose and evaluate alternatives", "mediate, set rules and summarise decisions"],
  speakers: {
    Rachel: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "project manager" },
    Dev: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "app developer" },
    Nadia: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "designer" }
  },
  lines: [
    ["Rachel", "Right, thanks for joining {at such short notice}. {I'll cut to the chase}: we're {behind schedule}. The client wants to launch on the first of June, and according to the board we're about two weeks behind."],
    ["Dev", "Two weeks is optimistic, {if I'm honest}. The payment system still crashes on older phones, and we haven't even started on the…"],
    ["Nadia", "Sorry, {can I just jump in there}? Part of the delay is because the client changed the booking screens twice last month. {That's not on us.}"],
    ["Rachel", "Nobody's blaming anyone, Nadia. I just need to {get a clear picture of} where we are. Dev, {you were saying}?"],
    ["Dev", "Yeah. {What I mean is}, even without any new changes, the payment bugs alone will take at least a week to fix. And then everything needs testing again."],
    ["Rachel", "OK. So, realistically, what are our options?"],
    ["Nadia", "Well, the obvious one is to {push back} the launch."],
    ["Rachel", "{That's the last thing the client wants.} They've already booked a big advertising campaign for June."],
    ["Dev", "Then we need to cut something. Do we really need the loyalty programme in the first version? It's a huge piece of work and, {let's face it}, nobody collects loyalty points in the first month anyway."],
    ["Nadia", "{I'm not so sure.} The client sees the loyalty programme as the main {selling point}. If we drop it, they'll {go mad}."],
    ["Dev", "Not if we present it the right way. We could launch with the core features, booking and payments, and add the loyalty programme in an update a month later."],
    ["Rachel", "Hmm. {That's not a bad idea.} A launch in two phases. Nadia, {how would you feel about that}?"],
    ["Nadia", "Honestly? I'd feel better if we'd raised this earlier. But if it means we launch something that actually works, {I'm on board}. {As long as} we're the ones who explain it to the client, not the sales team."],
    ["Rachel", "Agreed. I'll set up a call with the client tomorrow, and I'd like you both to be there. Dev, can you give me a realistic estimate for the payments fix by the end of today?"],
    ["Dev", "Sure. And I'd like to {bring in} Sam from the other team for a week, if that's possible. Two people on the bugs would make a big difference."],
    ["Rachel", "{Leave it with me}, I'll talk to his manager. One more thing: from now on, any change the client asks for goes through me first. We can't keep {moving the goalposts}."],
    ["Nadia", "{Fine by me.} That's exactly what I was trying to say earlier."],
    ["Rachel", "{Point taken.} OK, so just to make sure we're all {on the same page}: payments first, loyalty in version two, and I deal with the client. Let's {touch base} on Friday and see where we are."],
    ["Dev", "{Sounds like a plan.}"]
  ],

  listening: [
    { type: "mc", title: "First listening: the meeting", items: [
      ["What is the main problem?", ["The client wants to cancel the project.", "The project won't be ready for the launch date.", "The team has lost a developer."], 1, "“We're behind schedule… according to the board we're about two weeks behind.”"],
      ["Why is pushing back the launch a bad option?", ["The client has already paid for advertising in June.", "The gyms close in July.", "The team is going on holiday."], 0, "“They've already booked a big advertising campaign for June.”"],
      ["What does Dev propose?", ["Working at weekends.", "Launching without the loyalty programme and adding it later.", "Changing the payment system completely."], 1, "“We could launch with the core features… and add the loyalty programme in an update a month later.”"],
      ["What does Rachel decide about future changes requested by the client?", ["The team will refuse all changes.", "Changes must be approved by her first.", "Nadia will decide."], 1, "“From now on, any change the client asks for goes through me first.”"],
      ["When will they meet again?", ["Tomorrow.", "On Friday.", "In a month."], 1, "“Let's touch base on Friday.” Tomorrow is the call with the client."]
    ] },
    { type: "match", title: "Who says or thinks what?", instr: "Match each idea with the person who expresses it.", options: [["R", "Rachel"], ["D", "Dev"], ["N", "Nadia"]], items: [
      ["The delay is partly the client's fault.", "N", "“Part of the delay is because the client changed the booking screens twice.”"],
      ["Two weeks is not a realistic estimate of the delay.", "D", "“Two weeks is optimistic, if I'm honest.”"],
      ["People don't use loyalty points at the beginning.", "D", "“…nobody collects loyalty points in the first month anyway.”"],
      ["The client will be very unhappy without the loyalty programme.", "N", "“If we drop it, they'll go mad.”"],
      ["Another colleague should help with the bugs.", "D", "“I'd like to bring in Sam from the other team for a week.”"],
      ["The meeting is not about finding someone to blame.", "R", "“Nobody's blaming anyone, Nadia.”"]
    ] },
    { type: "tf", ns: true, title: "Read between the lines", instr: "Think about attitudes and implications, not only facts.", items: [
      ["Nadia is a little annoyed that the problem wasn't discussed sooner.", true, "“I'd feel better if we'd raised this earlier.”"],
      ["Nadia accepts Dev's plan without any conditions.", false, "She sets a condition: “As long as we're the ones who explain it to the client, not the sales team.”"],
      ["Rachel thinks Nadia's earlier point about client changes was valid.", true, "“Point taken” answers Nadia's comment that this is what she was trying to say earlier."],
      ["Sam has agreed to join the project.", false, "Rachel still has to talk to his manager: “Leave it with me.”"],
      ["The climbing gyms are already using an older version of the app.", null, "Nothing in the meeting tells us this."],
      ["At the end, everyone agrees on the plan.", true, "Rachel summarises, and Dev replies “Sounds like a plan”; Nadia has already said she's on board."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Managing people", instr: "What is the speaker really doing?", items: [
      ["Nadia interrupts Dev: “Sorry, can I just jump in there?” Why?", ["She wants to correct a technical detail.", "She wants to make clear that the delay is not only the team's fault.", "She wants to end the meeting."], 1, "She defends the team (and herself) before blame is assigned."],
      ["Rachel: “Nobody's blaming anyone, Nadia. … Dev, you were saying?”", ["She ignores Nadia.", "She calms the tension and gives the floor back to Dev.", "She criticises Dev."], 1, "Classic mediation: reassure, then return to the person who was interrupted."],
      ["Dev: “…and, let's face it, nobody collects loyalty points in the first month anyway.”", ["He's asking a question.", "He's presenting his opinion as an obvious fact to persuade the others.", "He's apologising."], 1, "Let's face it presents something as an undeniable reality: a persuasive device."],
      ["Rachel: “Nadia, how would you feel about that?”", ["She's checking whether a key person agrees before deciding.", "She's asking about Nadia's health.", "She's criticising Nadia."], 0, "Asking for buy-in from the person who objected makes the decision stronger."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["Right, thanks for joining at such short", ["notice"], ".", "At short notice = with very little warning.", 0],
      ["Well, the obvious one is to push", ["back"], "the launch.", "Push back = postpone, move to a later date.", 6],
      ["The client sees the loyalty programme as the main selling", ["point"], ".", "Selling point = the feature that makes people want to buy something.", 9],
      ["But if it means we launch something that actually works, I'm on", ["board"], ".", "Be on board = support a plan.", 12],
      ["We can't keep moving the", ["goalposts"], ".", "Move the goalposts = change the rules or targets while something is happening.", 15],
      ["Let's touch", ["base"], "on Friday and see where we are.", "Touch base = make contact again briefly to update each other.", 17]
    ] }
  ],

  vocab: [
    ["behind schedule", "in ritardo (sul programma)", "The project is later than planned. The opposite: ahead of schedule, on schedule.", "Building work on the new stadium is six months behind schedule."],
    ["launch", "lancio (di un prodotto)", "The day the app becomes available to the public.", "The launch of the new phone was a huge event."],
    ["crash", "andare in crash, bloccarsi", "The payment system crashes on older phones: it stops working suddenly.", "My laptop crashed and I lost the whole essay."],
    ["bug", "errore (in un programma)", "A mistake in the code that causes a problem.", "The new update fixes several bugs."],
    ["loyalty programme", "programma fedeltà", "A system that rewards customers who come back (points, discounts).", "I've got a loyalty card for this café: the tenth coffee is free."],
    ["core features", "funzionalità principali", "The essential functions without which the product doesn't work.", "The free version only includes the core features."],
    ["estimate", "stima", "A calculation of how much time or money something will need.", "The builder gave us an estimate of £3,000."],
    ["campaign", "campagna (pubblicitaria)", "A series of planned advertising activities.", "The campaign starts on TV next week."]
  ],

  expressions: [
    { fn: "Opening and framing a meeting", note: "At B2 you can be direct without being rude: state the problem immediately, then invite contributions.", items: [
      ["Thanks for joining at such short notice.", "acknowledging the effort"],
      ["I'll cut to the chase: we're behind schedule.", "getting straight to the point"],
      ["I just need to get a clear picture of where we are.", "setting a neutral goal"],
      ["Realistically, what are our options?", "moving to solutions"]
    ] },
    { fn: "Interrupting and handling interruptions", note: "Interrupting is acceptable in British meetings if it's short and signalled. If you're interrupted, you can take the floor back politely.", items: [
      ["Sorry, can I just jump in there?", "interrupting"],
      ["Dev, you were saying?", "giving the floor back"],
      ["What I mean is, …", "clarifying after an interruption"],
      ["That's exactly what I was trying to say earlier.", "reclaiming a point that was ignored"]
    ] },
    { fn: "Defending yourself without attacking", note: "Separate facts from blame. A short, factual statement is more effective than a long justification.", items: [
      ["Part of the delay is because the client changed the screens twice.", "a fact"],
      ["That's not on us.", "informal: that's not our responsibility"],
      ["Nobody's blaming anyone.", "de-escalating"],
      ["Point taken.", "accepting criticism briefly"]
    ] },
    { fn: "Proposing and evaluating options", note: "Present the option, then its benefit. When evaluating, hedge (not a bad idea, I'm not so sure) rather than reject outright.", items: [
      ["Do we really need the loyalty programme in the first version?", "questioning an assumption"],
      ["We could launch with the core features and add it later.", "proposal"],
      ["That's the last thing the client wants.", "strong objection"],
      ["I'm not so sure.", "soft objection"],
      ["That's not a bad idea.", "British understatement: it's a good idea"]
    ] },
    { fn: "Getting agreement and summarising", note: "Check that the person who objected agrees, set rules for the future, and close with a summary everyone can confirm.", items: [
      ["How would you feel about that?", "checking agreement"],
      ["I'm on board, as long as…", "agreement with a condition"],
      ["From now on, any change goes through me first.", "setting a rule"],
      ["Just to make sure we're all on the same page: …", "summary"],
      ["Sounds like a plan.", "informal agreement to close"]
    ] }
  ],

  natural: [
    ["cut to the chase", "idiom", "get straight to the most important point", "{I'll cut to the chase}: we're behind schedule.", "venire al dunque", "I haven't got much time, so let's {cut to the chase}."],
    ["jump in", "phrasal verb", "interrupt or join a conversation suddenly", "Sorry, can I just {jump in} there?", "intervenire, inserirsi", "Feel free to {jump in} if you have a question."],
    ["That's not on us.", "spoken English", "that's not our fault / responsibility (informal)", "The client changed the screens twice. {That's not on us.}", "Non è colpa nostra.", "The supplier sent the wrong parts – {that's not on us}."],
    ["push back", "phrasal verb", "postpone; move to a later time", "The obvious option is to {push back} the launch.", "rinviare, posticipare", "The meeting's been {pushed back} to Thursday."],
    ["let's face it", "fixed phrase", "let's accept a reality that may be unpleasant", "{Let's face it}, nobody collects loyalty points in the first month anyway.", "ammettiamolo, diciamocelo", "{Let's face it}, we're not going to finish this today."],
    ["go mad", "spoken English", "become very angry (British, informal); it can also mean become very excited", "If we drop it, they'll {go mad}.", "andare su tutte le furie", "My dad {went mad} when he saw the phone bill."],
    ["be on board", "idiom", "support a plan and agree to take part", "If it means we launch something that works, {I'm on board}.", "esserci, essere d'accordo", "We need the head teacher {on board} before we start."],
    ["move the goalposts", "idiom", "change the rules or targets of something while it's happening, unfairly", "We can't keep {moving the goalposts}.", "cambiare le regole in corsa", "Every time we finish, the boss {moves the goalposts}."],
    ["on the same page", "idiom", "in agreement; with the same understanding of the situation", "Just to make sure we're all {on the same page}: …", "allineati, sulla stessa lunghezza d'onda", "Before the presentation, let's make sure we're {on the same page}."],
    ["touch base", "idiom", "contact someone briefly to exchange news (business English)", "Let's {touch base} on Friday and see where we are.", "risentirsi, fare il punto", "I'll {touch base} with you after the client meeting."]
  ],

  practice: [
    { type: "match", title: "What's the function?", instr: "Match each sentence with what the speaker is doing in the meeting.", options: [
      ["A", "interrupting politely"], ["B", "de-escalating tension"], ["C", "questioning an assumption"], ["D", "agreeing with a condition"], ["E", "summarising decisions"], ["F", "taking responsibility for a task"]
    ], items: [
      ["“If I could just come in here for a second…”", "A", "Another way to jump in."],
      ["“Let's not make this personal.”", "B", "It lowers the tension."],
      ["“Is it really essential to have it from day one?”", "C", "It challenges what everyone takes for granted."],
      ["“Fine, provided we get extra time for testing.”", "D", "Provided = as long as."],
      ["“So, to recap: …”", "E", "Recap = summarise."],
      ["“Leave it with me.”", "F", "I'll deal with it."]
    ] },
    { type: "rewrite", title: "Business English", instr: "Rewrite each sentence using the expression in brackets, keeping the meaning.", items: [
      ["We have to postpone the meeting until next week. (push back)", ["We have to push the meeting back until next week.", "We have to push back the meeting until next week.", "We have to push the meeting back to next week.", "We have to push back the meeting to next week.", "We need to push the meeting back until next week."], "Push back = postpone. With a noun object it can go in the middle or after."],
      ["Let me get straight to the point. (chase)", ["Let me cut to the chase.", "I'll cut to the chase."], "Cut to the chase."],
      ["They keep changing what they want from us. (goalposts)", ["They keep moving the goalposts.", "They keep moving the goalposts on us."], "Move the goalposts."],
      ["Let's check that we all understand the plan in the same way. (page)", ["Let's make sure we're all on the same page.", "Let's check we're all on the same page.", "Let's make sure we are all on the same page.", "Let's check that we're all on the same page."], "On the same page = sharing the same understanding."],
      ["I support the plan. (board)", ["I'm on board.", "I'm on board with the plan.", "I am on board with the plan."], "Be on board (with something)."],
      ["Let's speak again briefly on Monday. (base)", ["Let's touch base on Monday.", "Let's touch base again on Monday."], "Touch base."]
    ] },
    { type: "mc", kind: "naturalEnglish", title: "Understatement and tone", instr: "British English often says less than it means. Choose the best interpretation.", items: [
      ["Your manager reads your proposal and says: “That's not a bad idea.”", ["She thinks it's a bad idea.", "She likes it.", "She hasn't read it."], 1, "Not bad / not a bad idea usually means good."],
      ["A colleague says: “I'm not so sure about that.”", ["She disagrees, politely.", "She doesn't understand.", "She completely agrees."], 0, "A soft way of disagreeing."],
      ["Your boss says: “With respect, I think we need to look at this again.”", ["She is very pleased.", "She is quite strongly unhappy with it.", "She is joking."], 1, "With respect before a criticism often signals strong disagreement."],
      ["After your presentation, a client says: “Interesting… we'll think about it.”", ["They will probably accept.", "They may well not be convinced.", "They want a discount."], 1, "Interesting and we'll think about it can be polite ways of not saying no directly."],
      ["Someone says: “Could you possibly send it by tonight?”", ["It's an optional suggestion.", "It's a polite but real request.", "It's a question about your ability."], 1, "Could you possibly…? is a very polite request: the person expects you to do it."]
    ] }
  ],

  roleplays: [
    { title: "Crisis meeting",
      situation: "Groups of three or four. You are the team organising a three-day international school exchange: twenty students from Germany arrive in two weeks. Several things have gone wrong, and you have twelve minutes to decide what to do.",
      goal: "Agree on a realistic plan, decide who does what, and summarise the decisions at the end.",
      roles: [
        { name: "The coordinator (chair)", brief: ["Open the meeting: state the problem directly.", "Make sure everyone speaks; stop people blaming each other.", "Push the group towards a decision and summarise at the end."], secret: "The head teacher has told you that there's no extra money: any solution must cost nothing." },
        { name: "The logistics person", brief: ["Problem: three host families have cancelled. You need beds for three students.", "Propose at least two solutions and defend the one you prefer.", "You think the problem started because the coordinator chose the families too late: say so, tactfully."] },
        { name: "The activities person", brief: ["Problem: the museum visit planned for day 2 is impossible: the museum is closed for repairs.", "You'd like to replace it with a day trip that costs money.", "Interrupt if someone forgets your problem."] },
        { name: "The communication person (optional)", brief: ["The German school wants a final programme by tomorrow.", "You need clear decisions: ask questions until things are precise.", "Insist on one rule for the future."] }
      ],
      twist: "A message arrives: one of the German teachers says they could bring their own camping beds. Does this change the plan?",
      language: ["I'll cut to the chase.", "Can I just jump in there?", "What I mean is…", "That's not on us.", "Nobody's blaming anyone.", "Let's face it,…", "That's not a bad idea.", "I'm on board, as long as…", "Leave it with me.", "Just to make sure we're all on the same page…"],
      variant: "Sports team meeting: the tournament is next weekend, two players are injured and the coach wants to change the tactics. Players and coach discuss." }
  ]
});
