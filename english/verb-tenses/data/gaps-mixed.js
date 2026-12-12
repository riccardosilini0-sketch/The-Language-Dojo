/* Verb Tenses — more gap-fill sentences and texts (4): mixed tenses (summative practice).
   Format reference: data/engine.js. Contractions typed by students are accepted automatically. */
(function (D) {
  "use strict";

  D.extend("all-present", [
    ["g", 2, "My brother ___ (play) football every Saturday.", ["plays"], "A habit: present simple."],
    ["g", 2, "Look! Someone ___ (steal) that bike!", ["is stealing"], "Happening now: present continuous."],
    ["g", 2, "I ___ (never / try) Indian food.", ["have never tried"], "Life experience: present perfect."],
    ["g", 3, "We ___ (wait) here for forty minutes!", ["have been waiting"], "Duration of an activity up to now."],
    ["g", 3, "She ___ (not / believe) in ghosts.", ["does not believe"], "Believe is a state verb."],
    ["g", 3, "They ___ (just / arrive).", ["have just arrived"], "Just + present perfect."],
    ["g", 3, "How long ___ (you / have) this phone?", ["have you had"], "Have = possess (state) + how long: present perfect simple."],
    ["g", 3, "Why are you so wet? — I ___ (swim).", ["have been swimming"], "A recent activity explains the result."],
    ["g", 3, "This term I ___ (take) an extra course in maths.", ["am taking"], "A temporary activity."],
    ["g", 3, "How many cups of coffee ___ (you / drink) today?", ["have you drunk"], "How many + present perfect simple."],
    ["g", 4, "The Earth ___ (go) round the Sun.", ["goes"], "A scientific fact."],
    ["g", 4, "I ___ (think) of buying a new laptop.", ["am thinking"], "Think of = consider: an activity."],
    ["g", 4, "He ___ (always / interrupt) me! It's so annoying.", ["is always interrupting"], "Always + continuous: an annoying habit."],
    ["g", 4, "This cake ___ (taste) wonderful.", ["tastes"], "Taste = have a flavour: state verb."],
    ["g", 5, "She ___ (work) here since 2018 and she still loves it.", ["has been working", "has worked"], "Since + up to now."],
    ["g", 5, "I ___ (have) problems with my laptop recently.", ["have been having", "have had"], "Recently: an ongoing situation up to now."],
    ["p", 3, "A new life in London", [
      "I ___ (live) in London for six months now. I ___ (work) for a small design company, and at the moment I ___ (learn) how to use some new software. I ___ (love) my job!",
      "I ___ (make) a lot of new friends since I arrived, and I ___ (already / visit) most of the museums. Every Sunday I ___ (go) to a market near my flat. I ___ (not / miss) Italy much — except the food!"
    ], [["have lived", "have been living"], ["work"], ["am learning"], ["love"], ["have made"], ["have already visited"], ["go"], ["do not miss"]], [
      "For + up to now.", "A permanent situation.", "At the moment.", "A state verb.", "Since + a result.", "Already + present perfect.", "Every Sunday: a habit.", "Miss is a state here: present simple."
    ], "Read Giorgio's blog."]
  ]);

  D.extend("all-past", [
    ["g", 3, "I ___ (meet) my wife at university.", ["met"], "A completed event in the past."],
    ["g", 3, "When I arrived, she ___ (talk) on the phone.", ["was talking"], "In progress at that moment."],
    ["g", 3, "We couldn't go in because the concert ___ (start).", ["had started", "had already started"], "Earlier than the past moment."],
    ["g", 3, "He ___ (work) all night, so he was exhausted.", ["had been working", "had worked", "worked"], "A long activity that explains a past result."],
    ["g", 3, "What ___ (you / do) at 9 p.m. yesterday?", ["were you doing"], "In progress at a past time."],
    ["g", 3, "They ___ (live) in Rome for ten years before they moved to Milan.", ["had lived", "had been living"], "Duration before another past event."],
    ["g", 3, "She ___ (not / go) to the party because she was ill.", ["did not go"], "A completed past event."],
    ["g", 4, "While I ___ (shop), someone stole my bag.", ["was shopping"], "While + the longer action."],
    ["g", 4, "By the time I found my keys, the bus ___ (leave).", ["had left"], "By the time + earlier action."],
    ["g", 4, "The phone ___ (ring) while we were having dinner.", ["rang"], "The short event during the longer one."],
    ["g", 4, "It ___ (snow) for days and the village was cut off.", ["had been snowing", "had snowed"], "Duration before a past situation."],
    ["g", 4, "I ___ (not / recognise) her: she had changed so much.", ["did not recognise", "did not recognize"], "The main past event."],
    ["g", 4, "Where ___ (you / go) when I saw you this morning?", ["were you going"], "In progress when I saw you."],
    ["g", 5, "Hardly ___ (we / leave) the house when it started to rain.", ["had we left"], "Hardly + inverted past perfect."],
    ["g", 5, "She ___ (feel) unwell for days before she went to the doctor.", ["had been feeling"], "Duration before a past event."],
    ["g", 5, "Before the war, my grandfather ___ (run) a small shop in the village.", ["ran", "had run", "used to run"], "A past situation (or earlier than the war)."],
    ["p", 4, "The power cut", [
      "Last winter there ___ (be) a terrible storm in our town. It ___ (rain) for two days and the river ___ (rise) dangerously. On the second evening, while we ___ (watch) TV, all the lights went out.",
      "My dad ___ (go) to look for candles, but we soon discovered that my little brother ___ (use) them all for a school project! We ___ (sit) in the dark for hours. When the power came back, everyone ___ (fall) asleep on the sofa."
    ], [["was"], ["had been raining"], ["had risen"], ["were watching"], ["went"], ["had used"], ["sat"], ["had fallen"]], [
      "A completed event.", "Duration before that evening.", "A result before that moment.", "In progress: while.", "A completed action.", "Earlier than our discovery.", "A completed period.", "Before the power came back."
    ], "Read the story."]
  ]);

  D.extend("all-future", [
    ["g", 3, "I ___ (see) the dentist tomorrow at four.", ["am seeing", "am going to see"], "An appointment: present continuous."],
    ["g", 3, "I think you ___ (love) this book.", ["will love", "are going to love"], "A prediction with I think."],
    ["g", 3, "Look at that ladder! It ___ (fall).", ["is going to fall"], "Evidence now."],
    ["g", 3, "The train ___ (depart) at 6.40.", ["departs"], "A timetable."],
    ["g", 3, "This time tomorrow I ___ (fly) to Tokyo.", ["will be flying"], "In progress at a future time."],
    ["g", 3, "By Friday I ___ (finish) the project.", ["will have finished"], "Completed by a future time."],
    ["g", 3, "I'll ring you when I ___ (arrive).", ["arrive"], "Time clause: present simple."],
    ["g", 4, "We ___ (buy) a new car; we've already chosen it.", ["are going to buy", "are buying"], "A plan or arrangement."],
    ["g", 4, "Don't worry, I ___ (pay) for the tickets.", ["will pay", "am going to pay"], "An offer."],
    ["g", 4, "By next year she ___ (work) here for a decade.", ["will have been working", "will have worked"], "Duration up to a future point."],
    ["g", 4, "At 10 a.m. tomorrow the students ___ (take) their final exam.", ["will be taking", "are taking"], "In progress at a future time / a scheduled arrangement."],
    ["g", 4, "I'm sure they ___ (not / mind) if we're a bit late.", ["will not mind", "are not going to mind"], "I'm sure + will."],
    ["g", 4, "What ___ (you / do) after you graduate? Have you decided?", ["are you going to do", "are you doing", "will you do"], "Asking about intentions."],
    ["g", 5, "By the time we get there, the party ___ (finish).", ["will have finished"], "Completed before we arrive."],
    ["g", 5, "Once you ___ (sign) the contract, you can start work.", ["sign", "have signed"], "Once + present simple or present perfect."],
    ["g", 5, "The ceremony ___ (take) place on 15 May.", ["takes", "will take"], "An official programme."],
    ["p", 4, "A big week", [
      "Next week is a big week for my family. My sister ___ (graduate) on Tuesday — the ceremony ___ (start) at eleven. My parents ___ (drive) to Bologna for it; they've booked a hotel.",
      "On Thursday I ___ (take) my driving test. This time tomorrow I ___ (probably / practise) in the car with my dad! By Friday evening, I hope I ___ (pass) — and then I ___ (take) everyone out for a pizza. I'm sure it ___ (be) a great week!"
    ], [["is graduating", "graduates"], ["starts"], ["are driving", "are going to drive"], ["am taking", "will be taking"], ["will probably be practising", "will probably be practicing"], ["will have passed"], ["will take", "am going to take"], ["will be"]], [
      "An arrangement (or a scheduled event).", "A programme.", "An arrangement.", "An arrangement.", "In progress at a future time.", "Completed by Friday.", "A promise / plan.", "I'm sure + will."
    ], "Read Paolo's text."]
  ]);

  D.extend("present-past-mixed", [
    ["g", 3, "I ___ (live) here since I was a child.", ["have lived", "have been living"], "Since + still true now."],
    ["g", 3, "I ___ (live) in Spain when I was a child.", ["lived"], "A finished period."],
    ["g", 3, "She ___ (just / finish) her exams and she's very happy.", ["has just finished"], "Just + present perfect."],
    ["g", 3, "When I got there, the shop ___ (already / close).", ["had already closed"], "Before a past moment."],
    ["g", 3, "Every morning I ___ (have) coffee with my neighbour.", ["have"], "A habit."],
    ["g", 3, "We ___ (watch) a film when the power went off.", ["were watching"], "In progress, interrupted."],
    ["g", 3, "___ (you / ever / meet) anyone famous?", ["have you ever met"], "Life experience."],
    ["g", 4, "I ___ (try) to reach you all day! Where have you been?", ["have been trying"], "Duration up to now."],
    ["g", 4, "He ___ (work) in a bank before he became a teacher.", ["worked", "had worked"], "A finished past period (earlier than another)."],
    ["g", 4, "Right now we ___ (wait) for the results.", ["are waiting"], "Happening now."],
    ["g", 4, "I ___ (never / see) such a beautiful sunset before that evening.", ["had never seen"], "Experience before a past moment."],
    ["g", 4, "She ___ (not / speak) to me since our argument.", ["has not spoken"], "Since + up to now."],
    ["g", 4, "When I was young, I ___ (go) skiing every winter.", ["used to go", "went"], "A past habit."],
    ["g", 5, "The company ___ (grow) rapidly over the last five years.", ["has grown", "has been growing"], "Over the last five years: up to now."],
    ["g", 5, "By the time she was twenty, she ___ (already / publish) two novels.", ["had already published"], "Before a past moment."],
    ["g", 5, "Nowadays more and more people ___ (work) from home.", ["are working", "work"], "A current trend (present continuous) or a general fact."],
    ["p", 4, "Then and now", [
      "When I was a child, I ___ (live) in a small village in the mountains. I ___ (walk) to school every day, even in winter. I ___ (never / see) a big city until my parents took me to Milan when I was twelve.",
      "Now I ___ (live) in Turin, and I ___ (work) as an architect for ten years. At the moment I ___ (design) a new library. I ___ (go) back to my village last summer, and I was surprised: it ___ (not / change) at all!"
    ], [["lived", "used to live"], ["walked", "used to walk"], ["had never seen"], ["live"], ["have worked", "have been working"], ["am designing"], ["went"], ["had not changed", "has not changed"]], [
      "A past situation.", "A past habit.", "Before a past moment.", "A present situation.", "For + up to now.", "At the moment.", "Last summer: finished time.", "Earlier than my surprise (or still true now)."
    ], "Read the text."]
  ]);

  D.extend("challenge-intermediate", [
    ["g", 3, "Sorry I'm late. ___ (you / wait) long?", ["have you been waiting"], "Duration up to now."],
    ["g", 3, "I ___ (call) you last night but you didn't answer.", ["called"], "Last night: finished time."],
    ["g", 3, "She ___ (live) in London since 2020.", ["has lived", "has been living"], "Since + up to now."],
    ["g", 3, "What ___ (you / do) when the fire alarm went off?", ["were you doing"], "In progress at that moment."],
    ["g", 3, "I ___ (not / see) Tom for ages. How is he?", ["have not seen"], "For ages + up to now."],
    ["g", 3, "The film ___ (already / start) when we got to the cinema.", ["had already started"], "Before a past moment."],
    ["g", 3, "Look! The children ___ (build) a snowman.", ["are building"], "Happening now."],
    ["g", 3, "I'm sure you ___ (do) well in the interview.", ["will do"], "A prediction with I'm sure."],
    ["g", 3, "We ___ (go) to the mountains next weekend; we've booked a chalet.", ["are going", "are going to go"], "An arrangement."],
    ["g", 4, "He ___ (lose) his phone, so he can't call you.", ["has lost"], "A result now."],
    ["g", 4, "My grandparents ___ (meet) at a dance in 1960.", ["met"], "A date: past simple."],
    ["g", 4, "I ___ (learn) Spanish for two years, but I still can't speak it well.", ["have been learning"], "Duration of an activity up to now."],
    ["g", 4, "When I was younger, I ___ (not / like) coffee.", ["did not like", "did not use to like", "used not to like"], "A past state."],
    ["g", 4, "Our flight ___ (leave) at 6 a.m., so we need to get up early.", ["leaves"], "A timetable."],
    ["g", 4, "Don't call him now: he ___ (have) dinner.", ["is having"], "Happening now."],
    ["g", 4, "By the end of the week I ___ (finish) all my essays.", ["will have finished"], "Completed by a future time."],
    ["p", 3, "An email from Sydney", [
      "Hi Ben! I ___ (arrive) in Sydney last Monday and I ___ (have) an amazing time so far. I ___ (stay) with my cousin, who ___ (live) here for five years.",
      "Yesterday we ___ (go) to Bondi Beach. While we ___ (surf), we saw a dolphin! I ___ (never / see) one before. Tomorrow we ___ (visit) the Opera House — my cousin has already bought the tickets. I ___ (send) you some photos later!"
    ], [["arrived"], ["have had", "am having"], ["am staying"], ["has lived", "has been living"], ["went"], ["were surfing"], ["had never seen"], ["are visiting", "are going to visit"], ["will send"]], [
      "Last Monday: finished time.", "So far: up to now (or happening now).", "A temporary situation.", "For + up to now.", "Yesterday.", "In progress: while.", "Before that moment.", "An arrangement.", "A promise."
    ], "Read Marco's email."]
  ]);

  D.extend("challenge-upper", [
    ["g", 4, "By the time we reached the summit, we ___ (climb) for nine hours.", ["had been climbing"], "Duration before a past moment."],
    ["g", 4, "I ___ (mean) to email you for weeks, but I've been so busy.", ["have been meaning"], "Have been meaning to: an intention up to now."],
    ["g", 4, "This time next month I ___ (lie) on a beach in Thailand.", ["will be lying"], "In progress at a future time."],
    ["g", 4, "She ___ (be) a vegetarian since she was fifteen.", ["has been"], "A state up to now."],
    ["g", 4, "He apologised for the mistakes he ___ (make).", ["had made", "made"], "Earlier than the apology."],
    ["g", 4, "The number of tourists ___ (increase) steadily at the moment.", ["is increasing"], "A trend in progress."],
    ["g", 4, "I'll lend you the book once I ___ (finish) it.", ["have finished", "finish"], "Once + present perfect or present simple."],
    ["g", 4, "When I was a student, I ___ (stay) up all night before exams.", ["used to stay", "would stay", "stayed"], "A past habit."],
    ["g", 5, "No sooner ___ (I / get) home than the phone rang.", ["had i got", "had i gotten"], "No sooner + inverted past perfect."],
    ["g", 5, "By 2035, I hope scientists ___ (develop) a vaccine.", ["will have developed"], "Completed by a future time."],
    ["g", 5, "I ___ (not / sleep) well lately: I keep waking up at 4 a.m.", ["have not been sleeping"], "Lately + an ongoing situation."],
    ["g", 5, "It's high time you ___ (start) taking your studies seriously.", ["started"], "It's high time + past simple."],
    ["g", 5, "The project ___ (go) well until the funding was cut.", ["had been going", "was going"], "In progress up to a past event."],
    ["g", 5, "Our guests ___ (arrive) any minute now.", ["will be arriving", "are arriving", "will arrive"], "A future event expected soon."],
    ["g", 5, "She ___ (write) three books and is working on a fourth.", ["has written"], "A number of completed works up to now."],
    ["g", 5, "If only I ___ (listen) to your advice!", ["had listened"], "Regret about the past."],
    ["p", 5, "A career change", [
      "Two years ago Marta ___ (work) as a lawyer in Milan. She ___ (earn) a good salary, but she ___ (feel) unhappy for a long time. One day she ___ (decide) to follow her dream and open a bakery.",
      "Since then, she ___ (learn) an enormous amount about baking, and the bakery ___ (become) one of the most popular in the area. These days she ___ (plan) to open a second shop. “By this time next year,” she says, “we ___ (open) it — and I'm sure I ___ (not / regret) it.”"
    ], [["was working", "worked"], ["was earning", "earned"], ["had been feeling", "had felt"], ["decided"], ["has learned", "has learnt"], ["has become"], ["is planning"], ["will have opened"], ["will not regret"]], [
      "A past situation.", "A past situation.", "Duration before her decision.", "A completed event.", "Since then: up to now.", "A result now.", "A current plan.", "Completed by a future time.", "I'm sure + will."
    ], "Read the article."]
  ]);

  D.extend("challenge-advanced", [
    ["g", 5, "Little ___ (she / know) that her life was about to change forever.", ["did she know"], "Little + inversion with did."],
    ["g", 5, "Scarcely ___ (the meeting / begin) when the fire alarm sounded.", ["had the meeting begun"], "Scarcely + inverted past perfect + when."],
    ["g", 5, "Not until the results were published ___ (we / realise) how close it had been.", ["did we realise", "did we realize"], "Not until + inversion."],
    ["g", 5, "By the time the inquiry reports, the minister ___ (resign).", ["will have resigned"], "Completed before a future event."],
    ["g", 5, "Were I to accept the offer, I ___ (have) to move abroad.", ["would have"], "Inverted conditional: would + base form."],
    ["g", 5, "The museum ___ (undergo) extensive restoration for the past three years.", ["has been undergoing"], "For the past three years: up to now."],
    ["g", 5, "Had we left earlier, we ___ (miss) the traffic.", ["would have missed"], "Inverted third conditional."],
    ["g", 6, "I'd sooner you ___ (not / mention) this to anyone.", ["did not mention"], "I'd sooner + another subject + past simple."],
    ["g", 6, "It's not as if he ___ (not / be) warned.", ["had not been"], "As if + past perfect for an earlier unreal situation."],
    ["g", 6, "Only after the contract had been signed ___ (the flaws / become) apparent.", ["did the flaws become"], "Only after + inversion."],
    ["g", 6, "By the end of the decade, the city ___ (be / transform) beyond recognition.", ["will have been transformed"], "Future perfect passive."],
    ["g", 6, "She looked as though she ___ (not / sleep) for days.", ["had not slept", "had not been sleeping"], "As though + past perfect."],
    ["g", 6, "Hardly a day goes by when I ___ (not / think) of her.", ["do not think"], "A general truth: present simple."],
    ["g", 6, "The negotiations ___ (drag) on for months when a breakthrough was finally reached.", ["had been dragging"], "Duration before a past event."],
    ["g", 6, "Should you ___ (require) further information, please contact us.", ["require"], "Should + subject + base form (formal conditional)."],
    ["g", 6, "Suppose he ___ (refuse): what would we do then?", ["refused", "were to refuse"], "Suppose + past simple for an imaginary situation."],
    ["p", 6, "An unlikely discovery", [
      "In 1940, four teenagers ___ (walk) in the woods near Montignac when their dog ___ (fall) into a hole. Little ___ (they / imagine) that they were about to make one of the most important archaeological discoveries of the century.",
      "The cave, which ___ (remain) hidden for some 17,000 years, ___ (contain) hundreds of paintings of animals. Since then, the original cave ___ (be / close) to the public to protect the paintings, and visitors ___ (now / see) a faithful replica instead. Had the dog not wandered off, the paintings ___ (might / never / be) found."
    ], [["were walking"], ["fell"], ["did they imagine"], ["had remained"], ["contained"], ["has been closed"], ["now see"], ["might never have been"]], [
      "In progress when the dog fell.", "The event.", "Little + inversion.", "Duration before 1940.", "A past state.", "Since then + passive.", "A present situation.", "Third conditional with might."
    ], "Read the article about Lascaux."]
  ]);

  D.extend("mixed-texts", [
    ["p", 3, "My first concert", [
      "I ___ (never / forget) my first concert. It ___ (be) in 2019, when I was fourteen. My dad ___ (buy) the tickets months before, and I ___ (count) the days ever since.",
      "When we ___ (arrive) at the stadium, thousands of people ___ (already / queue). While we ___ (wait), it started to rain, but nobody cared. Since then I ___ (be) to more than twenty concerts, and next month I ___ (see) the same band again — I ___ (buy) the tickets yesterday!"
    ], [["will never forget", "have never forgotten"], ["was"], ["had bought"], ["had been counting"], ["arrived"], ["were already queuing", "were already queueing", "had already been queuing", "had already been queueing"], ["were waiting"], ["have been"], ["am seeing", "am going to see"], ["bought"]], [
      "A promise about the future.", "A date: past simple.", "Earlier than the concert.", "Duration up to the concert.", "A completed event.", "In progress when we arrived.", "In progress: while.", "Since then: up to now.", "An arrangement.", "Yesterday: finished time."
    ], "Read Alice's story."],
    ["p", 5, "The startup", [
      "When Luca and Sara ___ (start) their company in 2018, they ___ (work) from Sara's kitchen. They ___ (save) money for years, and they ___ (spend) every evening planning the business.",
      "Today the company ___ (employ) forty people and it ___ (grow) by 30% a year since 2021. At the moment they ___ (negotiate) with an investor. If the deal ___ (go) ahead, by next year they ___ (open) offices in three countries."
    ], [["started"], ["worked", "were working"], ["had saved", "had been saving"], ["spent", "had spent", "were spending"], ["employs"], ["has grown", "has been growing"], ["are negotiating"], ["goes"], ["will have opened"]], [
      "A date: past simple.", "A past situation.", "Before 2018.", "A past habit at that time.", "A present fact.", "Since + up to now.", "At the moment.", "If + present simple.", "Completed by next year."
    ], "Read the article."]
  ]);
})(window.TenseDojo);
