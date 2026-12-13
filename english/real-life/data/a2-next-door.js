/* Real-Life English · A2 · The new neighbour */
RL.add({
  id: "a2-next-door", band: "A2", level: 2, theme: "Social life", time: 50,
  title: "The new neighbour",
  situation: "Sofia, sixteen, has just moved from Verona to Bristol with her family. She is carrying boxes from the car when Jack, who lives in the same street, stops to help.",
  skills: ["offer and accept help", "introduce yourself and keep a first conversation going", "ask about places nearby", "end a conversation politely"],
  speakers: {
    Jack: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "lives at number 14" },
    Sofia: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "has just moved in" }
  },
  lines: [
    ["Jack", "Hi there! {Do you need a hand} with those boxes?"],
    ["Sofia", "Oh, yes, please. {That's really kind of you.} They're heavier than they look."],
    ["Jack", "No problem. Where do you want them?"],
    ["Sofia", "Just inside the door, thanks."],
    ["Jack", "{There you go.} So, you're the new neighbours! I'm Jack. I live at number 14."],
    ["Sofia", "{Nice to meet you}, Jack. I'm Sofia."],
    ["Jack", "Sofia… Is that Spanish?"],
    ["Sofia", "No, Italian. We're from Verona. My dad's got a new job here in Bristol."],
    ["Jack", "Cool. How long are you staying?"],
    ["Sofia", "Two years, I think. Maybe longer."],
    ["Jack", "And are you going to go to school here?"],
    ["Sofia", "Yes, I'm starting at Redland Green on Monday. I'm a bit nervous, {to be honest}."],
    ["Jack", "Redland Green? That's my school! What year are you in?"],
    ["Sofia", "Year 12."],
    ["Jack", "Me too! Don't worry, it's a friendly place. I can {show you around} {if you like}."],
    ["Sofia", "Really? {That would be great.} Oh, one more thing. {Is there a supermarket near here?}"],
    ["Jack", "Yes, there's a big one at the end of the road, on the left. {You can't miss it.}"],
    ["Sofia", "Brilliant. And how do you get to school? By bus?"],
    ["Jack", "I usually cycle. It only takes ten minutes. But the number 9 bus stops just over there."],
    ["Sofia", "OK, thanks. {Sorry, I have to go}, my mum's calling me."],
    ["Jack", "{No worries.} {See you on Monday, then.} I'll knock on your door at quarter past eight."],
    ["Sofia", "Perfect. {Thanks again for your help}, Jack!"],
    ["Jack", "{Any time.} Bye!"]
  ],

  listening: [
    { type: "mc", title: "First listening: the main facts", items: [
      ["Why does Jack start talking to Sofia?", ["He offers to carry some boxes for her.", "He wants to know where the supermarket is.", "He is looking for number 14."], 0, "His first words are “Do you need a hand with those boxes?”: he is offering help."],
      ["Why has Sofia's family moved to Bristol?", ["Her mum has a new job.", "Her dad has a new job.", "Sofia wants to study in England."], 1, "“My dad's got a new job here in Bristol.”"],
      ["How long is the family going to stay?", ["About two months.", "Exactly two years.", "Two years, maybe more."], 2, "“Two years, I think. Maybe longer.” She isn't sure, so “exactly” is wrong."],
      ["How does Sofia feel about Monday?", ["A little worried.", "Very excited.", "Bored."], 0, "“I'm a bit nervous, to be honest.” A bit nervous = a little worried."],
      ["How does Jack usually get to school?", ["By bus.", "By bike.", "On foot."], 1, "“I usually cycle.” The number 9 bus is the other possibility he mentions for Sofia."]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["The boxes are lighter than they look.", false, "The opposite: “They're heavier than they look.”"],
      ["Jack and Sofia are going to go to the same school.", true, "Sofia is starting at Redland Green, and Jack says “That's my school!”"],
      ["Sofia is one year younger than Jack.", false, "They are in the same year: Sofia says “Year 12” and Jack answers “Me too!”"],
      ["The supermarket is very close to Sofia's house.", true, "It's “at the end of the road”, so it's in the same street."],
      ["Sofia's mum is unhappy about the move.", null, "Sofia's mum only calls her at the end: the speakers say nothing about her feelings."],
      ["Jack is going to come to Sofia's house on Monday morning.", true, "“I'll knock on your door at quarter past eight.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", instr: "Think about what the speaker wants to do with these words.", items: [
      ["Jack puts the boxes down and says “There you go.” Why?", ["To show that he has finished.", "To tell Sofia to go inside.", "To ask Sofia where she is going."], 0, "“There you go” is what we say when we give something to someone or finish doing something for them."],
      ["Why does Sofia say “to be honest” before “I'm a bit nervous”?", ["She is introducing a personal feeling.", "She is saying sorry.", "She doesn't agree with Jack."], 0, "We use “to be honest” before saying what we really think or feel, especially when it's a little personal."],
      ["Jack says “You can't miss it.” What does he mean?", ["The supermarket is easy to find.", "Sofia mustn't forget to go there.", "The supermarket closes soon."], 0, "“You can't miss it” means that the place is very easy to see and find."],
      ["Why does Sofia say “Sorry, I have to go”?", ["To end the conversation politely.", "To apologise for something she did.", "To ask Jack to leave."], 0, "It's a polite way to close a conversation: she gives a reason (“my mum's calling me”) so Jack doesn't feel rejected."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one word in each gap. Tap the speaker to hear the line again.", items: [
      ["Hi there! Do you need a", ["hand"], "with those boxes?", "Need a hand = need help (with something you are doing with your hands).", 0],
      ["Oh, yes, please. That's really", ["kind"], "of you.", "“That's (really) kind of you” is the standard way to thank someone for an offer.", 1],
      ["I can show you", ["around"], "if you like.", "Show someone around = take someone to see the different parts of a place.", 14],
      ["I usually cycle. It only", ["takes"], "ten minutes.", "It takes + time: the time you need to do something.", 18],
      ["I'll knock on your door at quarter", ["past"], "eight.", "Quarter past eight = 8.15.", 20]
    ] }
  ],

  vocab: [
    ["neighbour", "vicino di casa", "Jack says “you're the new neighbours”: the people who live near him.", "Our neighbours have got a very noisy dog."],
    ["heavy", "pesante", "The boxes are heavier than they look: they look light, but they aren't.", "This suitcase is too heavy for me. Can you help?"],
    ["nervous", "agitato, in ansia", "Sofia is a bit nervous because she's starting a new school. In English nervous means worried, not angry (arrabbiato = angry).", "I always get nervous before an exam."],
    ["friendly", "accogliente, cordiale", "Jack says his school is “a friendly place”: people are kind to newcomers.", "The staff at the hotel were very friendly."],
    ["at the end of the road", "in fondo alla strada", "This is where the supermarket is. Notice the preposition: at the end of.", "The bus stop is at the end of the road, opposite the park."],
    ["cycle", "andare in bicicletta", "Jack cycles to school: he goes by bike.", "Do you cycle to work or do you take the bus?"],
    ["knock (on the door)", "bussare (alla porta)", "Jack will knock on Sofia's door to go to school together.", "Someone's knocking on the door. Can you see who it is?"],
    ["Year 12", "il penultimo anno delle superiori", "In England, Year 12 is for students aged 16–17, more or less the Italian quarto anno.", "My brother is in Year 12 and he's studying for his A levels."]
  ],

  expressions: [
    { fn: "Offering help, accepting and refusing", note: "Offer with a question. To accept, say yes and thank the person; to refuse, thank them first so the refusal is polite.", items: [
      ["Do you need a hand (with that)?", "informal, very common"],
      ["Can I help you with that?", "neutral, good with anyone"],
      ["Yes, please. That's really kind of you.", "accepting"],
      ["That would be great, thanks.", "accepting an offer for the future"],
      ["It's OK, thanks, I can manage.", "refusing politely: manage = do it alone"]
    ] },
    { fn: "Introducing yourself", note: "In English you usually give your name and one piece of information, then the other person does the same. Nice to meet you is said only the first time you meet someone.", items: [
      ["Hi there! I'm Jack. I live at number 14.", "name + one fact about you"],
      ["Nice to meet you, Jack. I'm Sofia.", "not “Nice to know you”"],
      ["So, you're the new neighbours!", "a friendly way to start talking"],
      ["We're from Verona.", "where you come from"]
    ] },
    { fn: "Keeping the conversation going", note: "Answer, then add a little information or ask a question back. Short reactions show you are listening.", items: [
      ["How long are you staying?", "a natural follow-up question"],
      ["What year are you in?", "at school"],
      ["Me too!", "the same is true for you"],
      ["Really? / Cool. / Brilliant.", "reactions: brilliant is very British"]
    ] },
    { fn: "Asking about places nearby", note: "Is there… near here? is the simplest question. In the answer, give the place first, then the details.", items: [
      ["Is there a supermarket near here?", "not “Is there a supermarket near?”"],
      ["How do you get to school?", "asking about transport"],
      ["It's at the end of the road, on the left.", "position"],
      ["You can't miss it.", "it's very easy to find"]
    ] },
    { fn: "Ending a conversation and thanking", note: "Give a short reason before you leave and make a plan if you will meet again. Any time and No worries are friendly answers to thanks.", items: [
      ["Sorry, I have to go.", "polite closing"],
      ["See you on Monday, then.", "then = so, in that case"],
      ["Thanks again for your help.", "thanking at the end"],
      ["Any time. / No worries.", "answering thanks, informal"]
    ] }
  ],

  natural: [
    ["need a hand / give someone a hand", "idiom", "need help / help someone, especially with a physical job", "Do you need a hand with those boxes?", "dare una mano", "Could you give me a hand with the washing-up?"],
    ["There you go.", "spoken English", "what you say when you finish doing something for someone or give them something", "{There you go.} So, you're the new neighbours!", "Ecco fatto. / Ecco qua.", "“Can I have a pen?” “{There you go.}”"],
    ["to be honest", "fixed phrase", "used before saying what you really think or feel", "I'm a bit nervous, {to be honest}.", "a dire la verità, sinceramente", "{To be honest}, I didn't like the film very much."],
    ["show someone around", "phrasal verb", "take someone to see the different parts of a place", "I can {show you around} if you like.", "far fare il giro a qualcuno", "On the first day, a student {showed us around} the school."],
    ["You can't miss it.", "spoken English", "it's very easy to see and find", "There's a big one at the end of the road. {You can't miss it.}", "Non puoi sbagliare.", "The museum is the big white building opposite the station. {You can't miss it.}"],
    ["No worries. / Any time.", "spoken English", "friendly answers when someone says sorry or thank you", "“Sorry, I have to go.” “{No worries.}” · “Thanks again!” “{Any time.}”", "Figurati. / Quando vuoi.", "“Thanks for the lift!” “{Any time.}”"]
  ],

  practice: [
    { type: "mc", kind: "bestResponse", title: "What do you say?", instr: "Choose the most natural thing to say in each situation.", items: [
      ["A neighbour offers to carry your shopping. You'd like some help.", ["Yes, please. That's really kind of you.", "Yes, I need.", "No problem."], 0, "Accept with “Yes, please” and thank the person. “No problem” is what the person helping says, not the person who is helped."],
      ["You meet a new classmate. She says: “Hi, I'm Mia.”", ["Nice to know you, Mia. I'm Luca.", "Nice to meet you, Mia. I'm Luca.", "I'm happy, Mia. I'm Luca."], 1, "“Nice to meet you” is the formula for the first meeting. “Nice to know you” is a literal translation of Italian and sounds wrong."],
      ["You want to know if there's a chemist's in the area.", ["There is a chemist's near here?", "Is there a chemist's near here?", "Where is a chemist's near?"], 1, "Questions with there is: Is there…? “Near” needs “here” after it in this question."],
      ["A friend thanks you for helping with a heavy suitcase.", ["Any time.", "Of course not.", "Never mind."], 0, "“Any time” = I'm always happy to help. “Never mind” is for when something has gone wrong."],
      ["You're talking to someone, but you must leave now.", ["I go now.", "Sorry, I have to go.", "Goodbye, I don't want to talk."], 1, "“Sorry, I have to go” is polite and natural. “I go now” is not correct English."],
      ["A classmate offers to show you around the school.", ["That would be great!", "I would be great!", "It would great!"], 0, "“That would be great” accepts a future offer. The other two are not grammatical."]
    ] },
    { type: "order", title: "At the station", instr: "A traveller is having problems with a suitcase. Put the conversation in order: tap the lines one after the other.", items: [
      ["A", "Excuse me, do you need a hand with that suitcase?"],
      ["B", "Oh, yes, please. It's really heavy."],
      ["A", "No problem. Where are you going?"],
      ["B", "Just to platform 3, at the end."],
      ["A", "OK… There you go."],
      ["B", "Thank you so much. That's really kind of you."],
      ["A", "Any time. Have a good trip!"]
    ], why: "Offer → accept → ask for details → help → thank → answer the thanks." },
    { type: "gaps", kind: "gapDialogue", title: "First day at the basketball club", instr: "Complete the conversation with one word in each gap.", items: [
      ["Coach: Hi there! You must be Leo. I'm Dan, the coach. Nice to", ["meet"], "you.", "Nice to meet you: the formula for a first meeting."],
      ["Leo: Hi, Dan. Is there a changing room near", ["here"], "?", "Is there a… near here?"],
      ["Coach: Yes, it's at the", ["end"], "of the corridor, on the right.", "At the end of the corridor / road."],
      ["Coach: I can show you", ["around"], "if you like.", "Show someone around."],
      ["Leo: Thanks, that would be", ["great", "brilliant", "perfect", "lovely"], ".", "That would be great: accepting an offer."],
      ["Leo: Sorry, I have to", ["go"], "now. My mum's waiting outside.", "Sorry, I have to go: ending a conversation."]
    ] }
  ],

  roleplays: [
    { title: "New in the building",
      situation: "Student A has just moved into a block of flats in a British town. Student B lives on the second floor. They meet at the main door: A has got two heavy shopping bags and can't find the key.",
      goal: "Introduce yourselves, find out at least three things about each other, and get the information A needs.",
      roles: [
        { name: "The new resident", brief: ["Decide where you come from and why your family has moved here.", "You need two things: a chemist's (your little brother has a bad cough) and the bus to the town centre.", "Accept B's offer of help and thank them.", "At the end, make a plan to meet again."] },
        { name: "The neighbour", brief: ["You have lived here for five years. Offer to help with the bags.", "Introduce yourself and ask A some questions: where from, how long, school or work.", "Give directions: the chemist's is on Park Street, second road on the right, next to a bakery. The number 3 bus to the centre stops opposite the park."], secret: "It's 5.45 pm and the chemist's closes at 6. Tell A at the right moment." }
      ],
      twist: "Halfway through, B's phone rings: B has to leave in one minute. Finish the conversation politely and agree how to meet again.",
      language: ["Do you need a hand?", "That's really kind of you.", "Nice to meet you.", "Is there a… near here?", "It's on the right / at the end of the road.", "You can't miss it.", "Sorry, I have to go.", "See you on…, then."],
      variant: "First day at a sports club: A is new to a volleyball team, B is a team member. A has forgotten their trainers and needs to know where the changing rooms are and what time training finishes." }
  ]
});
