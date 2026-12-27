/* =====================================================================
   Skill Development — A2 Key, Speaking: ten sets, one for each of the two parts (addresses #a2-s-<set>-<1|2>)
   Format checked against the A2 Key handbook for teachers, the guide "Assessing speaking" and the examiners' comments (cambridgeenglish.org):
     part1  two topics; questions: [candidate, question, simpler question]; tell: [candidate, "tell me something about …", [simpler questions]]
     part2  FIVE pictures on one topic: [file, label, what the picture shows, the examiner's question about it]; more: two questions for both candidates
     samples: [text, comment]
   PHOTOGRAPHS. Real photographs from Wikimedia Commons (credits in b2-photo-credits.js), in english/skills/img/speaking/ (JPEG, 3:2, 900 × 600).
   To replace one with a drawing, save the new file with the same name and correct (or delete) its line in the credits. If a file is missing,
   its space stays white with the label; node tools/b2-check.js --drawings prints the missing ones.
   ===================================================================== */
(function () {
  const D = "img/speaking/";
  window.Skills.a2Speaking = [
    { id: "one",
      part1: [
        { topic: "Weekends", questions: [["A", "What time do you get up at the weekend?", "Do you get up late on Sundays?"], ["A", "What do you usually do on Saturday evenings?", "Do you go out on Saturdays?"], ["B", "Who do you see at the weekend?", "Do you see your friends at the weekend?"], ["B", "Where do you like going at the weekend?", "Do you like going to the park?"]],
          tell: ["A", "Now, please tell me something about what you did last weekend.", ["Did you go out?", "Did you do any sport?", "Did you see your friends?"]] },
        { topic: "Clothes", questions: [["B", "Where do you buy your clothes?", "Do you buy clothes online?"], ["B", "What do you like wearing at home?", "Do you wear jeans at home?"], ["A", "Who do you go shopping with?", "Do you go shopping with your friends?"], ["A", "What colour clothes do you like?", "Do you like black clothes?"]],
          tell: ["B", "Now, please tell me something about the clothes you wear in the winter.", ["Do you wear a coat?", "Do you wear a hat?", "Do you like winter clothes?"]] }],
      part2: { title: "Ways to travel", things: "ways to travel",
        pictures: [
          [D + "a2-one-1.jpg", "by plane", "a plane in the sky", "Do you think travelling by plane is exciting?"],
          [D + "a2-one-2.jpg", "by train", "a woman looking out of a train window", "Do you think travelling by train is boring?"],
          [D + "a2-one-3.jpg", "by bike", "two people riding bikes next to a lake", "Do you think travelling by bike is tiring?"],
          [D + "a2-one-4.jpg", "by car", "a woman driving a car", "Do you think travelling by car is easy?"],
          [D + "a2-one-5.jpg", "by boat", "a blue and white boat on the water", "Do you think travelling by boat is fun?"]],
        more: ["Do you prefer to travel with your family or with your friends?", "Is it better to travel in the summer or in the winter?"] },
      samples: { 1: [["Last weekend I went to my grandmother’s house. We had lunch in the garden, and I played football with my cousins. In the evening we watched a film.", "Answer to ‘Tell me something about …’: three things that you did, with verbs in the past."], ["I buy my clothes in a shop near my house, because it’s cheap.", "One sentence is enough here, and ‘because’ makes it better."]],
        2: [["A: Do you like travelling by plane?\nB: Yes, I do, because it’s very fast. What about you?\nA: I don’t like it. I’m afraid! I like the train, because you can read or sleep.", "Asks a question, answers with a reason and asks back: ‘What about you?’"], ["B: I like the train too. And I like going by bike, but only when it’s sunny.\nA: Yes, and it’s good for you. Do you like boats?\nB: No, I don’t. I feel ill on a boat.\nA: Me too!", "They talk about all the pictures, not only one or two."], ["I like the train best, because I can look out of the window and it isn’t very expensive.", "Answer to ‘Which of these ways to travel do you like best?’: choose one and say why."]] } },

    { id: "two",
      part1: [
        { topic: "Food", questions: [["A", "What do you usually have for breakfast?", "Do you have milk for breakfast?"], ["A", "What time do you have lunch?", "Do you have lunch at one o’clock?"], ["B", "What’s your favourite food?", "Do you like pasta?"], ["B", "What did you eat yesterday evening?", "Did you eat fish yesterday?"]],
          tell: ["A", "Now, please tell me something about a meal that you like very much.", ["Who makes it?", "What’s in it?", "When do you eat it?"]] },
        { topic: "Music", questions: [["B", "What kind of music do you like?", "Do you like pop music?"], ["B", "When do you listen to music?", "Do you listen to music in the evening?"], ["A", "Who’s your favourite singer?", "Do you like singers from your country?"], ["A", "Can you play an instrument?", "Can you play the guitar?"]],
          tell: ["B", "Now, please tell me something about a concert that you’d like to go to.", ["Who would you like to see?", "Who would you like to go with?", "Do you like big concerts?"]] }],
      part2: { title: "Places to go on holiday", things: "places to go on holiday",
        pictures: [
          [D + "a2-two-1.jpg", "the beach", "a beach with a lot of people", "Do you think holidays at the beach are relaxing?"],
          [D + "a2-two-2.jpg", "the mountains", "people walking in the mountains", "Do you think holidays in the mountains are tiring?"],
          [D + "a2-two-3.jpg", "a big city", "tourists in a busy city, one of them taking a photo", "Do you think holidays in a big city are expensive?"],
          [D + "a2-two-4.jpg", "a farm", "cows lying in a field in front of a farm", "Do you think holidays on a farm are boring?"],
          [D + "a2-two-5.jpg", "a lake", "two tents next to a lake", "Do you think camping by a lake is fun?"]],
        more: ["Do you prefer to stay in a hotel or in a tent?", "Do you like long holidays or short holidays?"] },
      samples: { 1: [["I love my dad’s pizza. He makes it every Saturday. It’s got cheese, tomatoes and mushrooms on it, and we eat it in front of the TV.", "Says who, when and what: three easy pieces of information."], ["I like rock music, and I listen to it on the bus.", "Two short ideas together with ‘and’."]],
        2: [["A: I love the beach, because I can swim every day. And you?\nB: I like it too, but it’s too hot for me in August. I prefer the mountains.", "‘I like it too, but …’ is a good way to give a different idea."], ["A: Why do you like the mountains?\nB: Because it’s quiet, and I like walking. What do you think about big cities?\nA: They’re interesting. There are lots of museums and shops.\nB: Yes, I agree. But I don’t want to go to a farm. I don’t like the smell!", "‘Why?’ and ‘What do you think about …?’ help your partner to speak."], ["I like the beach best, because I can swim and meet new friends there.", "Gives two reasons in one sentence."]] } },

    { id: "three",
      part1: [
        { topic: "School and work", questions: [["A", "What time do you start school or work?", "Do you start at eight o’clock?"], ["A", "How do you get there?", "Do you go by bus?"], ["B", "What do you do in your break?", "Do you eat something in your break?"], ["B", "What’s your favourite day of the week?", "Do you like Mondays?"]],
          tell: ["A", "Now, please tell me something about a teacher that you like.", ["What does he or she teach?", "Is he or she funny?", "Do you learn a lot?"]] },
        { topic: "Films and TV", questions: [["B", "How often do you watch TV?", "Do you watch TV every day?"], ["B", "What do you like watching?", "Do you like watching sport?"], ["A", "Who do you watch films with?", "Do you watch films with your family?"], ["A", "When did you last go to the cinema?", "Did you go to the cinema last month?"]],
          tell: ["B", "Now, please tell me something about a film that you like.", ["What’s it about?", "When did you see it?", "Who’s in it?"]] }],
      part2: { title: "Different sports", things: "sports",
        pictures: [
          [D + "a2-three-1.jpg", "swimming", "people swimming in an indoor swimming pool", "Do you think swimming is good for you?"],
          [D + "a2-three-2.jpg", "tennis", "a girl running to hit a tennis ball", "Do you think tennis is difficult?"],
          [D + "a2-three-3.jpg", "football", "boys playing football in a square", "Do you think football is exciting?"],
          [D + "a2-three-4.jpg", "skiing", "two people skiing down a mountain", "Do you think skiing is dangerous?"],
          [D + "a2-three-5.jpg", "running", "a woman running next to a river", "Do you think running is boring?"]],
        more: ["Do you prefer playing sport or watching sport?", "Do you like doing sport alone or with other people?"] },
      samples: { 1: [["I like my English teacher. Her name’s Laura, and she’s very funny. We play games in the lesson, and she never gets angry.", "Name, what the person is like and an example."], ["I go to school by bus. It takes about twenty minutes.", "Answers the question and adds one more thing."]],
        2: [["A: Do you like swimming?\nB: Yes, I go to the swimming pool every Tuesday. Can you swim?\nA: Yes, but not very well. I like football more. I play with my friends after school.", "Talks about real life: when, where and who with."], ["B: I don’t like football. I think it’s boring. What about skiing?\nA: I’d like to try it, but it’s expensive, and I’m afraid of falling.\nB: Me too. And running?\nA: I hate running! I’m always tired after five minutes.", "You can say that you don’t like something: just say why."], ["I like swimming best, because it’s good for you, and I’m happy when I’m in the water.", "A reason and a feeling."]] } },

    { id: "four",
      part1: [
        { topic: "Your town", questions: [["A", "Do you live in a big town or a small town?", "Do you live in a village?"], ["A", "What can you do in your town?", "Is there a cinema in your town?"], ["B", "Where do young people meet in your town?", "Do young people meet in the park?"], ["B", "What don’t you like about your town?", "Is there a lot of traffic?"]],
          tell: ["A", "Now, please tell me something about your favourite place in your town.", ["Where is it?", "What do you do there?", "Who do you go with?"]] },
        { topic: "Family", questions: [["B", "How many people are there in your family?", "Have you got a brother or a sister?"], ["B", "Who cooks in your family?", "Does your mum cook?"], ["A", "What do you do with your family on Sundays?", "Do you have lunch together?"], ["A", "When do you see your grandparents?", "Do you see your grandparents every week?"]],
          tell: ["B", "Now, please tell me something about one person in your family.", ["How old is he or she?", "What does he or she like doing?", "Is he or she funny?"]] }],
      part2: { title: "Things to do in the evening", things: "things to do in the evening",
        pictures: [
          [D + "a2-four-1.jpg", "watching TV", "two boys watching TV on a sofa", "Do you think watching TV is a good way to relax?"],
          [D + "a2-four-2.jpg", "playing computer games", "a young woman playing a computer game", "Do you think playing computer games is bad for you?"],
          [D + "a2-four-3.jpg", "reading a book", "a man reading a book in an armchair", "Do you think reading is boring?"],
          [D + "a2-four-4.jpg", "going to the cinema", "people sitting in a cinema", "Do you think going to the cinema is expensive?"],
          [D + "a2-four-5.jpg", "cooking", "three women cooking together in a kitchen", "Do you think cooking is difficult?"]],
        more: ["Do you prefer staying at home or going out in the evening?", "Is it better to go to bed early or late?"] },
      samples: { 1: [["My favourite place is the park near the river. I go there with my dog every day. In the summer there’s a small café, and the ice cream is really good.", "Where it is, what you do there and something you like."], ["There are four people in my family: my parents, my brother and me.", "A full sentence is better than ‘Four’."]],
        2: [["A: I like watching TV in the evening, because I’m tired after school. Do you watch TV?\nB: Not very often. I prefer computer games. I play with my cousin online.", "Says ‘not very often’, not only yes or no."], ["A: I think reading is nice before you go to sleep.\nB: Really? I fall asleep after one page! Do you like cooking?\nA: Yes, but I can only make eggs and pasta.\nB: That’s good! I can’t cook, but I like eating.", "Short reactions like ‘Really?’ and ‘That’s good!’ make a real conversation."], ["I like going to the cinema best, because the screen is big and I can go with my friends.", "Clear choice and two reasons."]] } },

    { id: "five",
      part1: [
        { topic: "Mornings", questions: [["A", "What time do you get up?", "Do you get up at seven o’clock?"], ["A", "What do you do first in the morning?", "Do you have a shower in the morning?"], ["B", "Do you like getting up early?", "Are you tired in the morning?"], ["B", "Who gets up first in your family?", "Does your mum get up first?"]],
          tell: ["A", "Now, please tell me something about what you did this morning.", ["Did you have breakfast?", "How did you come here?", "Did you see a friend?"]] },
        { topic: "Books", questions: [["B", "What do you like reading?", "Do you like stories?"], ["B", "Where do you like reading?", "Do you like reading in bed?"], ["A", "Do you read more on paper or on a screen?", "Do you read on your phone?"], ["A", "How often do you go to a library?", "Is there a library near your home?"]],
          tell: ["B", "Now, please tell me something about a book or a story that you like.", ["What’s it about?", "Is it funny?", "Who gave it to you?"]] }],
      part2: { title: "Places to study", things: "places to study",
        pictures: [
          [D + "a2-five-1.jpg", "in a library", "two students at a table in a library", "Do you think studying in a library is quiet?"],
          [D + "a2-five-2.jpg", "in your bedroom", "a girl at a desk in her bedroom", "Do you think studying in your bedroom is comfortable?"],
          [D + "a2-five-3.jpg", "in the kitchen", "a girl writing at a table, with a glass of water", "Do you think studying in the kitchen is difficult?"],
          [D + "a2-five-4.jpg", "in the garden", "a woman studying in a garden with a cat", "Do you think studying in the garden is nice?"],
          [D + "a2-five-5.jpg", "in a café", "a woman with a laptop in a café", "Do you think studying in a café is expensive?"]],
        more: ["Do you prefer to study alone or with a friend?", "Is it better to study in the morning or in the evening?"] },
      samples: { 1: [["This morning I got up at half past six. I had some milk and biscuits, and then I came here with my friend. We talked about the exam in the car.", "Verbs in the past (got up, had, came, talked) and the order: ‘and then’."], ["I like reading in bed, because it’s warm and quiet.", "A place and a reason."]],
        2: [["A: Where do you do your homework?\nB: In my bedroom, because I’ve got a big desk. What about you?\nA: I study in the kitchen. My brother is noisy, and we’ve got the same bedroom!", "Explains with something from his or her own life."], ["B: I like the library, because nobody talks there.\nA: Yes, but you can’t eat or drink. I think a café is better.\nB: No, I don’t agree. There’s music, and people talk a lot.\nA: OK, that’s true.", "‘I don’t agree’ and ‘That’s true’: polite, short and useful."], ["I like studying in the garden best, because I like the sun. But I can only do it in the summer!", "‘But’ adds one more idea to the answer."]] } },

    { id: "six",
      part1: [
        { topic: "Birthdays", questions: [["A", "When’s your birthday?", "Is your birthday in the summer?"], ["A", "What do you like doing on your birthday?", "Do you have a party?"], ["B", "What do you eat on your birthday?", "Do you have a cake?"], ["B", "Who do you see on your birthday?", "Do you see your friends?"]],
          tell: ["A", "Now, please tell me something about your last birthday.", ["Where were you?", "What presents did you get?", "Did you have a good time?"]] },
        { topic: "Shopping", questions: [["B", "Where do you usually go shopping?", "Do you go to a supermarket?"], ["B", "What do you like buying?", "Do you like buying clothes?"], ["A", "Do you like shopping online?", "Do you buy things on the internet?"], ["A", "What did you buy last week?", "Did you buy any food last week?"]],
          tell: ["B", "Now, please tell me something about a shop that you like.", ["What does it sell?", "Is it expensive?", "How often do you go there?"]] }],
      part2: { title: "Presents", things: "presents",
        pictures: [
          [D + "a2-six-1.jpg", "flowers", "a bunch of flowers", "Do you think flowers are a good present?"],
          [D + "a2-six-2.jpg", "a book", "an open book with a red rose on it", "Do you think books are boring presents?"],
          [D + "a2-six-3.jpg", "clothes", "a brown jumper", "Do you think it’s difficult to buy clothes for other people?"],
          [D + "a2-six-4.jpg", "chocolates", "an open box of chocolates", "Do you think everybody likes chocolates?"],
          [D + "a2-six-5.jpg", "concert tickets", "an old concert ticket", "Do you think concert tickets are too expensive?"]],
        more: ["Do you prefer giving presents or getting presents?", "Is it better to make a present or to buy a present?"] },
      samples: { 1: [["My last birthday was in May. I had a party at home with ten friends. My parents gave me a new phone, and we danced a lot.", "When, where, who with and one present."], ["I usually go to the supermarket with my mum on Saturday mornings.", "Where, who with and when, in one sentence."]],
        2: [["A: I think flowers are a nice present for my mum. Do you like flowers?\nB: They’re beautiful, but I prefer chocolates, because I can eat them!\nA: Me too. I love chocolate.", "Thinks about different people: a present for Mum, a present for me."], ["B: What about clothes?\nA: I don’t like getting clothes. My aunt always buys the wrong size.\nB: And I think books are good, but some people don’t read.\nA: That’s true. I like the tickets, because you can go with a friend.", "Everyday examples (‘My aunt always …’) are easy to say and interesting to hear."], ["I like the concert tickets best, because I love music, and you remember a concert for a long time.", "Says why this present is different from the others."]] } },

    { id: "seven",
      part1: [
        { topic: "Hobbies", questions: [["A", "What do you like doing in your free time?", "Do you like playing games?"], ["A", "How much free time have you got?", "Have you got free time every day?"], ["B", "Who do you do your hobby with?", "Do you do it with your friends?"], ["B", "What hobby would you like to try?", "Would you like to try dancing?"]],
          tell: ["A", "Now, please tell me something about your favourite hobby.", ["When did you start?", "Where do you do it?", "Why do you like it?"]] },
        { topic: "Phones", questions: [["B", "How often do you use your phone?", "Do you use your phone every day?"], ["B", "What do you do on your phone?", "Do you play games on your phone?"], ["A", "Who do you send messages to?", "Do you send messages to your friends?"], ["A", "When don’t you use your phone?", "Do you use your phone at dinner?"]],
          tell: ["B", "Now, please tell me something about a game or an app that you like.", ["What can you do with it?", "When do you use it?", "Do your friends use it?"]] }],
      part2: { title: "Types of food", things: "types of food",
        pictures: [
          [D + "a2-seven-1.jpg", "pizza", "a pizza on a plate", "Do you think pizza is good for you?"],
          [D + "a2-seven-2.jpg", "salad", "a bowl of salad", "Do you think salad is boring?"],
          [D + "a2-seven-3.jpg", "soup", "a bowl of hot soup", "Do you think soup is only for the winter?"],
          [D + "a2-seven-4.jpg", "fish", "a plate with fish, peas and potatoes", "Do you think fish is difficult to cook?"],
          [D + "a2-seven-5.jpg", "ice cream", "an ice cream in a person’s hand", "Do you think people eat too much ice cream?"]],
        more: ["Do you prefer eating at home or in a restaurant?", "Is it better to eat a big lunch or a big dinner?"] },
      samples: { 1: [["My favourite hobby is drawing. I started when I was six. I draw animals and people, usually in the evening. I like it because it’s relaxing.", "What, when, how often and why: a very complete answer."], ["I send messages to my friends and my sister, because she lives in London.", "Adds a reason with ‘because’."]],
        2: [["A: Do you like pizza?\nB: Of course! I’m Italian. I eat it every Friday. And you?\nA: Yes, but I like fish more. My father cooks it very well.", "A friendly answer; then the partner says something different."], ["B: I don’t eat fish. I don’t like the smell. What about salad?\nA: It’s OK in the summer. In the winter I prefer soup.\nB: Me too. Soup is nice when it’s cold.\nA: And ice cream is always nice!", "Connects food and seasons."], ["I like ice cream best, because it’s sweet and there are lots of different kinds.", "Two easy adjectives or ideas are enough to explain."]] } },

    { id: "eight",
      part1: [
        { topic: "The weather", questions: [["A", "What’s the weather like today?", "Is it cold today?"], ["A", "What weather do you like best?", "Do you like hot weather?"], ["B", "What do you do when it rains?", "Do you stay at home when it rains?"], ["B", "Is it cold in your country in the winter?", "Do you see snow in the winter?"]],
          tell: ["A", "Now, please tell me something about what you do in the summer.", ["Do you go swimming?", "Do you go on holiday?", "What do you eat in the summer?"]] },
        { topic: "Home", questions: [["B", "Do you live in a house or a flat?", "Do you live in a flat?"], ["B", "Which room do you like best?", "Do you like your bedroom?"], ["A", "What’s in your bedroom?", "Have you got a desk in your bedroom?"], ["A", "Who cleans your house or flat?", "Do you clean your bedroom?"]],
          tell: ["B", "Now, please tell me something about how you help at home.", ["Do you wash the dishes?", "Do you make your bed?", "Do you like helping?"]] }],
      part2: { title: "Pets and other animals", things: "animals",
        pictures: [
          [D + "a2-eight-1.jpg", "a dog", "a black dog with a yellow ball", "Do you think dogs are a lot of work?"],
          [D + "a2-eight-2.jpg", "a cat", "a cat asleep on a chair", "Do you think cats are friendly?"],
          [D + "a2-eight-3.jpg", "a fish", "a goldfish", "Do you think fish are boring pets?"],
          [D + "a2-eight-4.jpg", "a bird", "a small green and yellow bird", "Do you think birds are happy in a house?"],
          [D + "a2-eight-5.jpg", "a horse", "a child riding a brown horse", "Do you think riding a horse is dangerous?"]],
        more: ["Do you prefer big animals or small animals?", "Is it better to have a pet in a house or in a flat?"] },
      samples: { 1: [["In the summer I don’t go to school, so I get up late. I go swimming with my friends, and in August we go to the sea for two weeks.", "‘So’ and ‘and’ join easy sentences."], ["I live in a flat on the second floor. It’s small, but I like it.", "Adds a detail and an opinion."]],
        2: [["A: Have you got a pet?\nB: Yes, I’ve got a cat. Her name’s Luna, and she sleeps all day. Do you like cats?\nA: Not really. I like dogs, because you can play with them.", "Starts with a real question, not with a description of the picture."], ["B: But dogs are a lot of work. You have to go out every day, also when it rains.\nA: I know, but I like walking. What do you think about fish?\nB: They’re nice, but you can’t touch them!\nA: That’s true. And I’d like to ride a horse one day.", "‘I know, but …’ gives a different opinion in a friendly way."], ["I like dogs best, because they’re friendly, and they’re always happy to see you.", "A reason that everybody can understand."]] } },

    { id: "nine",
      part1: [
        { topic: "Travelling", questions: [["A", "How do you usually travel in your town?", "Do you travel by bus?"], ["A", "Which countries would you like to visit?", "Would you like to visit England?"], ["B", "What do you take with you on a trip?", "Do you take a camera?"], ["B", "Who do you like travelling with?", "Do you like travelling with your family?"]],
          tell: ["A", "Now, please tell me something about a trip that you liked.", ["Where did you go?", "What did you see?", "Who did you go with?"]] },
        { topic: "Learning English", questions: [["B", "When do you study English?", "Do you study English every day?"], ["B", "What’s difficult in English?", "Is speaking difficult?"], ["A", "Who do you speak English with?", "Do you speak English with your teacher?"], ["A", "Do you listen to songs in English?", "Do you like English songs?"]],
          tell: ["B", "Now, please tell me something about what you do in your English lessons.", ["Do you play games?", "Do you work with a partner?", "Do you read stories?"]] }],
      part2: { title: "Different jobs", things: "jobs",
        pictures: [
          [D + "a2-nine-1.jpg", "a doctor", "a doctor looking into a boy’s mouth", "Do you think doctors work too much?"],
          [D + "a2-nine-2.jpg", "a cook", "a cook in a restaurant kitchen, seen from behind", "Do you think being a cook is difficult?"],
          [D + "a2-nine-3.jpg", "a farmer", "a farmer giving food to his cows", "Do you think being a farmer is healthy?"],
          [D + "a2-nine-4.jpg", "a teacher", "a teacher standing in front of a blackboard", "Do you think teachers have an easy job?"],
          [D + "a2-nine-5.jpg", "a bus driver", "a bus driver at the wheel", "Do you think driving a bus is boring?"]],
        more: ["Do you prefer working inside or outside?", "Is it better to work with people or with computers?"] },
      samples: { 1: [["Last year I went to Rome with my class. We saw the Colosseum and walked a lot. The best thing was the ice cream, and the bus was fun too.", "Past verbs (went, saw, walked) and the best part of the trip."], ["Speaking is difficult for me, but I like reading in English.", "Answers and then adds something positive."]],
        2: [["A: Would you like to be a doctor?\nB: No, I wouldn’t. You have to study for a long time. And you?\nA: Yes, I would, because doctors help people.", "‘Would you like to be …?’ is very useful for this topic."], ["B: I’d like to be a cook, because I love food.\nA: But cooks work in the evening and at weekends.\nB: That’s true, it’s hard. What about a teacher?\nA: I don’t want to be a teacher. Children are too noisy!\nB: And farmers get up very early.", "Talks about good things and bad things for each job."], ["I like the doctor’s job best, because it’s important, and it’s different every day.", "‘Important’ and ‘different’: simple adjectives, good reasons."]] } },

    { id: "ten",
      part1: [
        { topic: "Sport", questions: [["A", "What sport do you do?", "Do you play football?"], ["A", "Where do you do sport?", "Do you do sport at school?"], ["B", "How often do you do sport?", "Do you do sport every week?"], ["B", "Which sport do you watch on TV?", "Do you watch tennis on TV?"]],
          tell: ["A", "Now, please tell me something about a sport that you’d like to learn.", ["Is it difficult?", "Where can you learn it?", "Do your friends do it?"]] },
        { topic: "Cooking", questions: [["B", "How often do you cook?", "Do you cook at the weekend?"], ["B", "What can you cook?", "Can you cook pasta?"], ["A", "Who taught you to cook?", "Did your mum teach you to cook?"], ["A", "What food would you like to cook?", "Would you like to make a cake?"]],
          tell: ["B", "Now, please tell me something about a special dinner at your home.", ["When was it?", "Who was there?", "What did you eat?"]] }],
      part2: { title: "Places for a family day out", things: "places for a day out",
        pictures: [
          [D + "a2-ten-1.jpg", "a museum", "families looking at a dinosaur in a museum", "Do you think museums are boring?"],
          [D + "a2-ten-2.jpg", "a zoo", "a mother and two children near an elephant in a zoo", "Do you think going to a zoo is fun?"],
          [D + "a2-ten-3.jpg", "a park", "a big family having a picnic on a yellow blanket", "Do you think picnics are only for children?"],
          [D + "a2-ten-4.jpg", "a shopping centre", "a big shopping centre with many floors", "Do you think shopping centres are too busy?"],
          [D + "a2-ten-5.jpg", "a castle", "people on a bridge in front of a red castle", "Do you think old castles are interesting?"]],
        more: ["Do you prefer going out on Saturday or on Sunday?", "Is it better to spend the day with your family or with your friends?"] },
      samples: { 1: [["I’d like to learn tennis. There’s a tennis club near my house, but it’s expensive. My cousin plays, and he says it’s difficult but fun.", "‘I’d like to …’, where, and what another person thinks about it."], ["I can cook eggs and rice, but I can’t make cakes.", "‘Can’ and ‘can’t’ in one sentence."]],
        2: [["A: Do you like museums?\nB: Some museums. I like the ones with dinosaurs! What about you?\nA: I think they’re boring, because you walk a lot and you can’t touch anything.", "‘Some’ is a good answer when it isn’t yes or no."], ["B: Then the zoo is better for you.\nA: Yes, I like elephants. But it’s sad when the animals are in small places.\nB: I agree. And a park?\nA: A park is perfect. It’s free, and you can have a picnic.\nB: Yes, and I can take my dog.", "Each candidate listens and then adds something new."], ["I like the park best, because we can eat, play and sit in the sun, and it doesn’t cost anything.", "Three things that you can do and one more reason."]] } }
  ];
})();
