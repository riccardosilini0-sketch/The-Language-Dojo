/* Real-Life English · A2+ · Lost property */
RL.add({
  id: "a2p-lost-property", band: "A2+", level: 2, theme: "Services", time: 55,
  title: "I left my bag on the bus",
  situation: "Giulia is spending a term at a school in Edinburgh. Yesterday she left her backpack on a bus. This morning she goes to the bus company's lost property office.",
  skills: ["explain what happened", "describe an object in detail", "give personal details clearly", "react to good and bad news"],
  speakers: {
    Clerk: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "works at the lost property office" },
    Giulia: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "exchange student" }
  },
  lines: [
    ["Clerk", "Morning. {How can I help?}"],
    ["Giulia", "Hi. {I think I left my backpack on one of your buses} yesterday."],
    ["Clerk", "OK. Do you remember which bus it was?"],
    ["Giulia", "The number 31. I got on at the university at about five o'clock and got off in Princes Street."],
    ["Clerk", "And where were you sitting?"],
    ["Giulia", "Upstairs, at the back. I was talking to a friend and I just forgot it. {I can't believe I did that.}"],
    ["Clerk", "{Don't worry, it happens all the time.} Can you describe it?"],
    ["Giulia", "Yes. It's dark green, quite big, with two pockets on the front. {It's made of} a sort of waterproof material."],
    ["Clerk", "Any brand name or logo?"],
    ["Giulia", "Hmm, there's a small white logo, but {I can't remember} the name. Oh, and there's a little panda keyring on the zip."],
    ["Clerk", "A panda. That's useful. And what was inside?"],
    ["Giulia", "My laptop, a pencil case, a water bottle… and two books from the school library."],
    ["Clerk", "Right. {Hang on a minute}, I'll have a look."],
    ["Clerk", "Well, we've got two green backpacks from yesterday. Is this one yours?"],
    ["Giulia", "No, mine's darker than that. And it hasn't got a panda."],
    ["Clerk", "What about this one?"],
    ["Giulia", "Yes! That's it! {What a relief!} Thank you so much."],
    ["Clerk", "{Just a moment.} Before I give it to you, I need to see some ID. A passport or an identity card."],
    ["Giulia", "Oh no. My identity card is in the bag, in the small pocket."],
    ["Clerk", "{In that case}, could you tell me your full name and date of birth? Then I can check the card myself."],
    ["Giulia", "Of course. Giulia Ferraro. That's F-E-double R-A-R-O. Date of birth, the third of May, 2009."],
    ["Clerk", "Let's see… Giulia Ferraro, third of May. {That's fine.} Could you just sign here for me?"],
    ["Giulia", "Sure. Thanks again. {You've saved my life!}"],
    ["Clerk", "{No problem at all.} And {keep an eye on it} next time!"]
  ],

  listening: [
    { type: "mc", title: "First listening: what happened?", items: [
      ["When did Giulia lose her backpack?", ["This morning.", "Yesterday.", "Two days ago."], 1, "“I think I left my backpack on one of your buses yesterday.”"],
      ["Why did she forget it?", ["She was asleep.", "She was talking to a friend.", "She was in a hurry to get off."], 1, "“I was talking to a friend and I just forgot it.”"],
      ["How does she recognise her backpack?", ["By the logo.", "By the colour only.", "By the keyring."], 2, "The first backpack hasn't got a panda; the second one has. The colour helps, but the keyring is what tells them apart."],
      ["Why can't she show an identity document?", ["She left it at school.", "It's inside the backpack.", "She hasn't got one."], 1, "“My identity card is in the bag, in the small pocket.”"],
      ["How does the clerk solve the problem?", ["He asks her to come back later.", "He checks her name and date of birth on the card in the bag.", "He calls her school."], 1, "“Could you tell me your full name and date of birth? Then I can check the card myself.”"]
    ] },
    { type: "gaps", free: true, title: "Complete the lost property form", instr: "Listen and complete the form. Write a word or a number in each gap.", items: [
      ["Bus number:", ["31", "thirty-one", "thirty one"], "", "“The number 31.”", 3],
      ["Got off in:", ["Princes Street", "Princes St"], "", "“…and got off in Princes Street.”", 3],
      ["Seat: upstairs, at the", ["back"], "", "“Upstairs, at the back.”", 5],
      ["Colour: dark", ["green"], "", "“It's dark green.”", 7],
      ["Front: two", ["pockets"], "", "“…with two pockets on the front.”", 7],
      ["Keyring: a", ["panda"], "on the zip", "“There's a little panda keyring on the zip.”", 9],
      ["Inside: laptop, pencil case, water bottle, two library", ["books"], "", "“…and two books from the school library.”", 11]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["Giulia was sitting downstairs.", false, "She was sitting “upstairs, at the back”."],
      ["The backpack is waterproof.", true, "“It's made of a sort of waterproof material.”"],
      ["Giulia remembers the brand name.", false, "“There's a small white logo, but I can't remember the name.”"],
      ["The first backpack the clerk shows her is lighter in colour.", true, "“No, mine's darker than that”: the first one is lighter."],
      ["The laptop is broken.", null, "Nobody says anything about the condition of the laptop."],
      ["Giulia has to sign a document.", true, "“Could you just sign here for me?”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", items: [
      ["The clerk says “Don't worry, it happens all the time.” Why?", ["To make Giulia feel better.", "To complain about passengers.", "To tell her the bag is lost."], 0, "He reassures her: she isn't the only person who forgets things."],
      ["Giulia says “What a relief!” How does she feel?", ["Angry.", "Very happy because a worry has ended.", "Surprised and confused."], 1, "Relief = the good feeling you have when something you were worried about is OK."],
      ["The clerk says “In that case…”. What is he doing?", ["Changing his plan because of new information.", "Refusing to help.", "Asking her to wait."], 0, "In that case = because of what you have just said. He finds another way to check who she is."],
      ["“You've saved my life!” Is Giulia being serious?", ["Yes, she was in danger.", "No, she is exaggerating to show she's very grateful.", "No, she is being ironic."], 1, "It's a common, informal exaggeration to say thank you with feeling."]
    ] }
  ],

  vocab: [
    ["lost property (office)", "ufficio oggetti smarriti", "The place where bus companies, stations and schools keep things people have lost.", "Have you checked the lost property office at the station?"],
    ["backpack", "zaino", "In British English also rucksack.", "I always carry my laptop in my backpack."],
    ["upstairs / at the back", "al piano di sopra / in fondo", "Edinburgh buses are double-deckers: Giulia was sitting upstairs, at the back.", "Let's sit upstairs at the front: the view is great."],
    ["pocket", "tasca", "Her backpack has got two pockets on the front.", "My phone is in my jacket pocket."],
    ["waterproof", "impermeabile", "Water can't go through the material.", "You need a waterproof jacket in Scotland!"],
    ["keyring", "portachiavi", "A small object on the zip: it helps Giulia recognise her bag.", "She's got a keyring from every city she has visited."],
    ["zip", "cerniera, zip", "The keyring is on the zip of the backpack (American English: zipper).", "The zip on my coat is broken."],
    ["ID", "documento d'identità", "ID = identification: a passport, an identity card, a driving licence.", "You need to show ID to open a bank account."],
    ["sign", "firmare", "Giulia signs a form to say she has received the bag.", "Please sign at the bottom of the page."]
  ],

  expressions: [
    { fn: "Explaining what happened", note: "Use the past simple for the actions and the past continuous (was/were + -ing) for the background: what was happening at that moment.", items: [
      ["I think I left my backpack on one of your buses.", "I think makes it softer"],
      ["I got on at the university and got off in Princes Street.", "sequence of actions"],
      ["I was talking to a friend and I just forgot it.", "background + action"],
      ["I can't believe I did that.", "showing you are annoyed with yourself"]
    ] },
    { fn: "Describing an object", note: "Say the colour and size first, then the material, then special details. A sort of… helps when you don't know the exact word.", items: [
      ["It's dark green, quite big.", "colour + size"],
      ["It's got two pockets on the front.", "details"],
      ["It's made of a sort of waterproof material.", "material; a sort of = a kind of"],
      ["There's a small white logo.", "there's + detail"],
      ["Mine's darker than that.", "comparing to correct"]
    ] },
    { fn: "Giving personal details", note: "Say your surname clearly and spell it without being asked. Double letters: double R.", items: [
      ["My name's Giulia Ferraro. That's F-E-double R-A-R-O.", "spelling"],
      ["My date of birth is the third of May, 2009.", "say: the third of May, two thousand and nine"],
      ["My phone number's 07700 900123.", "say each number: oh-seven-seven-double oh…"]
    ] },
    { fn: "Reacting to good and bad news", note: "Short reactions are very common in spoken English and make you sound natural.", items: [
      ["That's it!", "when you find or recognise something"],
      ["What a relief!", "good news after a worry"],
      ["Oh no!", "bad news"],
      ["You've saved my life!", "informal exaggeration: big thanks"]
    ] },
    { fn: "Asking someone to wait", note: "Shop and office staff say these all the time. Hang on is informal; Just a moment is neutral.", items: [
      ["Hang on a minute.", "informal"],
      ["Just a moment.", "neutral"],
      ["I'll have a look.", "I'll check"]
    ] }
  ],

  natural: [
    ["It happens all the time.", "spoken English", "it's very common, so don't feel bad", "{Don't worry, it happens all the time.}", "Succede di continuo.", "“I've locked myself out!” “Don't worry, {it happens all the time}.”"],
    ["hang on", "phrasal verb", "wait for a short time (informal)", "{Hang on a minute}, I'll have a look.", "aspetta un attimo", "{Hang on}, I can't find my keys."],
    ["have a look", "collocation", "look for or check something", "I'll {have a look}.", "dare un'occhiata", "Can I {have a look} at your notes?"],
    ["a sort of", "spoken English", "used when you can't find the exact word", "It's made of {a sort of} waterproof material.", "una specie di", "It's {a sort of} cake with fruit inside."],
    ["In that case…", "fixed phrase", "because of what you have just said", "{In that case}, could you tell me your full name?", "In questo caso…", "“It's raining.” “{In that case}, let's take the bus.”"],
    ["keep an eye on", "idiom", "watch something carefully so nothing bad happens to it", "{Keep an eye on it} next time!", "tenere d'occhio", "Can you {keep an eye on} my bag while I go to the toilet?"]
  ],

  practice: [
    { type: "mc", kind: "naturalEnglish", title: "Which one sounds natural?", instr: "Choose the sentence a British speaker would say.", items: [
      ["Describing your bag:", ["It's of leather.", "It's made of leather.", "It's made by leather."], 1, "Material: made of. (Made by = the person or company that made it.)"],
      ["Describing your bag:", ["It's got a big pocket on the front.", "It has a big pocket in the front side.", "There is on the front a big pocket."], 0, "Have got / has got for details; on the front."],
      ["Correcting the clerk:", ["Mine is more dark.", "Mine's darker than that.", "Mine's darker of that."], 1, "Short adjective: darker than."],
      ["Explaining what happened:", ["I was talking on the phone and I forgot it.", "I talked on the phone when I forgot it.", "I was talk on the phone and forgot it."], 0, "Past continuous for the background (was talking), past simple for the action (forgot)."],
      ["You can't find the exact word:", ["It's a sort of small box for pens.", "It's a type small box for pens.", "It's a like small box for pens."], 0, "A sort of / a kind of + noun."]
    ] },
    { type: "rewrite", title: "Say it like a native speaker", instr: "Rewrite each sentence using the words in brackets. The meaning must stay the same.", items: [
      ["Wait a moment. (hang)", ["Hang on a moment.", "Hang on a minute.", "Hang on a second.", "Hang on."], "Hang on (a minute/moment/second) = wait, informal."],
      ["I'll check. (look)", ["I'll have a look.", "Let me have a look.", "I'll take a look."], "Have a look = check; take a look is also common."],
      ["Please watch my bag carefully for a minute. (eye)", ["Please keep an eye on my bag for a minute.", "Can you keep an eye on my bag for a minute?", "Could you keep an eye on my bag for a minute?", "Keep an eye on my bag for a minute, please."], "Keep an eye on something."],
      ["I'm so happy that this problem is finished! (relief)", ["What a relief!"], "What a relief! is the natural reaction."],
      ["It's very common, don't worry. (time)", ["Don't worry, it happens all the time.", "It happens all the time, don't worry."], "It happens all the time = it's very common."]
    ] },
    { type: "gaps", kind: "gapDialogue", title: "A lost phone", instr: "Complete the conversation with one word in each gap.", items: [
      ["Woman: Hello. I think I left my phone in your café this morning. I was sitting", ["at", "by"], "the window.", "Sitting at/by the window."],
      ["Waiter: OK. Can you describe", ["it"], "?", "Describe it (not describe me it)."],
      ["Woman: It's black, with a pink case. There's a photo of a dog", ["on"], "the back.", "On the back of the phone."],
      ["Waiter: Hang", ["on"], ", I'll have a look.", "Hang on = wait."],
      ["Waiter: Is this one", ["yours"], "?", "Yours = your phone."],
      ["Woman: Yes, that's it! What a", ["relief"], "!", "What a relief!"]
    ] }
  ],

  roleplays: [
    { title: "Lost and found",
      situation: "Student A has lost something important (choose: a jacket, a phone, a camera or a sports bag). Student B works at the lost property office of a train station, a museum or a stadium.",
      goal: "A explains what happened and describes the object in detail; B asks questions and decides if the object is A's.",
      roles: [
        { name: "The person who lost it", brief: ["Decide what you lost, where and when, and what you were doing at that moment.", "Prepare a detailed description: colour, size, material, brand, special details, what was inside.", "You can't show ID: decide why, and offer another way to prove the object is yours."] },
        { name: "The lost property clerk", brief: ["Ask when, where and how A lost it.", "Ask for a detailed description and write notes.", "You have two similar objects: invent small differences, and ask more questions until you are sure.", "Ask for ID and personal details before you give the object back."], secret: "One of your two objects has got something unusual inside it (a letter, a ticket for tonight's concert…): ask A about it." }
      ],
      twist: "B's colleague phones: someone else is coming to collect the same object in ten minutes. B must be really sure it's A's.",
      language: ["I think I left my… on/in…", "I was … -ing when…", "It's made of…", "It's got…", "a sort of…", "Mine's bigger/darker than that.", "Hang on a minute.", "That's it! What a relief!", "In that case…"],
      variant: "On the phone: A calls a hotel because they left something in their room after checking out. B is the receptionist." }
  ]
});
