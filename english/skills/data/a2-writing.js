/* Skill Development — Cambridge A2 Key, Reading and Writing Parts 6 and 7.
   Original tasks, checklists and annotated model answers written for Language Dojo.
   The pictures of Part 7 are in ../img (drawn for Language Dojo). */
Skills.add(
  /* ---------- Part 6 · a short email or note (25 words or more) ---------- */
  { id: "a2-w6-swimming", skill: "writing", level: 2, type: "write", time: 10, exam: "a2", part: "w6", genre: "Email", words: "25 words or more",
    title: "Come to my swimming club", topic: "Health and exercise",
    prompt: ["You have joined a swimming club, and you want your English friend Alex to come too.", "Write an email to Alex."],
    notesLabel: "In your email:",
    notes: ["say where the swimming club is", "tell Alex what you do at the club", "invite Alex to come with you"],
    checklist: [
      "I wrote about all three points.",
      "I started and finished my email in a friendly way (Hi Alex, See you soon…).",
      "I said where the club is (It’s near…, It’s next to…).",
      "I said what we do at the club, with a verb in the present simple (We swim…, We play…).",
      "I invited Alex with a question (Would you like to…? Why don’t you…?).",
      "I wrote 25 words or more and checked capital letters, full stops and spelling."
    ],
    language: [
      ["Starting and finishing", ["Hi Alex,", "Guess what?", "See you soon,", "Bye for now,"]],
      ["Saying where", ["It’s at the sports centre in…", "It’s near the station.", "It’s next to my school."]],
      ["Saying what you do", ["We swim for an hour.", "We usually play water polo at the end.", "The teacher helps us with…"]],
      ["Inviting", ["Would you like to come with me?", "Why don’t you come next Thursday?", "Do you want to try it?"]]
    ],
    model: [
      ["Hi Alex,", "A friendly start: Alex is a friend."],
      ["Guess what? I’ve joined a swimming club! It’s at the sports centre near the station.", "Point 1: where the club is."],
      ["We swim for an hour, and at the end we play water polo – it’s great fun.", "Point 2: what you do there, in the present simple."],
      ["Would you like to come with me next Thursday? The class starts at six.", "Point 3: the invitation is a question, with a day and a time."],
      ["See you soon,\nGiulia", "A friendly ending. 51 words: more than 25 is fine, but every point must be there."]
    ] },

  { id: "a2-w6-new-friend", skill: "writing", level: 2, type: "write", time: 10, exam: "a2", part: "w6", genre: "Email", words: "25 words or more",
    title: "A new e-pal", topic: "Personal identification",
    prompt: ["Read the email from your new English-speaking e-pal, Sam.", "Write an email to Sam and answer the questions."],
    input: { title: "From: Sam", lines: [
      "Hi!",
      "I’m Sam, your new e-pal from Canada. Can you tell me about your family? What do you like doing at the weekend? And what’s your favourite subject at school?",
      "Write soon!",
      "Sam"
    ] },
    checklist: [
      "I answered all three questions: family, weekend, favourite subject.",
      "I started with ‘Hi Sam’ and finished in a friendly way.",
      "I used the present simple for facts and habits (I live…, I usually play…).",
      "I gave a reason for my favourite subject (because…).",
      "I used ‘and’, ‘but’ and ‘because’ to join my ideas.",
      "I wrote 25 words or more and checked capital letters, full stops and spelling."
    ],
    language: [
      ["Your family", ["I live with my parents and my younger brother.", "I’ve got one sister. She’s 17.", "I haven’t got any brothers or sisters."]],
      ["Free time", ["At the weekend I usually…", "On Saturdays I often go…", "I love playing… / I like watching…"]],
      ["School", ["My favourite subject is… because…", "I’m good at…", "I don’t like… very much."]],
      ["Finishing", ["Write soon!", "Tell me about your family too.", "Bye for now,"]]
    ],
    model: [
      ["Hi Sam,", "A friendly start."],
      ["I’m Marta and I live in Brescia with my parents and my younger brother, Luca.", "Question 1: the family."],
      ["At the weekend I usually play volleyball and go to the cinema with my friends.", "Question 2: ‘usually’ goes before the verb."],
      ["My favourite subject is art because I love drawing.", "Question 3, with a reason (because…)."],
      ["Write soon!\nMarta", "Ending. 44 words, all three questions answered."]
    ] },

  { id: "a2-w6-concert", skill: "writing", level: 2, type: "write", time: 10, exam: "a2", part: "w6", genre: "Email", words: "25 words or more",
    title: "Sorry, I can’t come", topic: "Entertainment and media",
    prompt: ["Your English friend Jamie has invited you to a concert in the park on Saturday, but you can’t go.", "Write an email to Jamie."],
    notesLabel: "In your email:",
    notes: ["say sorry", "explain why you can’t go", "suggest something else to do together"],
    checklist: [
      "I wrote about all three points.",
      "I thanked Jamie for the invitation and said sorry.",
      "My reason is clear (It’s my cousin’s wedding…, I have to…).",
      "My suggestion has a day or a time (Shall we… on Friday?).",
      "I started and finished my email in a friendly way.",
      "I wrote 25 words or more and checked capital letters, full stops and spelling."
    ],
    language: [
      ["Saying sorry", ["Thanks for inviting me, but…", "I’m really sorry, but I can’t come.", "I’d love to come, but…"]],
      ["Giving a reason", ["I have to… / I’ve got to…", "It’s my grandmother’s birthday on Saturday.", "We’re going to… for the weekend."]],
      ["Suggesting", ["Shall we… instead?", "Why don’t we… on Sunday?", "How about going to… next week?"]]
    ],
    model: [
      ["Hi Jamie,", "A friendly start."],
      ["Thanks for inviting me to the concert. I’m really sorry, but I can’t come.", "Point 1: thanks + sorry."],
      ["It’s my cousin’s wedding on Saturday, and the whole family is going.", "Point 2: the reason."],
      ["Shall we go to the cinema next Friday instead?", "Point 3: a suggestion with ‘Shall we…?’ and a day."],
      ["Bye for now,\nSara", "Ending. 41 words."]
    ] },

  /* ---------- Part 7 · a picture story (35 words or more) ---------- */
  { id: "a2-w7-cake", skill: "writing", level: 2, type: "write", time: 12, exam: "a2", part: "w7", genre: "Story", words: "35 words or more",
    title: "The birthday cake", topic: "Food and drink",
    prompt: ["Look at the three pictures.", "Write the story shown in the pictures."],
    pictures: [
      ["img/a2-w7-cake-1.svg", "A boy and his mother are making a cake in the kitchen."],
      ["img/a2-w7-cake-2.svg", "The dog is standing on a chair and eating the cake on the table. The boy and his mother are at the door, very surprised. The mother is holding a box of candles."],
      ["img/a2-w7-cake-3.svg", "The boy, his mother and his father are at a table in a pizza restaurant. There is a candle on the pizza. The father is wearing a party hat, and they are all laughing."]
    ],
    checklist: [
      "My story tells what happens in all three pictures.",
      "I gave the people names, or I said who they are (Tom, his mum…).",
      "I used the past simple (made, went, saw, was eating…).",
      "I used words like first, then, when, so and in the end to put the events in order.",
      "I said how the people felt (surprised, happy…).",
      "I wrote 35 words or more and checked capital letters, full stops and spelling."
    ],
    language: [
      ["Starting the story", ["Last Sunday was…", "One day…", "It was Dad’s birthday, so…"]],
      ["Putting events in order", ["First, … Then, …", "When they came back, …", "In the end, …"]],
      ["Food and the kitchen", ["make a cake", "put it on the table", "look for some candles", "have dinner at a pizza restaurant"]],
      ["Feelings", ["They were very surprised.", "Mum was angry, but then she laughed.", "They had a great evening."]]
    ],
    model: [
      ["Last Sunday was Dad’s birthday, so Tom and his mum made a chocolate cake.", "Picture 1: who, when and what (past simple: made)."],
      ["They put it on the kitchen table and went to look for some candles. When they came back, the dog was eating the cake!", "Picture 2: ‘when’ joins two actions; the past continuous (was eating) for the action in progress."],
      ["In the end, the family went to a pizza restaurant and had a great evening.", "Picture 3: ‘In the end’ closes the story. 53 words."]
    ] },

  { id: "a2-w7-jacket", skill: "writing", level: 2, type: "write", time: 12, exam: "a2", part: "w7", genre: "Story", words: "35 words or more",
    title: "The new jacket", topic: "Clothes",
    prompt: ["Look at the three pictures.", "Write the story shown in the pictures."],
    pictures: [
      ["img/a2-w7-jacket-1.svg", "A girl is in a clothes shop. She is trying on a red jacket in front of a mirror and smiling."],
      ["img/a2-w7-jacket-2.svg", "The girl is wearing the red jacket outside her school. She sees another girl who is wearing the same red jacket. They are both very surprised."],
      ["img/a2-w7-jacket-3.svg", "The two girls in the same red jacket are laughing and taking a photo of themselves with a phone."]
    ],
    checklist: [
      "My story tells what happens in all three pictures.",
      "I gave the girls names.",
      "I used the past simple (bought, wore, saw…) and the past continuous for what someone was wearing.",
      "I used words like then, when, but and in the end.",
      "I used ‘she’ and ‘her’ so that I didn’t repeat the names too often.",
      "I wrote 35 words or more and checked capital letters, full stops and spelling."
    ],
    language: [
      ["Clothes", ["try on a jacket", "buy / bought", "wear / wore", "the same jacket"]],
      ["Putting events in order", ["On Saturday…", "The next day…", "When she arrived at school, …", "In the end, …"]],
      ["Reactions", ["She couldn’t believe it!", "They were both very surprised.", "They laughed and took a photo together."]]
    ],
    model: [
      ["On Saturday Mia went shopping and bought a new red jacket. She loved it!", "Picture 1: past simple of irregular verbs (went, bought)."],
      ["On Monday she wore it to school. When she arrived, she saw her best friend Zoe. Zoe was wearing the same jacket!", "Picture 2: ‘when’ links two actions; ‘was wearing’ describes the scene."],
      ["The two girls laughed and took a photo together.", "Picture 3: a happy ending. 45 words."]
    ] },

  { id: "a2-w7-rain", skill: "writing", level: 2, type: "write", time: 12, exam: "a2", part: "w7", genre: "Story", words: "35 words or more",
    title: "Caught in the rain", topic: "The weather",
    prompt: ["Look at the three pictures.", "Write the story shown in the pictures."],
    pictures: [
      ["img/a2-w7-rain-1.svg", "A boy and a girl are having a picnic on a blanket in the park. It is sunny."],
      ["img/a2-w7-rain-2.svg", "Dark clouds have come, and it is raining. The boy and the girl are running and holding the blanket over their heads."],
      ["img/a2-w7-rain-3.svg", "The boy and the girl are sitting at a table in a café with two hot drinks. Outside the window it is still raining."]
    ],
    checklist: [
      "My story tells what happens in all three pictures.",
      "I described the weather in pictures 1 and 2 (It was sunny…, It started to rain…).",
      "I used the past simple (had, ran, went, drank…).",
      "I used words like suddenly, so and in the end.",
      "I gave the people names, or I said who they are.",
      "I wrote 35 words or more and checked capital letters, full stops and spelling."
    ],
    language: [
      ["The weather", ["It was sunny and warm.", "It got cloudy.", "It started to rain.", "It was still raining."]],
      ["Telling a story", ["Last Saturday…", "Suddenly, …", "…so they…", "In the end, …"]],
      ["Actions", ["have a picnic", "run across the park", "hold the blanket over their heads", "drink hot chocolate"]]
    ],
    model: [
      ["Last Saturday Ali and Sam had a picnic in the park. It was sunny and warm.", "Picture 1: who, where and the weather."],
      ["Suddenly it got very cloudy and it started to rain. They ran across the park with the blanket over their heads.", "Picture 2: ‘Suddenly’ shows the change; past simple (got, started, ran)."],
      ["In the end they went to a café and drank hot chocolate.", "Picture 3: the ending. 49 words."]
    ] }
);
