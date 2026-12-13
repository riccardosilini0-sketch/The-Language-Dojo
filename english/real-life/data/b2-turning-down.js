/* Real-Life English · B2 · Turning down an offer */
RL.add({
  id: "b2-turning-down", band: "B2", level: 4, theme: "Work", time: 70,
  title: "This hasn't been an easy decision",
  situation: "Beatrice, a recent graduate, accepted a job offer at a London marketing agency last week. Two days ago she got another offer, closer to home, which she prefers. She phones Simon, the agency's head of recruitment, to say no.",
  skills: ["deliver bad news politely and clearly", "explain a decision without over-justifying it", "resist persuasion without sounding ungrateful", "end a conversation on good terms"],
  speakers: {
    Simon: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "head of recruitment" },
    Beatrice: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "graduate" }
  },
  lines: [
    ["Simon", "Beatrice, hi! Good to hear from you. Are you getting excited about the start date?"],
    ["Beatrice", "Hi, Simon. {Actually, that's why I'm calling.} {I'm afraid I've got some news you might not be happy about.}"],
    ["Simon", "Oh. Go on."],
    ["Beatrice", "{This hasn't been an easy decision}, but {I've decided not to take up the offer}. I've accepted a position with a company in Milan."],
    ["Simon", "I see. {Well, I'm sorry to hear that.} {Can I ask what swung it?}"],
    ["Beatrice", "Of course. {It's nothing to do with} the agency. Honestly, I loved meeting the team. It's mainly personal: my father hasn't been well, and the new job means I can be near my family."],
    ["Simon", "{That's completely understandable.} Family comes first. But is there anything we could do to change your mind? We could look at the salary again, or perhaps a hybrid arrangement, with some weeks working remotely?"],
    ["Beatrice", "{That's really generous of you}, and {I'm flattered}. {But I'm afraid my mind's made up.} Even with remote working, I'd need to be in London most of the time, and that's the part that doesn't work for me right now."],
    ["Simon", "OK. {I won't push it.} I'll admit {I'm disappointed}, though. You were our first choice."],
    ["Beatrice", "{That means a lot}, and {I feel bad about the timing}, especially after I'd said yes. {I wanted to tell you as soon as I'd decided}, so you'd still have time to contact the other candidates."],
    ["Simon", "{I appreciate that.} It does make things easier for us. Some people just send an email, or don't say anything at all."],
    ["Beatrice", "I'd hate to do that. {I'll confirm it in writing} this afternoon, so it's official."],
    ["Simon", "Thanks. And Beatrice, {just so you know}, {our door is always open}. If things change in a year or two, get in touch."],
    ["Beatrice", "Thank you, I really will. {I'd hate to burn any bridges.} It's an agency I'd love to work for one day."],
    ["Simon", "{No hard feelings}, honestly. I hope your father gets better soon, and good luck in Milan."],
    ["Beatrice", "Thank you, Simon. {I'm very grateful} for everything, and for being so understanding."],
    ["Simon", "Not at all. {Take care.}"]
  ],

  listening: [
    { type: "mc", title: "First listening", items: [
      ["Why does Beatrice phone Simon?", ["To ask about the start date.", "To say she won't take the job.", "To ask for a higher salary."], 1, "“I've decided not to take up the offer.”"],
      ["What is the main reason for her decision?", ["She didn't like the team.", "She wants to be near her family.", "The salary was too low."], 1, "“My father hasn't been well, and the new job means I can be near my family.”"],
      ["What does Simon offer to change her mind?", ["A better position.", "More money or some remote working.", "A start date a year later."], 1, "“We could look at the salary again, or perhaps a hybrid arrangement.”"],
      ["Why doesn't the hybrid arrangement work for her?", ["She doesn't like working from home.", "She would still need to be in London most of the time.", "Her new company doesn't allow it."], 1, "“…I'd need to be in London most of the time.”"],
      ["How does the conversation end?", ["On good terms.", "With an argument.", "Simon hangs up."], 0, "“No hard feelings… good luck in Milan.”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["Beatrice had already accepted the London job.", true, "Situation; and “especially after I'd said yes”."],
      ["Beatrice was the agency's first choice.", true, "“You were our first choice.”"],
      ["The Milan job pays more.", null, "Salary in Milan is not mentioned."],
      ["Simon is happy that Beatrice called rather than emailing.", true, "“Some people just send an email, or don't say anything at all.”"],
      ["Beatrice will never consider working for the agency.", false, "“It's an agency I'd love to work for one day.”"],
      ["Beatrice will send written confirmation the following week.", false, "“…this afternoon.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Softening and resisting", instr: "What is the effect of each sentence?", items: [
      ["“I'm afraid I've got some news you might not be happy about.”", ["It prepares the listener for bad news.", "It's an apology for being late.", "It's a question."], 0, "A warning sentence softens the impact of bad news."],
      ["“It's nothing to do with the agency.”", ["She makes clear that the decision isn't a criticism.", "She criticises the agency.", "She changes the subject."], 0, "It protects the relationship."],
      ["“That's really generous of you, and I'm flattered. But I'm afraid my mind's made up.”", ["Thanks + appreciation + a clear, final no.", "She's still undecided.", "She accepts the new offer."], 0, "Resisting persuasion without seeming ungrateful."],
      ["Simon: “I won't push it.”", ["He accepts her decision and stops trying to persuade her.", "He threatens her.", "He'll push her to decide later."], 0, "Push it = keep insisting."],
      ["“I'd hate to burn any bridges.”", ["She wants to keep a good relationship for the future.", "She's worried about a fire.", "She refuses to work in London."], 0, "Burn bridges = destroy a relationship so you can't go back."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["I've decided not to take", ["up"], "the offer.", "Take up an offer = accept it.", 3],
      ["Can I ask what", ["swung"], "it?", "Swing it (swung) = be the deciding factor.", 4],
      ["But I'm afraid my mind's", ["made up"], ".", "My mind's made up = I've decided, and won't change.", 7],
      ["I feel bad about the", ["timing"], ", especially after I'd said yes.", "Timing = when something happens.", 9],
      ["No hard", ["feelings"], ", honestly.", "No hard feelings = I'm not angry with you.", 14]
    ] }
  ],

  vocab: [
    ["job offer", "offerta di lavoro", "Beatrice had an offer and accepted it.", "She got three job offers after graduating."],
    ["take up (an offer)", "accettare (un'offerta)", "Decide not to take up = refuse.", "Fewer than half the students took up the offer of free lessons."],
    ["position", "posizione, posto", "A job in an organisation (formal).", "She's applied for a position in the finance department."],
    ["remotely / hybrid", "da remoto / ibrido", "Working remotely = from home; hybrid = partly at home, partly in the office.", "I work remotely on Mondays and Fridays."],
    ["flattered", "lusingato", "Pleased because someone shows they value you.", "I'm flattered you asked me to give the speech."],
    ["disappointed", "deluso", "Sad because something didn't happen as hoped. Not delusional (= illuso).", "We were disappointed with the results."],
    ["candidate", "candidato/a", "A person applying for a job.", "We've interviewed six candidates."],
    ["grateful", "grato, riconoscente", "Feeling thanks.", "I'm grateful for all your help."]
  ],

  expressions: [
    { fn: "Delivering bad news", note: "Prepare the listener, state the decision clearly, then give a short reason.", items: [
      ["Actually, that's why I'm calling.", "introducing the reason for the call"],
      ["I'm afraid I've got some news you might not be happy about.", "warning"],
      ["This hasn't been an easy decision, but…", "showing it was difficult"],
      ["I've decided not to take up the offer.", "the decision, clearly"]
    ] },
    { fn: "Explaining without over-justifying", note: "One clear reason is more convincing than many excuses.", items: [
      ["It's nothing to do with the agency.", "protecting the relationship"],
      ["It's mainly personal: …", "the reason"],
      ["I wanted to tell you as soon as I'd decided.", "showing respect"],
      ["I feel bad about the timing.", "acknowledging the inconvenience"]
    ] },
    { fn: "Resisting persuasion", note: "Thank, show appreciation, then repeat the decision firmly.", items: [
      ["That's really generous of you, and I'm flattered.", "appreciation"],
      ["But I'm afraid my mind's made up.", "final decision"],
      ["That's the part that doesn't work for me right now.", "a precise reason"]
    ] },
    { fn: "Ending on good terms", note: "Keep the door open for the future and thank sincerely.", items: [
      ["I'll confirm it in writing this afternoon.", "making it official"],
      ["I'd hate to burn any bridges.", "keeping the relationship"],
      ["I'm very grateful for everything.", "thanking"],
      ["Our door is always open. / No hard feelings.", "the other person's positive reply"]
    ] },
    { fn: "Reacting to bad news (the other side)", note: "Professional reactions: accept, ask, try once, then let go.", items: [
      ["I'm sorry to hear that.", ""],
      ["Can I ask what swung it?", "asking for the reason"],
      ["Is there anything we could do to change your mind?", "one attempt"],
      ["I won't push it.", "accepting"],
      ["I appreciate that.", "thanking for honesty"]
    ] }
  ],

  natural: [
    ["take up an offer", "collocation", "accept an offer", "I've decided not to {take up the offer}.", "accettare un'offerta", "I'd love to {take up your offer} of a lift."],
    ["what swung it", "idiom", "the factor that decided something", "Can I ask {what swung it}?", "cosa ti ha fatto decidere", "The garden {swung it} for us: we bought the house."],
    ["My mind's made up.", "spoken English", "I've decided and won't change my decision", "{But I'm afraid my mind's made up.}", "Ho deciso. / Ormai ho deciso.", "Don't try to persuade me, {my mind's made up}."],
    ["push it", "spoken English", "keep insisting", "{I won't push it.}", "insistere", "I asked once, but I didn't {push it}."],
    ["That means a lot.", "spoken English", "that's very important to me (thanks for saying it)", "{That means a lot}.", "Significa molto per me.", "“I'm proud of you.” “{That means a lot}.”"],
    ["burn your bridges", "idiom", "destroy a relationship so that you can't go back", "{I'd hate to burn any bridges.}", "tagliarsi i ponti alle spalle", "Don't insult your boss when you leave. Never {burn your bridges}."],
    ["Our door is always open.", "idiom", "you're always welcome to come back", "{Our door is always open.}", "La nostra porta è sempre aperta.", "If you need advice, {my door is always open}."],
    ["No hard feelings.", "fixed phrase", "I'm not angry or offended", "{No hard feelings}, honestly.", "Nessun rancore.", "You won fair and square. {No hard feelings}!"]
  ],

  practice: [
    { type: "order", title: "Declining an invitation to speak", instr: "Put the conversation in order.", items: [
      ["A", "Hi, Maria. Actually, I'm calling about the conference."],
      ["B", "Oh good, are you all set for your talk?"],
      ["A", "I'm afraid that's the thing. I'm really sorry, but I won't be able to speak this year."],
      ["B", "Oh no. Is there anything we could do to make it work? Maybe a shorter slot?"],
      ["A", "That's very kind, but I'm afraid my mind's made up. I just can't fit it in."],
      ["B", "OK, I won't push it. Maybe next year?"],
      ["A", "I'd love that. Thanks for understanding."]
    ], why: "Reason for call → question → bad news → attempt to persuade → firm no → acceptance → positive close." },
    { type: "rewrite", title: "Softer, but clear", instr: "Rewrite each sentence using the words in brackets.", items: [
      ["I'm not accepting the job. (decided / take up)", ["I've decided not to take up the offer.", "I've decided not to take up the job.", "I have decided not to take up the offer."], "Decide not to + take up the offer."],
      ["Don't try to change my decision. (mind / made up)", ["I'm afraid my mind's made up.", "My mind's made up.", "I'm afraid my mind is made up."], "My mind's made up."],
      ["It's not because of you. (nothing to do with)", ["It's nothing to do with you.", "It has nothing to do with you."], "It's nothing to do with…"],
      ["I don't want to ruin our relationship. (burn)", ["I'd hate to burn any bridges.", "I don't want to burn any bridges.", "I'd hate to burn my bridges."], "Burn bridges."],
      ["What made you decide? (swung)", ["Can I ask what swung it?", "What swung it?", "May I ask what swung it?"], "What swung it?"]
    ] },
    { type: "mc", kind: "bestResponse", title: "Choose the best response", instr: "Choose the most appropriate reply.", items: [
      ["A friend offers to pay for your concert ticket, but you've decided not to go.", ["That's really generous of you, but I'm afraid I've decided not to go.", "No, I don't want it.", "Maybe, I'll think about it forever."], 0, "Appreciation + clear decision."],
      ["Your boss says: “I'm disappointed you're leaving.”", ["That's your problem.", "I understand, and I feel bad about the timing. I've really enjoyed working here.", "I'm disappointed too, with you."], 1, "Acknowledge and keep good relations."],
      ["You decline an offer and the other person says: “Is there anything we could do to change your mind?”", ["That's very kind, but I'm afraid my mind's made up.", "Yes, give me more money.", "I don't know, try."], 0, "Firm but grateful."],
      ["The other person says: “No hard feelings.”", ["Thank you, I really appreciate that.", "Feelings are hard.", "Good, because I wasn't sorry."], 0, "Thank them."]
    ] }
  ],

  roleplays: [
    { title: "Saying no gracefully",
      situation: "Student A has to say no to something they had already agreed to, and must tell Student B. Choose: a summer job you accepted; a place in a sports team; being the best man/maid of honour at a cousin's wedding; leading a school project.",
      goal: "A delivers the news clearly and kindly, resists B's attempts to persuade, and ends the conversation on good terms.",
      roles: [
        { name: "The person saying no", brief: ["Prepare the listener for bad news, then state your decision clearly.", "Give one main reason. Don't invent lots of excuses.", "B will try to change your mind twice: thank them, but stay firm.", "Offer something to make it easier for B (time, a replacement, help) and close positively."] },
        { name: "The person hearing it", brief: ["React with surprise and disappointment, but stay professional or friendly.", "Ask what swung it.", "Try twice to change A's mind with two different offers.", "Then accept, and decide whether to say 'our door is always open'."], secret: "You had already told other people that A was involved. Say it at the right moment: it makes A feel worse." }
      ],
      twist: "Halfway through, B makes an offer that is genuinely tempting. A must decide on the spot: still no, or reconsider?",
      language: ["Actually, that's why I'm calling.", "I'm afraid I've got some news…", "This hasn't been an easy decision, but…", "I've decided not to…", "It's nothing to do with…", "That's really generous of you, but…", "I'm afraid my mind's made up.", "I feel bad about the timing.", "I'd hate to burn any bridges.", "No hard feelings.", "Can I ask what swung it?", "I won't push it."],
      variant: "Write it, then say it: A writes a short email declining, then calls B to discuss it." }
  ]
});
