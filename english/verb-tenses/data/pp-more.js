/* Verb Tenses — more fill-in-the-gaps practice on the Present Perfect Simple and on
   Past Simple vs Present Perfect, at every level, in sentences and in whole texts (December 2026).
   Format reference: data/engine.js. Contractions typed by students are accepted automatically. */
(function (D) {
  "use strict";

  /* Past Simple vs Present Perfect sits with the other past contrasts, and future timetables with the future:
     the students look for them there. */
  const move = (id, group, title) => { const t = D.topics.find(x => x.id === id); if (t) { t.group = group; if (title) t.title = title; } };
  move("pp-vs-ps", "past", "Past Simple vs Present Perfect");
  move("will-vs-ps-timetable", "future");
  // first among the past contrasts
  (() => { const i = D.topics.findIndex(x => x.id === "pp-vs-ps"), j = D.topics.findIndex(x => x.id === "pst-vs-pcont"); if (i > j && j >= 0) D.topics.splice(j, 0, D.topics.splice(i, 1)[0]); })();

  /* ======================= PRESENT PERFECT SIMPLE ======================= */
  D.extend("present-perfect-simple", [
    /* A2 – experiences, just / already / yet, recent news */
    ["g", 2, "I ___ (visit) London three times.", ["have visited"], "Experiences in your life, with no time given: present perfect."],
    ["g", 2, "She ___ (never / eat) sushi.", ["has never eaten"], "Never goes between has and the past participle: has never eaten."],
    ["g", 2, "___ (you / ever / ride) a horse?", ["have you ever ridden"], "Question about experience: Have you ever + past participle (ride – rode – ridden)."],
    ["g", 2, "We ___ (just / finish) our homework.", ["have just finished"], "Just = a very short time ago: have just + past participle."],
    ["g", 2, "The film ___ (already / start). Hurry up!", ["has already started"], "Already = earlier than expected: has already + past participle."],
    ["g", 2, "I ___ (not / see) the new Marvel film yet.", ["have not seen"], "Negative with yet at the end: haven't + past participle."],
    ["g", 2, "My dad ___ (lose) his keys again!", ["has lost"], "A past action with a result now (he hasn't got his keys): present perfect."],
    ["g", 2, "___ (Tom / call) you yet?", ["has Tom called"], "Question with yet: Has + subject + past participle."],
    ["g", 2, "They ___ (buy) a new car. It's red.", ["have bought"], "Recent news with a present result: present perfect."],
    ["g", 2, "I ___ (break) my arm, so I can't play tennis.", ["have broken"], "The past action explains the situation now: present perfect (break – broke – broken)."],
    /* B1 – for / since, been / gone, how long, this week */
    ["g", 3, "We ___ (live) in this flat since 2019.", ["have lived"], "Since + a point in time, for a situation that is still true: present perfect."],
    ["g", 3, "I ___ (know) Giulia for ten years.", ["have known"], "Know is a state verb: present perfect simple with for."],
    ["g", 3, "How long ___ (you / have) your dog?", ["have you had"], "How long… with a state up to now: Have you had…?"],
    ["g", 3, "Anna isn't here. She ___ (go) to the dentist.", ["has gone"], "Gone = she went and she's still there."],
    ["g", 3, "I ___ (be) to Paris twice, but I'd love to go again.", ["have been"], "Been = went and came back (an experience)."],
    ["g", 3, "I ___ (drink) four coffees this morning – no more!", ["have drunk"], "This morning is not finished, and we count the result: present perfect."],
    ["g", 3, "They ___ (not / speak) to each other since the argument.", ["have not spoken"], "Since + an event: present perfect negative."],
    ["g", 3, "This is the first time I ___ (fly) alone.", ["have flown"], "This is the first time + present perfect (fly – flew – flown)."],
    ["g", 3, "It's the best pizza I ___ (ever / taste).", ["have ever tasted"], "Superlative + present perfect with ever."],
    ["g", 3, "Prices ___ (go up) a lot this year.", ["have gone up"], "This year is not finished and the change is visible now: present perfect."],
    /* B2 – unfinished time, passive, still / so far, recently, lately */
    ["g", 4, "The museum ___ (attract) over a million visitors so far this year.", ["has attracted"], "So far this year = up to now: present perfect."],
    ["g", 4, "Three new species of frog ___ (discover) in the area recently.", ["have been discovered"], "Passive present perfect: have been + past participle."],
    ["g", 4, "I still ___ (not / hear) back from the university.", ["have not heard"], "Still + negative present perfect: the situation continues up to now."],
    ["g", 4, "She ___ (write) four novels, and she's working on the fifth.", ["has written"], "Her life and career are not finished: present perfect for the number of results."],
    ["g", 4, "Have you noticed? Sam ___ (become) much more confident lately.", ["has become"], "Lately = in the recent period up to now: present perfect."],
    ["g", 4, "Nobody ___ (tell) me about the change of plan!", ["has told", "told"], "A recent past action with a present result (I didn't know): present perfect."],
    ["g", 4, "The bridge ___ (close) because of the storm, so we'll have to go round.", ["has been closed"], "Passive with a present result: has been + past participle."],
    ["g", 4, "I ___ (lose) count of how many times I've told you!", ["have lost"], "A present result (I don't know the number now): present perfect."],
    ["g", 4, "Since she moved to Milan, she ___ (make) a lot of new friends.", ["has made"], "Since + past simple clause, main clause in the present perfect."],
    ["g", 4, "My phone ___ (not / work) properly since I dropped it.", ["has not worked"], "Since + event; state up to now: present perfect negative."],
    /* C1 – emphasis, inversion, reporting, formal style */
    ["g", 5, "Never before ___ (the company / face) such a serious crisis.", ["has the company faced"], "Negative adverb at the start: inversion (has + subject + past participle)."],
    ["g", 5, "It ___ (suggest) that the minister knew about the problem.", ["has been suggested"], "Impersonal passive reporting structure: It has been suggested that…"],
    ["g", 5, "Not once ___ (he / apologise) for what happened.", ["has he apologised", "has he apologized"], "Not once at the start: inversion with the present perfect."],
    ["g", 5, "That's the third time this week the train ___ (be) cancelled.", ["has been"], "It's the first / second / third time + present perfect."],
    ["g", 5, "Hardly a day ___ (go by) without some new scandal in the papers.", ["has gone by", "goes by"], "Hardly + present perfect: a repeated situation up to now."],
    ["g", 5, "Rarely ___ (I / see) such a talented young player.", ["have I seen"], "Rarely at the start: inversion (have + I + past participle)."],
    ["g", 5, "The report ___ (yet / publish), despite several promises.", ["has yet to be published", "has not yet been published", "has still not been published", "still has not been published", "has not been published yet"], "Has yet to + infinitive = has not happened so far (formal)."],
    ["g", 5, "Ever since the factory closed, the town ___ (struggle) to find a new identity.", ["has struggled", "has been struggling"], "Ever since + past simple, main clause in the present perfect (continuous also possible)."],
    ["g", 5, "Of all the places I ___ (live), Lisbon is my favourite.", ["have lived"], "Of all the… I have + past participle: life experience up to now."],
    ["g", 5, "Scientists ___ (long / believe) that the comet was formed outside our solar system.", ["have long believed"], "Long goes before the past participle: have long believed (for a long time)."],

    /* whole texts */
    ["p", 2, "News from my holiday", [
      "Hi Sara! We ___ (arrive) in Barcelona and the weather is amazing. We ___ (already / visit) the Sagrada Família – it's incredible!",
      "My brother ___ (eat) three ice creams today and he ___ (buy) a football shirt. I ___ (not / buy) any souvenirs yet.",
      "___ (you / ever / be) to Spain? You'd love it. Mum ___ (just / call) – dinner's ready. Bye for now!"
    ], [["have arrived"], ["have already visited"], ["has eaten"], ["has bought"], ["have not bought"], ["have you ever been"], ["has just called"]], [
      "Recent news with a present result: have arrived.",
      "Already + present perfect: have already visited.",
      "Today is not finished and we count: has eaten.",
      "Recent action with a result: has bought.",
      "Negative with yet: haven't bought.",
      "Experience question: Have you ever been…?",
      "Just = a moment ago: has just called."
    ], "Read the postcard first, then complete it with the present perfect."],
    ["p", 3, "A year in Dublin", [
      "I ___ (live) in Dublin for a year now, and I ___ (learn) so much. I ___ (find) a part-time job in a café and I ___ (make) friends from all over the world.",
      "My English ___ (improve) a lot since September, but I ___ (not / lose) my Italian accent – and I don't want to!",
      "I ___ (be) to Galway and Cork, but I ___ (not / visit) Belfast yet. This is the first time I ___ (live) abroad, and it's the best decision I ___ (ever / make)."
    ], [["have lived", "have been living"], ["have learnt", "have learned"], ["have found"], ["have made"], ["has improved"], ["have not lost"], ["have been"], ["have not visited"], ["have lived"], ["have ever made"]], [
      "For + period up to now: have lived (continuous also possible).",
      "Results of the year up to now: have learnt.",
      "A past action with a present result: have found.",
      "Results up to now: have made.",
      "Since September: has improved.",
      "Negative up to now: haven't lost.",
      "Been to = went and came back.",
      "Negative with yet: haven't visited.",
      "This is the first time + present perfect.",
      "Superlative + ever: have ever made."
    ], "Read the blog post first, then complete it with the present perfect simple."],
    ["p", 4, "The town that saved its cinema", [
      "When the old Odeon closed in 2015, many people thought it was the end. Since then, a group of volunteers ___ (raise) more than €200,000, and the building ___ (completely / restore).",
      "So far, the cinema ___ (show) over 300 films and ___ (welcome) almost 40,000 visitors. Several local businesses ___ (open) nearby, and the area ___ (become) lively again.",
      "‘We ___ (prove) that a small town can protect its culture,’ says organiser Marta Bianchi. ‘It ___ (not / always / be) easy, but we ___ (never / regret) it.’"
    ], [["have raised"], ["has been completely restored", "has completely been restored"], ["has shown"], ["has welcomed"], ["have opened"], ["has become"], ["have proved", "have proven"], ["has not always been"], ["have never regretted"]], [
      "Since then: have raised.",
      "Passive with a result: has been completely restored.",
      "So far + number: has shown.",
      "So far: has welcomed.",
      "Recent changes visible now: have opened.",
      "A change with a present result: has become.",
      "Result up to now: have proved.",
      "Up to now, negative with always: hasn't always been.",
      "Never up to now: have never regretted."
    ], "Read the article first, then complete it with the present perfect simple (active or passive)."],
    ["p", 5, "A career in the spotlight", [
      "In a career that ___ (span) four decades, Helena Marsh ___ (play) more than sixty roles and ___ (win) almost every major award. Rarely ___ (an actor / move) so easily between theatre and cinema.",
      "Yet she insists that success ___ (never / be) her aim. ‘I ___ (always / choose) projects that frighten me,’ she says. ‘It ___ (often / suggest) that I'm brave. I'm not. I'm just curious.’",
      "Her new film, which ___ (yet / release) in Italy, ___ (already / describe) as her finest work."
    ], [["has spanned"], ["has played"], ["has won"], ["has an actor moved"], ["has never been"], ["have always chosen"], ["has often been suggested"], ["has yet to be released"], ["has already been described"]], [
      "A career that is not finished: has spanned.",
      "Number of results up to now: has played.",
      "Has won.",
      "Rarely at the start: inversion.",
      "Never up to now: has never been.",
      "Always up to now: have always chosen.",
      "Impersonal passive: it has often been suggested.",
      "Has yet to + passive infinitive = has not been released so far.",
      "Passive with already: has already been described."
    ], "Read the profile first, then complete it with the present perfect simple (active, passive or inverted)."]
  ]);

  /* ======================= PAST SIMPLE vs PRESENT PERFECT ======================= */
  D.extend("pp-vs-ps", [
    /* A2 */
    ["g", 2, "I ___ (see) that film last week.", ["saw"], "Last week = a finished time: past simple."],
    ["g", 2, "I ___ (see) that film. It's great!", ["have seen"], "No time given, an experience: present perfect."],
    ["g", 2, "We ___ (go) to Rome in 2022.", ["went"], "In 2022 = finished time: past simple."],
    ["g", 2, "___ (you / ever / go) to Rome?", ["have you ever been"], "Ever = in your life: present perfect (been = went and came back)."],
    ["g", 2, "She ___ (just / leave). You can still catch her!", ["has just left"], "Just: present perfect."],
    ["g", 2, "She ___ (leave) ten minutes ago.", ["left"], "Ago = finished time: past simple."],
    ["g", 2, "___ (you / finish) your homework yet?", ["have you finished"], "Yet: present perfect."],
    ["g", 2, "When ___ (you / finish) your homework?", ["did you finish"], "When asks about a finished moment: past simple."],
    ["g", 2, "My grandad ___ (be) born in 1950.", ["was"], "A finished past date: past simple."],
    ["g", 2, "I ___ (lose) my phone. Can I use yours?", ["have lost"], "A present result: I haven't got it now."],
    /* B1 */
    ["g", 3, "I ___ (live) in Naples for five years, then I moved to Turin.", ["lived"], "The situation is finished (then I moved): past simple."],
    ["g", 3, "I ___ (live) in Turin for five years and I love it.", ["have lived", "have been living"], "The situation continues now: present perfect."],
    ["g", 3, "Shakespeare ___ (write) 37 plays.", ["wrote"], "He is dead: his life is finished, so past simple."],
    ["g", 3, "J.K. Rowling ___ (write) many books.", ["has written", "wrote"], "She is alive and still writing: present perfect."],
    ["g", 3, "___ (you / see) Mark this morning? – Yes, but he's gone home now.", ["did you see"], "It's afternoon: this morning is finished, so past simple."],
    ["g", 3, "I ___ (not / see) Mark this morning. Is he ill? (It's still 11 am.)", ["have not seen"], "This morning is not finished yet: present perfect."],
    ["g", 3, "We ___ (meet) when we were at university.", ["met"], "When + finished time: past simple."],
    ["g", 3, "We ___ (know) each other since we were at university.", ["have known"], "Since + a state up to now: present perfect."],
    ["g", 3, "How long ago ___ (you / start) learning English?", ["did you start"], "Ago: past simple."],
    ["g", 3, "How long ___ (you / study) English?", ["have you studied", "have you been studying"], "How long up to now: present perfect."],
    /* B2 */
    ["g", 4, "The company ___ (grow) fast since it launched its first app in 2018.", ["has grown"], "Since + past simple (the moment), main clause in the present perfect (up to now)."],
    ["g", 4, "The company has grown fast since it ___ (launch) its first app in 2018.", ["launched"], "After since, the moment in the past: past simple."],
    ["g", 4, "I ___ (always / want) to visit Japan, and I'm going next month!", ["have always wanted"], "A wish that lasts up to now: present perfect."],
    ["g", 4, "I had always wanted to visit Japan, and I finally ___ (go) last spring.", ["went"], "Last spring: past simple."],
    ["g", 4, "There ___ (be) a lot of changes here recently.", ["have been", "were"], "Recently with a period up to now: present perfect."],
    ["g", 4, "There ___ (be) a terrible storm here last night.", ["was"], "Last night: past simple."],
    ["g", 4, "It's the first time I ___ (drive) on the left.", ["have driven"], "It's the first time + present perfect."],
    ["g", 4, "The police ___ (arrest) two men in connection with the robbery.", ["have arrested", "arrested"], "News: the first sentence uses the present perfect."],
    ["g", 4, "The men ___ (arrest) at 6 am at a house in Leeds.", ["were arrested"], "Details of the news (time, place): past simple."],
    ["g", 4, "I ___ (not / have) time to read the report yet.", ["have not had"], "Yet: present perfect."],
    ["g", 4, "I ___ (not / have) time to read the report yesterday.", ["did not have"], "Yesterday: past simple."],
    /* C1 */
    ["g", 5, "Since the war ended, the region ___ (enjoy) a long period of peace.", ["has enjoyed"], "Since + past simple, main clause in the present perfect."],
    ["g", 5, "The town ___ (never / have) a cinema, but one is opening next year.", ["has never had"], "Never up to now: present perfect."],
    ["g", 5, "I ___ (hear) a lot about you – all good, I promise!", ["have heard"], "No time, a present result (I know about you): present perfect."],
    ["g", 5, "I ___ (hear) the news on the radio this morning, while I was driving.", ["heard"], "A specific finished moment: past simple."],
    ["g", 5, "Where ___ (you / buy) that jacket? It's lovely.", ["did you buy"], "Questions about where / when something happened: past simple."],
    ["g", 5, "Who ___ (paint) the Mona Lisa?", ["painted"], "A finished historical event: past simple."],
    ["g", 5, "Ever since I was a child, I ___ (love) the sea.", ["have loved"], "Ever since + past simple, main clause in the present perfect."],
    ["g", 5, "The minister ___ (resign), according to reports this morning.", ["has resigned", "resigned"], "Breaking news: present perfect."],
    ["g", 5, "The minister has resigned. She ___ (announce) her decision at a press conference an hour ago.", ["announced"], "The details of the news (an hour ago): past simple."],
    ["g", 5, "I ___ (be) to the gym three times this week – and it's only Wednesday!", ["have been"], "This week is not finished: present perfect."],
    ["g", 5, "I ___ (be) to the gym three times last week.", ["went", "was"], "Last week is finished: past simple."],

    /* whole texts */
    ["p", 2, "My first concert", [
      "I ___ (go) to my first concert last Saturday. It ___ (be) amazing! My dad ___ (buy) the tickets in March as a birthday present.",
      "It's the best thing I ___ (ever / do), and now I want to go again. ___ (you / ever / go) to a concert?"
    ], [["went"], ["was"], ["bought"], ["have ever done"], ["have you ever been"]], [
      "Last Saturday: past simple.",
      "The concert is finished: past simple.",
      "In March: past simple.",
      "Superlative + ever: present perfect.",
      "Experience question: Have you ever been…?"
    ], "Read the text first. Past simple or present perfect?"],
    ["p", 3, "Back to school", [
      "When I ___ (start) secondary school three years ago, I ___ (not / know) anyone. I ___ (feel) very nervous on the first day.",
      "Since then, things ___ (change) a lot. I ___ (make) some great friends and I ___ (join) the school band. Last year we ___ (play) at the town festival.",
      "I ___ (never / be) so happy at school. Next year I'm going to university, but I ___ (not / decide) which course to take yet."
    ], [["started"], ["did not know"], ["felt"], ["have changed"], ["have made"], ["have joined", "joined"], ["played"], ["have never been"], ["have not decided"]], [
      "Ago: past simple.",
      "At that past time: past simple.",
      "On the first day: past simple.",
      "Since then: present perfect.",
      "Results up to now: present perfect.",
      "Present perfect (still in the band); past simple also possible.",
      "Last year: past simple.",
      "Never up to now: present perfect.",
      "Yet: present perfect."
    ], "Read the text first. Past simple or present perfect?"],
    ["p", 4, "A changing city", [
      "Milan ___ (change) enormously over the last twenty years. In 2015 the city ___ (host) the World Expo, and since then millions of tourists ___ (discover) its museums and new districts.",
      "The skyline ___ (also / transform). The first skyscraper of the new business district ___ (open) in 2012, and several others ___ (follow) since.",
      "Not everyone is happy, though. Rents ___ (rise) sharply, and many families who ___ (grow up) in the centre ___ (have to) move out."
    ], [["has changed"], ["hosted"], ["have discovered"], ["has also been transformed", "has also transformed"], ["opened"], ["have followed"], ["have risen"], ["grew up"], ["have had to"]], [
      "Over the last twenty years (up to now): present perfect.",
      "In 2015: past simple.",
      "Since then: present perfect.",
      "Change visible now: present perfect.",
      "In 2012: past simple.",
      "Since: present perfect.",
      "A change with a present result: present perfect.",
      "Their childhood is finished: past simple.",
      "A result up to now: present perfect."
    ], "Read the article first. Past simple or present perfect?"],
    ["p", 5, "The return of the wolf", [
      "For most of the twentieth century, wolves ___ (be) almost extinct in Italy. By 1970 only about a hundred ___ (survive) in the Apennines. Then, in 1971, a law ___ (finally / protect) them.",
      "Since then, the population ___ (recover) remarkably. Wolves ___ (return) to the Alps, and they ___ (even / see) on the outskirts of Rome.",
      "Not everyone ___ (welcome) them. Farmers ___ (lose) thousands of sheep over the past decade, and the debate ___ (never / be) more heated than it is today."
    ], [["were"], ["survived", "had survived"], ["finally protected"], ["has recovered"], ["have returned"], ["have even been seen"], ["has welcomed"], ["have lost"], ["has never been"]], [
      "A finished historical period: past simple.",
      "By 1970: past simple (or past perfect).",
      "In 1971: past simple.",
      "Since then: present perfect.",
      "A result now: present perfect.",
      "Passive present perfect with even.",
      "Up to now: present perfect.",
      "Over the past decade (up to now): present perfect.",
      "Never … than it is today: present perfect."
    ], "Read the article first. Past simple or present perfect?"]
  ]);

  /* ======================= SENTENCE TRANSFORMATIONS: Past Simple ↔ Present Perfect ======================= */
  const RW = "Complete the second sentence so that it means the same as the first.";
  D.extend("pp-vs-ps", [
    ["t", 2, RW, "She left a minute ago.", "She ___ left.", ["has just"], "A minute ago = just: She has just left."],
    ["t", 2, RW, "She has just left.", "She ___ a minute ago.", ["left"], "A minute ago is a finished time: past simple."],
    ["t", 2, RW, "Is this your first visit to London?", "___ to London before?", ["have you been", "have you ever been"], "Experience up to now: Have you been…before?"],
    ["t", 2, RW, "She has just come back from Paris.", "She ___ from Paris a few minutes ago.", ["came back"], "A few minutes ago: past simple."],
    ["t", 3, RW, "We got married eight years ago.", "We ___ married for eight years.", ["have been"], "A state up to now + for: have been married."],
    ["t", 3, RW, "I started working here in 2020.", "I ___ here since 2020.", ["have worked", "have been working"], "Since + the starting point: present perfect."],
    ["t", 3, RW, "I last saw him in June.", "I ___ him since June.", ["have not seen"], "The last time = I haven't … since."],
    ["t", 3, RW, "He moved to Rome five years ago.", "He ___ in Rome for five years.", ["has lived", "has been living"], "For + the period up to now: present perfect."],
    ["t", 3, RW, "She bought her car in May.", "She ___ her car since May.", ["has had"], "Buy → have (a state) + since: has had."],
    ["t", 3, RW, "My parents have known each other for thirty years.", "My parents ___ each other thirty years ago.", ["met"], "Know (state) → meet (the moment) + ago: past simple."],
    ["t", 3, RW, "He has been a teacher since 2010.", "He ___ a teacher in 2010.", ["became"], "The starting point in the past: became."],
    ["t", 3, RW, "When did you start learning Spanish?", "How long ___ Spanish?", ["have you been learning", "have you learnt", "have you learned", "have you studied", "have you been studying"], "When did you start…? = How long have you…?"],
    ["t", 4, RW, "The last time I ate sushi was two years ago.", "I ___ sushi for two years.", ["have not eaten", "have not had"], "The last time … was X ago = I haven't … for X."],
    ["t", 4, RW, "It's three years since I saw her.", "I ___ her for three years.", ["have not seen"], "It's X since I … = I haven't … for X."],
    ["t", 4, RW, "I haven't been to the cinema for months.", "The last time ___ to the cinema was months ago.", ["I went"], "I haven't … for X = The last time I … was X ago."],
    ["t", 4, RW, "We haven't spoken since the party.", "The last time ___ was at the party.", ["we spoke"], "The last time + past simple."],
    ["t", 4, RW, "They began building the bridge two years ago.", "They ___ the bridge for two years.", ["have been building"], "Began … ago → an activity up to now: present perfect continuous."],
    ["t", 4, RW, "I haven't finished the report.", "I still ___ the report.", ["have not finished"], "Still + negative present perfect."],
    ["t", 4, RW, "It's ages since we last met.", "We ___ for ages.", ["have not met", "have not seen each other"], "It's ages since… = We haven't … for ages."],
    ["t", 4, RW, "I have never flown before.", "This is the first time I ___.", ["have flown", "have ever flown"], "This is the first time + present perfect."],
    ["t", 5, RW, "This is the best book I have ever read.", "I ___ such a good book.", ["have never read"], "The best … I've ever… = I've never … such a…"],
    ["t", 5, RW, "Nobody has ever beaten this record.", "This record ___ beaten.", ["has never been"], "Passive present perfect with never."],
    ["t", 5, RW, "They haven't published the results yet.", "The results have yet ___ published.", ["to be"], "Have yet to be + past participle = haven't been … yet (formal)."],
    ["t", 5, RW, "I have never seen such a beautiful sunset.", "Never ___ such a beautiful sunset.", ["have I seen"], "Never at the start: inversion."],
    ["t", 5, RW, "It's the first time she has missed a deadline.", "She ___ a deadline before.", ["has never missed"], "It's the first time… = has never … before."]
  ]);
  D.extend("present-perfect-simple", [
    ["t", 2, "Rewrite with just.", "I finished my homework a moment ago.", "I ___ my homework.", ["have just finished"], "A moment ago = just: have just finished."],
    ["t", 2, "Rewrite with already.", "The train left earlier than we expected.", "The train ___.", ["has already left", "has left already"], "Earlier than expected = already."],
    ["t", 2, "Make it negative with yet.", "I've done my homework.", "I ___ my homework yet.", ["have not done"], "Negative + yet: haven't done."],
    ["t", 3, "Rewrite with for.", "I've had this phone since 2023 (it's now 2026).", "I ___ this phone for three years.", ["have had"], "Since + point → for + period."],
    ["t", 3, "Rewrite with ever.", "I've never seen such a funny film.", "It's the funniest film I ___.", ["have ever seen"], "Superlative + have ever + past participle."],
    ["t", 4, "Rewrite in the passive.", "Someone has stolen my bike.", "My bike ___.", ["has been stolen"], "Passive present perfect: has been + past participle."],
    ["t", 4, "Rewrite with since.", "I haven't seen Luca for two weeks – we last met on 1st May.", "I haven't seen Luca ___ 1st May.", ["since"], "Since + a point in time."],
    ["t", 5, "Rewrite starting with Rarely.", "I have rarely heard such a moving speech.", "Rarely ___ such a moving speech.", ["have I heard"], "Rarely at the start: inversion."]
  ]);
})(TenseDojo);
