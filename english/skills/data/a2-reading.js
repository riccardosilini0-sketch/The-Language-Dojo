/* Skill Development — Cambridge A2 Key, Reading and Writing Parts 1–5.
   Original texts and tasks written for Language Dojo in the format of the exam,
   on the topics of the A2 Key Exam Booster worksheets (Daily life, Places and buildings, Services…). */
Skills.add(
  /* ---------- Part 1 · six short texts, 3 options ---------- */
  { id: "a2-r1-daily", skill: "reading", level: 2, type: "notices", time: 8, voice: "en-US-Ava:DragonHDLatestNeural", exam: "a2", part: "r1",
    title: "Everyday messages", topic: "Daily life",
    items: [
      ["note", "Dad – I’ve fed the cat, but she didn’t eat much. Can you give her some more food when you get home? Thanks! Lily",
        ["Lily wants Dad to feed the cat again.", "The cat has eaten all its food.", "Lily is going to buy some food for the cat."], 0,
        "‘Can you give her some more food?’ – Lily wants Dad to feed the cat a second time. The cat didn’t eat much, and Lily doesn’t say she is going to buy food."],
      ["message", "Mum: Sam, your piano lesson is at 4.30 today, not 5. I’ll take you, so be ready at 4.15!",
        ["The lesson is earlier than usual today.", "Sam’s piano lesson is cancelled today.", "Sam must go to the lesson on his own."], 0,
        "‘At 4.30 today, not 5’: the lesson is half an hour earlier. It isn’t cancelled, and Mum is going to take Sam there."],
      ["sign", "STAFF KITCHEN\nPlease wash your cup after use and put it back on the shelf.",
        ["You can buy a cup in the kitchen.", "You should clean your cup when you finish your drink.", "There aren’t any cups on the shelf."], 1,
        "‘Wash your cup after use’ = clean it when you finish. The sign doesn’t sell cups, and it asks you to put the cups back on the shelf."],
      ["email", "From: Anna\nTo: Mia\nI can’t walk to school with you tomorrow because I’ve got a dentist’s appointment at 8.30. See you at lunch!",
        ["Anna will see Mia later in the day.", "Anna isn’t going to school tomorrow.", "Anna wants Mia to go to the dentist with her."], 0,
        "‘See you at lunch’: Anna will be at school later and will meet Mia then. She is only going to the dentist in the morning, and she goes alone."],
      ["label", "Wash at 30°C.\nDo not put in the dryer.",
        ["You can only wash this by hand.", "You should dry this without a machine.", "You must wash this in very hot water."], 1,
        "‘Do not put in the dryer’: don’t use a machine to dry it. 30°C is not very hot, and the label doesn’t say ‘by hand’."],
      ["message", "Ben: The bus is late again – I’ll be ten minutes late for football practice. Can you tell the coach?",
        ["Ben wants someone to give the coach a message.", "Ben has missed football practice.", "The coach is waiting for Ben at the bus stop."], 0,
        "‘Can you tell the coach?’ – Ben asks his friend to tell the coach that he will be late. He will be at practice, only ten minutes late."]
    ] },

  { id: "a2-r1-town", skill: "reading", level: 2, type: "notices", time: 8, voice: "en-GB-Ollie:DragonHDLatestNeural", exam: "a2", part: "r1",
    title: "Around town", topic: "Places and buildings",
    items: [
      ["sign", "CITY LIBRARY\nNew opening hours from 1 March\nMonday–Friday 9.00–20.00\nSaturday 10.00–16.00",
        ["The library is open on Saturday afternoons.", "The library is going to close on 1 March.", "You can visit the library every day of the week."], 0,
        "On Saturdays the library is open until 16.00 (4 pm), so it is open in the afternoon. 1 March is when the new hours start, and Sunday is not on the list."],
      ["sign", "CITY MUSEUM\nPlease leave large bags at the information desk before you go into the museum.",
        ["You can buy bags at the information desk.", "You can’t take big bags into the museum.", "The information desk is inside the museum shop."], 1,
        "Large bags must stay at the desk, so you can’t take them in. The desk doesn’t sell bags, and the sign says nothing about a shop."],
      ["sign", "SPORTS CENTRE\nThe swimming pool is closed this week for repairs.\nThe gym and tennis courts are open as usual.",
        ["You can play tennis this week.", "The whole sports centre is closed this week.", "The gym will open again next week."], 0,
        "Only the pool is closed. The tennis courts are ‘open as usual’, so you can play tennis. The gym is open now too."],
      ["message", "Jake: I’m at the new shopping centre. The cinema is on the top floor, next to the restaurants. Meet you there at 7?",
        ["Jake is waiting for his friend at a restaurant.", "Jake is explaining where the cinema is.", "Jake has never been to the shopping centre."], 1,
        "Jake says where the cinema is (top floor, next to the restaurants) and suggests meeting there. He is in the shopping centre now, and he isn’t waiting in a restaurant."],
      ["ad", "FLAT TO RENT\nTwo bedrooms, near the station and the park.\nNo pets.\n€750 a month",
        ["You can live here with your dog.", "The flat is close to a park.", "The flat has got one bedroom."], 1,
        "‘Near the station and the park’ = close to a park. ‘No pets’ means no dogs or cats, and there are two bedrooms."],
      ["email", "From: Hotel Bellavista\nYour room will be ready at 2 pm. If you arrive earlier, you can leave your suitcase at reception and have lunch in our restaurant.",
        ["You can’t go into your room before 2 pm.", "Lunch is free for all guests.", "You must arrive at the hotel at 2 pm."], 0,
        "The room is ready at 2 pm, so you can’t use it before then. You can arrive earlier and leave your suitcase, and the email doesn’t say that lunch is free."]
    ] },

  { id: "a2-r1-services", skill: "reading", level: 2, type: "notices", time: 8, voice: "en-GB-Sonia:DragonHDLatestNeural", exam: "a2", part: "r1",
    title: "Signs and services", topic: "Services",
    items: [
      ["sign", "POST OFFICE\nParcels over 2 kg: please go to the window on the left.",
        ["Heavy parcels go to a different window.", "You can’t send parcels here.", "Parcels must weigh less than 2 kg."], 0,
        "Parcels over 2 kg (heavy ones) go to the window on the left. You can send them – just at another window."],
      ["sign", "CASH MACHINE OUT OF ORDER\nThe nearest machine is outside the supermarket.",
        ["This machine will work again later today.", "You can get money near the supermarket.", "The supermarket’s cash machine is closed."], 1,
        "‘Out of order’ = not working, so go to the machine outside the supermarket. The sign doesn’t say when this one will work again."],
      ["sign", "HAIRDRESSER\nNo appointment needed on Tuesdays and Wednesdays.\nOther days – please phone first.",
        ["You must call before you come on a Tuesday.", "On a Friday you should phone before you come.", "The hairdresser is closed on Wednesdays."], 1,
        "Friday is one of the ‘other days’, so you phone first. On Tuesdays and Wednesdays you can just walk in."],
      ["message", "Petra: The garage called – your car is ready. They close at 5.30 today, so go before then. Or you can collect it tomorrow morning.",
        ["The car isn’t ready yet.", "Petra has already collected the car.", "You can get the car today or tomorrow."], 2,
        "You can collect it before 5.30 today or tomorrow morning. The car is ready, and Petra only passed on the garage’s message."],
      ["email", "From: Rapid Delivery\nWe tried to deliver your parcel today, but nobody was at home. We will try again tomorrow between 10.00 and 12.00.",
        ["Your parcel is at your home now.", "Someone will bring the parcel again tomorrow morning.", "You must collect the parcel before 12.00."], 1,
        "They will try again tomorrow between 10 and 12, in the morning. The parcel didn’t arrive today, and you don’t have to collect it."],
      ["sign", "LAUNDRETTE\nThe machines take coins only.\nChange available at the desk.",
        ["You can pay for the machines with a card.", "You can get coins at the desk.", "The desk sells washing powder."], 1,
        "‘Change’ here means coins for notes: you can get coins at the desk. ‘Coins only’ means you can’t use a card."]
    ] },

  /* ---------- Part 2 · three texts (A, B, C), seven questions ---------- */
  { id: "a2-r2-nature", skill: "reading", level: 2, type: "match", time: 10, voices: ["en-GB-Ada:DragonHDLatestNeural", "en-GB-Ollie:DragonHDLatestNeural", "en-US-Ava:DragonHDLatestNeural"], exam: "a2", part: "r2",
    title: "My favourite place in nature", topic: "The natural world",
    instr: ["Read the article about three young people and their favourite places in nature.", "For each question, choose A, B or C."],
    which: "Which person…",
    sections: [
      ["A", "Ana", "My favourite place is a small lake in the mountains near my grandparents’ village. You can only get there on foot – it takes about two hours from the village. The water is very cold, even in August, but I always swim in it! I usually go with my cousins in the summer holidays. There aren’t any shops or cafés up there, so we take sandwiches and lots of water. At night you can see thousands of stars."],
      ["B", "Ben", "I live in a big city, but there’s a forest only thirty minutes away by train. I go there most Sundays with my dad and our dog, Rocky. We walk for hours, and we sometimes see deer between the trees. In autumn the leaves turn red and yellow, and it’s really beautiful. I take lots of photos with my phone and put the best ones on my blog. I don’t like going in summer because there are too many people."],
      ["C", "Chiara", "Every summer my family rents a house on a small island. There are no cars on the island, only bikes, so it’s very quiet. My favourite place is a beach on the north side, where there’s nobody except a few birds. I go there alone in the morning to read and listen to the sea. When I’m older, I’d like to study the sea and the animals that live in it. Last year I saw dolphins from the beach!"]
    ],
    statements: [
      ["has to walk a long way to get to the place.", "A", "A: you can only get to the lake on foot, and it takes two hours. Ben walks a lot in the forest, but he gets there by train."],
      ["goes to the place without other people.", "C", "C: Chiara goes to the beach alone. Ana goes with her cousins, and Ben with his dad and the dog."],
      ["shares pictures of the place online.", "B", "B: Ben puts his best photos on his blog."],
      ["doesn’t like going there when it is busy.", "B", "B: he doesn’t go in summer because there are too many people. Chiara’s beach is always quiet."],
      ["knows what they want to study in the future.", "C", "C: Chiara would like to study the sea and its animals when she is older."],
      ["takes food because there is nowhere to buy it.", "A", "A: there are no shops or cafés near the lake, so they take sandwiches."],
      ["goes into the water although it is cold.", "A", "A: the lake is very cold, even in August, but Ana always swims in it. Chiara listens to the sea, but she doesn’t say she swims."]
    ] },

  { id: "a2-r2-learning", skill: "reading", level: 2, type: "match", time: 10, voices: ["en-US-Andrew:DragonHDLatestNeural", "en-GB-Sonia:DragonHDLatestNeural", "en-GB-Ollie:DragonHDLatestNeural"], exam: "a2", part: "r2",
    title: "Learning something new", topic: "Education and study",
    instr: ["Read the article about three people who are learning something new.", "For each question, choose A, B or C."],
    which: "Which person…",
    sections: [
      ["A", "Daniel", "I’m learning Japanese at an evening class at the university. There are twelve students, and the teacher is from Osaka. The lessons are on Mondays and Wednesdays, from seven to nine. It’s hard to stay awake after a long day at work, but I never miss a class! We don’t use a book – the teacher gives us her own worksheets. I’m going to Japan next spring, and I want to be able to order food and ask for directions."],
      ["B", "Sofia", "Last year I did an online course in photography. I watched the videos at home when I had time – usually late at night, after my children were in bed. It was cheap, but I didn’t have a teacher to ask questions, and that was difficult. In the end I joined a photography club in my town, and the other members helped me a lot. Now a local magazine buys some of my photos."],
      ["C", "Marco", "This year I’m at a cooking school for six months. We cook every day from nine until three, and then we clean the kitchen – that’s the worst part of the day! Our teachers are all well-known chefs, so I’m learning from the best. The course is very expensive, but my grandmother helped me to pay for it. After the course I want to open a small restaurant with my brother."]
    ],
    statements: [
      ["can choose when to study.", "B", "B: Sofia watched the videos when she had time. Daniel’s and Marco’s lessons are at fixed times."],
      ["got more help from other people than from the course.", "B", "B: she had no teacher, but the members of the photography club helped her a lot."],
      ["says which part of the course they like least.", "C", "C: cleaning the kitchen is ‘the worst part of the day’. Daniel finds it hard to stay awake, but he doesn’t say he dislikes part of the course."],
      ["is learning because of a trip.", "A", "A: Daniel is going to Japan next spring and wants to order food and ask for directions."],
      ["got money for the course from a relative.", "C", "C: his grandmother helped him to pay. Sofia’s course was cheap."],
      ["already earns money from what they learned.", "B", "B: a local magazine buys some of her photos. Marco only plans to open a restaurant."],
      ["doesn’t use a book in class.", "A", "A: the teacher gives them her own worksheets instead of a book."]
    ] },

  { id: "a2-r2-weekend", skill: "reading", level: 2, type: "match", time: 10, voices: ["en-GB-Sonia:DragonHDLatestNeural", "en-GB-Ollie:DragonHDLatestNeural", "en-US-Emma:DragonHDLatestNeural"], exam: "a2", part: "r2",
    title: "A weekend away", topic: "Travel and holidays",
    instr: ["Read the article about three young people and their last weekend away.", "For each question, choose A, B or C."],
    which: "Which person…",
    sections: [
      ["A", "Lucy", "Last month my sister and I went to Edinburgh for the weekend. We went by train – it takes more than four hours from London, but we played cards and the time went quickly. We stayed in a small hotel in the old town. Our room was tiny, but the breakfast was excellent. It rained a lot, so we spent most of the time in museums. Most of them are free, which was great!"],
      ["B", "Tom", "My friends and I went camping by a lake for the weekend. We cycled there, and it took the whole of Saturday morning. The weather was perfect – hot and sunny – so we swam a lot. On the first night we forgot to close the tent, and in the morning there were insects everywhere! We cooked all our meals on a fire, and the food tasted better than at home."],
      ["C", "Nadia", "I went to Paris with my parents for my sixteenth birthday. We flew there on Friday evening and stayed with my aunt, who lives near the Eiffel Tower. On Saturday we went up the tower – we waited in the queue for over an hour, but the view was worth it. We ate in a different restaurant every evening. The food was delicious but quite expensive, and Dad wasn’t very happy when he saw the bills!"]
    ],
    statements: [
      ["stayed with someone from their family.", "C", "C: Nadia stayed with her aunt. Lucy stayed in a hotel and Tom in a tent."],
      ["spent a lot of time indoors because of the weather.", "A", "A: it rained a lot, so Lucy and her sister went to museums. Tom had hot, sunny weather."],
      ["had a problem because they forgot to do something.", "B", "B: they forgot to close the tent, and in the morning there were insects everywhere."],
      ["went away to celebrate a special day.", "C", "C: Nadia went to Paris for her sixteenth birthday."],
      ["enjoyed the journey to the place.", "A", "A: the train journey was long, but they played cards and the time went quickly. Tom only says how long the bike ride took."],
      ["thought that the food was better than usual.", "B", "B: the food they cooked on the fire tasted better than at home. Nadia liked the food, but she doesn’t compare it with home."],
      ["says that someone wasn’t happy about the cost.", "C", "C: Dad wasn’t very happy when he saw the bills."]
    ] },

  /* ---------- Part 3 · one longer text, five questions (3 options) ---------- */
  { id: "a2-r3-new-girl", skill: "reading", level: 2, type: "rmc", time: 10, voice: "en-GB-Ada:DragonHDLatestNeural", exam: "a2", part: "r3",
    title: "The new girl", topic: "Social interaction",
    intro: "Emma, 14, writes about changing school.",
    text: [
      "When my family moved from Manchester to a small town in Wales last September, I was really worried about starting at a new school. I didn’t know anybody, and everyone else in my class had been friends for years.",
      "On my first day, the teacher asked me to tell the class something about myself. I was so nervous that I forgot what to say. I just told them my name and sat down again. I felt terrible. At lunch I sat on my own and pretended to read a book.",
      "Things changed the next week, in our music lesson. The teacher asked if anyone could play the guitar, and I put my hand up. A girl called Megan played the drums, so the teacher asked us to practise a song together for the school concert. At first we didn’t talk much, but after a few days we couldn’t stop laughing.",
      "Megan introduced me to her friends, and soon I was going to the park with them after school. They even started teaching me some Welsh words, although my pronunciation was terrible!",
      "Now, six months later, I can’t believe I was so worried. My advice to anyone who is starting at a new school is simple: find something you enjoy doing and do it with other people. It’s much easier than trying to make friends just by talking."
    ],
    questions: [
      ["Why was Emma worried about her new school?", ["The other students already knew each other well.", "She thought the lessons would be too difficult.", "She didn’t want to leave her old friends."], 0,
        "‘Everyone else in my class had been friends for years.’ She says nothing about difficult lessons or her old friends."],
      ["What happened on Emma’s first day?", ["She didn’t say much when she spoke to the class.", "She had lunch with her teacher.", "She read a book to the class."], 0,
        "She forgot what to say and only told them her name. At lunch she sat on her own and only pretended to read."],
      ["How did Emma meet Megan?", ["They sat next to each other at lunch.", "Their teacher asked them to play music together.", "They were both in the school band."], 1,
        "The music teacher asked Emma (guitar) and Megan (drums) to practise a song together for the concert. The text doesn’t mention a school band."],
      ["What did Megan’s friends do?", ["They taught Emma some words in their language.", "They laughed at Emma’s pronunciation.", "They invited Emma to their homes."], 0,
        "They started teaching her some Welsh words. Emma says her pronunciation was terrible, but not that they laughed at her."],
      ["What is Emma’s advice?", ["Talk to as many people as you can.", "Do an activity you like with other people.", "Learn to play an instrument before you change school."], 1,
        "‘Find something you enjoy doing and do it with other people.’ She says this is easier than just talking."]
    ] },

  { id: "a2-r3-on-stage", skill: "reading", level: 2, type: "rmc", time: 10, voice: "en-GB-Ollie:DragonHDLatestNeural", exam: "a2", part: "r3",
    title: "My first time on stage", topic: "Feelings, opinions and experiences",
    intro: "Leo, 15, writes about acting in his school play.",
    text: [
      "I’ve always been quite shy, so when my drama teacher, Mrs Hart, asked me to play the main character in the school play, I said no immediately. But she didn’t give up. ‘You’re much better than you think,’ she told me. ‘Just come to one rehearsal and see.’ So I went – and I’ve never been sorry.",
      "We practised three times a week for two months. Learning all my lines was the hardest part. I read them on the bus, in bed, even in the shower! My little sister helped me by reading the other characters’ lines, and in the end she knew the whole play better than me.",
      "On the night of the show, I felt sick. The theatre was full, and my whole family was sitting in the front row. When I walked onto the stage, my mind went completely empty. For a few seconds I couldn’t remember anything. Then I saw my sister. She was saying my first line with her mouth, without making a sound, and suddenly it all came back.",
      "After that, everything went well. The audience laughed in the right places, and at the end they stood up and clapped for a long time. I’ve been in two more plays since then, and I’m starting a weekend drama course next month. I still get nervous, but now I know that the feeling goes away when I start."
    ],
    questions: [
      ["Why did Leo agree to be in the play?", ["His teacher persuaded him to try it.", "He wanted to stop being shy.", "His friends were in the play too."], 0,
        "He said no, but Mrs Hart didn’t give up and asked him to come to one rehearsal. He doesn’t mention his friends."],
      ["What was the most difficult thing for Leo?", ["going to rehearsals three times a week", "remembering what to say", "acting in front of his family"], 1,
        "‘Learning all my lines was the hardest part.’ Lines = the words an actor says."],
      ["How did Leo’s sister help him on the night of the show?", ["She told him not to feel sick.", "She showed him the first words of his part.", "She read his lines from the side of the stage."], 1,
        "She said his first line with her mouth, without a sound, and he remembered. She was in the front row, not at the side of the stage."],
      ["What did the audience think of the play?", ["They enjoyed it very much.", "They thought it was too long.", "They didn’t understand the funny parts."], 0,
        "They laughed in the right places and clapped for a long time at the end."],
      ["What does Leo say about feeling nervous now?", ["He never feels nervous any more.", "He feels nervous only until he starts.", "He is too nervous to do another play."], 1,
        "‘I still get nervous, but … the feeling goes away when I start.’ He has already been in two more plays."]
    ] },

  { id: "a2-r3-skater", skill: "reading", level: 2, type: "rmc", time: 10, voice: "en-US-Andrew:DragonHDLatestNeural", exam: "a2", part: "r3",
    title: "Never too old to skate", topic: "Hobbies and leisure",
    intro: "A magazine article about an unusual skateboarder.",
    text: [
      "Every Saturday morning, the skate park in Bristol is full of teenagers. But one skater is different from all the others: Margaret Hill is sixty-seven years old.",
      "Margaret started skateboarding three years ago. ‘My grandson, Josh, wanted to learn, and his parents were both working, so I took him to the park,’ she explains. ‘I sat on a bench and watched for weeks. Then one day Josh said, “Why don’t you try, Grandma?” So I did.’",
      "The first few months weren’t easy. Margaret fell off her board many times, and once she hurt her arm quite badly. Her friends told her to stop, but she didn’t listen. ‘I wear a helmet and knee pads, and I’m careful,’ she says. ‘Everybody falls when they’re learning – the young ones too.’",
      "Now Margaret can do several tricks, and lots of people in the city know her. Last year a local TV programme made a short film about her, and since then other people of her age have started coming to the park. Margaret gives them free lessons on Sunday afternoons.",
      "The teenagers at the skate park love her. ‘She’s one of us,’ says sixteen-year-old Kieran. ‘She always says hello and asks about our lives.’ And Josh? ‘He thinks I’m cool,’ laughs Margaret. ‘But he’s still better than me – for now!’"
    ],
    questions: [
      ["Why did Margaret first go to the skate park?", ["to take her grandson there", "to watch a skateboarding competition", "to meet people of her own age"], 0,
        "Josh’s parents were working, so she took him to the park. Older people started coming later, after the TV programme."],
      ["What did Margaret’s friends think after she hurt her arm?", ["She needed to buy a helmet.", "She should give up skateboarding.", "She was too careful."], 1,
        "‘Her friends told her to stop.’ She already wears a helmet."],
      ["What happened after the TV programme?", ["Margaret started teaching at the park every day.", "More older people began to skateboard.", "Josh started making films."], 1,
        "Since the film, other people of her age have started coming to the park. She teaches them on Sunday afternoons only."],
      ["What does Kieran say about Margaret?", ["She is friendly to the young skaters.", "She is the best skater in the park.", "She tells the teenagers what to do."], 0,
        "‘She always says hello and asks about our lives’ – she is friendly."],
      ["What does Margaret say about Josh?", ["He skates better than her at the moment.", "He doesn’t like skating with her.", "He thinks she should stop."], 0,
        "‘He’s still better than me – for now!’ He thinks she is cool."]
    ] },

  /* ---------- Part 4 · multiple-choice cloze, six gaps, 3 options ---------- */
  { id: "a2-r4-table-tennis", skill: "use", level: 2, type: "mcc", time: 6, exam: "a2", part: "r4",
    title: "Table tennis", topic: "Sports and games",
    intro: "For each question, choose the correct answer.",
    text: [
      "Table tennis started in England in the 1880s. Rich families {1} it at home after dinner, on their dining tables. At first, people used books as bats, and the ball was sometimes the cork from a bottle! Later, the game {2} the name ‘ping-pong’ because of the sound that the ball makes.",
      "Today, table tennis is one of the most popular sports in the world, and millions of people {3} part in it in clubs, schools and parks. It has been an Olympic sport since 1988. Players need to be very {4} because the ball can travel at more than 100 kilometres an hour, and they have to {5} attention all the time. Best of all, you don’t need to {6} much money to start: all you need is two bats, a ball and a table."
    ],
    gaps: [
      [["played", "did", "made"], 0, "We play a game or a sport: they played it."],
      [["got", "won", "made"], 0, "Get a name = start to be called something. You win a prize or a match, not a name."],
      [["take", "have", "do"], 0, "Take part in something = join in, do an activity with other people."],
      [["fast", "early", "soon"], 0, "Fast = quick. ‘Early’ is about time (early in the morning), and ‘soon’ is not an adjective."],
      [["pay", "put", "keep"], 0, "Pay attention = watch or listen carefully."],
      [["spend", "cost", "sell"], 0, "You spend money (on something). Something costs money: ‘you don’t need to cost’ is not possible."]
    ] },

  { id: "a2-r4-cinema", skill: "use", level: 2, type: "mcc", time: 6, exam: "a2", part: "r4",
    title: "The first cinemas", topic: "Entertainment and media",
    intro: "For each question, choose the correct answer.",
    text: [
      "On 28 December 1895, two French brothers, Auguste and Louis Lumière, showed ten short films to an audience in a café in Paris. It was one of the first times that people {1} for tickets to watch moving pictures. Each film was less than a minute long, and there was no sound. Some people say that the audience screamed and ran away when they saw a train coming towards them on the screen, but this story is probably not {2}.",
      "Soon there {3} cinemas in cities all over Europe and America. Early films had no words, so a musician often played the piano during the film, and people had to {4} what the actors were saying from their faces. The first long film with sound came in 1927, and it was a big {5}. Today we can watch films on our phones wherever we are, but many people still {6} going to the cinema with their friends."
    ],
    gaps: [
      [["paid", "bought", "spent"], 0, "Pay for something: they paid for tickets. You buy tickets (no ‘for’), and you spend money on something."],
      [["true", "honest", "clear"], 0, "A story is true or not true. ‘Honest’ is for people."],
      [["were", "had", "was"], 0, "There were + plural noun (cinemas). ‘There was’ is for one thing, and ‘there had’ is not possible."],
      [["guess", "think", "believe"], 0, "Guess = try to know something without being sure. You can’t ‘think what’ or ‘believe what’ someone is saying from their face."],
      [["success", "win", "prize"], 0, "A big success = very popular. A film can win a prize, but it can’t be ‘a big prize’."],
      [["enjoy", "want", "hope"], 0, "Enjoy + -ing: they enjoy going. ‘Want’ and ‘hope’ are followed by ‘to’ (want to go)."]
    ] },

  { id: "a2-r4-tube", skill: "use", level: 2, type: "mcc", time: 6, exam: "a2", part: "r4",
    title: "The London Underground", topic: "Transport",
    intro: "For each question, choose the correct answer.",
    text: [
      "The London Underground is the oldest underground railway in the world. The first line opened in January 1863. It was about six kilometres long, and the trains had steam engines, so the tunnels were often full of smoke. {1}, thousands of people travelled on it on the first day.",
      "Today the Underground has eleven lines and more than 270 stations. Londoners call it ‘the Tube’ because of the round {2} of its tunnels, and millions of journeys are {3} on it every day. If you visit London, it is usually the {4} way to travel around the city. You can pay with a bank card, so you don’t need to {5} a ticket. But try not to travel at eight o’clock in the morning – the trains are very {6}, and you may have to stand all the way!"
    ],
    gaps: [
      [["However", "Because", "Although"], 0, "However introduces a contrast with the sentence before (smoke, but many people used it). ‘Because’ and ‘although’ must be followed by a clause, not a comma."],
      [["shape", "line", "side"], 0, "Shape = the form of something: round, square… The tunnels are round like a tube."],
      [["made", "done", "had"], 0, "Make a journey. We don’t say ‘do a journey’."],
      [["quickest", "latest", "closest"], 0, "The quickest way = the fastest way. ‘Closest’ is about distance, and ‘latest’ about time."],
      [["buy", "pay", "spend"], 0, "Buy a ticket. You pay for a ticket and spend money."],
      [["crowded", "empty", "slow"], 0, "Crowded = full of people, so you may have to stand. ‘Empty’ is the opposite, and ‘slow’ doesn’t explain why you must stand."]
    ] },

  /* ---------- Part 5 · open cloze in emails, six gaps ---------- */
  { id: "a2-r5-routine", skill: "use", level: 2, type: "open", time: 6, exam: "a2", part: "r5",
    title: "My new school day", topic: "Daily life",
    intro: "For each question, write the correct answer. Write one word for each gap.",
    text: [
      "From: Tom\nHi Grandma,\nThanks for your letter. You asked {1} my new school. Well, I have to get up much earlier now because it’s twenty kilometres from our house. I catch the bus {2} 7.15 every morning. Lessons start at 8.30 and finish at 3.30. After school I go to football practice {3} Tuesdays and Thursdays. I usually get home at about six, and then I do my homework. It’s a long day, but I like it {4} lot!\nLove,\nTom",
      "From: Grandma\nDear Tom,\nIt was lovely to hear from you, and I’m glad you’re enjoying your new school. {5} you made any new friends yet? Come and stay with us {6} the holidays and tell us all about it!\nLove,\nGrandma"
    ],
    gaps: [
      [["about"], "Ask about something: you asked about my new school."],
      [["at"], "At + a clock time: at 7.15."],
      [["on"], "On + days of the week: on Tuesdays."],
      [["a"], "A lot = very much: I like it a lot."],
      [["Have"], "Present perfect question with ‘yet’: Have you made any new friends yet? ‘Made’ is the past participle, so ‘Did’ is not possible."],
      [["for", "in", "during", "over"], "For the holidays = for the whole holiday period; in / during / over the holidays = at some time in the holidays."]
    ] },

  { id: "a2-r5-party", skill: "use", level: 2, type: "open", time: 6, exam: "a2", part: "r5",
    title: "A birthday party", topic: "Social interaction",
    intro: "For each question, write the correct answer. Write one word for each gap.",
    text: [
      "From: Lucas\nHi Emma,\nIt’s my birthday next Saturday, and I’m having a party at my house. Would you like {1} come? It starts at 7 pm, and my brother is going to make pizza for everyone. You {2} bring your sister too if you want – she’s very welcome!\nLucas",
      "From: Emma\nHi Lucas,\nThanks {3} inviting me! I’d love to come, but I can’t be there before 8, {4} I’ve got a dance class until 7.30. Is that OK? My sister can’t come because she’s going to a concert with her friends. What would you like {5} your birthday? I want to get you something nice. And do I need to bring {6} – food or drinks?\nSee you soon,\nEmma"
    ],
    gaps: [
      [["to"], "Would you like + to + infinitive: Would you like to come?"],
      [["can", "could", "may"], "A modal verb for permission: you can / could / may bring your sister."],
      [["for"], "Thanks for + -ing: Thanks for inviting me."],
      [["because", "as", "since"], "A reason: I can’t be there before 8 because I’ve got a dance class."],
      [["for"], "Want / like something for your birthday."],
      [["anything", "something"], "Do I need to bring anything? In questions we usually use ‘anything’; ‘something’ is also possible."]
    ] },

  { id: "a2-r5-scotland", skill: "use", level: 2, type: "open", time: 6, exam: "a2", part: "r5",
    title: "A trip to Scotland", topic: "Travel and holidays",
    intro: "For each question, write the correct answer. Write one word for each gap.",
    text: [
      "From: Giulia\nHi Sophie,\nGuess what? My family and I {1} going to Scotland in July! We’re flying to Edinburgh, and then we’re going to rent a car and drive to the Highlands. We’re staying there {2} ten days. Have you ever {3} to Scotland? Can you tell me about some good places to visit?\nGiulia",
      "From: Sophie\nHi Giulia,\nLucky you! Yes, I went there last summer and loved it. You must visit Skye – it’s {4} most beautiful island I’ve ever seen. Take a warm jacket, because it can be cold, {5} in summer! And don’t forget some cream for the midges. They’re very small insects, but they bite! I’m sure you’ll have {6} amazing time.\nSophie"
    ],
    gaps: [
      [["are"], "Present continuous for a future plan: My family and I are going to Scotland."],
      [["for"], "For + a period of time: for ten days."],
      [["been"], "Have you ever been to…? = Have you ever visited…? ‘Been’ is the past participle we use for a visit that is over."],
      [["the"], "The + superlative: the most beautiful island."],
      [["even"], "Even shows that something is surprising: it can be cold, even in summer."],
      [["an"], "Have a good time; before a vowel sound we use ‘an’: an amazing time."]
    ] }
);
