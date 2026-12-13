/* Real-Life English · A2+ · The group project */
RL.add({
  id: "a2p-group-project", band: "A2+", level: 2, theme: "School", time: 55,
  title: "Who's doing what?",
  situation: "Chloe, Amir and Elena have to give a ten-minute presentation in their geography class next Friday. The topic is plastic in the sea. They meet in the school library to organise the work.",
  skills: ["make suggestions and react to them", "agree and disagree politely", "offer to do something", "organise tasks and deadlines"],
  speakers: {
    Chloe: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "likes everything organised" },
    Amir: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "good with computers" },
    Elena: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "loves drawing" }
  },
  lines: [
    ["Chloe", "Right, we've only got a week, so {let's decide who's doing what}."],
    ["Amir", "Sure. {How about} starting with a video? Something short and shocking, to get everyone's attention."],
    ["Elena", "{That's a great idea.} There are some amazing videos online about turtles and plastic bags."],
    ["Chloe", "{I'm not sure about that.} Mr Davies said we can't use more than one minute of video."],
    ["Amir", "OK, {fair enough}. One minute, then. I can find it and edit it."],
    ["Chloe", "Perfect. Then we need some facts. How much plastic goes into the sea every year, where it comes from…"],
    ["Elena", "{I'll do that.} I can look for information this weekend."],
    ["Chloe", "Make sure you use good websites, though, not just the first thing you find."],
    ["Elena", "{Don't worry}, I'll check everything twice."],
    ["Amir", "{What about} the slides? {Why don't we} make them with lots of pictures and not much text?"],
    ["Chloe", "{I agree.} Nobody wants to read long sentences on a screen."],
    ["Elena", "I can draw some diagrams, too. {If you like}, I can do one about how plastic gets from our homes to the sea."],
    ["Amir", "Brilliant. And what about the end? We could finish with some things people can do, like using their own bottles."],
    ["Chloe", "Yes, and {maybe we could} ask the class a question at the end. That always works well."],
    ["Elena", "Good idea. So who's going to put everything together?"],
    ["Amir", "Me. Just send me your parts {by} Wednesday evening."],
    ["Chloe", "Wednesday? {That's a bit late}, isn't it? We need time to practise."],
    ["Amir", "Hmm, you're right. {Let's say} Tuesday, then. And we can practise together on Thursday after school."],
    ["Elena", "{Sounds good.} Thursday's fine for me."],
    ["Chloe", "Me too. Great, {I think we're done}. I'll make a list and share it in our group chat."]
  ],

  listening: [
    { type: "match", title: "Who's doing what?", instr: "Listen and match each task with the person who is going to do it.", options: [["Ch", "Chloe"], ["Am", "Amir"], ["El", "Elena"]], items: [
      ["find and edit a short video", "Am", "“I can find it and edit it.”"],
      ["look for facts and figures", "El", "“I'll do that. I can look for information this weekend.”"],
      ["draw a diagram", "El", "“I can draw some diagrams, too.”"],
      ["put all the parts together", "Am", "“So who's going to put everything together?” “Me.”"],
      ["write a list of the tasks and share it", "Ch", "“I'll make a list and share it in our group chat.”"]
    ] },
    { type: "mc", title: "Listen for details", items: [
      ["Why does Chloe disagree with Amir's first idea?", ["She doesn't like videos about animals.", "Their teacher has a rule about videos.", "The video is too shocking."], 1, "“Mr Davies said we can't use more than one minute of video.”"],
      ["What kind of slides do they want?", ["Slides with lots of text.", "Slides with lots of pictures and not much text.", "No slides at all."], 1, "Amir: “lots of pictures and not much text” – Chloe: “I agree.”"],
      ["Why does Chloe think Wednesday is too late?", ["They need time to practise.", "She is busy on Wednesday.", "The presentation is on Thursday."], 0, "“That's a bit late, isn't it? We need time to practise.”"],
      ["When are they going to practise together?", ["On Tuesday.", "On Wednesday.", "On Thursday after school."], 2, "“We can practise together on Thursday after school.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Suggesting, agreeing, disagreeing", instr: "What is the speaker doing in each line?", items: [
      ["Amir: “How about starting with a video?”", ["Making a suggestion.", "Asking for information.", "Complaining."], 0, "How about + -ing makes a suggestion."],
      ["Chloe: “I'm not sure about that.”", ["Saying she doesn't know the answer.", "Disagreeing politely.", "Agreeing completely."], 1, "I'm not sure about that is a soft way to disagree."],
      ["Amir: “OK, fair enough.”", ["Accepting that Chloe is right.", "Saying the idea is unfair.", "Ending the meeting."], 0, "Fair enough = OK, that's reasonable. He changes his plan."],
      ["Elena: “I'll do that.”", ["Promising something for the future.", "Offering to do a task.", "Describing her routine."], 1, "I'll + verb, said at the moment of deciding, offers to do something."],
      ["Chloe: “That's a bit late, isn't it?”", ["Asking what time it is.", "Disagreeing without sounding rude.", "Saying she will arrive late."], 1, "A bit + the question tag isn't it? make the disagreement softer."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one word in each gap.", items: [
      ["Right, we've only got a week, so let's decide who's doing", ["what"], ".", "Who's doing what = which person is doing which task.", 0],
      ["Why don't we make them with lots of pictures and not much", ["text"], "?", "Why don't we + verb: a suggestion.", 9],
      ["Just send me your parts", ["by"], "Wednesday evening.", "By + time = not later than.", 15],
      ["Let's", ["say"], "Tuesday, then.", "Let's say… proposes a time or number.", 17],
      ["Great, I think we're", ["done"], ".", "We're done = we have finished.", 19]
    ] }
  ],

  vocab: [
    ["presentation", "presentazione (orale)", "A talk in front of the class, usually with slides.", "I'm giving a presentation about my town tomorrow."],
    ["get someone's attention", "catturare l'attenzione di qualcuno", "A short, shocking video gets the audience's attention at the start.", "He waved his arms to get the waiter's attention."],
    ["edit", "montare, modificare", "Amir will cut the video so that it's one minute long.", "I edited the photos before I posted them."],
    ["facts", "dati, fatti", "Real information: numbers, data, causes.", "Your essay needs more facts and fewer opinions."],
    ["slide", "diapositiva, slide", "One page of a presentation on the screen.", "There are too many words on this slide."],
    ["diagram", "schema, diagramma", "A drawing that shows how something works.", "The diagram shows the water cycle."],
    ["put together", "mettere insieme", "Amir will join everyone's parts into one presentation.", "We put together a video of our school trip."],
    ["group chat", "chat di gruppo", "A conversation on a messaging app with several people.", "I'll send the photos to the class group chat."]
  ],

  expressions: [
    { fn: "Making suggestions", note: "Notice the different structures: Let's + verb, How about / What about + -ing or noun, Why don't we + verb, We could + verb.", items: [
      ["Let's decide who's doing what.", "Let's + verb"],
      ["How about starting with a video?", "How about + -ing"],
      ["What about the slides?", "What about + noun: changes the topic"],
      ["Why don't we make them with lots of pictures?", "Why don't we + verb"],
      ["Maybe we could ask the class a question.", "softer: maybe + could"]
    ] },
    { fn: "Agreeing", note: "Short answers are enough. Add a reason if you want to sound convinced.", items: [
      ["That's a great idea.", "enthusiastic"],
      ["I agree.", "not “I'm agree”"],
      ["Sounds good.", "informal, very common"],
      ["Fair enough.", "accepting someone else's point"]
    ] },
    { fn: "Disagreeing politely", note: "In English, direct disagreement (“No, that's wrong”) can sound rude. Soften it and give a reason.", items: [
      ["I'm not sure about that.", "soft disagreement"],
      ["That's a bit late, isn't it?", "a bit + question tag"],
      ["Hmm, you're right.", "accepting the other person's objection"]
    ] },
    { fn: "Offering and organising tasks", note: "Use I'll when you decide on the spot to do something. Use by for deadlines.", items: [
      ["I'll do that.", "offering"],
      ["I can draw some diagrams, if you like.", "offering, softer"],
      ["Who's going to put everything together?", "asking who will do a task"],
      ["Send me your parts by Tuesday.", "deadline: by = not later than"],
      ["I think we're done.", "ending a meeting"]
    ] }
  ],

  natural: [
    ["fair enough", "spoken English", "OK, I accept what you say: it's reasonable", "OK, {fair enough}. One minute, then.", "giusto, va bene", "“I can't come, I've got an exam.” “{Fair enough}.”"],
    ["who's doing what", "spoken English", "which person is responsible for which task", "Let's decide {who's doing what}.", "chi fa cosa", "Before we start cooking, let's decide {who's doing what}."],
    ["Sounds good.", "spoken English", "I like that idea / plan", "“Thursday after school.” “{Sounds good.}”", "Mi sembra perfetto. / Ci sta.", "“Pizza tonight?” “{Sounds good}!”"],
    ["make sure", "collocation", "check that something happens or is correct", "{Make sure} you use good websites.", "assicurarsi", "{Make sure} you lock the door when you leave."],
    ["Let's say…", "spoken English", "used to suggest a time, a number or an example", "{Let's say} Tuesday, then.", "Facciamo…, diciamo…", "We need some drinks – {let's say} ten bottles."],
    ["That always works well.", "spoken English", "this method usually has good results", "Ask the class a question at the end. {That always works well.}", "Funziona sempre.", "Start with a joke. {That always works well.}"]
  ],

  practice: [
    { type: "mc", title: "Make a suggestion", instr: "Choose the correct option.", items: [
      ["How about ___ a quiz at the end?", ["do", "doing", "to do"], 1, "How about + -ing."],
      ["Why don't we ___ on Saturday?", ["meet", "meeting", "to meet"], 0, "Why don't we + base form."],
      ["Let's ___ a break.", ["to take", "take", "taking"], 1, "Let's + base form."],
      ["What ___ the music? Who's choosing it?", ["about", "for", "with"], 0, "What about + noun moves to a new point."],
      ["Maybe we ___ ask Mr Davies for help.", ["could", "should to", "can to"], 0, "Maybe we could + base form."]
    ] },
    { type: "mc", kind: "bestResponse", title: "React to the suggestion", instr: "Choose the best reply.", items: [
      ["“Why don't we start with a joke?” (You like the idea.)", ["Sounds good!", "I'm agree.", "It's a good.", "Yes, I like."], 0, "Sounds good! is natural. “I'm agree” is a typical mistake: say I agree."],
      ["“Let's meet at 7 am on Saturday.” (You think it's too early.)", ["No. Bad idea.", "That's a bit early, isn't it?", "You are wrong."], 1, "Soften disagreement: a bit + question tag."],
      ["“We can't use videos, the teacher said so.” (You accept this.)", ["Fair enough.", "Never mind you.", "It's equal."], 0, "Fair enough = OK, that's reasonable."],
      ["“Someone needs to buy the cardboard.” (You offer.)", ["I do it.", "I'll do it.", "I'm doing it now always."], 1, "I'll + verb to offer at the moment of speaking."]
    ] },
    { type: "rewrite", title: "Suggest it differently", instr: "Rewrite each suggestion starting with the words given.", items: [
      ["Let's use a map. → How about…", ["How about using a map?"], "How about + -ing."],
      ["Let's practise on Thursday. → Why don't we…", ["Why don't we practise on Thursday?", "Why don't we practice on Thursday?"], "Why don't we + base form? (practise is the British spelling of the verb)."],
      ["How about asking a question at the end? → Maybe we could…", ["Maybe we could ask a question at the end.", "Maybe we could ask a question at the end?"], "Maybe we could + base form."],
      ["Why don't we finish with a video? → Let's…", ["Let's finish with a video.", "Let us finish with a video."], "Let's + base form."]
    ] }
  ],

  roleplays: [
    { title: "The class trip committee",
      situation: "Your class has won 300 euros in a school competition. Three or four of you have to plan how to spend it on a day out for the whole class, and present the plan to your teacher on Monday.",
      goal: "Agree on one plan and decide who's doing what before the deadline.",
      roles: [
        { name: "The organiser", brief: ["Start the meeting and keep it moving.", "You want a plan that's cheap enough for everyone.", "At the end, sum up who's doing what and by when."] },
        { name: "The adventurer", brief: ["You want something active: kayaking, an adventure park, a long walk.", "Make at least two suggestions and defend them, but accept good objections."], secret: "You are afraid of heights, but you don't want to say it." },
        { name: "The culture fan", brief: ["You'd like a city: a museum, a concert, a guided tour.", "Disagree politely with ideas you don't like and give reasons."] },
        { name: "The practical one (optional)", brief: ["You think about transport, food and the weather.", "Ask practical questions: How do we get there? What if it rains?"] }
      ],
      twist: "Your teacher tells you that the bus costs 180 euros: you only have 120 euros left for everything else.",
      language: ["Let's…", "How about + -ing…?", "Why don't we…?", "Maybe we could…", "That's a great idea.", "I'm not sure about that.", "That's a bit expensive, isn't it?", "Fair enough.", "I'll do that.", "by Friday"],
      variant: "Plan a surprise birthday party for a classmate: date, place, food, music, present. One student can't spend more than ten euros." }
  ]
});
