/* Real-Life English · A2+ · First day as a volunteer */
RL.add({
  id: "a2p-volunteer", band: "A2+", level: 2, theme: "Work", time: 55,
  title: "What do I do if…?",
  situation: "Luca has started volunteering on Saturday mornings at a charity shop in Bristol. On his first day, the manager, Pam, explains what he has to do.",
  skills: ["understand a sequence of instructions", "ask questions to check what to do", "ask what to do if something goes wrong", "show you are ready and willing"],
  speakers: {
    Pam: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "manager of the charity shop" },
    Luca: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "new volunteer" }
  },
  lines: [
    ["Pam", "Right, Luca, welcome! Today you're helping me with the donations, OK?"],
    ["Luca", "Great. {What do I need to do?}"],
    ["Pam", "People leave bags of things at the back door: clothes, books, toys. {First}, you open each bag and sort everything into these boxes. Clothes here, books there, everything else in the big box."],
    ["Luca", "OK. {What about} things that are broken or dirty?"],
    ["Pam", "Good question. We can't sell them, so they go in the recycling bin outside. {Make sure} you check the pockets of the clothes, too. People sometimes forget things in them."],
    ["Luca", "Really? What kind of things?"],
    ["Pam", "Oh, tickets, money, once even a wedding ring! If you find anything valuable, give it to me straight away."],
    ["Luca", "Wow, OK. {And then?}"],
    ["Pam", "{After that}, the clothes need a price. Use this price gun. T-shirts are two pounds, jeans four, coats eight."],
    ["Luca", "Sorry, {could you show me how it works}?"],
    ["Pam", "Of course. You press here… and the label comes out here. See? {Have a go.}"],
    ["Luca", "Like this?"],
    ["Pam", "{Exactly.} {Finally}, you put the clothes on the rails in the shop, by size. Small on the left, large on the right."],
    ["Luca", "Got it. {Should I} help customers, too?"],
    ["Pam", "Not today. {If a customer asks you something}, just send them to me or to Janet at the till."],
    ["Luca", "OK. {What do I do if} I'm not sure about a price?"],
    ["Pam", "{Don't worry about it.} Put it on one side and we'll look at it together later."],
    ["Luca", "Perfect. {I'll get started, then.}"],
    ["Pam", "Brilliant. Oh, and {help yourself to} tea and biscuits in the kitchen. You'll need them!"]
  ],

  listening: [
    { type: "order", kind: "listeningOrder", title: "The steps", instr: "Put Luca's jobs in the order Pam explains them: tap them one after the other.", items: [
      ["", "Open the bags and sort everything into boxes."],
      ["", "Put broken or dirty things in the recycling bin."],
      ["", "Check the pockets of the clothes."],
      ["", "Put a price on the clothes with the price gun."],
      ["", "Put the clothes on the rails, by size."]
    ], why: "First sort, then recycle and check pockets, after that prices, finally the rails." },
    { type: "gaps", free: true, title: "The prices", instr: "Write the prices. Use numbers.", items: [
      ["T-shirts: £", ["2", "two"], "", "“T-shirts are two pounds…”", 8],
      ["Jeans: £", ["4", "four"], "", "“…jeans four…”", 8],
      ["Coats: £", ["8", "eight"], "", "“…coats eight.”", 8]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["The donations arrive at the front door.", false, "“People leave bags of things at the back door.”"],
      ["The shop sells dirty things at a lower price.", false, "“We can't sell them, so they go in the recycling bin.”"],
      ["Someone once left a wedding ring in a pocket.", true, "“…once even a wedding ring!”"],
      ["Luca will work at the till today.", false, "Janet is at the till; Luca sends customers to Pam or Janet."],
      ["Luca has worked in a shop before.", null, "Not mentioned."],
      ["Large clothes go on the right.", true, "“Small on the left, large on the right.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", items: [
      ["Luca asks “What about things that are broken or dirty?” Why?", ["To check what to do in a special case.", "To complain about the donations.", "To change the subject."], 0, "Asking about special cases shows you've understood the main instruction."],
      ["Pam says “Have a go.” What does she want?", ["Luca to try it himself.", "Luca to leave.", "Luca to buy something."], 0, "Have a go = try."],
      ["Pam says “Don't worry about it.” Why?", ["She doesn't want Luca to feel stressed.", "She thinks prices aren't important.", "She's angry."], 0, "She reassures him and gives a simple solution."],
      ["“I'll get started, then.” What does Luca mean?", ["He's going to start working now.", "He wants to go home.", "He has a question."], 0, "Get started = begin."]
    ] }
  ],

  vocab: [
    ["charity shop", "negozio dell'usato di beneficenza", "A shop that sells donated things to raise money for a charity.", "I bought this jacket in a charity shop for six pounds."],
    ["volunteer", "volontario / fare volontariato", "A person who works without pay; also a verb.", "She volunteers at the animal shelter on Sundays."],
    ["donation", "donazione, cosa donata", "The things people give to the shop.", "The shop gets lots of donations after Christmas."],
    ["sort", "smistare, dividere", "Put things into groups.", "Can you sort the books by author?"],
    ["recycling bin", "bidone della raccolta differenziata", "Where things go if they can't be sold.", "Glass goes in the green recycling bin."],
    ["valuable", "di valore", "Worth a lot of money.", "Don't leave anything valuable in the car."],
    ["label", "etichetta", "The price label from the price gun.", "Read the label before you wash it."],
    ["rail", "stender, appendiabiti", "A bar where clothes hang in a shop.", "The coats are on the rail by the window."],
    ["till", "cassa", "Where customers pay in a shop.", "Please pay at the till."]
  ],

  expressions: [
    { fn: "Giving instructions in order", note: "Sequencing words make a list of instructions easy to follow.", items: [
      ["First, you open each bag.", "first step"],
      ["After that, the clothes need a price.", "next step"],
      ["Finally, you put the clothes on the rails.", "last step"],
      ["Make sure you check the pockets.", "an important detail"]
    ] },
    { fn: "Asking for instructions and checking", note: "Ask open questions, then check special cases.", items: [
      ["What do I need to do?", "general"],
      ["And then?", "asking for the next step"],
      ["Could you show me how it works?", "asking for a demonstration"],
      ["Like this?", "checking while you try"],
      ["Should I help customers, too?", "checking your role"]
    ] },
    { fn: "Asking about problems", note: "What do I do if…? and What about…? prepare you for difficult cases.", items: [
      ["What about things that are broken or dirty?", "a special case"],
      ["What do I do if I'm not sure about a price?", "a possible problem"],
      ["If a customer asks you something, send them to me.", "the answer: if + present, imperative"]
    ] },
    { fn: "Encouraging and reassuring", note: "Things a good supervisor says.", items: [
      ["Good question.", ""],
      ["Have a go.", "try it"],
      ["Exactly.", "you're doing it right"],
      ["Don't worry about it.", "it's not a problem"],
      ["Help yourself to tea and biscuits.", "take what you want"]
    ] }
  ],

  natural: [
    ["Have a go.", "spoken English", "try it yourself", "See? {Have a go.}", "Prova tu.", "It's not difficult, {have a go}!"],
    ["straight away", "collocation", "immediately", "Give it to me {straight away}.", "subito", "I'll call you back {straight away}."],
    ["put something on one side", "fixed phrase", "keep something apart for later", "{Put it on one side} and we'll look at it together later.", "mettere da parte", "Can you {put this book on one side} for me? I'll buy it tomorrow."],
    ["get started", "phrasal verb", "begin", "{I'll get started, then.}", "cominciare, mettersi al lavoro", "Let's {get started}, we haven't got much time."],
    ["help yourself (to)", "fixed phrase", "take what you want, you don't need to ask", "{Help yourself to} tea and biscuits.", "serviti pure", "There's pizza in the kitchen, {help yourself}."],
    ["Good question.", "spoken English", "that's a sensible question (it shows you're thinking)", "{Good question.} We can't sell them…", "Bella domanda.", "“What if it rains?” “{Good question}.”"]
  ],

  practice: [
    { type: "mc", title: "Instructions", instr: "Choose the correct option.", items: [
      ["___, open the box. Then take out the instructions.", ["First", "Finally", "After"], 0, "First = the first step."],
      ["Make sure you ___ the door when you leave.", ["lock", "to lock", "locking"], 0, "Make sure + subject + verb."],
      ["What do I do ___ the printer doesn't work?", ["if", "when if", "so"], 0, "What do I do if…?"],
      ["Could you show me how it ___?", ["works", "work", "does work"], 0, "Indirect question: how it works (not how does it work)."],
      ["___ that, put the books on the shelf.", ["After", "Then", "First"], 0, "After that."]
    ] },
    { type: "rewrite", title: "Ask the right question", instr: "Write a question for each situation, using the words in brackets.", items: [
      ["You don't know how the coffee machine works. (show / how)", ["Could you show me how it works?", "Could you show me how the coffee machine works?", "Can you show me how it works?", "Can you show me how the coffee machine works?"], "Could you show me how it works?"],
      ["You want to know what to do if the phone rings. (What do I do if)", ["What do I do if the phone rings?"], "What do I do if + present simple?"],
      ["You're not sure whether you should clean the tables too. (Should I)", ["Should I clean the tables too?", "Should I clean the tables, too?", "Should I also clean the tables?"], "Should I…? checks your role."],
      ["You've finished the first job and want the next one. (And then)", ["And then?", "What do I do then?", "What do I do next?"], "And then? / What do I do next?"]
    ] },
    { type: "gaps", kind: "gapDialogue", title: "At the animal shelter", instr: "Complete the instructions with one word in each gap.", items: [
      ["Manager: First, you give the dogs fresh water. After", ["that"], ", you clean the cages.", "After that."],
      ["Volunteer: What", ["about"], "the cats?", "What about…?"],
      ["Manager: Make", ["sure"], "you close the door of each cage.", "Make sure."],
      ["Volunteer: What do I do", ["if"], "a dog looks ill?", "What do I do if…?"],
      ["Manager: Tell me straight", ["away"], ".", "Straight away = immediately."],
      ["Manager: Here's the brush. Have a", ["go"], "!", "Have a go = try."]
    ] }
  ],

  roleplays: [
    { title: "Your first day",
      situation: "Student A starts volunteering or a summer job today. Student B is the supervisor. Choose the place: a café, a summer camp for children, a library, a sports centre.",
      goal: "B explains at least four tasks in order; A checks every step and asks about at least two problems.",
      roles: [
        { name: "The new person", brief: ["Listen and ask questions: What do I need to do? And then?", "Ask B to show you how something works.", "Ask about two problems: What do I do if…?", "Repeat the steps at the end."], secret: "You have to leave half an hour early today for a dentist's appointment." },
        { name: "The supervisor", brief: ["Explain four tasks in order: first, after that, then, finally.", "Add one 'make sure' instruction.", "Show A how to use something (a till, a machine, a computer).", "Be encouraging: good question, have a go, exactly."] }
      ],
      twist: "In the middle of the explanation, a customer/child/visitor arrives with a problem. A must react, using what B has just explained.",
      language: ["What do I need to do?", "First,… After that,… Finally,…", "Make sure you…", "Could you show me how it works?", "Like this?", "What do I do if…?", "Have a go.", "Don't worry about it.", "I'll get started, then."],
      variant: "At home: A explains to a friend how to look after their cat (or plant, or fish) while they're on holiday." }
  ]
});
