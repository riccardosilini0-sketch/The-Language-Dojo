/* Real-Life English · A2 · The host family */
RL.add({
  id: "a2-host-family", band: "A2", level: 2, theme: "Study abroad", time: 50,
  title: "Is it OK if I…?",
  situation: "Elisa has just arrived in York for a two-week exchange. Her host mum, Karen, shows her the house and explains how things work.",
  skills: ["ask for permission", "understand house rules", "ask about everyday things", "say thank you and show you're happy"],
  speakers: {
    Karen: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "host mum" },
    Elisa: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "exchange student" }
  },
  lines: [
    ["Karen", "So, this is your room. {It's not very big}, but it's quiet."],
    ["Elisa", "It's lovely, thank you. Oh, there's a desk, great."],
    ["Karen", "The bathroom's next door. You share it with Daisy, my daughter. She usually has a shower at seven, so maybe you could have yours after her?"],
    ["Elisa", "{Of course, no problem.} {Is it OK if} I have a shower in the evening sometimes, too?"],
    ["Karen", "Yes, {that's fine}. Just not after ten, because the pipes are really noisy."],
    ["Elisa", "OK. And {what's the Wi-Fi password}, please?"],
    ["Karen", "It's on the fridge. I'll show you in a minute."],
    ["Elisa", "Thanks. What time do you usually have dinner?"],
    ["Karen", "At half past six, more or less. If you're going to be late, just send me a message."],
    ["Elisa", "OK. {Can I} have some friends from the course here sometimes?"],
    ["Karen", "Sure, {as long as} you tell me first. And at the weekend, {we'd like you to be} home by ten."],
    ["Elisa", "Ten o'clock. {That's fine.} Is there a bus to the school?"],
    ["Karen", "Yes, the number 4. The stop's at the end of the street. Here's a key to the front door. {Don't lose it!}"],
    ["Elisa", "I won't, I promise. Oh, and {could I} use the washing machine?"],
    ["Karen", "{Of course}, but ask me the first time. It's a bit complicated."],
    ["Elisa", "Thanks. Oh, I almost forgot! I've got a present for you, from Italy. It's some coffee and biscuits from my town."],
    ["Karen", "Oh, {how kind of you}! You didn't have to do that."],
    ["Elisa", "It's nothing. Thank you for having me."],
    ["Karen", "It's a pleasure. {Make yourself at home}, Elisa."]
  ],

  listening: [
    { type: "mc", title: "First listening", items: [
      ["Who does Elisa share the bathroom with?", ["Karen.", "Karen's daughter.", "Another exchange student."], 1, "“You share it with Daisy, my daughter.”"],
      ["Why can't she have a shower after ten?", ["Daisy is sleeping.", "The pipes are noisy.", "There's no hot water."], 1, "“…because the pipes are really noisy.”"],
      ["Where is the Wi-Fi password?", ["On the fridge.", "In her room.", "On Karen's phone."], 0, "“It's on the fridge.”"],
      ["What time does Elisa have to be home at the weekend?", ["By nine.", "By ten.", "By eleven."], 1, "“…we'd like you to be home by ten.”"],
      ["What does Elisa give Karen?", ["Flowers.", "Coffee and biscuits.", "A book about Italy."], 1, "“It's some coffee and biscuits from my town.”"]
    ] },
    { type: "match", title: "The house rules", instr: "Match each thing with Karen's answer.", options: [
      ["A", "Yes, but not after ten."], ["B", "Yes, if she tells Karen first."], ["C", "Yes, but ask Karen the first time."], ["D", "Send a message."], ["E", "The number 4."]
    ], items: [
      ["a shower in the evening", "A", "“Yes, that's fine. Just not after ten.”"],
      ["friends from the course at the house", "B", "“Sure, as long as you tell me first.”"],
      ["the washing machine", "C", "“Of course, but ask me the first time.”"],
      ["if she's going to be late for dinner", "D", "“Just send me a message.”"],
      ["the bus to school", "E", "“Yes, the number 4.”"]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["Elisa's room is very big.", false, "“It's not very big, but it's quiet.”"],
      ["Dinner is usually at about half past six.", true, "“At half past six, more or less.”"],
      ["The bus stop is far from the house.", false, "“The stop's at the end of the street.”"],
      ["Karen has got a dog.", null, "No animals are mentioned."],
      ["Karen is happy with the present.", true, "“Oh, how kind of you!”"]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one word in each gap.", items: [
      ["Is it OK", ["if"], "I have a shower in the evening sometimes, too?", "Is it OK if I…? asks for permission.", 3],
      ["Sure, as", ["long"], "as you tell me first.", "As long as = only if.", 10],
      ["Here's a key to the front door. Don't", ["lose"], "it!", "Lose (perdere) ≠ loose (largo).", 12],
      ["Oh, how", ["kind"], "of you!", "How kind of you! = thank you, that's very kind.", 16],
      ["Make yourself at", ["home"], ", Elisa.", "Make yourself at home = relax, feel comfortable here.", 18]
    ] }
  ],

  vocab: [
    ["host family", "famiglia ospitante", "The family that welcomes an exchange student. Host mum / host dad.", "My host family took me to the seaside at the weekend."],
    ["share", "condividere", "Elisa shares the bathroom with Daisy.", "I share a room with my brother."],
    ["have a shower", "fare la doccia", "In English we have (or take) a shower, not make.", "I always have a shower after football."],
    ["pipes", "tubi", "The water pipes in the house are noisy.", "The pipes froze last winter."],
    ["password", "password", "You need it for the Wi-Fi.", "I can't remember my email password."],
    ["key", "chiave", "A key to the front door.", "I left my keys on the kitchen table."],
    ["washing machine", "lavatrice", "Elisa asks if she can use it.", "The washing machine is in the garage."],
    ["present", "regalo", "Elisa brings a present from Italy.", "What did you get for your birthday? Any nice presents?"]
  ],

  expressions: [
    { fn: "Asking for permission", note: "Is it OK if I…? and Could I…? are polite; Can I…? is fine in informal situations.", items: [
      ["Is it OK if I have a shower in the evening?", "Is it OK if I + present"],
      ["Can I have some friends here sometimes?", "informal"],
      ["Could I use the washing machine?", "more polite"]
    ] },
    { fn: "Giving permission and setting rules", note: "Yes + a condition: as long as, just not, but.", items: [
      ["Yes, that's fine. Just not after ten.", "yes, with a limit"],
      ["Sure, as long as you tell me first.", "yes, with a condition"],
      ["We'd like you to be home by ten.", "a rule, said politely"],
      ["Don't lose it!", "a warning"]
    ] },
    { fn: "Asking about everyday things", note: "Short, direct questions are fine with your host family.", items: [
      ["What's the Wi-Fi password, please?", ""],
      ["What time do you usually have dinner?", ""],
      ["Is there a bus to the school?", ""]
    ] },
    { fn: "Thanking and being a good guest", note: "In Britain people say thank you often. A small present is a nice gesture.", items: [
      ["It's lovely, thank you.", "a compliment"],
      ["Thank you for having me.", "thanking a host"],
      ["How kind of you!", "answering a present or a kind act"],
      ["It's a pleasure. Make yourself at home.", "the host's answer"]
    ] }
  ],

  natural: [
    ["Is it OK if I…?", "fixed phrase", "a polite way to ask permission", "{Is it OK if} I have a shower in the evening?", "Va bene se…?", "{Is it OK if} I open the window?"],
    ["as long as", "fixed phrase", "only if; on condition that", "Sure, {as long as} you tell me first.", "purché", "You can borrow my bike {as long as} you bring it back tonight."],
    ["more or less", "spoken English", "approximately", "At half past six, {more or less}.", "più o meno", "The trip takes two hours, {more or less}."],
    ["How kind of you!", "spoken English", "thank you, that's very kind", "Oh, {how kind of you}!", "Che gentile!", "“I made you a cake.” “{How kind of you}!”"],
    ["Thank you for having me.", "fixed phrase", "what a guest says to the host, at the start or at the end of a stay", "It's nothing. {Thank you for having me.}", "Grazie dell'ospitalità.", "{Thanks for having me}, I had a great time!"],
    ["Make yourself at home.", "fixed phrase", "relax and feel comfortable in my house", "It's a pleasure. {Make yourself at home}, Elisa.", "Fai come se fossi a casa tua.", "Come in, sit down, {make yourself at home}."]
  ],

  practice: [
    { type: "mc", kind: "bestResponse", title: "At the host family's house", instr: "Choose the most natural option.", items: [
      ["You want to use the kitchen to make a sandwich.", ["Is it OK if I make a sandwich?", "Is it OK that I make me a sandwich?", "I make a sandwich, OK?"], 0, "Is it OK if I + verb?"],
      ["Your host dad gives you a towel.", ["Thanks, that's very kind.", "OK.", "Give me."], 0, "Thank people for small things."],
      ["Your host mum says: “Make yourself at home.”", ["Thanks, I will.", "No, I'm at your home.", "Yes, I make."], 0, "A simple, friendly answer."],
      ["You need the Wi-Fi password.", ["Give me the password.", "What's the Wi-Fi password, please?", "Which is the password of Wi-Fi?"], 1, "Natural question."],
      ["It's the last day. You want to thank the family.", ["Thank you for having me.", "Thank you to have me.", "Thanks for the having."], 0, "Thank you for having me."]
    ] },
    { type: "rewrite", title: "Ask for permission", instr: "Make each request polite, starting with the words given.", items: [
      ["I want to use your hairdryer. → Is it OK if…", ["Is it OK if I use your hairdryer?", "Is it ok if I use your hairdryer?", "Is it OK if I borrow your hairdryer?"], "Is it OK if I + present simple."],
      ["I want to come home at eleven on Saturday. → Could I…", ["Could I come home at eleven on Saturday?", "Could I come home at 11 on Saturday?"], "Could I + base form?"],
      ["I want to invite a friend for dinner. → Can I…", ["Can I invite a friend for dinner?", "Can I invite a friend to dinner?"], "Can I + base form?"],
      ["You can use the bike, but bring it back by six. (as long as)", ["You can use the bike as long as you bring it back by six.", "You can use the bike, as long as you bring it back by six.", "As long as you bring it back by six, you can use the bike."], "As long as = only if."]
    ] },
    { type: "order", title: "The first evening", instr: "Put the conversation in order.", items: [
      ["Student", "Excuse me, is it OK if I call my parents? I want to tell them I've arrived."],
      ["Host", "Of course! Use the Wi-Fi, it's free."],
      ["Student", "Thanks. What's the password, please?"],
      ["Host", "It's on the fridge, on the yellow card."],
      ["Student", "Great. Thank you so much."],
      ["Host", "No problem. Make yourself at home."]
    ], why: "Permission → yes → question → answer → thanks → reply." }
  ],

  roleplays: [
    { title: "Welcome to the house",
      situation: "Student A is an exchange student who has just arrived. Student B is the host parent and is showing A the house.",
      goal: "B explains the house rules; A asks at least four questions and asks permission for at least three things.",
      roles: [
        { name: "The exchange student", brief: ["Say something nice about the house or your room.", "Ask about: meals, Wi-Fi, transport to school, keys.", "Ask permission for three things (shower times, friends, washing, coming home later on Saturday…).", "Give a small present and thank your host."], secret: "You're vegetarian, and you haven't told the family yet." },
        { name: "The host parent", brief: ["Show A the room and the bathroom.", "Explain at least four rules: times, the bathroom, the key, coming home.", "Say yes to some requests, but with conditions (as long as, but, just not…)."] }
      ],
      twist: "B has prepared a special dinner for tonight: roast chicken. React.",
      language: ["It's lovely.", "Is it OK if I…?", "Could I…?", "What time…?", "That's fine.", "As long as…", "We'd like you to…", "How kind of you!", "Thank you for having me.", "Make yourself at home."],
      variant: "In a hotel: A asks the receptionist about breakfast times, Wi-Fi, a late check-out and leaving luggage after check-out." }
  ]
});
