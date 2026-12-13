/* Real-Life English · B1+ · The internship interview */
RL.add({
  id: "b1p-internship", band: "B1+", level: 3, theme: "Work", time: 65,
  title: "Tell me a bit about yourself",
  situation: "Marta, seventeen, has applied for a six-week summer internship with Northern Trails, a company in York that organises walking holidays for international groups. Helen, the office manager, interviews her on a video call.",
  skills: ["talk about yourself in an interview", "describe strengths and weaknesses with examples", "answer hypothetical questions (What would you do if…?)", "ask questions and close an interview"],
  speakers: {
    Helen: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "office manager, Northern Trails" },
    Marta: { voice: "en-GB-Ada:DragonHDLatestNeural", role: "candidate" }
  },
  lines: [
    ["Helen", "Hi Marta, can you hear me OK?"],
    ["Marta", "Yes, perfectly, thanks. Can you hear me?"],
    ["Helen", "{Loud and clear.} Thanks for applying. So, to start with, {tell me a bit about yourself}."],
    ["Marta", "Sure. I'm in my fourth year at a high school in Turin that specialises in languages: English, German and Spanish. And I've always been interested in tourism, mostly because my parents run a small B&B in the mountains."],
    ["Helen", "Oh, so you've seen the business {from the inside}."],
    ["Marta", "Exactly. Every summer I help with check-in, emails and recommendations for guests, so {I'm used to dealing with} people from all over the world."],
    ["Helen", "That's really relevant. And why did you choose us, in particular?"],
    ["Marta", "Well, I love walking, and I read on your website that your groups come from lots of different countries. Also, I'd like to see how a bigger company works."],
    ["Helen", "OK. {What would you say} your main strengths are?"],
    ["Marta", "{I'd say} I'm good at staying calm {under pressure}. In August, when the B&B is full, things go wrong all the time, and someone has to sort them out."],
    ["Helen", "Can you give me an example?"],
    ["Marta", "Last summer a family arrived on the wrong day, and we had no room for them. I found them a room nearby and offered them dinner with us the next evening. In the end, they left us a five-star review."],
    ["Helen", "Impressive. And what about weaknesses?"],
    ["Marta", "Hmm. {I tend to} {take on} too much. {I find it hard to} say no, so sometimes I {end up} working late. I'm learning to prioritise, though: I make a list every morning."],
    ["Helen", "That's honest. Let me ask you something a bit different. Imagine one of our groups is lost in the rain, and the guide's phone isn't working. A worried relative calls the office. {What would you do?}"],
    ["Marta", "{That's a tricky one.} First, {I'd try to} calm the person down and take their number. Then I'd check if we had other contacts in the group, and I'd tell my manager {straight away}. I wouldn't promise anything I couldn't be sure of."],
    ["Helen", "Good answer. {Do you have any questions for me?}"],
    ["Marta", "Yes, actually. {Would I have the chance to} go on any of the walks with the groups?"],
    ["Helen", "Possibly, towards the end, once you know the routes. Anything else?"],
    ["Marta", "{When can I expect to hear from you?}"],
    ["Helen", "We'll {get back to} all the candidates by the end of next week."],
    ["Marta", "Great. {Thank you for your time.} I really enjoyed talking to you."],
    ["Helen", "{Likewise}, Marta. Take care."]
  ],

  listening: [
    { type: "mc", title: "First listening: the candidate", items: [
      ["Why is Marta interested in tourism?", ["She wants to travel the world.", "Her family runs a small hotel business.", "Her school organises trips."], 1, "“…mostly because my parents run a small B&B in the mountains.”"],
      ["Why does she want to work for Northern Trails in particular?", ["The pay is good.", "She loves walking and wants to see a bigger company.", "Her friend works there."], 1, "“I love walking… Also, I'd like to see how a bigger company works.”"],
      ["Which strength does she mention?", ["Staying calm under pressure.", "Speaking five languages.", "Being very creative."], 0, "“I'd say I'm good at staying calm under pressure.”"],
      ["What is her weakness?", ["She is often late.", "She accepts too much work.", "She doesn't like working in a team."], 1, "“I tend to take on too much. I find it hard to say no.”"],
      ["When will she know the result?", ["The same day.", "By the end of next week.", "In six weeks."], 1, "“We'll get back to all the candidates by the end of next week.”"]
    ] },
    { type: "tf", ns: true, title: "Listen for details", items: [
      ["Marta's school specialises in languages.", true, "“A high school in Turin that specialises in languages.”"],
      ["The family who arrived on the wrong day went to another hotel and never came back.", false, "They came back for dinner the next evening and left a five-star review."],
      ["Marta has a strategy to deal with her weakness.", true, "“I'm learning to prioritise, though: I make a list every morning.”"],
      ["In Helen's hypothetical situation, Marta would promise the relative that everything is fine.", false, "“I wouldn't promise anything I couldn't be sure of.”"],
      ["Interns can definitely go on walks from the first week.", false, "“Possibly, towards the end, once you know the routes.”"],
      ["Helen has already decided to give Marta the job.", null, "Helen likes her answers, but she says nothing about a decision."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Interview strategies", instr: "Why does Marta say it?", items: [
      ["After naming her strength, Marta tells the story of the family who arrived on the wrong day. Why?", ["To change the subject.", "To prove her strength with a concrete example.", "To complain about guests."], 1, "Interviewers believe examples more than adjectives. She shows the strength in action."],
      ["Marta says “I'm learning to prioritise, though.” Why?", ["To show she is working on her weakness.", "To ask Helen for training.", "To say the weakness isn't real."], 0, "A good answer about weaknesses is honest and shows what you're doing about it."],
      ["Marta says “That's a tricky one.” before answering. Why?", ["She refuses to answer.", "She gains a few seconds to think, and shows she takes the question seriously.", "She thinks the question is unfair."], 1, "A short comment like this is a natural way to gain thinking time."],
      ["Marta asks if she would go on walks with the groups. Why does she ask a question?", ["Because she didn't understand the job.", "To show interest and enthusiasm for the job.", "To negotiate the salary."], 1, "Asking a question at the end shows interest; asking about the activity, not money, sounds motivated."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["So I'm used to", ["dealing"], "with people from all over the world.", "Be used to + -ing = be familiar with something because you do it often.", 5],
      ["I'd say I'm good at staying calm under", ["pressure"], ".", "Under pressure = when there's stress or little time.", 9],
      ["I tend to take", ["on"], "too much.", "Take on = accept work or responsibility.", 13],
      ["…so sometimes I", ["end up"], "working late.", "End up + -ing = finally do something you didn't plan.", 13],
      ["…and I'd tell my manager straight", ["away"], ".", "Straight away = immediately.", 15],
      ["We'll get", ["back"], "to all the candidates by the end of next week.", "Get back to someone = reply to them later.", 20]
    ] }
  ],

  vocab: [
    ["internship", "tirocinio, stage", "A period of work, often unpaid or low paid, to get experience.", "She did a three-month internship at a law firm."],
    ["apply (for)", "candidarsi (per)", "Marta applied for the internship: she sent an application.", "I've applied for a part-time job at the cinema."],
    ["run (a business)", "gestire (un'attività)", "Her parents run a B&B.", "My uncle runs a small restaurant in Naples."],
    ["relevant", "pertinente, utile (per)", "Her experience is relevant: connected to the job. It doesn't mean rilevante (= significant).", "Only include relevant experience in your CV."],
    ["strength / weakness", "punto di forza / punto debole", "Typical interview questions.", "Patience is one of her greatest strengths."],
    ["review", "recensione", "The family left a five-star review online.", "I always read the reviews before I book a hotel."],
    ["prioritise", "stabilire le priorità", "Decide which tasks are most important and do them first.", "With five exams next week, I need to prioritise."],
    ["relative", "parente", "A member of someone's family. Parents = genitori only.", "All our relatives came to the wedding."],
    ["candidate", "candidato/a", "A person who applies for a job.", "There were over fifty candidates for the position."]
  ],

  expressions: [
    { fn: "Talking about yourself", note: "Give a short, organised picture: what you do now, what you're interested in, why. Don't recite your CV.", items: [
      ["I'm in my fourth year at a high school that specialises in languages.", "present situation"],
      ["I've always been interested in tourism.", "present perfect for a long-term interest"],
      ["I'm used to dealing with people from all over the world.", "be used to + -ing: experience"],
      ["I'd like to see how a bigger company works.", "motivation"]
    ] },
    { fn: "Strengths and weaknesses", note: "Name the quality, then prove it with an example. For weaknesses, add what you're doing about it.", items: [
      ["I'd say I'm good at staying calm under pressure.", "I'd say makes it less arrogant"],
      ["For example, last summer…", "the proof"],
      ["I tend to take on too much.", "tend to: a habit"],
      ["I find it hard to say no.", "find it hard / easy to + verb"],
      ["I'm learning to prioritise, though.", "the improvement"]
    ] },
    { fn: "Answering hypothetical questions", note: "Interviewers ask What would you do if…? Answer with I'd (would) + verb, in a logical order: first, then, and finally.", items: [
      ["That's a tricky one.", "gaining time"],
      ["First, I'd try to calm the person down.", "would + verb"],
      ["Then I'd check if we had other contacts.", "past simple after if in a hypothetical"],
      ["I wouldn't promise anything I couldn't be sure of.", "negative hypothetical"]
    ] },
    { fn: "Asking questions and closing", note: "Prepare one or two questions about the job itself. Close by thanking the interviewer.", items: [
      ["Would I have the chance to go on any of the walks?", "polite question about the job"],
      ["When can I expect to hear from you?", "asking about the next step"],
      ["Thank you for your time.", "formal thanks"],
      ["I really enjoyed talking to you.", "positive close"],
      ["Likewise.", "the same for me"]
    ] }
  ],

  natural: [
    ["Loud and clear.", "spoken English", "I can hear you perfectly (on the phone, a call)", "“Can you hear me?” “{Loud and clear.}”", "Forte e chiaro.", "“Is the microphone working?” “{Loud and clear}!”"],
    ["be used to + -ing", "fixed phrase", "be familiar with something because you do it often (different from used to + verb = in the past)", "{I'm used to dealing} with people from all over the world.", "essere abituato a", "I'm {used to getting up} early: I've done it for years."],
    ["under pressure", "collocation", "in a situation with stress, little time or high expectations", "I'm good at staying calm {under pressure}.", "sotto pressione", "Some people work better {under pressure}."],
    ["take on", "phrasal verb", "accept work or responsibility", "I tend to {take on} too much.", "prendersi carico di, accollarsi", "She's {taken on} the role of team captain this year."],
    ["end up + -ing", "phrasal verb", "finally be in a situation you didn't plan", "Sometimes I {end up} working late.", "finire per", "We wanted to eat out, but we {ended up} cooking at home."],
    ["That's a tricky one.", "spoken English", "that's a difficult question", "{That's a tricky one.} First, I'd try to calm the person down.", "Bella domanda. / È difficile.", "“Which is your favourite city?” “Ooh, {that's a tricky one}.”"],
    ["get back to someone", "phrasal verb", "reply to someone later, with an answer or information", "We'll {get back to} all the candidates by the end of next week.", "ricontattare, farsi risentire", "Let me check and I'll {get back to you} this afternoon."],
    ["Likewise.", "spoken English", "the same to you / I feel the same", "“I really enjoyed talking to you.” “{Likewise}, Marta.”", "Altrettanto. / Anche per me.", "“Nice to meet you.” “{Likewise}.”"]
  ],

  practice: [
    { type: "mc", kind: "naturalEnglish", title: "The best interview answer", instr: "Choose the answer that sounds most professional and natural.", items: [
      ["“Tell me a bit about yourself.”", ["I was born in 2009, in a hospital in Rome. My first school was…", "I'm in my fourth year at a scientific high school, and I've always been interested in design. Last year I…", "Everything is on my CV."], 1, "Short, organised, relevant: present situation, interest, a detail."],
      ["“What are your strengths?”", ["I'm perfect for this job.", "I'd say I'm very organised. For example, I organised our class trip to Vienna.", "I don't have weaknesses, only strengths."], 1, "Name the strength and prove it with an example."],
      ["“What about weaknesses?”", ["I'm a perfectionist and I work too hard.", "I find it hard to speak in public, so I've joined the school debate club to practise.", "I have no weaknesses."], 1, "Honest, real, and with a plan. “Perfectionist” sounds like a cliché."],
      ["“What would you do if a customer shouted at you?”", ["I'll shout back.", "I'd stay calm, listen, and try to find out what the problem is.", "I would to call the police."], 1, "Would + base form, a reasonable sequence."],
      ["“Do you have any questions for me?”", ["No.", "How much will I earn and how many holidays do I get?", "Yes: what would a typical day look like for an intern?"], 2, "A question about the work shows interest."]
    ] },
    { type: "rewrite", title: "Interview language", instr: "Rewrite each sentence using the words in brackets.", items: [
      ["I often accept too many tasks. (tend / take)", ["I tend to take on too many tasks.", "I tend to take on too much.", "I tend to take on too much work."], "Tend to + verb; take on = accept work."],
      ["It's difficult for me to say no. (find)", ["I find it hard to say no.", "I find it difficult to say no."], "Find it hard/difficult to + verb."],
      ["I have a lot of experience of working with children. (used)", ["I'm used to working with children.", "I am used to working with children."], "Be used to + -ing."],
      ["In that situation, my first action would be to call my manager. (I'd)", ["I'd call my manager first.", "First, I'd call my manager.", "First I'd call my manager.", "I'd call my manager.", "In that situation, I'd call my manager first."], "I'd (would) + base form."],
      ["We'll contact you again on Friday. (get)", ["We'll get back to you on Friday.", "We will get back to you on Friday.", "We'll get back to you by Friday."], "Get back to someone = reply later."]
    ] },
    { type: "gaps", title: "What would you do?", instr: "Complete with the correct form of the verb in brackets: would + verb or past simple.", items: [
      ["If a guest lost their key, I", ["would give", "'d give"], "(give) them a new one and check their ID.", "Main clause: would + verb."],
      ["If I", ["saw"], "(see) a colleague making a mistake, I'd tell them in private.", "If-clause of a hypothetical: past simple."],
      ["I", ["wouldn't promise", "would not promise"], "(not promise) anything I couldn't do.", "Negative: wouldn't + verb."],
      ["If the computer system", ["stopped", "crashed"], "(stop) working, I'd write the bookings on paper.", "If + past simple."],
      ["What", ["would you do"], "(you / do) if a customer asked for a refund?", "Question: would + subject + verb."]
    ] }
  ],

  roleplays: [
    { title: "The summer job interview",
      situation: "Student A has applied for a summer job or a PCTO internship abroad (choose: a holiday camp for children, a museum shop, a hotel reception, a sports centre). Student B is the interviewer.",
      goal: "A must give a convincing picture of themselves, with examples; B must find out if A is really right for the job.",
      roles: [
        { name: "The candidate", brief: ["Prepare: two real strengths with an example each, one honest weakness with your plan to improve.", "Think of one reason why you chose this place in particular.", "Prepare two questions to ask at the end.", "Don't memorise answers: use notes with key words only."] },
        { name: "The interviewer", brief: ["Start with small talk, then: Tell me a bit about yourself.", "Ask for examples (Can you give me an example?).", "Ask at least one hypothetical question (What would you do if…?): invent a difficult situation connected to the job.", "End by asking if A has any questions, and say when you'll get back to them."], secret: "You need someone who can start a week earlier than planned. Ask about it at the end." }
      ],
      twist: "In the middle of the interview, B's internet connection “freezes” for a moment: A must handle it politely (Sorry, you broke up a bit. Could you repeat the question?).",
      language: ["I'd say I'm good at…", "For example, last year…", "I tend to…", "I find it hard to…", "I'm used to + -ing", "That's a tricky one.", "First, I'd… Then I'd…", "Would I have the chance to…?", "When can I expect to hear from you?", "Thank you for your time."],
      variant: "University admissions interview: A wants to study a subject abroad; B asks about motivation, reading and future plans." }
  ]
});
