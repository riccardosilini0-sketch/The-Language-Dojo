/* Real-Life English · B1+ · Making up with a friend */
RL.add({
  id: "b1p-making-up", band: "B1+", level: 3, theme: "Relationships", time: 65,
  title: "I owe you an apology",
  situation: "Zoe posted a photo of her best friend Amira in a class group chat. Amira hadn't wanted anyone to see it, and they haven't spoken for three days. Zoe asks Amira to meet her in the park after school.",
  skills: ["apologise sincerely and take responsibility", "explain your feelings without attacking", "accept an apology, or say what still hurts", "find a way to rebuild trust"],
  speakers: {
    Zoe: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "posted the photo" },
    Amira: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "her best friend" }
  },
  lines: [
    ["Zoe", "Thanks for coming. I wasn't sure you would."],
    ["Amira", "{To be honest}, I nearly didn't."],
    ["Zoe", "I know. Look, {I owe you an apology}. Posting that photo was a really stupid thing to do. {I'm so sorry.}"],
    ["Amira", "It wasn't just stupid, Zoe. I asked you not to show it to anyone. And then half the class saw it."],
    ["Zoe", "{You're right.} {I should have deleted it}, like you asked. {I didn't mean to} hurt you. I thought it was funny, and I didn't think."],
    ["Amira", "{That's the problem}, though. You didn't think about how I'd feel. People were laughing at me all day."],
    ["Zoe", "I know, and {there's no excuse for it}. I was completely out of order."],
    ["Amira", "{It's not really about the photo.} {I feel like} I can't trust you any more. You're the one person I tell everything to."],
    ["Zoe", "{I get that.} And that's what hurts me most, that I made you feel that way."],
    ["Amira", "So why didn't you message me? Three days, Zoe. I thought you didn't care."],
    ["Zoe", "I was too embarrassed. I kept writing messages and deleting them. {I wanted to say it to your face.}"],
    ["Amira", "Hmm. Did you at least take it down?"],
    ["Zoe", "The same evening. And I told everyone in the chat to delete it, too. I know that doesn't fix everything."],
    ["Amira", "No, but… {it helps}. Thanks."],
    ["Zoe", "{Is there anything I can do to make it up to you?}"],
    ["Amira", "Just… promise me that what I tell you stays between us. Always."],
    ["Zoe", "{I promise.} {I'll never do anything like that again.}"],
    ["Amira", "OK. {I'm still a bit upset}, but {I'm glad we talked}."],
    ["Zoe", "Me too. Can we {start again}? I've really missed you."],
    ["Amira", "{I've missed you too.} Come on, let's get a hot chocolate. You're paying."],
    ["Zoe", "{That's fair!}"]
  ],

  listening: [
    { type: "mc", title: "First listening", items: [
      ["What did Zoe do wrong?", ["She forgot Amira's birthday.", "She shared a photo Amira wanted to keep private.", "She told a teacher a secret."], 1, "“Posting that photo was a really stupid thing to do… I asked you not to show it to anyone.”"],
      ["What hurts Amira most?", ["That people laughed at her.", "That she can't trust her best friend any more.", "That Zoe didn't pay for the hot chocolate."], 1, "“It's not really about the photo. I feel like I can't trust you any more.”"],
      ["Why didn't Zoe message Amira for three days?", ["She was angry.", "She was too embarrassed and wanted to apologise face to face.", "Her phone was broken."], 1, "“I was too embarrassed… I wanted to say it to your face.”"],
      ["What does Amira ask Zoe to promise?", ["To delete all her photos.", "That what Amira tells her will stay private.", "To leave the group chat."], 1, "“Promise me that what I tell you stays between us.”"],
      ["How do things end?", ["They're still angry with each other.", "Amira is still a little upset but accepts the apology.", "Amira doesn't believe Zoe."], 1, "“I'm still a bit upset, but I'm glad we talked.”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["Amira almost didn't come to meet Zoe.", true, "“To be honest, I nearly didn't.”"],
      ["Zoe says she had a good reason for posting the photo.", false, "“There's no excuse for it.”"],
      ["Zoe removed the photo the same evening.", true, "“The same evening.”"],
      ["The teachers saw the photo.", null, "We only know that half the class saw it."],
      ["Amira thought Zoe didn't care about her.", true, "“I thought you didn't care.”"],
      ["Zoe will pay for the hot chocolates.", true, "“You're paying.” “That's fair!”"]
    ] },
    { type: "match", kind: "listeningIntent", title: "What makes a good apology?", instr: "Match each line with what Zoe is doing.", options: [
      ["A", "taking full responsibility"], ["B", "admitting what she should have done"], ["C", "explaining, without making excuses"], ["D", "offering to repair the damage"], ["E", "promising to change"]
    ], items: [
      ["“There's no excuse for it. I was completely out of order.”", "A", "No excuses: she accepts the blame."],
      ["“I should have deleted it, like you asked.”", "B", "Should have + past participle: what was right but didn't happen."],
      ["“I thought it was funny, and I didn't think.”", "C", "She explains what happened, but doesn't justify it."],
      ["“Is there anything I can do to make it up to you?”", "D", "Make it up to someone = do something good to compensate."],
      ["“I'll never do anything like that again.”", "E", "A promise for the future."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["Look, I owe you an", ["apology"], ".", "Owe someone an apology = need to apologise to them.", 2],
      ["I should have", ["deleted"], "it, like you asked.", "Should have + past participle: regret about the past.", 4],
      ["I didn't", ["mean"], "to hurt you.", "I didn't mean to = it wasn't my intention.", 4],
      ["I was completely out of", ["order"], ".", "Out of order = behaving badly, unacceptably.", 6],
      ["Is there anything I can do to make it up to", ["you"], "?", "Make it up to someone = compensate.", 14]
    ] }
  ],

  vocab: [
    ["group chat", "chat di gruppo", "Where Zoe posted the photo.", "Our class group chat is always full of memes."],
    ["delete / take down", "cancellare / rimuovere (online)", "Take something down = remove it from a website or chat.", "The newspaper took the article down after the complaints."],
    ["trust", "fidarsi; fiducia", "Amira feels she can't trust Zoe.", "Trust is hard to rebuild once it's broken."],
    ["embarrassed", "imbarazzato, in imbarazzo", "Zoe felt too embarrassed to write. Note the spelling: double r, double s.", "I was so embarrassed when I fell over on stage."],
    ["upset", "turbato, dispiaciuto, ferito", "Amira is still a bit upset.", "She was upset that nobody remembered her birthday."],
    ["excuse", "scusa (giustificazione)", "An excuse is a reason you give to avoid blame; an apology is saying sorry.", "Being tired is no excuse for being rude."],
    ["to your face", "in faccia, di persona", "Directly, not by message.", "If you've got a problem with me, say it to my face."],
    ["miss (someone)", "sentire la mancanza di", "I've missed you = I felt sad without you.", "I miss my grandparents, they live in Australia."]
  ],

  expressions: [
    { fn: "Apologising sincerely", note: "A real apology names the mistake, accepts responsibility and doesn't blame the other person.", items: [
      ["I owe you an apology.", "starting"],
      ["Posting that photo was a really stupid thing to do.", "naming the mistake"],
      ["I'm so sorry.", "the apology itself"],
      ["There's no excuse for it.", "no justifications"],
      ["I was completely out of order.", "informal, strong"]
    ] },
    { fn: "Regret and intentions", note: "Should have + past participle talks about the right action that didn't happen. I didn't mean to separates intention from result.", items: [
      ["I should have deleted it, like you asked.", "regret"],
      ["I didn't mean to hurt you.", "intention"],
      ["I didn't think.", "admitting carelessness"]
    ] },
    { fn: "Talking about feelings", note: "I feel like… talks about your experience. It's not really about… goes to the real issue.", items: [
      ["It's not really about the photo.", "the real issue"],
      ["I feel like I can't trust you any more.", "feelings, not accusations"],
      ["I thought you didn't care.", "how silence was interpreted"],
      ["I'm still a bit upset, but I'm glad we talked.", "honest, mixed feelings"]
    ] },
    { fn: "Rebuilding the friendship", note: "Offer to repair, promise, and look forward.", items: [
      ["Is there anything I can do to make it up to you?", "offering"],
      ["I promise. I'll never do anything like that again.", "promising"],
      ["Can we start again?", "looking forward"],
      ["I've missed you.", "showing affection"]
    ] }
  ],

  natural: [
    ["owe someone an apology", "collocation", "need to say sorry to someone because you did something wrong", "Look, {I owe you an apology}.", "devo chiederti scusa", "I think you {owe her an apology}."],
    ["out of order", "idiom", "(British, informal) behaving in a way that is unacceptable", "I was completely {out of order}.", "fuori luogo, inaccettabile", "Shouting at the referee like that was {out of order}."],
    ["I get that.", "spoken English", "I understand that (your feeling or point)", "{I get that.} And that's what hurts me most.", "Lo capisco.", "“I need some time alone.” “{I get that}.”"],
    ["to someone's face", "idiom", "directly, in person", "I wanted to say it {to your face}.", "in faccia", "He's nice {to your face}, but he criticises you behind your back."],
    ["make it up to someone", "phrasal verb", "do something good for someone to compensate for something bad", "Is there anything I can do to {make it up to you}?", "farsi perdonare", "Sorry I missed your party. I'll {make it up to you}, I promise."],
    ["stay between us", "fixed phrase", "remain secret, not told to anyone else", "…what I tell you {stays between us}.", "restare tra noi", "This {stays between us}, OK?"],
    ["start again", "collocation", "begin a relationship or a task again, from zero", "Can we {start again}?", "ricominciare", "Let's forget the argument and {start again}."]
  ],

  practice: [
    { type: "rewrite", title: "Regrets", instr: "Rewrite each sentence with should have or shouldn't have.", items: [
      ["I didn't ask you before posting it. That was wrong.", ["I should have asked you before posting it.", "I should have asked you before I posted it.", "I should have asked you first."], "Should have + past participle."],
      ["I told everyone your secret. That was wrong.", ["I shouldn't have told everyone your secret.", "I should not have told everyone your secret."], "Shouldn't have + past participle."],
      ["I didn't call you. That was a mistake.", ["I should have called you.", "I should have called you!"], "Should have called."],
      ["I laughed at your idea in front of everyone. That was unkind.", ["I shouldn't have laughed at your idea in front of everyone.", "I shouldn't have laughed at your idea.", "I should not have laughed at your idea in front of everyone."], "Shouldn't have laughed."]
    ] },
    { type: "mc", kind: "naturalEnglish", title: "A good apology?", instr: "Which sentence is a better apology?", items: [
      ["You forgot to meet a friend.", ["I'm really sorry, I completely forgot. That's not OK. Can I buy you a coffee to make up for it?", "Sorry, but you didn't remind me.", "Well, it's not a big deal."], 0, "Responsibility + no excuses + repair."],
      ["You were rude to a classmate.", ["Sorry if you were offended.", "I'm sorry I was rude. I was out of order.", "I was tired, so it's not my fault."], 1, "“Sorry if you were offended” puts the problem on the other person: it isn't a real apology."],
      ["You broke your sister's headphones.", ["I'm sorry I broke them. I'll buy you new ones.", "They were old anyway.", "Accidents happen."], 0, "Accept and repair."],
      ["Your friend says: “I feel like you never listen to me.”", ["That's not true!", "I get that. I'm sorry you feel that way, and I want to change it.", "You always say that."], 1, "Acknowledge the feeling before defending yourself."]
    ] },
    { type: "match", title: "Reply to the apology", instr: "Match each apology with the best reply.", options: [
      ["A", "Thanks for saying that. It means a lot."], ["B", "Don't worry, it's not a big deal."], ["C", "I appreciate it, but I need a bit of time."], ["D", "OK, but you're paying for the pizza!"]
    ], items: [
      ["“Sorry I'm five minutes late.”", "B", "A small problem: a light reply."],
      ["“I've thought a lot about what I said. I was wrong, and I'm truly sorry.”", "A", "A sincere apology deserves appreciation."],
      ["“I'm sorry. Can we just forget it?” (You're still very hurt.)", "C", "Accepting the apology but being honest about your feelings."],
      ["“I'm sorry I ate your pizza. I'll make it up to you.”", "D", "Light, friendly reconciliation."]
    ] }
  ],

  roleplays: [
    { title: "Clearing the air",
      situation: "Two friends (or classmates, or siblings) had a problem a few days ago and haven't spoken since. Choose: A told a secret; A didn't invite B to a party; A copied B's homework and B got in trouble; A made fun of B in front of others.",
      goal: "A apologises sincerely; B explains what really hurt; together you find a way to start again. If B isn't ready, that's OK: say so honestly.",
      roles: [
        { name: "The one who apologises", brief: ["Name the mistake clearly. No excuses.", "Use should have / shouldn't have and I didn't mean to.", "Listen to B's feelings without interrupting or defending yourself.", "Offer to make it up to B and make a promise."], secret: "There's a reason you did it (decide what), but you know it's not an excuse. Say it only if B asks why." },
        { name: "The one who was hurt", brief: ["Explain what really hurt (often it's not the action itself, but what it means).", "Use I feel like… instead of accusations.", "Decide during the conversation if the apology is sincere.", "Say what you need to start again."] }
      ],
      twist: "In the middle of the conversation, B discovers something new about what happened that makes it either worse or better. React.",
      language: ["I owe you an apology.", "I'm so sorry.", "There's no excuse for it.", "I should have…", "I didn't mean to…", "It's not really about…", "I feel like…", "I get that.", "Is there anything I can do to make it up to you?", "I'm still a bit upset, but…", "Can we start again?"],
      variant: "At work or school: A apologises to a teacher or coach for an unacceptable behaviour, and asks for a second chance." }
  ]
});
