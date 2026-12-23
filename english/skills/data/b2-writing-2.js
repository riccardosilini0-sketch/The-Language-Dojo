/* Skill Development — B2 First, Writing: articles, emails and letters, reviews, reports (Part 2) and the essay of Mock Examination 4.
   Original tasks and model answers written for Language Dojo. Checklists and useful language depend on the text type (KIT);
   each task adds its own first points. Every model answer has 140–190 words (node tools/b2-check.js). */
(() => {
  const END = "I wrote 140–190 words and checked grammar and spelling.";
  const KIT = {
    Article: {
      check: ["My title and first sentences make the reader want to go on.", "I speak to the reader directly (a question, ‘you’) and give my own opinion or experience.", "The style is lively, neither a school essay nor a chat message.", END],
      language: [["Catching the reader", ["Have you ever…?", "Picture this: …", "If you had asked me a year ago, I would have said…"]], ["Keeping it lively", ["To my surprise, …", "The strange thing is that…", "What I hadn’t expected was…"]], ["Ending", ["So, next time you…, …", "Who knows? Perhaps…", "All I can say is…"]]] },
    Review: {
      check: ["I say what I am reviewing in the first paragraph.", "I describe it briefly and give reasons for my opinion, with examples.", "I mention both strong and weak points.", "I finish with a recommendation and say who it is for.", END],
      language: [["Describing", ["It is aimed at…", "It is set in…", "What makes it different is…"]], ["Judging", ["What I particularly liked was…", "It is let down by…", "My only reservation is that…"]], ["Recommending", ["It is well worth… (+ -ing)", "I would recommend it to anyone who…", "You may be disappointed if…"]]] },
    "Informal email": {
      check: ["I answered every question in my friend’s email.", "I started and ended as you do with a friend (Hi…, Best wishes / See you soon).", "I used contractions and friendly, informal language.", "Each paragraph deals with one topic.", END],
      language: [["Opening", ["It was great to hear from you!", "Sorry I haven’t written for ages.", "I’m so glad you’re coming!"]], ["Suggesting", ["If I were you, I’d…", "Why don’t we…?", "It might be worth… (+ -ing)"]], ["Closing", ["Anyway, I’d better go.", "Let me know what you think.", "Can’t wait to see you!"]]] },
    "Formal letter": {
      check: ["I used a formal greeting and ending that match (Dear Sir or Madam → Yours faithfully; Dear Ms Hall → Yours sincerely).", "The first paragraph says why I am writing.", "The tone is polite, even where I disagree.", "I avoided contractions and informal words.", END],
      language: [["Opening", ["I am writing with regard to…", "I am writing to express my views on…"]], ["Disagreeing politely", ["While I understand that…, I am concerned that…", "I wonder whether you have considered…", "It would be a pity if…"]], ["Closing", ["I would be grateful if you could…", "I hope that you will take these points into account.", "Yours sincerely,"]]] },
    Report: {
      check: ["My report has a title and headings.", "The introduction gives the purpose and the source of the information.", "I separate facts from recommendations.", "The style is neutral or formal, without contractions.", END],
      language: [["Introduction", ["The purpose of this report is to…", "It is based on…"]], ["Presenting facts", ["The majority of those who were asked…", "A common complaint was that…", "On the whole, …"]], ["Recommending", ["I would recommend… (+ -ing)", "It would be advisable to…", "If these changes were made, …"]]] },
    Essay: {
      check: ["My introduction presents the topic without copying the question.", "I discussed both notes and added a third idea of my own.", "Each paragraph has one main idea with a reason or an example.", "My conclusion answers the question clearly.", "The style is neutral or formal: no contractions.", END],
      language: [["Introducing", ["It is sometimes argued that…", "There is no doubt that…"]], ["Developing", ["This is mainly because…", "A further point is that…", "Not only…, but… also…"]], ["Concluding", ["On balance, …", "Taking everything into account, …"]]] }
  };
  const W = (genre, own, t) => ({ skill: "writing", level: 4, type: "write", time: 40, exam: "b2", part: genre === "Essay" ? "w1" : "w2", genre, words: "140–190 words", ...t, checklist: own.concat(KIT[genre].check), language: KIT[genre].language });
  Skills.b2.W = W; // used by the examinations in b2-mock-*.js
  const ESSAY = "Write an essay using all the notes and giving reasons for your point of view. Write 140–190 words in an appropriate style.";

  Skills.b2.ESSAY = ["In your English class you have been talking about TOPIC. Now your English teacher has asked you to write an essay.", ESSAY];

  Skills.add(
    W("Informal email", ["I said which season is better and why.", "I suggested something to do and explained what to bring."], {
      id: "b2-w2-email-visit", stage: 1, title: "A friend is coming to stay", topic: "Travel and friends",
      prompt: ["You have received this email from your English-speaking friend, Sam.", "Write your email in 140–190 words in an appropriate style."],
      input: { title: "From: Sam", lines: ["I’ve finally got some time off, so I can come and visit you at last! Should I come in spring or in autumn? What’s the difference where you live?", "I’d love to do something that tourists don’t usually do. Any ideas? And is there anything special I should bring?", "Write soon,", "Sam"] },
      notes: ["Spring or autumn, and why", "Something that tourists don’t usually do", "What to bring"],
      model: [
        ["Hi Sam,\nIt was great to get your email! I can’t believe you’re finally coming.", "Friendly opening that reacts to the news."],
        ["If I were you, I’d come in autumn. Spring is lovely here too, but it rains a lot and the town is full of school trips. By October the crowds have gone, it’s still warm enough to eat outside, and the hills turn an amazing shade of red.", "Question 1: a clear choice, with a comparison and three reasons."],
        ["As for things that tourists never do, how about helping with the grape harvest? My uncle has a small vineyard, and every October the whole family spends a weekend picking grapes. It’s hard work, but there’s a huge lunch at the end of it, and you’d get to meet everyone, including my grandmother, who’ll definitely try to teach you to cook.", "Question 2: a specific idea, developed with details that make it attractive."],
        ["You won’t need much, just some old clothes you don’t mind getting dirty and a decent pair of boots. Oh, and bring an empty stomach!", "Question 3, with a touch of humour that suits a friend."],
        ["Let me know your dates as soon as you’ve booked. I can’t wait to see you!\nLove,\nMarta", "Closing: next step and an informal ending."]
      ] }),
    W("Review", ["I explained what the app does and how I use it.", "I said whether it is good value."], {
      id: "b2-w2-review-app", stage: 2, title: "An app that makes life easier", topic: "Technology",
      prompt: ["You see this announcement on an English-language website.", "Write your review in 140–190 words in an appropriate style."],
      input: { title: "Reviews wanted: apps", lines: ["Is there an app that has made your everyday life easier?", "Write a review telling us what it does, how well it works and whether it is worth the money.", "Would you recommend it to people of all ages?", "We will post the best reviews next month."] },
      notes: ["What the app does", "How well it works, and its price", "Who you would recommend it to"],
      model: [
        ["Pantry – the app that saved my vegetables", "A title that names the product and makes the reader curious."],
        ["I used to throw away an embarrassing amount of food. Then a friend told me about Pantry, a simple app that keeps a list of everything in your kitchen and warns you before it goes off.", "Introduction: the problem and what the app does."],
        ["Setting it up is easy. You scan your shopping receipt, and the app does the rest. What I particularly like is that it suggests recipes based on what you already have. Last week it turned two sad carrots and half a tin of beans into a surprisingly good soup.", "Strong points, with an example from experience."],
        ["It is not perfect, however. The app sometimes misreads receipts, so I once spent ten minutes looking for a ‘frozen chicken’ that was actually a kitchen towel. The free version is also full of advertisements, although the full one costs only three euros a year.", "Weak points and price; ‘however’ and ‘although’ keep the balance."],
        ["All in all, Pantry is well worth trying. I would recommend it to students and busy families in particular, but my grandfather uses it too, and he hates technology.", "Recommendation that answers the question about ages."]
      ] }),
    W("Article", ["I described what happened and what went wrong.", "I explained what I learnt from it."], {
      id: "b2-w2-article-mistake", stage: 2, title: "The mistake that taught me something", topic: "Personal experience",
      prompt: ["You see this announcement in an English-language magazine.", "Write your article in 140–190 words in an appropriate style."],
      input: { title: "Articles wanted: my most useful mistake", lines: ["We all make mistakes, but some of them turn out to be useful.", "Write an article about a mistake you once made. What went wrong? What did you learn from it?", "Do you think that people should talk about their mistakes more openly?", "We will publish the most interesting articles."] },
      notes: ["What went wrong", "What you learnt", "Should people talk about mistakes more openly?"],
      model: [
        ["Two hundred burnt biscuits", "A short, surprising title."],
        ["Have you ever said yes to something before you had really understood it? I have, and it cost me an entire night’s sleep.", "A direct question draws the reader in; the second sentence promises a story."],
        ["Last year I offered to bake for a school fair. ‘About twenty biscuits?’ I asked. What my teacher wrote back was ‘200’, but I read it quickly and saw what I expected to see. I only discovered the truth the evening before. By three in the morning I had run out of butter, patience and clean trays, and most of the biscuits were as black as coal.", "What went wrong: past tenses, concrete details and humour."],
        ["To my surprise, nobody was angry. My teacher laughed, my friends brought cakes from home, and I learnt to read messages twice. More importantly, I learnt to ask for help before a problem becomes a disaster.", "What was learnt, from the practical to the more important."],
        ["I am convinced that we should talk about our mistakes more often. If people only show us their successes, we start to believe that we are the only ones who fail. So, what was your best mistake?", "Opinion on the last question, and an ending that turns back to the reader."]
      ] }),
    W("Review", ["I explained what I learnt from the book.", "I said what kind of reader would enjoy it."], {
      id: "b2-w2-review-book", stage: 3, title: "A book that taught me something", topic: "Books",
      prompt: ["You see this announcement on the website of an English-language book club.", "Write your review in 140–190 words in an appropriate style."],
      input: { title: "Book reviews wanted", lines: ["Have you read a book, fiction or non-fiction, that taught you something about the world?", "Write a review describing the book and explaining what you learnt from it.", "Would you recommend it to people who don’t usually read much?"] },
      notes: ["What the book is about", "What you learnt from it", "Is it right for people who don’t read much?"],
      model: [
        ["The Lamp Keeper’s Daughter", "The title of the (invented) book. In the exam a real or an invented book is equally acceptable."],
        ["Few novels manage to be both exciting and educational, but The Lamp Keeper’s Daughter is one of them. It is set on a remote Scottish island in 1890 and tells the story of Isla, a teenager who secretly takes over her father’s job when he loses his sight.", "Introduction: judgement, setting and plot, without the ending. ‘Few’ and the defining relative clause show range."],
        ["What impressed me most was how much I learnt without noticing. I had never thought about how dangerous life at sea was before radio, or how few choices were open to girls like Isla. The descriptions of winter storms are so vivid that I could almost feel the cold.", "What the book teaches, with specific examples; so … that."],
        ["The book is let down slightly by its middle section, where very little happens for about fifty pages. Do not give up, though, because the final chapters more than make up for it.", "One weak point, softened by ‘slightly’."],
        ["Would I recommend it to someone who rarely reads? Absolutely. The chapters are short, the language is clear, and once the first storm arrives, it is almost impossible to put down.", "A rhetorical question organises the recommendation and answers the last point."]
      ] }),
    W("Article", ["I described the object clearly.", "I explained why it is important to me."], {
      id: "b2-w2-article-object", stage: 1, title: "Something I could never throw away", topic: "Objects and memories",
      prompt: ["You see this announcement on an English-language website.", "Write your article in 140–190 words in an appropriate style."],
      input: { title: "Articles wanted: objects with a story", lines: ["Do you own something that has little value for other people but means a lot to you?", "Write an article telling us what it is, where it came from and why you would never throw it away.", "The best articles will appear on our website."] },
      notes: ["What the object is", "Where it came from", "Why you would never throw it away"],
      model: [
        ["The ugliest cup in the world", "A humorous title that raises a question."],
        ["If you opened our kitchen cupboard, you would probably wonder why anyone would keep it. It is a brown cup with no handle, a crack down one side and a picture of what might be a horse. Or possibly a dog.", "Description that speaks to the reader; second conditional."],
        ["I made it when I was seven, on a rainy holiday in the mountains. My grandfather and I had planned to go walking every day, but it never stopped raining, so he signed us up for a pottery course instead. He was a serious man, and I had never seen him laugh until his own vase collapsed in front of the whole class.", "Where it came from: a short story with past perfect and linking words."],
        ["For years he drank his coffee from my terrible cup every single morning. When the handle broke, he simply held it with both hands. He said that it kept him warm.", "A detail that shows feelings without naming them."],
        ["He died two years ago, and the cup came back to me. I do not drink from it, but I keep it where I can see it. Some things are too important to be beautiful.", "Why it matters, and a memorable last line."]
      ] }),
    W("Report", ["I described the present situation and what students think.", "I recommended at least two changes."], {
      id: "b2-w2-report-canteen", stage: 2, title: "The college canteen", topic: "Food and education",
      prompt: ["The director of your college wants more students to eat in the canteen and has asked you to write a report.", "Write your report in 140–190 words in an appropriate style."],
      input: { title: "Your report should:", lines: ["• describe the food and the service that the canteen offers now", "• explain why some students prefer to eat somewhere else", "• recommend changes that would attract more students"] },
      notes: ["Food and service now", "Why some students go elsewhere", "Recommendations"],
      model: [
        ["Report on the college canteen", "A factual title."],
        ["Introduction\nThe purpose of this report is to describe the college canteen and to suggest how it could attract more students. It is based on interviews with forty students.", "Purpose and source, in two sentences."],
        ["Present situation\nThe canteen is open from twelve to two and offers a choice of two hot meals and a salad bar. On the whole, students are satisfied with the quality of the food, which is freshly cooked, and they describe the staff as friendly.", "Point 1: facts and general opinion, with a relative clause."],
        ["Reasons for eating elsewhere\nThe most common complaint concerned the queues. As lunch lasts only forty minutes, many students buy a sandwich in town rather than wait. In addition, vegetarians feel that there is not enough variety.", "Point 2: two reasons in order of importance."],
        ["Recommendations\nI would recommend opening a second counter for cold food, so that students in a hurry could be served quickly. It would also be advisable to offer a different vegetarian dish every day. If these changes were made, I believe that far more students would use the canteen.", "Point 3: each recommendation answers one of the problems; second conditional."]
      ] }),

    /* Mock Examination 4 */
    W("Essay", [], {
      id: "b2-m4-w1", stage: 2, title: "Fewer things, better things?", topic: "Consumers and the environment",
      prompt: ["In your English class you have been talking about the way people shop. Now your English teacher has asked you to write an essay.", ESSAY],
      input: { title: "Essay question", lines: ["Is it better to buy a few expensive things than a lot of cheap ones?", "Notes – write about:", "1. how long things last", "2. the environment", "3. ……………… (your own idea)"] },
      notes: ["how long things last", "the environment", "your own idea"],
      model: [
        ["Shops today are full of clothes, furniture and gadgets that cost very little. However, a low price does not always mean that we are making a good choice.", "Introduction: presents the topic and suggests the writer’s position."],
        ["The first point to consider is how long things last. A cheap pair of shoes may fall apart after one winter, whereas a well-made pair can be worn for ten years. In the long run, therefore, the more expensive pair may actually cost less.", "Note 1: contrast (whereas) and a logical conclusion (therefore)."],
        ["Buying fewer things is also better for the environment. Every product uses energy and materials, and most cheap goods are soon thrown away because they are not worth repairing.", "Note 2: a reason and its consequence."],
        ["On the other hand, it would be unfair to criticise everyone who chooses the cheaper option. Many families simply cannot afford to pay more, even if they know that they will save money later.", "Own idea: people’s income. It adds the other side of the argument."],
        ["On balance, I believe that it is better to buy less but to choose carefully, as long as we remember that not everybody has that choice.", "Conclusion: a clear answer that takes the third idea into account."]
      ] }),
    W("Article", ["I described the place so that the reader can imagine it.", "I said when I go there and explained why everyone needs such a place."], {
      id: "b2-m4-w2-article", stage: 2, title: "A place where I can think", topic: "Places",
      prompt: ["You see this announcement in an English-language magazine.", "Write your article in 140–190 words in an appropriate style."],
      input: { title: "Articles wanted: a place where I can think", lines: ["Where do you go when you want some peace and quiet?", "What is special about the place? When do you go there?", "Do you think everyone needs somewhere like this?", "Write us an article answering these questions. We will publish the best ones."] },
      notes: ["What is special about the place", "When you go there", "Does everyone need such a place?"],
      model: [
        ["Peace and quiet on the number 12", "The title surprises: a bus is not a typical quiet place."],
        ["When people talk about their favourite quiet place, they usually mention a beach or a forest. Mine has forty seats, a broken heater and a driver called Pino. It is the last bus home.", "Opening: contrast with what the reader expects."],
        ["I take it every Thursday after volleyball practice. By that time of the evening it is almost empty, and for thirty-five minutes nobody can ask me to do anything. I sit at the back, watch the lights of the villages go by and let my mind wander. The strange thing is that I solve more problems there than I ever do at my desk.", "What is special, and when: details of what the writer sees and does."],
        ["My brother thinks I am mad. He could get me home by car in ten minutes, and he has offered to more than once. I always say no.", "A short paragraph changes the rhythm."],
        ["I am convinced that everyone needs a place like this. It does not have to be beautiful, or even comfortable. It only has to be somewhere that expects nothing from you. So, where is yours?", "Opinion, and a final question to the reader."]
      ] }),
    W("Formal letter", ["I explained how the change would affect students.", "I suggested an alternative."], {
      id: "b2-m4-w2-letter", stage: 2, title: "The library that closes at five", topic: "Education",
      prompt: ["You have read this notice at the college where you study. You do not agree with the decision.", "Write your letter to the principal in 140–190 words in an appropriate style."],
      input: { title: "Notice to all students", lines: ["From next month, the library will close at 5 p.m. instead of 9 p.m. in order to reduce costs.", "If you wish to comment, write to the principal, Ms Hall. Explain how the change would affect you and suggest other ways to save money."] },
      notes: ["How the change would affect students", "Other ways to save money"],
      model: [
        ["Dear Ms Hall,", "Formal greeting with the name given in the task."],
        ["I am writing with regard to the decision to close the library at 5 p.m. from next month. While I understand that the college needs to reduce its costs, I am concerned about the effect that this would have on students.", "Reason for writing; ‘While I understand…’ makes the disagreement polite."],
        ["Many of us have classes until half past four, which means that we would hardly be able to use the library at all. Furthermore, not everyone has a quiet place to study at home. I share a small flat with my two younger brothers, so the library is the only place where I can prepare for my exams.", "Effects: a general one and a personal example."],
        ["I wonder whether you have considered any alternatives. The library could open later in the morning, when very few students use it. Another possibility would be to ask older students to work there as volunteers in the evening. I would be happy to organise this myself.", "Two suggestions and an offer; polite, indirect language."],
        ["I hope that you will take these points into account before the final decision is made.\nYours sincerely,\nElena Moretti", "Polite closing; ‘Yours sincerely’ matches ‘Dear Ms Hall’."]
      ] }),
    W("Review", ["I described the museum or exhibition.", "I said how it could be improved."], {
      id: "b2-m4-w2-review", stage: 2, title: "A museum worth visiting?", topic: "Culture",
      prompt: ["You see this announcement on a travel website.", "Write your review in 140–190 words in an appropriate style."],
      input: { title: "Reviews wanted: museums and exhibitions", lines: ["Have you been to an interesting museum or exhibition?", "Write a review telling us what you can see there and what you thought of it.", "Is there anything that could be improved? Would you recommend it to families with children?"] },
      notes: ["What you can see there, and your opinion", "What could be improved", "Is it suitable for families with children?"],
      model: [
        ["The Museum of Ordinary Things", "Title: the name of the place."],
        ["Most museums show us what kings and artists left behind. The Museum of Ordinary Things, in the old post office of my town, does exactly the opposite.", "Opening: a contrast that shows what is different about it."],
        ["Its six rooms are filled with objects from everyday life over the last hundred years: school bags, radios, love letters, even a collection of shopping lists. Every object comes with a short recording by the person who gave it to the museum. What I particularly liked was listening to a man describe his mother’s coat. I would never have expected to be so moved by a coat.", "Description and opinion joined by a personal reaction."],
        ["My only reservation is that there is very little information in other languages, so foreign visitors may feel lost. The café could also do with more than two tables.", "Two things that could be improved."],
        ["Is it suitable for children? Definitely. They are allowed to touch almost everything, and the 1970s classroom, where a guide plays a very strict teacher, had my cousins in tears of laughter. It is well worth an afternoon of anybody’s time.", "Answer to the last question, with evidence, and a final recommendation."]
      ] })
  );
})();
