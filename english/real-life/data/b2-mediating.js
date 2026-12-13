/* Real-Life English · B2 · Mediating between friends */
RL.add({
  id: "b2-mediating", band: "B2", level: 4, theme: "Relationships", time: 75,
  title: "Caught in the middle",
  situation: "Lily, Grace and Noah booked a holiday cottage in Cornwall with friends: £180 each, paid in advance by Lily. Grace cancelled two days before because of a work emergency and hasn't paid her share. Lily is furious. Noah, friends with both, persuades them to meet and talk.",
  skills: ["mediate between two people in conflict", "summarise and reframe what each person says", "express strong feelings without escalating", "find and agree on a fair solution"],
  speakers: {
    Noah: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "friend of both, the mediator" },
    Lily: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "paid for the cottage" },
    Grace: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "cancelled" }
  },
  lines: [
    ["Noah", "OK. Thanks for coming, both of you. {I'm not here to take sides}, I just hate seeing you two not speaking. {Can we agree to hear each other out?}"],
    ["Lily", "Fine."],
    ["Grace", "Sure."],
    ["Noah", "Lily, do you want to start?"],
    ["Lily", "Right. I paid the whole deposit for the cottage, nine hundred pounds, because everyone promised to pay me back. Grace dropped out two days before, and three weeks later I still haven't seen a penny. {It's not just about the money.} {It feels like} she just doesn't care."],
    ["Grace", "{That's not fair.} {Of course I care.} I had a crisis at work, I couldn't just…"],
    ["Noah", "{Hang on, Grace}, {you'll get your turn}, I promise. Lily, {if I've understood correctly}, what upset you most is the silence, more than the cancellation itself?"],
    ["Lily", "{Exactly.} Things happen. But a message saying “sorry, I'll pay you back by such and such a date” would have made all the difference."],
    ["Noah", "OK. Grace?"],
    ["Grace", "Look, I know I should have messaged. I was embarrassed. But {from my point of view}, I didn't go, so I didn't think I should pay the full amount. The others still had the whole cottage, and one less person sharing the kitchen."],
    ["Lily", "{You can't be serious.} The price was the same whether you came or not!"],
    ["Noah", "{Let's take a step back for a second.} {So what I'm hearing is}: Grace, you feel it's unfair to pay for something you didn't use. And Lily, you feel you shouldn't lose money because of someone else's decision. {Is that fair?}"],
    ["Grace", "{Yeah, that's about right.}"],
    ["Lily", "{More or less.}"],
    ["Noah", "{Grace, put yourself in Lily's shoes for a second.} If you'd booked it, and someone pulled out, would you expect to cover their share?"],
    ["Grace", "… No. {I suppose I wouldn't.} {Fair's fair.} OK, Lily, I'm sorry. I really should have said something sooner."],
    ["Lily", "{Thank you. That's all I wanted to hear, honestly.}"],
    ["Noah", "{Is there a middle ground} on the money? Grace, was the cancellation completely out of your hands?"],
    ["Grace", "Totally. My manager made me cover for a colleague. Actually, I might be able to claim some of it back from work, because it was their fault."],
    ["Lily", "{How about this}, then: you pay me the full hundred and eighty, and if your work gives you something back, that's yours. I don't want to make it complicated."],
    ["Grace", "{That's more than fair.} Can I pay half now and half when I get paid at the end of the month?"],
    ["Lily", "{That works.} {Just let me know if anything changes}, OK? That's the main thing."],
    ["Noah", "{So we're agreed?} Ninety now, ninety on the thirty-first, and you two talk to each other again."],
    ["Grace", "Agreed. And next time, I'm organising the holiday."],
    ["Lily", "{Deal!} Then you can chase everyone for the money."]
  ],

  listening: [
    { type: "mc", title: "First listening", items: [
      ["What is the conflict about?", ["Who will organise the next holiday.", "Grace hasn't paid her share of a holiday she cancelled.", "Lily didn't invite Grace."], 1, "Grace dropped out and hasn't paid her £180 share."],
      ["What upset Lily the most?", ["The cancellation.", "Grace's silence.", "The price of the cottage."], 1, "Noah: “what upset you most is the silence” – Lily: “Exactly.”"],
      ["Why didn't Grace think she should pay everything?", ["She didn't go, so she didn't use the cottage.", "She had already paid half.", "The cottage was dirty."], 0, "“I didn't go, so I didn't think I should pay the full amount.”"],
      ["What makes Grace change her mind?", ["Noah threatens her.", "Noah asks her to imagine being in Lily's position.", "Lily cries."], 1, "“Put yourself in Lily's shoes…” “I suppose I wouldn't.”"],
      ["What is the final agreement?", ["Grace pays nothing.", "Grace pays half now and half at the end of the month.", "Grace pays half, and Noah pays the rest."], 1, "“Ninety now, ninety on the thirty-first.”"]
    ] },
    { type: "match", title: "Noah's mediation", instr: "Match each of Noah's sentences with what he is doing.", options: [
      ["A", "setting the rules of the conversation"], ["B", "stopping an interruption fairly"], ["C", "checking he has understood one side"], ["D", "summarising both positions neutrally"], ["E", "helping one person see the other's point of view"], ["F", "looking for a compromise"]
    ], items: [
      ["“Can we agree to hear each other out?”", "A", "Ground rules: listen without interrupting."],
      ["“Hang on, Grace, you'll get your turn, I promise.”", "B", "Stops Grace but guarantees her turn."],
      ["“If I've understood correctly, what upset you most is the silence?”", "C", "Checking and naming the real issue."],
      ["“So what I'm hearing is: Grace, you feel… And Lily, you feel…”", "D", "Both sides, without judging."],
      ["“Grace, put yourself in Lily's shoes for a second.”", "E", "Perspective-taking."],
      ["“Is there a middle ground on the money?”", "F", "Moving to solutions."]
    ] },
    { type: "tf", ns: true, title: "Read between the lines", instr: "Think about what the speakers mean, not only what they say.", items: [
      ["Lily would have accepted a late payment if Grace had communicated.", true, "“A message saying… by such and such a date would have made all the difference.”"],
      ["Grace thinks Lily is exaggerating at first.", true, "“That's not fair. Of course I care.”"],
      ["Noah thinks Lily is completely right from the beginning.", false, "He insists he isn't taking sides and summarises both positions fairly."],
      ["Grace's work will definitely give her money back.", false, "“I might be able to claim some of it back.” It's only a possibility."],
      ["Lily wants to share any money Grace gets from work.", false, "“…if your work gives you something back, that's yours.”"],
      ["Grace and Lily have argued before.", null, "Nothing suggests this."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["Can we agree to hear each other", ["out"], "?", "Hear someone out = listen until they finish.", 0],
      ["Grace dropped", ["out"], "two days before.", "Drop out = stop taking part.", 4],
      ["Let's take a step", ["back"], "for a second.", "Take a step back = stop and look at the situation calmly.", 11],
      ["Grace, put yourself in Lily's", ["shoes"], "for a second.", "Put yourself in someone's shoes = imagine their situation.", 14],
      ["Is there a middle", ["ground"], "on the money?", "Middle ground = a compromise.", 17]
    ] }
  ],

  vocab: [
    ["take sides", "schierarsi, prendere le parti di qualcuno", "Noah isn't there to support one person.", "I don't want to take sides in their argument."],
    ["deposit", "acconto, caparra", "Money paid in advance to book something.", "We paid a 30% deposit for the hotel."],
    ["drop out", "ritirarsi", "Stop taking part in something.", "Two runners dropped out of the race."],
    ["a penny", "un centesimo", "Not a penny = no money at all.", "He hasn't paid me a penny."],
    ["furious", "furioso", "Extremely angry.", "She was furious when she saw the damage."],
    ["out of your hands", "fuori dal tuo controllo", "Something you couldn't control.", "The decision is out of my hands, I'm afraid."],
    ["cover for someone", "sostituire qualcuno (al lavoro)", "Do someone's work while they're away.", "Can you cover for me on Friday afternoon?"],
    ["chase someone for", "sollecitare qualcuno per", "Keep asking someone for something they owe you.", "I had to chase him for the money for weeks."]
  ],

  expressions: [
    { fn: "Setting up a mediation", note: "State that you're neutral and agree simple rules before the discussion starts.", items: [
      ["I'm not here to take sides.", "neutrality"],
      ["Can we agree to hear each other out?", "ground rules"],
      ["Hang on, you'll get your turn, I promise.", "managing interruptions"]
    ] },
    { fn: "Summarising and reframing", note: "Repeat what people mean, in neutral words. It shows they've been heard and reduces tension.", items: [
      ["If I've understood correctly, what upset you most is…", "checking"],
      ["So what I'm hearing is: …", "summarising both sides"],
      ["Is that fair?", "checking the summary"],
      ["Let's take a step back for a second.", "calming things down"]
    ] },
    { fn: "Expressing strong feelings without escalating", note: "Talk about how something feels to you, not about the other person's character.", items: [
      ["It's not just about the money.", "the real issue"],
      ["It feels like she just doesn't care.", "a feeling, not an accusation"],
      ["From my point of view, …", "your perspective"],
      ["That's not fair. / You can't be serious.", "strong reactions (use carefully)"]
    ] },
    { fn: "Moving towards a solution", note: "Ask for perspective, look for middle ground, propose, and confirm the agreement.", items: [
      ["Put yourself in her shoes for a second.", "perspective-taking"],
      ["Is there a middle ground?", "looking for compromise"],
      ["How about this, then: …", "proposal"],
      ["That's more than fair.", "accepting generously"],
      ["So we're agreed?", "confirming"]
    ] }
  ],

  natural: [
    ["take sides", "idiom", "support one person or group against another", "{I'm not here to take sides}.", "schierarsi", "Parents shouldn't {take sides} when their children argue."],
    ["hear someone out", "phrasal verb", "listen to someone until they have finished", "Can we agree to {hear each other out}?", "ascoltare fino in fondo", "Just {hear me out} before you say no."],
    ["not see a penny", "idiom", "receive no money at all", "I still {haven't seen a penny}.", "non vedere un centesimo", "He promised to pay, but I never {saw a penny}."],
    ["take a step back", "idiom", "stop for a moment and look at a situation calmly", "{Let's take a step back for a second.}", "fare un passo indietro", "When you're angry, {take a step back} before you reply."],
    ["put yourself in someone's shoes", "idiom", "imagine you are in someone else's situation", "{Put yourself in Lily's shoes} for a second.", "mettersi nei panni di qualcuno", "{Put yourself in my shoes}: what would you do?"],
    ["Fair's fair.", "spoken English", "it's only fair; I accept what is just", "{Fair's fair.} OK, Lily, I'm sorry.", "È giusto così.", "You cooked, so I'll wash up. {Fair's fair}."],
    ["middle ground", "collocation", "a position between two opposite views; a compromise", "{Is there a middle ground} on the money?", "via di mezzo, compromesso", "They found some {middle ground} after hours of discussion."],
    ["pull out", "phrasal verb", "decide not to take part (after agreeing)", "If someone {pulled out}, would you expect to cover their share?", "tirarsi indietro", "The sponsor {pulled out} a week before the event."]
  ],

  practice: [
    { type: "rewrite", title: "Mediator language", instr: "You're mediating. Rewrite each blunt sentence using the words in brackets.", items: [
      ["Stop talking, Tom. (Hang on / your turn)", ["Hang on, Tom, you'll get your turn.", "Hang on, Tom, you'll get your turn, I promise.", "Hang on, you'll get your turn."], "Hang on… you'll get your turn."],
      ["So you're angry because she didn't call. (If I've understood correctly)", ["If I've understood correctly, you're angry because she didn't call.", "If I've understood correctly, what upset you is that she didn't call."], "If I've understood correctly, …"],
      ["Think about how he feels. (shoes)", ["Put yourself in his shoes.", "Put yourself in his shoes for a second.", "Try to put yourself in his shoes."], "Put yourself in someone's shoes."],
      ["Let's calm down and look at this again. (step back)", ["Let's take a step back.", "Let's take a step back for a second.", "Let's take a step back and look at this again."], "Take a step back."],
      ["Is there a compromise? (middle ground)", ["Is there a middle ground?", "Is there any middle ground?", "Can we find a middle ground?"], "Middle ground."]
    ] },
    { type: "mc", kind: "naturalEnglish", title: "Escalating or calming?", instr: "Choose the sentence that helps the conversation most.", items: [
      ["You're angry with a friend who forgot to return your laptop.", ["You're so selfish.", "It feels like my things aren't important to you.", "You always do this."], 1, "Talk about the feeling, not the character."],
      ["Two friends are shouting at each other. You're mediating.", ["Be quiet, both of you!", "Can we agree to hear each other out?", "This is stupid."], 1, "Propose a rule."],
      ["You want to check you've understood someone.", ["So what I'm hearing is that you felt left out. Is that fair?", "So basically you're jealous.", "Whatever, I get it."], 0, "Neutral summary + check."],
      ["The other person accepts a generous offer.", ["That's more than fair.", "Fine, I guess.", "Finally."], 0, "Generous acceptance closes positively."],
      ["You want to show you're neutral.", ["I'm not here to take sides.", "I think you're both wrong.", "She's my best friend, but…"], 0, "Neutrality."]
    ] },
    { type: "match", title: "Problem and fair solution", instr: "Match each conflict with a fair middle-ground solution.", options: [
      ["A", "They take turns: one chooses this month, the other next month."], ["B", "She pays for the repair; he lends her the money until payday."], ["C", "They split the cost of the bigger room."], ["D", "He comes for the first hour and leaves before the speeches."]
    ], items: [
      ["Two flatmates want the same bigger bedroom.", "C", "Shared cost = fairness."],
      ["Two friends can never agree on which film to watch.", "A", "Taking turns."],
      ["She broke his bike but can't pay now.", "B", "Responsibility + flexibility."],
      ["He doesn't want to go to his colleague's long retirement party.", "D", "Partial participation."]
    ] }
  ],

  roleplays: [
    { title: "The mediator",
      situation: "Groups of three: two friends (A and B) are in conflict; C is a friend of both who mediates. Choose: an unpaid debt; a secret that was told; a shared project where one person did all the work; two flatmates and a pet one of them brought home without asking.",
      goal: "C helps A and B listen to each other, name the real issue and agree on a concrete, fair solution. Everyone must be able to repeat the agreement at the end.",
      roles: [
        { name: "Friend A (feels wronged)", brief: ["Explain what happened and how it made you feel.", "Say what really hurt (often not the obvious thing).", "Use: It's not just about… / It feels like…", "Be ready to accept an apology and a fair solution."], secret: "You also did something wrong in this story. Admit it only if B mentions it." },
        { name: "Friend B (the other side)", brief: ["You think your side is reasonable: explain your point of view.", "React strongly once (That's not fair!), then calm down.", "When C asks you to put yourself in A's shoes, reconsider.", "Propose something to repair the situation."] },
        { name: "The mediator", brief: ["Say you're neutral and set a rule: hear each other out.", "Stop interruptions fairly.", "Summarise each side (If I've understood correctly… / So what I'm hearing is…).", "Ask perspective questions, look for middle ground, confirm the final agreement."] }
      ],
      twist: "Just as they're reaching an agreement, A finds out that B told other people about the conflict. C must stop the argument from starting again.",
      language: ["I'm not here to take sides.", "Can we agree to hear each other out?", "Hang on, you'll get your turn.", "If I've understood correctly,…", "So what I'm hearing is…", "Is that fair?", "It's not just about…", "It feels like…", "From my point of view,…", "Let's take a step back.", "Put yourself in… shoes.", "Is there a middle ground?", "So we're agreed?"],
      variant: "At work: C is a team leader mediating between two colleagues who disagree about who should present the project to the client." }
  ]
});
