/* Skill Development — B2 First, Mock Examination 4: Reading and Use of English, Listening.
   Original texts, scripts and tasks written for Language Dojo. People, places and organisations are invented.
   Writing: b2-writing-2.js · Speaking: b2-speaking.js (set "four"). */
(() => {
  const M = { level: 4, exam: "b2", stage: 2 };
  Skills.add(
    { ...M, id: "b2-m4-u1", skill: "use", part: "u1", type: "mcc", time: 9, title: "The return of the night train", topic: "Travel and the environment",
      text: ["For much of the last century, going to bed in one city and waking up in another was a normal way to travel across Europe. Then came low-cost airlines, and one sleeper service after another was {1} out of business. Few people expected the night train to {2} a comeback. Yet that is exactly what is happening. Several companies have launched new routes, and tickets for the most popular ones often sell out weeks in {3}.",
        "Part of the appeal is environmental: passengers who feel guilty about flying see the train as a cleaner alternative. But there is {4} to it than that. A sleeper saves the {5} of a night in a hotel, and it leaves you in the heart of the city rather than at an airport miles away.",
        "Not everyone is {6}, of course. Critics point out that fares can be high and that a good night’s sleep is by no {7} guaranteed. Even so, regular passengers insist that once the lights of the city begin to {8} into the distance, no flight can compare."],
      gaps: [
        [["thrown", "driven", "sent", "moved"], 1, "Drive somebody / something out of business = make it impossible to continue. The other verbs do not form this phrase."],
        [["do", "have", "make", "get"], 2, "Make a comeback = become popular or successful again."],
        [["advance", "front", "forward", "ahead"], 0, "In advance = before it happens. ‘Ahead’ is used without ‘in’ (weeks ahead)."],
        [["further", "rest", "other", "more"], 3, "There is more to it than that = this is not the only reason. ‘Than’ needs a comparative that can stand alone."],
        [["value", "cost", "fee", "fare"], 1, "The cost of a night in a hotel = what you pay for it. A fee is paid for a service or to join something; a fare is paid for a journey."],
        [["convinced", "confirmed", "ensured", "determined"], 0, "Convinced = sure that something is good or true. ‘Determined’ needs ‘to do something’."],
        [["ways", "terms", "means", "sense"], 2, "By no means = not at all."],
        [["lower", "weaken", "reduce", "fade"], 3, "Fade into the distance = become slowly less visible. The other verbs are not used with ‘into the distance’."]
      ] },

    { ...M, id: "b2-m4-u2", skill: "use", part: "u2", type: "open", time: 9, title: "The song in your head", topic: "Psychology and music",
      text: ["It happens to almost everyone. You hear a song on the radio, and hours later it is still going round and round in your head, {1} you like it or not. Psychologists call these songs ‘earworms’ and, {2} to one survey, nine out of ten people get them at {3} once a week.",
        "Certain songs are far more likely to get stuck {4} others. They tend to be fast, with a simple melody that is easy to remember, but they also contain something unexpected, {5} as an unusual jump between two notes. Earworms usually appear when we are doing something that requires very {6} attention, like washing the dishes.",
        "So how can you get {7} of them? Trying not to think about the song rarely works. Some researchers suggest doing exactly the opposite: listening to the whole song from beginning to {8}. It seems that the brain, like the rest of us, prefers a story with a proper ending."],
      gaps: [
        [["whether"], "Whether … or not = it makes no difference if you like it. ‘If’ is not used before ‘or not’ in this meaning."],
        [["according"], "According to = as somebody or something says."],
        [["least"], "At least = not less than."],
        [["than"], "A comparison: more likely to get stuck than others."],
        [["such"], "Such as introduces an example."],
        [["little"], "Very little + uncountable noun = almost no attention."],
        [["rid"], "Get rid of = make something go away."],
        [["end"], "From beginning to end = the whole of it."]
      ] },

    { ...M, id: "b2-m4-u3", skill: "use", part: "u3", type: "wf", time: 9, title: "Don’t bin it, mend it", topic: "Society and the environment",
      text: ["On the first Saturday of every month, the town hall in Marley is full of broken toasters, silent radios and jackets with no buttons. This is the local repair café. Visitors bring along {1} items that would otherwise be thrown away, and an army of {2} with screwdrivers and sewing machines tries to save them.",
        "The aim is not simply to offer {3} with repairs, but to show people how to do the work themselves. ‘We’re not competing with {4} repairers,’ says Dora Lind, who runs the café. ‘We just want to prove that throwing things away is often completely {5}.’ About seven repairs in ten are {6}, and even when they fail, visitors go home with a better {7} of how things work.",
        "There is a social side to it too. People who have lived on the same street for years without speaking end up sharing a table, and the café has done a great deal to {8} the sense of community in the town."],
      gaps: [
        ["HOUSE", ["household"], "A compound used before a noun: household items = things used in the home."],
        ["ENTHUSIASM", ["enthusiasts"], "A plural noun for people, after ‘an army of’: enthusiasm → enthusiasts."],
        ["ASSIST", ["assistance"], "An uncountable noun after ‘offer’: assistance = help. (An assistant is a person.)"],
        ["PROFESSION", ["professional"], "An adjective before ‘repairers’: profession → professional."],
        ["NECESSARY", ["unnecessary"], "The sense is negative: there is no need to throw things away."],
        ["SUCCEED", ["successful"], "An adjective after ‘are’, the opposite of ‘fail’: succeed → successful."],
        ["UNDERSTAND", ["understanding"], "A noun after ‘a better … of’: understanding."],
        ["STRONG", ["strengthen"], "A verb after ‘to’, with an internal change: strong → strength → strengthen."]
      ] },

    { ...M, id: "b2-m4-u4", skill: "use", part: "u4", type: "kwt", time: 12, words: "2–5", title: "Key word transformations", topic: "Mixed structures",
      items: [
        ["I haven’t got enough money to go on the trip.", "AFFORD", "I", "on the trip.", ["cannot afford to go"], "Can’t afford to do something = not have enough money for it.", [["cannot afford"], ["to go"]]],
        ["They cancelled the match because of the terrible weather.", "OFF", "The match", "the weather was terrible.", ["was called off because", "was called off as", "was called off since", "got called off because"], "Call off = cancel, here in the passive. ‘Because’ (not ‘because of’) comes before a clause.", [["was called off", "got called off"], ["because", "as", "since"]]],
        ["‘I’m sorry I broke your camera,’ Leo said to me.", "APOLOGISED", "Leo", "my camera.", ["apologised for breaking", "apologised to me for breaking", "apologised for having broken"], "Apologise (to somebody) for doing something.", [["apologised", "apologised to me"], ["for breaking", "for having broken"]]],
        ["Nobody in the team runs as fast as Mira.", "FASTEST", "Mira", "in the team.", ["is the fastest runner", "is the fastest", "runs the fastest", "runs fastest"], "‘Nobody … as fast as’ = a superlative.", [["is", "runs"], ["the fastest runner", "the fastest"]]],
        ["A hairdresser is going to cut Nina’s hair tomorrow.", "HAVING", "Nina", "tomorrow.", ["is having her hair cut"], "Have something done = arrange for somebody to do it for you; the present continuous is used for the future arrangement.", [["is having"], ["her hair cut"]]],
        ["They didn’t start building the bridge until last spring.", "THAT", "It was not", "they started building the bridge.", ["until last spring that"], "It was not until … that … puts the emphasis on the time.", [["until last spring"], ["spring that"]]]
      ] },

    { ...M, id: "b2-m4-u5", skill: "reading", voice: "en-GB-Ada:DragonHDLatestNeural", part: "u5", type: "rmc", time: 14, title: "The Regal", topic: "Fiction: family and work",
      instr: ["You are going to read an extract from a story about a young woman and a cinema.", "For each question, choose the answer which you think fits best according to the text."],
      text: [
        "My grandfather’s cinema had one screen, eighty-four seats and a smell that no amount of cleaning could shift: dust, sugar and warm electricity. He left it to me in a will that took up less than half a page. ‘The Regal goes to Nell,’ it said, ‘who will know what to do with it.’ I was twenty-six, I worked for an insurance company in a city two hundred miles away, and I had absolutely no idea what to do with it. My mother thought I should sell. So did the bank, my flatmate and the man who came to value the building, who spent most of his visit measuring the car park.",
        "I took a week’s holiday to clear the place out, and I intended it to be the last week I ever spent there. I had a list. On the Monday morning I let myself in with the big iron key and found that someone had got there before me. A man of about seventy was sitting in the back row with a flask of tea on his knee, looking at the blank screen as though the film might be about to start. ‘You’ll be Nell,’ he said. ‘I’m Arthur. I do the projector.’ He did not say ‘did’. I noticed that and decided, for the moment, to let it go.",
        "Arthur had run the projector for forty-one years. It turned out that he had been coming in every morning since the funeral, to keep the machine company, as he put it, and it had not occurred to him that anybody might have to give him permission. He took me up to the projection room, a hot little cupboard reached by a ladder, and talked for an hour and a half without once asking what I was planning. I think now that this was quite deliberate. At the time I just thought he was lonely, and I kept looking at my watch.",
        "On the Wednesday he suggested that we show a film. ‘Just to see that everything works,’ he said, and I agreed, because a cinema that works is easier to sell than one that doesn’t. We chose an old comedy my grandfather had loved. Arthur said he might mention it to one or two people. By seven o’clock there was a queue that went past the chemist’s and round the corner, and I was standing behind the counter with a box of change from my own purse, tearing tickets from a roll that had last been used when I was at school.",
        "I would love to report that the evening was a triumph. In fact the heating failed, the film broke twice, and during the second break a boy in the third row was sick into his hat. Nobody left. They talked to each other in the dark, across the rows, about other times the film had broken and who they had been sitting next to. An elderly woman told me that a man had once proposed to her in seat F9 and that she had turned him down. She still liked to sit there now and then, she said, to remind herself how sensible she had been. I laughed so much that I had to hold on to the counter.",
        "Later, when I was sweeping up, I found my list in my coat pocket. There were nineteen things on it, and I had done four. Arthur came down his ladder, one careful step at a time, and asked whether it would be the same time next Wednesday. He asked it lightly, with his back to me, while he was putting on his scarf. I said that I would have to be at work next Wednesday. ‘Of course,’ he said. ‘Of course you will.’ And then, because he still hadn’t turned round, and because my grandfather had been quite right about me, which was extremely annoying of him, I asked Arthur what time he usually got in."
      ],
      questions: [
        ["The writer mentions the car park in order to suggest that the visitor", ["thought it would attract customers to the cinema.", "found the building difficult to value.", "was more interested in the land than in the cinema.", "was being less careful than he should have been."], 2, "He came to value the building but spent most of his time measuring the car park: for him the value was in the space, not in the cinema. He was among the people who thought she should sell."],
        ["Nell pays attention to the fact that Arthur did not say ‘did’ because it shows that he", ["had forgotten that her grandfather was dead.", "still thinks of the job as his.", "wants her to be impressed by his experience.", "is nervous about meeting her."], 1, "‘I do the projector’ is in the present: as far as Arthur is concerned, his job has not finished, although the cinema is closed."],
        ["Looking back on her conversation with Arthur in the projection room, Nell believes that he", ["was avoiding a particular subject on purpose.", "was hoping that she would ask him to stay.", "talked so much because he had nobody else to talk to.", "had failed to notice that she was bored."], 0, "He talked ‘without once asking what I was planning’, and she thinks now ‘that this was quite deliberate’. That he was lonely is what she thought at the time, not now."],
        ["Why did Nell agree to show a film?", ["She wanted to do something in memory of her grandfather.", "She was curious to know how many people would come.", "She felt that she owed Arthur a favour.", "She thought it would make her original plan easier."], 3, "‘Because a cinema that works is easier to sell than one that doesn’t’: her plan was still to sell it."],
        ["What does the fifth paragraph show about the audience?", ["They were used to better conditions in other cinemas.", "They were too polite to complain about the problems.", "They valued the place for more than the films it showed.", "They were amused by Nell’s lack of experience."], 2, "In spite of the cold and the broken film ‘nobody left’: they shared memories of the place and of the people they had known there."],
        ["What does Nell’s final question to Arthur tell us?", ["She has begun to change her mind about the future of the cinema.", "She would like him to finish the tasks on her list.", "She is worried about leaving him alone in the building.", "She has understood that he is disappointed with her."], 0, "She admits that her grandfather ‘had been quite right about me’ (she does know what to do with the cinema), and asking when Arthur gets in means that she will be there. She does see his disappointment, but the question goes further than that."]
      ] },

    { ...M, id: "b2-m4-u6", skill: "reading", voice: "en-US-Andrew:DragonHDLatestNeural", part: "u6", type: "gapped", time: 12, title: "The art of fake footsteps", topic: "Cinema and work",
      instr: ["You are going to read an article about a person who makes sounds for films. Six sentences have been removed from the article.", "Choose the sentence which fits each gap. There is one extra sentence which you do not need to use."],
      text: [
        "When a character in a film walks through snow, there is a good chance that you are not hearing snow at all. You may well be listening to somebody squeezing a bag of flour in a dark studio. [1] Their job is to create all the small everyday sounds that the microphones on the film set failed to catch.",
        "Martha Quill has been doing it for nineteen years, and her studio looks like the home of a person who has never thrown anything away. There are forty pairs of shoes, a car door with no car, and several shelves of old telephones. [2] ‘I was in a restaurant last week and I fell in love with the squeak of a chair,’ she says. ‘I offered to buy it.’",
        "The work begins once a film has been edited. Martha watches each scene several times without making a sound, paying attention to how the actors move. [3] Only when she has understood what a character is feeling does she pick up her props and perform the scene in front of the screen, matching every step and every touch in real time.",
        "You might suppose that the best way to get the sound of something is to record the thing itself. [4] Real rain, for instance, tends to sound like a badly tuned radio, while bacon frying in a pan is remarkably like rain. A fire is more convincing if you slowly crush a crisp packet. ‘It isn’t about what’s true,’ says Martha. ‘It’s about what people believe.’",
        "Computers have changed the job, though less than she had feared. Huge libraries of recorded sounds are now available at the click of a mouse, and for a time some studios believed that they would no longer need people like her. [5] A recorded footstep is always the same footstep, whereas a person crossing a room never takes two identical ones, and audiences notice the difference even if they cannot say what is wrong.",
        "Does it bother her that hardly anyone in the cinema knows that her profession exists? [6] ‘If you come out talking about my footsteps, I’ve done something wrong,’ she says. Still, she admits to one small weakness. When the names appear at the end of a film and everybody else is reaching for their coats, she stays in her seat until she has seen her own."
      ],
      sentences: [
        ["It did not take them long to discover the disadvantage.", 5, "‘Them’ = the studios; the disadvantage is explained in the next sentence: a recorded footstep is always the same."],
        ["Surprisingly often, this turns out not to be the case.", 4, "‘This’ = the idea that recording the real thing is best. The examples of rain and fire then prove it wrong."],
        ["The people who do this are known as Foley artists.", 1, "‘Do this’ = squeeze a bag of flour in a studio, and ‘Their job’ in the next sentence needs these people before it."],
        ["Some of them have even offered her a job.", 0, "The extra sentence. It seems to fit gap 5 (‘them’ = the studios), but the next sentence explains a problem with recorded sounds, not a job offer."],
        ["On the contrary, she takes it as proof that the work has been done well.", 6, "It answers the question ‘Does it bother her…?’, and the quotation that follows explains why."],
        ["Even when she is not working, she is on the lookout for more.", 2, "‘More’ = more objects like the shoes and the telephones. The restaurant is an example of a time when she was not working."],
        ["A nervous person, she explains, does not put down a cup in the same way as an angry one.", 3, "It gives an example of how the actors move, and leads to ‘what a character is feeling’."]
      ] },

    { ...M, id: "b2-m4-u7", skill: "reading", voices: ["en-US-Andrew:DragonHDLatestNeural", "en-GB-Sonia:DragonHDLatestNeural", "en-GB-Ollie:DragonHDLatestNeural", "en-US-Emma:DragonHDLatestNeural"], part: "u7", type: "match", time: 13, title: "Sharing a home across the generations", topic: "Society",
      instr: ["You are going to read an article in which four people talk about schemes that bring older and younger people together in the same home.", "For each question, choose from the people A–D. The people may be chosen more than once."],
      which: "Which person…",
      sections: [
        ["A", "Tomasz, 23", "I’ll admit that the rent was what attracted me. I pay almost nothing, and in return I spend ten hours a week with Edith, who is 84: shopping, changing light bulbs, that sort of thing. I’d pictured long silences and a lot of television. What I hadn’t pictured was being beaten at chess four nights a week. She has opinions on everything from football to my girlfriend, and she doesn’t hold back. The only real difficulty has been the temperature. Edith keeps the flat like a greenhouse, so I’ve given up arguing and bought some shorts. My friends assume I must be missing out, since I can’t exactly have people round until three in the morning. To be honest, I got more out of my first month here than out of two years in a student residence, where I knew nobody’s surname."],
        ["B", "Ruth, 71", "My children were against it. They had visions of a stranger going through my drawers, and my son actually drove for three hours to interview the poor girl. She’s called Amina, she’s training to be a nurse, and within a fortnight he was asking her advice about his back. After my husband died I’d got into the habit of eating standing up, straight out of the pan. You don’t notice yourself doing it. Now there’s somebody to lay the table for. We don’t live in each other’s pockets: she has her shifts and I have my choir, and some days we only communicate by notes on the fridge. I’ve kept them all, as a matter of fact. She’ll qualify next summer and move on. I’ve told the agency that I’ll want someone else, but I’m not pretending it’ll be the same."],
        ["C", "Declan, 35", "I moved in with Mr Hargreaves after my divorce, when I needed somewhere quickly and couldn’t face a flat of my own. It’s fair to say we got off to a bad start. He had a rule for everything, including which way round the mugs should face, and after a week my bags were half packed. Then his boiler broke down. I repaired it, and he stood behind me the whole time, asking what each part did. It turned out that he’d been an engineer, and that nobody had talked to him about machines for fifteen years. We’re now restoring a 1962 motorbike in the garage. I came for three months, and that was two years ago. People tell me how kind I am, which makes me uncomfortable, because I can’t see that I’m the one doing the favour."],
        ["D", "Ingrid, 29", "I shared a house with a retired teacher while I was a student, and these days I run the scheme that put us together. My job is basically matchmaking. People imagine that we look for shared interests, but in my experience those count for very little. What matters is whether you both like a tidy kitchen and what time you go to bed. We visit after two weeks, then every couple of months, and roughly one pair in ten decides to call it a day, usually without any hard feelings. What I’d like people to understand is that we’re not a replacement for professional care. Our sharers aren’t nurses, and we say no to families who are really looking for one. At the moment we have far more older people on our list than younger ones, and I suspect that’s because students simply haven’t heard of us."]
      ],
      statements: [
        ["came close to giving up the arrangement at an early stage?", "C", "Declan: ‘after a week my bags were half packed’."],
        ["mentions that relatives had doubts about the arrangement?", "B", "Ruth: ‘My children were against it’, and her son came to interview Amina."],
        ["believes that similar habits matter more than similar hobbies?", "D", "Ingrid: shared interests ‘count for very little’; what matters is a tidy kitchen and what time you go to bed."],
        ["was surprised to find the other person such lively company?", "A", "Tomasz: he had pictured silences and television, not chess, strong opinions and conversation."],
        ["feels that other people’s praise is not deserved?", "C", "Declan: people tell him how kind he is, but ‘I can’t see that I’m the one doing the favour’."],
        ["has stopped doing something that they had not been aware of?", "B", "Ruth: she used to eat standing up, and ‘you don’t notice yourself doing it’. Now she lays the table."],
        ["found a simple solution to something uncomfortable in the home?", "A", "Tomasz: the flat is as hot as a greenhouse, so he bought some shorts."],
        ["is keen to correct a wrong idea about what the scheme offers?", "D", "Ingrid: ‘What I’d like people to understand is that we’re not a replacement for professional care.’"],
        ["expects to miss the person they live with now?", "B", "Ruth: Amina will move on, and with someone else ‘I’m not pretending it’ll be the same’."],
        ["prefers the present situation to a previous one?", "A", "Tomasz: he got more out of his first month with Edith than out of two years in a student residence."]
      ] }
  );

  /* ---------- Listening ---------- */
  const { V, P1, P2, P3, P4, heads, intro, speaker } = Skills.b2.lis;
  const C = [
    "You hear a woman telling a friend about a cycling holiday.",
    "You hear a message from a college secretary.",
    "You hear two colleagues talking about their new office.",
    "You hear a man reviewing a cookery book on the radio.",
    "You hear a woman telling a friend about a job interview.",
    "You hear a man talking to a group of people at the start of a walk.",
    "You hear a young man talking about selling his car.",
    "You hear a woman talking to her neighbour."
  ];
  const L = { ...M, skill: "listening" };
  Skills.add(
    { ...L, id: "b2-m4-l1", part: "l1", type: "lmc", time: 12, twice: true, title: "Eight situations", instr: ["Listen to the recording and choose the correct answer for each question.", "Every extract is played twice."], topic: "Everyday life and work", heads: heads(C),
      speakers: { Narrator: V.narr, Woman: V.sonia, Secretary: V.ada, Man: V.ollie, "Woman#2": V.emma, Reviewer: V.davis, "Woman#3": V.ava, Friend: V.jenny, Guide: V.ollie, "Young man": V.steffan, "Woman#4": V.ada, Neighbour: V.brian },
      script: [
        ["Narrator", P1],
        intro(0, C[0]),
        ["Woman", "Well, it rained for four of the six days, but, do you know, once you're wet, you're wet, and that's sort of that. And I'd been dreading the hills, but they were fine. No, what got to me was Phil. Lovely man. Lovely in small doses. But he'd, um, he'd stop every ten minutes to look at the map, and then tell us all what we were looking at. By the Thursday I was cycling about half a mile behind with my headphones in. Mind you, we never got lost, I'll give him that. [pause 3]"],
        intro(1, C[1]),
        ["Secretary", "Oh, hello, this is Janet from the admissions office at Thornfield College, with a message for Samira Khan. Nothing to worry about: your place on the design course is confirmed, that hasn't changed. It's just that the letter we posted on Monday says that enrolment's on the fourth, and it's actually the fifth. It went out to everyone like that, I'm afraid. Still ten o'clock, still the main hall. You will need your certificates with you, but, er, that was in the letter anyway. So, sorry about that, and we'll see you on the fifth. [pause 3]"],
        intro(2, C[2]),
        ["Man", "So, what do you make of it, then? The great open-plan experiment."],
        ["Woman#2", "Honestly? I thought I'd hate it. I mean, it looks fantastic. All that light."],
        ["Man", "Does it? Reminds me of an airport."],
        ["Woman#2", "Oh, come on. No, the thing is, I can't hear myself think. Gary was on the phone for forty minutes this morning. I could tell you everything about his roof."],
        ["Man", "Tell me about it. I took my laptop down to the canteen in the end. And that was at lunchtime!"],
        ["Woman#2", "Mind you, I do actually talk to people now. I'd never met half of the accounts department."],
        ["Man", "Hm. I'm not sure I'd missed much. [pause 3]"],
        intro(3, C[3]),
        ["Reviewer", "Now, I'm not going to pretend that Salt and Smoke is full of surprises. If you own more than three cookbooks, you've probably got half of these dishes already. What you won't have seen is anybody explain them like this. She tells you what'll go wrong, and when, and what it'll look like when it does. My daughter, who's nineteen and can burn water, made the fish stew on Sunday and, well, it was better than mine. Some of the photographs are a bit gloomy for my taste, but then, you don't eat the photographs. [pause 3]"],
        intro(4, C[4]),
        ["Friend", "So? How did it go?"],
        ["Woman#3", "I don't know. No, I do know, that's the funny thing. They asked me where I saw myself in five years, and I opened my mouth and this whole speech came out that I'd practised, and I thought, I don't believe a word of this. I don't want to manage people. I just don't."],
        ["Friend", "Oh no. So you messed it up?"],
        ["Woman#3", "No! They loved it. They're ringing me tomorrow. And I'm sitting here half hoping they won't."],
        ["Friend", "So say no."],
        ["Woman#3", "You make it sound easy. It's a lot of money, Jess. [pause 3]"],
        intro(5, C[5]),
        ["Guide", "Morning, all. Lovely to see so many of you, especially after all that rain. Now, if you've got the leaflet, it says we go out along the river and come back through the woods. Well, the river's had other ideas, and the path's under about a foot of water. So we'll be doing the woods both ways, and I'm adding in the old mill, which isn't on the leaflet at all. It's no longer. In fact, it's slightly shorter, so nobody needs to panic about lunch. It's a bit muddy by the gate, but you've all got decent boots on, so you'll be fine. [pause 3]"],
        intro(6, C[6]),
        ["Young man", "Everyone thinks I did it for the planet. My sister's told all her friends, she's terribly proud. And, yeah, great, but I'd be lying if I said that was it. And it wasn't even the money, not really, although I nearly fell over when I saw what I'd been spending. It was the parking. I'd drive home from work, twenty minutes, and then spend another twenty going round and round the block, getting angrier and angrier. And one evening I parked so far away that I had to get the bus back. And I sat on that bus and I thought, hang on a minute. [pause 3]"],
        intro(7, C[7]),
        ["Woman#4", "Oh, Mr Bell, I'm glad I caught you. You know we're away from Friday?"],
        ["Neighbour", "Scotland, isn't it? You'll want the cat feeding."],
        ["Woman#4", "No, she's going to my mum's this time. She sulks if she's left. No, it's, um, well, it's a bit awkward. There's a man coming on Saturday morning to look at the washing machine, and I've tried to change it, but it's that or the middle of next month. So I was wondering if you could possibly open the door for him. You wouldn't need to stay."],
        ["Neighbour", "I'm up at six anyway. And shall I take in the post?"],
        ["Woman#4", "Oh, there won't be any to speak of. But thank you. [pause 3]"]
      ],
      questions: [
        ["What did the woman find difficult about the holiday?", ["the weather", "the behaviour of another cyclist", "finding the right way"], 1, "Phil annoyed her with his constant stops and explanations. She got used to the rain, and they never got lost.", "No, what got to me was Phil."],
        ["Why is the secretary calling?", ["to correct some information", "to offer Samira a place", "to ask for some documents"], 0, "The letter gives the wrong date for enrolment. The place was already confirmed, and the certificates were already mentioned in the letter.", "the letter we posted on Monday says that enrolment's on the fourth, and it's actually the fifth."],
        ["What do the two colleagues agree about?", ["The office is attractive.", "It is good to meet more people.", "It is hard to concentrate."], 2, "She can’t hear herself think, and ‘Tell me about it’ means that he has the same problem: he went to work in the canteen. He disagrees about the look of the office and about meeting people.", "Tell me about it. I took my laptop down to the canteen in the end."],
        ["What does the reviewer praise about the book?", ["the originality of the recipes", "the clear explanations", "the quality of the pictures"], 1, "Nobody has explained the dishes ‘like this’. He says that the recipes are not surprising and that the photographs are gloomy.", "What you won't have seen is anybody explain them like this."],
        ["How does the woman feel now?", ["unsure whether she wants the job", "disappointed with her performance", "annoyed by her friend’s attitude"], 0, "The interview went well, but she is ‘half hoping’ they won’t call; on the other hand, the pay is good.", "And I'm sitting here half hoping they won't."],
        ["What is the man doing?", ["warning people about a danger", "apologising for a delay", "explaining a change of plan"], 2, "The path by the river is under water, so they will take a different route. He says that the mud won’t be a problem.", "So we'll be doing the woods both ways, and I'm adding in the old mill, which isn't on the leaflet at all."],
        ["Why did the young man sell his car?", ["He was tired of looking for a space to park.", "He was worried about the environment.", "He found that he was spending too much on it."], 0, "Other people think it was for the planet, and the money ‘wasn’t even’ the reason, ‘not really’.", "It was the parking."],
        ["What does the woman want her neighbour to do?", ["look after her pet", "collect her post", "let someone into her home"], 2, "The cat is going to her mother’s, and there won’t be much post. She needs someone to open the door on Saturday.", "So I was wondering if you could possibly open the door for him."]
      ] },

    { ...L, id: "b2-m4-l2", part: "l2", type: "complete", time: 10, title: "Writing subtitles", topic: "Work and languages", notesTitle: "Working as a subtitler",
      speakers: { Narrator: V.narr, Maya: V.ada },
      script: [
        ["Narrator", P2("a woman called Maya Brennan, who writes subtitles for films and television, talking to a group of students about her work")],
        ["Maya", "Hi, everyone, and thanks for having me. My name's Maya Brennan, and I write subtitles for films and television. When people ask how I got into it, they expect me to say that I studied film, or languages, and, well, I do speak Spanish, but my degree was actually in law. I lasted about a year in an office before I realised that I was spending every evening watching foreign films and getting cross about the translations."],
        ["Maya", "So I did a course, which was online and took six months, and then I got my first job. It wasn't a film, sadly. It was a series about gardening, twelve episodes of it, and I can still tell you far more than you want to know about roses."],
        ["Maya", "Let me give you an idea of what's involved. The thing you have to understand is that people speak much faster than they read, so a subtitle can't contain everything that's said. We get two lines, forty-two characters a line, and it stays on the screen for six seconds at most. Which means that most of my job isn't really translating at all, it's cutting. My first boss used to say that all you need is a dictionary and a pair of scissors. And I've actually got some scissors hanging above my desk, to remind me."],
        ["Maya", "What's hard to translate? People always say poetry, and songs can be a nightmare, I'll admit. But for me it's jokes, every time. You get a line that depends on a word with two meanings, and in English it's only got the one, and meanwhile there's a whole audience laughing at it. So you have to invent something else, quickly, that's roughly as funny."],
        ["Maya", "I also do subtitles for people who are deaf or hard of hearing, and that's a completely different skill, because you have to describe the sounds as well. When I started, I'd just write 'music'. But that's no use to anyone. Is it happy? Is it frightening? And the best advice I ever had came from a viewer, who wrote to tell me that what she really missed wasn't the music, or the explosions, it was the silence. She wanted to know when everything had suddenly gone quiet. I'd never thought of that, and I've put it in ever since."],
        ["Maya", "People imagine it's a lonely job, and I do work from home, in what used to be the garage. But there's a group of us who meet up in a café on the first Monday of the month to, well, to complain about producers, basically. It keeps me sane."],
        ["Maya", "Now, the question I always get is, what about computers? And yes, the software's improved enormously. It's very good at the timing, so I let it do that, and it saves me hours. What it can't do yet is tell when somebody's being sarcastic. It believes every word."],
        ["Maya", "As for the money, nobody gets rich. You're paid by the minute. That's minutes of film, I should say, not minutes of work, and one of those can take me up to a quarter of an hour."],
        ["Maya", "If you're thinking of doing this yourselves, by all means learn languages. But what I'd really say is, work on your own. The people who don't get hired are hardly ever the ones whose Spanish is weak. It's the ones whose spelling is. OK. So, does anybody have any questions?"]
      ],
      sentences: [
        ["Maya studied", "at university.", ["law"], "People expect film or languages, but her degree was in law.", "but my degree was actually in law."],
        ["The first subtitles Maya wrote were for a series about", ".", ["gardening"], "It wasn’t a film: it was a series about gardening. Roses are only a detail.", "It was a series about gardening, twelve episodes of it"],
        ["A subtitle is never on the screen for more than", ".", ["six seconds", "6 seconds"], "‘At most’ = not more than. Forty-two is the number of characters in a line.", "it stays on the screen for six seconds at most."],
        ["Maya keeps some", "above her desk to remind her what her job is about.", ["scissors"], "Her job is mostly cutting what people say. Her boss mentioned a dictionary too, but only the scissors are above her desk.", "And I've actually got some scissors hanging above my desk, to remind me."],
        ["Maya thinks that the hardest things to translate are", ".", ["jokes"], "Other people say poetry, and songs can be difficult, but for her ‘it’s jokes, every time’.", "But for me it's jokes, every time."],
        ["A viewer advised Maya to mention the", "in films for people who are deaf.", ["silence", "silences"], "What the viewer missed was not music or explosions but silence.", "it was the silence."],
        ["The room where Maya works was once a", ".", ["garage"], "She works at home, ‘in what used to be the garage’. The café is where she meets other subtitlers.", "in what used to be the garage."],
        ["Maya leaves the", "of the subtitles to a computer.", ["timing"], "The software is very good at the timing, but it doesn’t understand sarcasm.", "It's very good at the timing, so I let it do that"],
        ["Subtitlers are paid for every", "of film.", ["minute"], "They are paid by the minute of film, not by the time they spend working.", "You're paid by the minute."],
        ["According to Maya, many people are not given work because their", "is poor.", ["spelling"], "Their Spanish is hardly ever the problem: it is the spelling of their own language.", "It's the ones whose spelling is."]
      ] },

    { ...L, id: "b2-m4-l3", part: "l3", type: "lmatch", time: 10, title: "Joining a group", topic: "Hobbies and people",
      speakers: { Narrator: V.narr, "Speaker 1": V.sonia, "Speaker 2": V.andrew, "Speaker 3": V.emma, "Speaker 4": V.ollie, "Speaker 5": V.aria },
      script: [
        ["Narrator", P3("people are talking about joining a group or a club", "why each speaker decided to join")],
        speaker(0),
        ["Speaker 1", "I played the cello until I was sixteen, and I was good, actually. I was offered a place in a youth orchestra, a proper one, touring and everything. And I said no, because of a boy called Martin. I know! I can't even remember his surname. Anyway, forty years later I walked past a poster for an amateur orchestra, beginners welcome, and I just stood there in the street. My husband thought I was mad. We're not very good, but I sit there on a Tuesday night and I think, well, here I am. Better late than never. [pause 3]"],
        speaker(1),
        ["Speaker 2", "We'd moved here for my wife's job, and after three months I knew the way to the supermarket and the way to the station, and that was it. I'd look out of the window at these hills and I couldn't have told you what a single one was called. So I joined the walking group. My doctor's delighted, of course, he's been on at me for years about exercise, but that's just a bonus. Half of them were born here, and they'll stop at some old wall and tell you who built it and who he'd fallen out with. It's my town now. [pause 3]"],
        speaker(2),
        ["Speaker 3", "People assume I've always been the sporty type, and I have to laugh. Three years ago we were on holiday and there was this footbridge, only a little one, over a river, and halfway across I froze. My kids had to talk me to the other side on my hands and knees. They thought it was hilarious. I didn't. I went home and I looked up the climbing club that same night. The first time I got three metres off the ground, I cried. Last week I did fifteen, and I looked down on purpose. [pause 3]"],
        speaker(3),
        ["Speaker 4", "There used to be hundreds of people round here who could build a stone wall without cement. By the time I got interested there were four, and the youngest was sixty-eight. I thought, if somebody doesn't get out there and learn this, that's it, it's gone. So six of us started a group, and they teach us on Sundays. I'm at a computer all week, so everybody says, oh, it must be lovely to get outside. And it is. But I could do that with a dog, couldn't I? [pause 3]"],
        speaker(4),
        ["Speaker 5", "My dad rang me one Sunday and said, 'What are you doing on Wednesday nights?' He and Mum had booked ballroom dancing, paid for the whole term, and then her knee went. And he was trying so hard to sound as if he didn't mind. Now, I don't dance. And I can't stand the music, I'm sorry, it's like being trapped in a lift. But you should've seen his face when I turned up. They told us in the first week that we'd never make the Christmas show, and between you and me, they were right. [pause 3]"]
      ],
      tasks: [
        { ask: "Why did each speaker decide to join the group? There are three extra letters which you do not need to use.",
          options: [["A", "to prove that someone was wrong"], ["B", "to get to know the local area"], ["C", "to make a relative happy"], ["D", "to improve their health"], ["E", "to spend less time in front of a screen"], ["F", "to make up for a missed opportunity"], ["G", "to prevent a skill from being lost"], ["H", "to overcome a fear"]],
          items: [
            ["Speaker 1", "F", "At sixteen she refused a place in an orchestra; forty years later she has another chance.", "Better late than never."],
            ["Speaker 2", "B", "He knew nothing about the place where he lived. The exercise that pleases his doctor (D) is ‘just a bonus’.", "I'd look out of the window at these hills and I couldn't have told you what a single one was called."],
            ["Speaker 3", "H", "She froze on a small bridge and joined the climbing club that same night. She didn’t do it because her children laughed (A).", "halfway across I froze."],
            ["Speaker 4", "G", "Only four people could still build these walls. He is glad to get away from the computer (E), but that is not why he joined: he could do that with a dog.", "if somebody doesn't get out there and learn this, that's it, it's gone."],
            ["Speaker 5", "C", "She dislikes the music and doesn’t dance: she went for her father. The teachers’ opinion (A) came later, and she thinks they were right.", "But you should've seen his face when I turned up."]
          ] }
      ] },

    { ...L, id: "b2-m4-l4", part: "l4", type: "lmc", time: 12, title: "Designing playgrounds", topic: "Design and children",
      speakers: { Narrator: V.narr, Interviewer: V.andrew, Carla: V.sonia },
      script: [
        ["Narrator", P4("a radio interview with a woman called Carla Dunmore, who designs playgrounds")],
        ["Interviewer", "My guest today designs playgrounds, and she's just won an award for one that some parents said should never be built. Carla Dunmore, welcome."],
        ["Carla", "Thank you. That's, er, quite an introduction."],
        ["Interviewer", "You trained as an architect. So how did you end up designing swings?"],
        ["Carla", "I was working on a hospital, actually, a huge project, and right at the end somebody noticed that there was a bit of money left and a square of mud outside the children's ward. And everyone else was busy, so it landed on my desk. It was meant to take a fortnight. And I went and sat on the ward to ask the children what they wanted, and, well, nobody had ever argued with me like that before. They were ruthless! And I came out thinking, I don't want to do anything else. So it wasn't a plan. It was a leftover."],
        ["Interviewer", "And what did they want?"],
        ["Carla", "Not what I'd drawn! I'd done this very tasteful thing, all wooden animals. And a girl called Bea looked at it and said, 'What do you do on it?' And I said, 'Well, you sit on the hedgehog.' And she said, 'And then what?' I've had that on my office wall ever since. And then what?"],
        ["Interviewer", "You've become known for playgrounds that look, frankly, a bit dangerous."],
        ["Carla", "Look being the important word. There are two different things here. There's the kind of danger that a child can see. You know: that's high, that's wobbly, do I fancy it? And there's the kind they can't see, like a board that's rotten underneath. I spend my life getting rid of the second kind. But if you take away the first kind, children don't get safer, they get bored. And then they go and climb on the roof of the toilets."],
        ["Interviewer", "The parents in Eastfield weren't persuaded, though. There was a petition."],
        ["Carla", "There was. Eleven hundred signatures. And I'll be honest, I was hurt, and my first reaction was to send them a lot of statistics. Which, don't ever do that. It was a colleague who said, stop explaining, just open the gates for a day. So we did, before it was even finished, and we asked the parents to have a go. Not the children, the parents. And the man who'd organised the whole petition was at the top of the rope tower at six o'clock, and we couldn't get him down."],
        ["Interviewer", "But there has been an accident since."],
        ["Carla", "A broken wrist, in the first month, yes. And I felt sick, I really did. I went to see the family, and I was expecting to be shouted at, and the mother said, 'Well, he fell off the sofa last year and broke the other one.' Which was generous of her. It hasn't changed my mind about the tower. But I don't think you should be doing this job if you ever stop feeling sick about it."],
        ["Interviewer", "And now you've started designing for adults."],
        ["Carla", "For everyone. I'd noticed that in every playground there's a ring of benches, and a ring of parents on them looking at their phones. And I used to be rather superior about that. Then I had a child of my own, and I was on that bench, and I can tell you, there was nothing else to do! They're not lazy. We just never gave them a part in it. So now I put in swings that'll take a grown-up, and things that only work with two people of different sizes."],
        ["Interviewer", "What's next?"],
        ["Carla", "Well, a city's asked me for twelve, all at once, which is flattering, but I've said I'll do two. Every time I've rushed one, I've ended up with a hedgehog. And somebody wants me to write a book, and, well, maybe if it rains for a year. No, what I'd love is a school. They've got these great big flat grey yards, and children look at them for, what, seven years? Nobody's asked me yet. So, if anyone's listening…"],
        ["Interviewer", "Carla Dunmore, thank you."]
      ],
      questions: [
        ["Carla designed her first playground because", ["she had always wanted to work with children.", "she was given a job that nobody else had time for.", "a hospital was impressed by one of her ideas."], 1, "‘Everyone else was busy, so it landed on my desk’. It was not a plan, and the hospital did not choose her for her ideas.", "And everyone else was busy, so it landed on my desk."],
        ["What did Bea’s questions make Carla realise?", ["There was not enough to do in her playground.", "Her playground was meant for much younger children.", "She had chosen the wrong materials."], 0, "You can only sit on the hedgehog, ‘and then what?’. The problem was not the wood or the age of the children.", "And she said, 'And then what?'"],
        ["Carla says that dangers which children can see", ["are often the result of poor maintenance.", "should be removed wherever possible.", "are needed to keep children interested."], 2, "Without them children ‘get bored’. The dangers she removes are the hidden ones, like a rotten board.", "But if you take away the first kind, children don't get safer, they get bored."],
        ["How did Carla change the opinion of the parents in Eastfield?", ["She let them try the playground themselves.", "She showed them figures about safety.", "She agreed to alter part of the design."], 0, "She opened the gates and asked the parents to have a go. The statistics were a mistake, and the tower stayed as it was.", "and we asked the parents to have a go."],
        ["What does Carla say about the accident?", ["It made her doubt her design.", "It is right that it upset her.", "The family held her responsible."], 1, "A person who stops ‘feeling sick about it’ should not do this job. She has not changed her mind about the tower, and the mother was generous.", "But I don't think you should be doing this job if you ever stop feeling sick about it."],
        ["What does Carla think now about adults who sit on benches in playgrounds?", ["They should pay more attention to their children.", "They need a moment to relax.", "They have not been given a chance to take part."], 2, "She ‘used to be rather superior’ about them, but now she blames designers, herself included.", "We just never gave them a part in it."],
        ["In the future, Carla would particularly like to", ["improve the outdoor space of a school.", "work on a larger number of playgrounds.", "write about her experiences."], 0, "‘What I’d love is a school’. She has accepted only two of twelve playgrounds, and the book can wait.", "No, what I'd love is a school."]
      ] }
  );
})();
