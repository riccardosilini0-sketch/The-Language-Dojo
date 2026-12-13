/* Real-Life English · B1 · Asking for advice */
RL.add({
  id: "b1-gap-year", band: "B1", level: 3, theme: "Study and future", time: 60,
  title: "Should I take a gap year?",
  situation: "Ella has just finished her A levels and has a place at university to study medicine. Now she's thinking of taking a year off first. She asks her older brother Joe, who took a gap year, what he thinks.",
  skills: ["ask for advice and opinions", "give advice and explain the reasons", "talk about advantages and disadvantages", "talk about hypothetical situations (If I…, I'd…)"],
  speakers: {
    Ella: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "has just finished school" },
    Joe: { voice: "en-GB-Ryan:DragonHDLatestNeural", role: "her older brother" }
  },
  lines: [
    ["Ella", "Joe, {can I ask your advice} about something?"],
    ["Joe", "Sure. What's up?"],
    ["Ella", "I'm thinking of taking a gap year before uni. But I can't decide. {What do you think I should do?}"],
    ["Joe", "Well, {it depends}. What would you do with the year?"],
    ["Ella", "I'd like to work for a few months and save some money, then volunteer abroad. Maybe in a hospital in Ghana, or somewhere in South America."],
    ["Joe", "{That sounds amazing}, honestly. My year in Australia was the best thing I ever did. I came back much more independent."],
    ["Ella", "Yeah, but you were studying history. Medicine's six years. {If I took a year off}, I'd be twenty-five when I finish."],
    ["Joe", "Is that really a problem? A year's nothing in the long run."],
    ["Ella", "{I suppose not.} But {what if} I lose the habit of studying? I'm worried I won't want to go back."],
    ["Joe", "{I see what you mean.} That happened to a couple of my friends. But you've wanted to be a doctor since you were ten. {I can't see you giving that up.}"],
    ["Ella", "True. And what about my place? Do I have to apply again?"],
    ["Joe", "Not necessarily. Lots of universities let you defer for a year. {If I were you}, I'd email them and ask before you decide anything."],
    ["Ella", "Good idea. And the money? Volunteering programmes can be really expensive."],
    ["Joe", "{You should} look into it carefully. Some of them charge a fortune and don't do much good. Choose one that's well organised and actually useful for the local people."],
    ["Ella", "Right. Honestly, {part of me} just wants to start uni with my friends."],
    ["Joe", "{That's a good point too.} {Why don't you} make a list of pros and cons? It helped me when I was deciding."],
    ["Ella", "Yeah, I'll do that. {Thanks, Joe, that's really helpful.}"],
    ["Joe", "No problem. And {whatever you decide}, Mum and Dad will be fine with it. {Don't let them pressure you.}"]
  ],

  listening: [
    { type: "mc", title: "First listening: the decision", items: [
      ["What is Ella trying to decide?", ["Which university to choose.", "Whether to take a year off before university.", "Whether to study medicine or history."], 1, "“I'm thinking of taking a gap year before uni. But I can't decide.”"],
      ["What would she like to do in the gap year?", ["Travel around Australia.", "Work, save money, then volunteer abroad.", "Study a language."], 1, "“I'd like to work for a few months and save some money, then volunteer abroad.”"],
      ["What is Joe's general opinion of gap years?", ["Very positive.", "Negative.", "He has no opinion."], 0, "“My year in Australia was the best thing I ever did.”"],
      ["What does Joe advise her to do first?", ["Book a volunteering programme.", "Email the university to ask about deferring.", "Talk to their parents."], 1, "“If I were you, I'd email them and ask before you decide anything.”"],
      ["What does Ella decide at the end of the conversation?", ["To take the gap year.", "To start university immediately.", "To write a list of pros and cons."], 2, "She hasn't made the final decision: “I'll do that” (make a list)."]
    ] },
    { type: "match", title: "Ella's worries and Joe's answers", instr: "Match each of Ella's worries with Joe's answer.", options: [
      ["A", "A year is nothing in the long run."], ["B", "She has wanted to be a doctor for years, so she won't give up."], ["C", "Many universities let you defer."], ["D", "Choose a well-organised programme that helps local people."]
    ], items: [
      ["She would be 25 when she finishes.", "A", "“Is that really a problem? A year's nothing in the long run.”"],
      ["She might lose the habit of studying.", "B", "“You've wanted to be a doctor since you were ten.”"],
      ["She might have to apply again.", "C", "“Lots of universities let you defer for a year.”"],
      ["Volunteering programmes can be expensive.", "D", "“Choose one that's well organised and actually useful for the local people.”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["Joe studied history at university.", true, "“You were studying history.”"],
      ["A medicine degree lasts six years.", true, "“Medicine's six years.” This is what Ella says about her course."],
      ["Some of Joe's friends didn't go back to studying after a gap year.", true, "“That happened to a couple of my friends.”"],
      ["Ella has already chosen a volunteering programme.", false, "She mentions possible places: “Maybe in a hospital in Ghana, or somewhere in South America.”"],
      ["Their parents are against the gap year.", null, "Joe says they'll be fine with whatever she decides and tells her not to let them pressure her, but we don't know what they think now."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["If I took a year off, I'd", ["be"], "twenty-five when I finish.", "Second conditional: If + past, would + verb.", 6],
      ["A year's nothing in the long", ["run"], ".", "In the long run = over a long period of time.", 7],
      ["I can't see you giving that", ["up"], ".", "Give up = stop doing or trying.", 9],
      ["If I", ["were"], "you, I'd email them.", "If I were you: advice.", 11],
      ["Some of them charge a", ["fortune"], ".", "Charge a fortune = ask for a lot of money.", 13]
    ] }
  ],

  vocab: [
    ["gap year", "anno sabbatico (prima dell'università)", "A year between school and university spent working, travelling or volunteering.", "She spent her gap year teaching English in Vietnam."],
    ["A levels", "esami finali della scuola superiore inglese", "The exams at the end of school in England, Wales and Northern Ireland.", "He needs three A grades in his A levels to study law."],
    ["save money", "risparmiare", "Ella wants to work and save some money.", "I'm saving money for a new laptop."],
    ["independent", "indipendente, autonomo", "Joe came back more independent.", "Living abroad made her much more independent."],
    ["defer", "rinviare, posticipare (l'iscrizione)", "Start the course a year later and keep your place.", "You can defer your place for one year."],
    ["apply", "fare domanda", "Ella doesn't want to apply to university again.", "Have you applied for the job?"],
    ["look into", "informarsi su, esaminare", "Research something carefully.", "We're looking into the problem."],
    ["pros and cons", "pro e contro", "Advantages and disadvantages.", "Let's write down the pros and cons of each option."]
  ],

  expressions: [
    { fn: "Asking for advice", note: "Open questions invite a real discussion.", items: [
      ["Can I ask your advice about something?", "starting"],
      ["What do you think I should do?", "asking directly"],
      ["What would you do?", "asking for the other person's view"]
    ] },
    { fn: "Giving advice", note: "From softer to stronger: Why don't you…? / If I were you, I'd… / You should… Advice is uncountable: some advice, a piece of advice.", items: [
      ["Why don't you make a list of pros and cons?", "suggestion"],
      ["If I were you, I'd email them.", "advice with the second conditional"],
      ["You should look into it carefully.", "clear advice"],
      ["Don't let them pressure you.", "a warning"]
    ] },
    { fn: "Talking about possibilities and worries", note: "Use the second conditional for situations you're imagining. What if…? introduces a worry.", items: [
      ["If I took a year off, I'd be twenty-five when I finish.", "a hypothetical consequence"],
      ["What if I lose the habit of studying?", "a worry"],
      ["I'm worried I won't want to go back.", "expressing worry"],
      ["Part of me just wants to start uni with my friends.", "mixed feelings"]
    ] },
    { fn: "Responding to arguments", note: "Accept a point before adding your own.", items: [
      ["It depends.", "there is no simple answer"],
      ["I see what you mean.", "accepting the point"],
      ["I suppose not.", "agreeing reluctantly"],
      ["That's a good point too.", "accepting another point"],
      ["That sounds amazing.", "showing enthusiasm"]
    ] }
  ],

  natural: [
    ["What's up?", "spoken English", "what's the matter / what do you want to talk about? (informal)", "Sure. {What's up?}", "Che c'è?", "“Can I talk to you?” “Yeah, {what's up}?”"],
    ["It depends.", "spoken English", "the answer changes according to the situation", "Well, {it depends}. What would you do with the year?", "Dipende.", "“Is it expensive?” “{It depends} on the season.”"],
    ["in the long run", "fixed phrase", "over a long period of time; in the end", "A year's nothing {in the long run}.", "a lungo termine", "Studying hard now will help you {in the long run}."],
    ["give something up", "phrasal verb", "stop doing or trying to do something", "I can't see you {giving that up}.", "rinunciare a", "She {gave up} the piano when she was twelve."],
    ["look into", "phrasal verb", "find out more about something", "You should {look into it} carefully.", "informarsi", "I'll {look into} the train times."],
    ["charge a fortune", "idiom", "ask for a very high price", "Some of them {charge a fortune}.", "far pagare un occhio della testa", "That restaurant {charges a fortune} for a coffee."],
    ["part of me…", "spoken English", "I partly feel or want this (mixed feelings)", "Honestly, {part of me} just wants to start uni with my friends.", "una parte di me…", "{Part of me} wants to stay, but {part of me} wants to leave."],
    ["whatever you decide", "fixed phrase", "it doesn't matter what you decide", "{Whatever you decide}, Mum and Dad will be fine with it.", "qualunque cosa tu decida", "{Whatever you decide}, I'll support you."]
  ],

  practice: [
    { type: "rewrite", title: "Give advice", instr: "Give advice using the words in brackets.", items: [
      ["Your friend can't sleep. (If I were you / go to bed earlier)", ["If I were you, I'd go to bed earlier.", "If I were you, I would go to bed earlier.", "I'd go to bed earlier if I were you."], "If I were you, I'd + verb."],
      ["Your friend wants to learn Spanish. (Why don't you / take an online course)", ["Why don't you take an online course?"], "Why don't you + verb?"],
      ["Your friend is spending too much money. (You should / save some every month)", ["You should save some every month.", "You should save some money every month."], "You should + verb."],
      ["Your friend wants to buy a used car. (You should / look into)", ["You should look into it carefully.", "You should look into it.", "You should look into the car carefully.", "You should look into it first."], "Look into = check carefully."]
    ] },
    { type: "mc", title: "If I…", instr: "Choose the correct form.", items: [
      ["If I ___ more time, I'd learn to play the guitar.", ["had", "have", "would have"], 0, "If + past simple (hypothetical)."],
      ["If she took a gap year, she ___ travel to South America.", ["will", "would", "is"], 1, "Would + verb in the main clause."],
      ["If I ___ you, I wouldn't worry.", ["am", "were", "will be"], 1, "If I were you."],
      ["What ___ you do if you lost your passport abroad?", ["would", "will", "did"], 0, "Hypothetical question: What would you do if…?"],
      ["Can I ask your ___?", ["advice", "advices", "an advice"], 0, "Advice is uncountable."]
    ] },
    { type: "match", kind: "bestResponse", title: "Pros, cons and worries", instr: "Match each worry with the best piece of advice.", options: [
      ["A", "If I were you, I'd ask for a reference from your last job first."], ["B", "Why don't you try it for a month before you decide?"], ["C", "You should talk to someone who has done it."], ["D", "Don't let other people pressure you."]
    ], items: [
      ["“I'm not sure if I'd enjoy living abroad. I've never done it.”", "C", "Ask someone with experience."],
      ["“I'd like to join a band, but I don't know if I'll have time.”", "B", "Try it first."],
      ["“My friends all want me to study law, but I'm not sure.”", "D", "It's your decision."],
      ["“I want to change jobs, but I'm worried a new boss won't trust me.”", "A", "A reference helps."]
    ] }
  ],

  roleplays: [
    { title: "Big decisions",
      situation: "Student A has to make an important decision and asks Student B for advice. Choose: take a gap year or start university; study abroad or at home; leave a sport you've played for years; take a summer job or go on holiday with friends.",
      goal: "A explains the situation and worries; B asks questions and gives at least three pieces of advice; together you list pros and cons.",
      roles: [
        { name: "The person deciding", brief: ["Explain the options and why you can't decide.", "Express at least two worries (What if…? I'm worried that…).", "React to B's advice: accept some, disagree with others and say why."], secret: "There's one reason you haven't told anyone: decide what it is, and say it only if B asks the right question." },
        { name: "The adviser", brief: ["Ask questions before giving advice: What would you do with…? How do you feel about…?", "Give advice in different ways: Why don't you…? If I were you, I'd… You should…", "Help A make a list of pros and cons. Don't decide for A."] }
      ],
      twist: "A gets a message during the conversation that changes one of the options (a deadline, an offer, a price). Rethink together.",
      language: ["Can I ask your advice?", "What do you think I should do?", "It depends.", "If I + past…, I'd…", "What if…?", "I'm worried that…", "Why don't you…?", "If I were you, I'd…", "You should…", "I see what you mean.", "Whatever you decide,…"],
      variant: "A problem page: B reads out a teenager's letter asking for advice (invented by B); A and B agree on the best answer." }
  ]
});
