/* Real-Life English · B2 · A structured debate */
RL.add({
  id: "b2-debate", band: "B2", level: 4, theme: "School and society", time: 75,
  title: "Phones in schools: the debate",
  situation: "At the school debating club, two students debate the motion “Smartphones should be banned for the whole school day”. Hana is for the motion, Josh is against it. Mr Evans, a teacher, chairs the debate.",
  skills: ["present an argument and support it", "concede a point and counter-argue", "challenge generalisations and ask for evidence", "take the floor and keep it, politely"],
  speakers: {
    Evans: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "teacher, chairs the debate (Mr Evans)" },
    Hana: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "for the ban" },
    Josh: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "against the ban" }
  },
  lines: [
    ["Evans", "Right, let's begin. The motion is: “Smartphones should be banned for the whole school day.” Hana, you're proposing. {Two minutes, please.}"],
    ["Hana", "Thank you. {I'd like to start with} a simple question: how many times did you check your phone during the last lesson? {The way I see it}, phones in school do three kinds of damage: to concentration, to friendships at break time, and to people who are bullied online, who can't escape it even at school. {There's no denying that} a phone on the desk is a distraction, even when it's switched off. And the government guidance in England already recommends keeping phones out of the whole school day."],
    ["Evans", "Thank you, Hana. Josh, your reply."],
    ["Josh", "Thanks. {First of all}, {I agree with Hana on one thing}: phones shouldn't be used in lessons without a reason. But {banning them for the whole day goes much too far}. Phones are how we pay for lunch, check the bus times, contact our parents. Some students have carers or medical apps. {And let's be honest}, if school is supposed to prepare us for life, shouldn't we learn to manage technology, not just hide it?"],
    ["Hana", "{Can I come back on that?}"],
    ["Evans", "{Briefly}, please."],
    ["Hana", "{That's a valid point} about medical apps, {but} schools can make exceptions for those. {It doesn't justify} giving every student a phone all day."],
    ["Josh", "{Sorry, if I could just finish my point}… Exceptions are fine on paper, but they single people out. Imagine being the only one with a phone because you're diabetic."],
    ["Hana", "{With respect}, that's a rather extreme example. Most students don't need a phone for medical reasons. They need it for social media."],
    ["Josh", "{That's a bit of a sweeping generalisation}, isn't it? {Correct me if I'm wrong, but} you haven't shown any evidence that grades actually go up when phones are banned."],
    ["Hana", "{Fair point}: {the research on grades is mixed}, I'll admit that. But teachers and students in schools with bans often report calmer breaks, and more people actually talking to each other."],
    ["Josh", "{Even if we accept that}, there are other ways to get there. Phone-free lessons, phone lockers that open at lunch, clear consequences for misuse. {You don't need} a total ban."],
    ["Evans", "We're running out of time, so {could you each sum up in one sentence}? Hana first."],
    ["Hana", "{The bottom line is}: school should be the one place where young people get a break from their screens."],
    ["Josh", "{And for me}, the answer to bad habits is teaching good ones, not pretending the technology doesn't exist."],
    ["Evans", "Thank you both. {Excellent arguments on both sides.} Now, let's open the floor to the audience…"]
  ],

  listening: [
    { type: "match", title: "Whose argument?", instr: "Match each argument with the speaker who makes it.", options: [["H", "Hana"], ["J", "Josh"]], items: [
      ["Phones are a distraction even when they're switched off.", "H", "“There's no denying that a phone on the desk is a distraction, even when it's switched off.”"],
      ["Students use phones to pay, check buses and contact parents.", "J", "“Phones are how we pay for lunch, check the bus times, contact our parents.”"],
      ["Victims of online bullying can't escape it at school.", "H", "“…people who are bullied online, who can't escape it even at school.”"],
      ["School should teach students to manage technology.", "J", "“Shouldn't we learn to manage technology, not just hide it?”"],
      ["Exceptions can make some students feel different.", "J", "“They single people out.”"],
      ["Breaks become calmer when phones are banned.", "H", "“…schools with bans often report calmer breaks.”"]
    ] },
    { type: "mc", title: "Understanding the debate", items: [
      ["On what point do Hana and Josh agree?", ["Phones should be banned all day.", "Phones shouldn't be used in lessons without a reason.", "Phones improve grades."], 1, "Josh: “I agree with Hana on one thing: phones shouldn't be used in lessons without a reason.”"],
      ["What does Hana admit?", ["That the research on grades is mixed.", "That bans don't work.", "That students need phones for medical reasons."], 0, "“The research on grades is mixed, I'll admit that.”"],
      ["What alternatives to a total ban does Josh propose?", ["Phone-free lessons, lockers that open at lunch, consequences for misuse.", "Only allowing phones for older students.", "Fines for parents."], 0, "His list in the final exchange."],
      ["What is Hana's final message?", ["School should give young people a break from screens.", "Phones are dangerous.", "Teachers should decide."], 0, "“…school should be the one place where young people get a break from their screens.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Debate techniques", instr: "What is the speaker doing?", items: [
      ["Hana starts with a question to the audience. Why?", ["To involve the audience and make the problem personal.", "Because she doesn't know the answer.", "To waste time."], 0, "A rhetorical question is a classic opening technique."],
      ["Josh: “I agree with Hana on one thing…”", ["He concedes a small point to make his main disagreement more credible.", "He changes sides.", "He's being ironic."], 0, "Conceding before countering makes you sound fair."],
      ["Josh: “Sorry, if I could just finish my point…”", ["He keeps the floor politely after an interruption.", "He apologises for his argument.", "He ends the debate."], 0, "A polite way to stop an interruption."],
      ["Josh: “That's a bit of a sweeping generalisation, isn't it?”", ["He challenges a claim that is too general.", "He agrees.", "He asks for a definition."], 0, "Hana said most students need phones for social media: Josh says she can't generalise like that."],
      ["Mr Evans: “Could you each sum up in one sentence?”", ["He manages time and asks for conclusions.", "He gives his opinion.", "He stops the debate because it's too aggressive."], 0, "The chair controls time and structure."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["There's no", ["denying"], "that a phone on the desk is a distraction.", "There's no denying that… = it's certainly true that…", 1],
      ["But banning them for the whole day goes much too", ["far"], ".", "Go too far = be excessive.", 3],
      ["Can I come", ["back"], "on that?", "Come back on something = respond to a point.", 4],
      ["Even if we", ["accept"], "that, there are other ways to get there.", "Even if we accept that… = concede, then counter.", 11],
      ["The bottom", ["line"], "is: school should be the one place…", "The bottom line = the most important point.", 13]
    ] }
  ],

  vocab: [
    ["motion", "mozione, tesi in discussione", "The statement discussed in a formal debate.", "The motion was defeated by twenty votes."],
    ["propose / oppose", "sostenere / opporsi a (una mozione)", "Hana proposes the motion; Josh opposes it.", "Who's opposing the motion today?"],
    ["distraction", "distrazione", "Something that takes your attention away.", "Music can be a distraction when you study."],
    ["bully", "fare il prepotente, bullizzare", "Hurt or frighten someone repeatedly.", "He was bullied at his old school."],
    ["single someone out", "isolare, mettere in evidenza qualcuno", "Treat one person differently from the others.", "The teacher singled him out for praise."],
    ["generalisation", "generalizzazione", "A statement about all people or things that may not be true for all.", "It's a generalisation to say that teenagers are lazy."],
    ["evidence", "prove, dati", "Facts that show something is true. Uncountable.", "There isn't enough evidence to support that claim."],
    ["misuse", "uso improprio", "Using something in the wrong way.", "Misuse of the equipment will lead to a ban."],
    ["the floor", "la parola (in un dibattito)", "Open the floor = let the audience speak.", "The chair gave the floor to the next speaker."]
  ],

  expressions: [
    { fn: "Presenting an argument", note: "Signpost the structure: what you're going to say, your main points, your evidence.", items: [
      ["I'd like to start with a simple question.", "opening"],
      ["The way I see it, phones do three kinds of damage.", "announcing your points"],
      ["There's no denying that…", "presenting something as certain"],
      ["First of all,…", "ordering points"],
      ["The bottom line is:…", "the key point"]
    ] },
    { fn: "Conceding and counter-arguing", note: "Concede what is true, then show why it doesn't change your conclusion.", items: [
      ["I agree with Hana on one thing: …", "partial agreement"],
      ["That's a valid point, but…", "concession + counter"],
      ["Fair point: …, I'll admit that.", "conceding openly"],
      ["Even if we accept that, …", "hypothetical concession"],
      ["It doesn't justify…", "limiting the concession"]
    ] },
    { fn: "Challenging an argument", note: "Criticise the argument, not the person. Ask for evidence.", items: [
      ["That goes much too far.", "excessive"],
      ["With respect, that's a rather extreme example.", "formal challenge"],
      ["That's a bit of a sweeping generalisation, isn't it?", "too general"],
      ["Correct me if I'm wrong, but you haven't shown any evidence.", "asking for evidence, politely"]
    ] },
    { fn: "Taking and keeping the floor", note: "In debates, interruptions are short and polite; the chair decides.", items: [
      ["Can I come back on that?", "asking to respond"],
      ["Sorry, if I could just finish my point…", "keeping the floor"],
      ["Briefly, please.", "the chair limits time"],
      ["Could you each sum up in one sentence?", "the chair closes"]
    ] }
  ],

  natural: [
    ["The way I see it,…", "spoken English", "in my opinion", "{The way I see it}, phones in school do three kinds of damage.", "Per come la vedo io…", "{The way I see it}, we need more time, not more money."],
    ["There's no denying that…", "fixed phrase", "it's certainly true that…", "{There's no denying that} a phone on the desk is a distraction.", "Non si può negare che…", "{There's no denying that} he's talented."],
    ["go too far", "idiom", "do or say something excessive", "Banning them for the whole day {goes much too far}.", "esagerare, passare il limite", "A joke is fine, but that {went too far}."],
    ["come back on", "phrasal verb", "respond to a point in a discussion", "{Can I come back on that?}", "replicare a", "I'd like to {come back on} what Sara said."],
    ["sweeping generalisation", "collocation", "a statement that is far too general", "That's a bit of a {sweeping generalisation}.", "generalizzazione eccessiva", "“All politicians lie” is a {sweeping generalisation}."],
    ["Correct me if I'm wrong, but…", "fixed phrase", "a polite way to point out a weakness or a mistake", "{Correct me if I'm wrong, but} you haven't shown any evidence.", "Correggimi se sbaglio, ma…", "{Correct me if I'm wrong, but} wasn't the meeting on Tuesday?"],
    ["on paper", "idiom", "in theory, but perhaps not in reality", "Exceptions are fine {on paper}.", "sulla carta", "The plan looks good {on paper}."],
    ["the bottom line", "idiom", "the most important fact or point", "{The bottom line is}: school should be…", "il punto fondamentale", "{The bottom line is} we can't afford it."]
  ],

  practice: [
    { type: "match", title: "Debate functions", instr: "Match each sentence with its function.", options: [
      ["A", "conceding a point"], ["B", "asking for evidence"], ["C", "challenging a generalisation"], ["D", "keeping the floor"], ["E", "summing up"], ["F", "asking to respond"]
    ], items: [
      ["“I'll give you that, the costs are high.”", "A", "Accepting part of the other side's argument."],
      ["“Where's the proof of that?”", "B", "Asking for evidence (direct)."],
      ["“Not all teenagers are addicted to their phones.”", "C", "Rejecting an overgeneralisation."],
      ["“Hold on, let me finish.”", "D", "Stopping an interruption (informal)."],
      ["“To conclude, the risks outweigh the benefits.”", "E", "Closing."],
      ["“Could I respond to that?”", "F", "Asking the chair to speak."]
    ] },
    { type: "rewrite", title: "Concede and counter", instr: "Combine the two ideas into one sentence, using the words in brackets.", items: [
      ["Uniforms are expensive. They reduce bullying. (That's a valid point, but)", ["That's a valid point, but they reduce bullying.", "That's a valid point, but uniforms reduce bullying."], "That's a valid point, but…"],
      ["Online lessons save time. They can't replace real classes. (Even if we accept that)", ["Even if we accept that online lessons save time, they can't replace real classes.", "Even if we accept that, online lessons can't replace real classes.", "Even if we accept that, they can't replace real classes."], "Even if we accept that…"],
      ["You say homework is useless. You haven't given evidence. (Correct me if I'm wrong, but)", ["Correct me if I'm wrong, but you haven't given any evidence.", "Correct me if I'm wrong, but you haven't given evidence.", "Correct me if I'm wrong, but you haven't given any evidence that homework is useless."], "Correct me if I'm wrong, but…"],
      ["It's certainly true that the city is more expensive. (no denying)", ["There's no denying that the city is more expensive.", "There's no denying the city is more expensive."], "There's no denying that…"]
    ] },
    { type: "mc", kind: "naturalEnglish", title: "Too strong or just right?", instr: "Choose the most effective, respectful option for a debate.", items: [
      ["Your opponent exaggerates.", ["You're talking nonsense.", "With respect, that's a rather extreme example.", "Stop lying."], 1, "Challenge the argument, not the person."],
      ["You want to respond immediately.", ["Can I come back on that?", "Shut up and listen.", "Wait, wait, wait!"], 0, "Ask to respond."],
      ["Someone keeps interrupting you.", ["Sorry, if I could just finish my point…", "You're so rude.", "Be quiet!"], 0, "Keep the floor politely."],
      ["You admit the other side is partly right.", ["Fair point, I'll admit that.", "Whatever.", "OK, you win."], 0, "Concede without giving up."]
    ] }
  ],

  roleplays: [
    { title: "The class debate",
      situation: "Groups of three: a chair, a speaker for and a speaker against. Choose a motion: “Homework should be abolished”; “Social media should be banned for under-16s”; “School should start at 10 am”; “Every student should spend a term abroad”.",
      goal: "Each speaker presents an argument (two minutes), responds to the other, concedes at least one point and sums up in one sentence. The chair keeps time and order.",
      roles: [
        { name: "The chair", brief: ["Introduce the motion and the speakers.", "Give each one two minutes, then open the discussion.", "Allow short interruptions (Briefly, please), stop long ones.", "Ask both to sum up in one sentence. Thank them."] },
        { name: "For the motion", brief: ["Prepare three arguments, each with an example or evidence.", "Start with a question or a striking fact.", "Concede one point to the other side, then counter-argue.", "Sum up with The bottom line is…"] },
        { name: "Against the motion", brief: ["Prepare three arguments and an alternative solution.", "Agree on one thing with your opponent, then explain why the motion goes too far.", "Challenge at least one generalisation and ask for evidence.", "Sum up in one sentence."], secret: "You personally partly agree with the motion, but you have to defend the other side. That's what debating is!" }
      ],
      twist: "The chair announces a surprise question from the audience that neither speaker has prepared for. Both must answer in thirty seconds.",
      language: ["I'd like to start with…", "The way I see it,…", "There's no denying that…", "I agree with… on one thing:…", "That's a valid point, but…", "Even if we accept that,…", "That goes much too far.", "That's a bit of a sweeping generalisation.", "Correct me if I'm wrong, but…", "Can I come back on that?", "If I could just finish my point…", "The bottom line is…"],
      variant: "A radio phone-in: one student is the presenter, the others are listeners who call to give opinions on a local issue (a new motorway, closing a library)." }
  ]
});
