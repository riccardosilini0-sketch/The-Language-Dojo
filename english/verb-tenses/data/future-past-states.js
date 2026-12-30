/* Verb Tenses — the future seen from the past, other future forms (be about to, be due to, be bound to…)
   and state verbs (December 2026). Format reference: data/engine.js. */
(function (D) {
  "use strict";
  Object.assign(D.FLOOR, { "future-in-past": 3, "future-other": 3, "state-verbs": 2 });
  Object.assign(D.CEIL, { "future-in-past": 5, "future-other": 6, "state-verbs": 5 });

/* ============================ FUTURE IN THE PAST ============================ */
D.add({ id: "future-in-past", area: "tenses", group: "future", title: "Future in the Past", short: "Was going to, would, was about to: the future seen from the past",
  intro: "When we tell a story or report what someone thought, we often talk about something that was still in the future at that moment. Each future form has a past form: will → would, am going to → was going to, am about to → was about to, am leaving (arrangement) → was leaving.",
  form: "would + base form · was / were going to + base form · was / were about to + base form · was / were + -ing (arrangement) · was / were to + base form (formal: destiny)",
  pattern: { key: {"x": "subject", "k": "auxiliary", "w": "main verb", "l": "not / time word"},
    rows: [
      ["a prediction or decision, seen from the past", "{x:subject} {k:would} {w:base form}", "I knew {x:you} {k:would} {w:like} this film."],
      ["a plan in the past, often not carried out", "{x:subject} {k:was · were going to} {w:base form}", "{x:I} {k:was going to} {w:call} you, but I forgot."],
      ["something that was just going to happen", "{x:subject} {k:was · were about to} {w:base form}", "{x:We} {k:were about to} {w:leave} when the phone rang."],
      ["a past arrangement", "{x:subject} {k:was · were} {w:verb-ing}", "{x:She} {k:was} {w:meeting} her friends at eight."],
      ["destiny, in narratives (formal)", "{x:subject} {k:was · were to} {w:base form}", "It was a decision {x:he} {k:was to} {w:regret} all his life."]] },
  uses: [
    ["A prediction or a decision, seen from the past", "I knew you would like this film."],
    ["A plan or intention in the past (often one that didn't happen)", "I was going to call you, but I forgot."],
    ["Something that was just going to happen", "We were about to leave when the phone rang."],
    ["A past arrangement", "She was meeting her friends at eight, so she was in a hurry."],
    ["Destiny, in narratives (formal)", "It was a decision he was to regret for the rest of his life."]
  ],
  q: [
    ["g", 3, "I ___ (call) you last night, but I fell asleep.", ["was going to call"], "A plan in the past that didn't happen: was going to."],
    ["g", 3, "I knew you ___ (love) this place.", ["would love"], "A prediction seen from the past: will → would."],
    ["g", 3, "We ___ (leave) when it started to rain, so we stayed a bit longer.", ["were about to leave"], "Something that was just going to happen: was / were about to."],
    ["g", 3, "She said she ___ (help) me with the move.", ["would help"], "A promise reported from the past: would."],
    ["g", 3, "They ___ (get) married in June, but they postponed the wedding.", ["were going to get"], "A past plan that changed: were going to."],
    ["g", 3, "I didn't think the test ___ (be) so difficult.", ["would be"], "A past prediction: would."],
    ["g", 3, "He ___ (buy) a new car, but then he lost his job.", ["was going to buy"], "Intention in the past: was going to."],
    ["g", 3, "The film ___ (start), so we turned off our phones.", ["was about to start"], "Very near future, seen from the past: was about to."],
    ["g", 3, "I was sure that you ___ (not / forget) my birthday.", ["would not forget"], "A past belief about the future: wouldn't."],
    ["g", 3, "We hurried because the train ___ (depart) at 6.15.", ["was departing", "departed", "was due to depart"], "A scheduled future seen from the past."],
    ["m", 3, "I ___ tell you, but I didn't want to spoil the surprise.", ["was going to", "will", "am going to", "would have"], "An intention in the past that didn't happen: was going to."],
    ["m", 3, "She promised she ___ be late again.", ["wouldn't", "won't", "isn't going", "didn't"], "Reported promise: will not → wouldn't."],
    ["m", 3, "I ___ to go out when Marco arrived.", ["was about", "would", "am about", "was going"], "Was about to = on the point of doing it."],
    ["m", 4, "At the time, nobody imagined that the small shop ___ become a global brand.", ["would", "will", "is going to", "was about to"], "A future fact seen from the past: would."],
    ["m", 4, "We ___ have dinner at eight, but the guests arrived late.", ["were going to", "would", "are going to", "were about"], "A past plan that changed: were going to."],
    ["m", 5, "It was the start of a friendship that ___ last for fifty years.", ["was to", "will", "was going", "is to"], "Destiny in narratives: was to + base form."],
    ["m", 5, "Little did they know that they ___ never see each other again.", ["were to", "are to", "will", "would have"], "Destiny: were to (would is also possible)."],
    ["i", 3, "Stavo per chiamarti.", "I ___ you.", ["was about to call", "was going to call"], "Stavo per = was about to."],
    ["i", 3, "Sapevo che avresti vinto.", "I knew you ___.", ["would win"], "Italian condizionale passato = English would + base form (future seen from the past)."],
    ["i", 4, "Avevamo intenzione di partire presto, ma il treno è stato cancellato.", "We ___ early, but the train was cancelled.", ["were going to leave"], "A past plan: were going to."],
    ["j", 3, "I knew he will be late.", false, ["I knew he would be late."], "After a past verb, will becomes would."],
    ["j", 3, "We were going to go to the beach, but it rained.", true, [], "Correct: a plan that didn't happen."],
    ["j", 4, "I thought you would have liked the present.", false, ["I thought you would like the present."], "A simple prediction seen from the past: would + base form."],
    ["j", 4, "She was about leaving when I called.", false, ["She was about to leave when I called."], "be about + to + base form."]
  ] });

/* ============================ OTHER FUTURE FORMS ============================ */
D.add({ id: "future-other", area: "tenses", group: "future", title: "Be about to, Be due to, Be bound to", short: "Other ways to talk about the future: very near, scheduled, certain, likely",
  intro: "Besides will, going to and the present tenses, English has a set of expressions with be for the future. Each one adds a precise meaning: the action is very near, it is scheduled, it is certain, it is probable, or it is an official plan.",
  form: "be about to + base form · be due to + base form · be bound to / be sure to + base form · be (un)likely to + base form · be on the point of + -ing · be to + base form (formal)",
  pattern: { key: {"x": "subject", "k": "auxiliary", "w": "main verb", "l": "not / time word"},
    rows: [
      ["very near future", "{x:subject} {k:be about to} {w:base form}", "Hurry up! {x:The bus} {k:is about to} {w:leave}."],
      ["scheduled", "{x:subject} {k:be due to} {w:base form}", "{x:The plane} {k:is due to} {w:land} at 10.40."],
      ["certain", "{x:subject} {k:be bound to} {w:base form}", "{x:He}{k:'s bound to} {w:call} you back."],
      ["probable or improbable", "{x:subject} {k:be likely to · be unlikely to} {w:base form}", "{x:They}{k:'re unlikely to} {w:win}."],
      ["very near, more emphatic", "{x:subject} {k:be on the point of} {w:-ing}", "{x:She} {k:was on the point of} {w:giving} up."],
      ["official plans, instructions (formal)", "{x:subject} {k:be to} {w:base form}", "{x:The President} {k:is to} {w:visit} Rome next week."]] },
  uses: [
    ["Very near future", "Hurry up! The bus is about to leave."],
    ["Scheduled, expected at a certain time", "The plane is due to land at 10.40."],
    ["Certain (the speaker is sure)", "Don't worry, he's bound to call you back."],
    ["Probable or improbable", "It's likely to rain this afternoon. · They're unlikely to win."],
    ["On the point of (very near, more emphatic)", "She was on the point of giving up when she found the answer."],
    ["Official plans and instructions (formal)", "The President is to visit Rome next week. · You are to stay in your rooms."]
  ],
  q: [
    ["g", 3, "Quick, sit down! The film ___ (about / start).", ["is about to start"], "Very near future: be about to."],
    ["g", 3, "The train ___ (due / arrive) at 9.15, but it's late.", ["is due to arrive", "was due to arrive"], "Scheduled time: be due to."],
    ["g", 3, "Take an umbrella: it ___ (likely / rain) later.", ["is likely to rain"], "Probable: be likely to."],
    ["g", 3, "Don't touch that! It ___ (about / fall).", ["is about to fall"], "Very near future: be about to."],
    ["g", 3, "She's so talented: she ___ (bound / become) famous one day.", ["is bound to become"], "The speaker is sure: be bound to."],
    ["g", 3, "The new library ___ (due / open) next spring.", ["is due to open"], "Expected at a set time: be due to."],
    ["g", 3, "They play really badly: they ___ (unlikely / win) the match.", ["are unlikely to win"], "Improbable: be unlikely to."],
    ["g", 3, "I ___ (about / go) to bed when you called.", ["was about to go"], "Past: was about to."],
    ["g", 4, "He was on the point of ___ (resign) when they offered him a promotion.", ["resigning"], "be on the point of + -ing."],
    ["g", 4, "The Prime Minister ___ (to / meet) the leaders of the unions tomorrow.", ["is to meet"], "Official plan, formal (news): be to."],
    ["m", 3, "Turn the oven off! The cake ___ burn.", ["is about to", "is due to", "is to", "is likely"], "Very near future: about to."],
    ["m", 3, "The concert is ___ to finish at eleven.", ["due", "about", "bound", "point"], "Scheduled time: due to."],
    ["m", 3, "Ask Sara. She's ___ to know the answer: she knows everything.", ["bound", "due", "about", "on the point"], "Certainty: bound to."],
    ["m", 4, "Prices are ___ to rise again next year, experts say.", ["likely", "about", "due", "on the point"], "Probability: likely to."],
    ["m", 4, "All students ___ to report to the main hall at nine.", ["are", "will", "are due", "are bound"], "Formal instruction: be to."],
    ["m", 4, "I was on the point ___ the house when the phone rang.", ["of leaving", "to leave", "leaving", "of leave"], "on the point of + -ing."],
    ["m", 5, "If we ___ to finish on time, we need more people.", ["are", "will", "would", "are about"], "Formal condition: if + be to (= if we want to)."],
    ["m", 5, "With so little rain, there's bound ___ problems with water this summer.", ["to be", "being", "be", "to have"], "There + be bound to be."],
    ["t", 4, "Rewrite the sentence with the word in brackets.", "The plane will land in a few minutes. (ABOUT)", "The plane ___ land.", ["is about to"], "Very near future: is about to."],
    ["t", 4, "Rewrite the sentence with the word in brackets.", "I'm sure he'll be late. (BOUND)", "He ___ late.", ["is bound to be", "'s bound to be"], "Certainty: is bound to be."],
    ["t", 4, "Rewrite the sentence with the word in brackets.", "It probably won't snow tomorrow. (UNLIKELY)", "It ___ tomorrow.", ["is unlikely to snow", "'s unlikely to snow"], "Improbable: is unlikely to."],
    ["t", 4, "Rewrite the sentence with the word in brackets.", "The meeting should start at three, according to the programme. (DUE)", "The meeting ___ at three.", ["is due to start"], "Scheduled: is due to."],
    ["j", 4, "The match is about starting.", false, ["The match is about to start."], "be about + to + base form."],
    ["j", 4, "She's bound to pass: she's studied very hard.", true, [], "Correct: the speaker is sure."],
    ["j", 4, "The flight is due to arriving at six.", false, ["The flight is due to arrive at six."], "due to + base form."]
  ] });

/* ============================ STATE VERBS ============================ */
D.add({ id: "state-verbs", area: "contrasts", group: "present", title: "State Verbs and Action Verbs", short: "I know, I think / I'm thinking: when the continuous is not used",
  intro: "Some verbs describe states (feelings, thoughts, possession, the senses), not actions. State verbs are normally not used in the continuous tenses, even when the state is true now. Some verbs have two meanings: a state meaning (simple) and an action meaning (continuous).",
  form: "Feelings: like, love, hate, want, prefer, need · Thoughts: know, believe, understand, think (= opinion), remember, mean · Possession: have (= own), own, belong · Senses and appearance: see, hear, smell, taste, seem, look (= seem) · Others: cost, weigh, contain, depend",
  pattern: { key: {"k": "state meaning (simple)", "w": "action meaning (continuous)", "x": "subject"},
    rows: [
      ["states: simple, even now", "{x:subject} {k:simple form}", "{x:This bag} {k:belongs} to Anna."],
      ["think: opinion or mental activity", "{x:subject} {k:think} · {x:subject} {w:am thinking}", "{x:I} {k:think} it's a good idea. · {x:I}{w:'m thinking} about my holidays."],
      ["have: possession or experience", "{x:subject} {k:has} · {x:subject} {w:is having}", "{x:She} {k:has} two cats. · {x:She}{w:'s having} lunch."],
      ["see: perceive or meet", "{x:subject} {k:see} · {x:subject} {w:am seeing}", "{x:I} {k:see} what you mean. · {x:I}{w:'m seeing} the dentist tomorrow."],
      ["taste, smell, weigh: quality or action", "{x:subject} {k:tastes} · {x:subject} {w:is tasting}", "{x:The soup} {k:tastes} great. · {x:He}{w:'s tasting} the soup."],
      ["be: state or temporary behaviour", "{x:subject} {k:is} · {x:subject} {w:is being}", "{x:He}{k:'s} rude. · {x:He}{w:'s being} rude."],
      ["perfect tenses", "{x:subject} {k:have + past participle}, not have been + -ing", "{x:I}{k:'ve known} her for years."]] },
  uses: [
    ["States: simple, even now", "I know the answer. · This bag belongs to Anna."],
    ["think: opinion (simple) or mental activity (continuous)", "I think it's a good idea. · I'm thinking about my holidays."],
    ["have: possession (simple) or action / experience (continuous)", "She has two cats. · She's having lunch."],
    ["see: perceive (simple) or meet, date (continuous)", "I see what you mean. · I'm seeing the dentist tomorrow."],
    ["taste, smell, weigh: quality (simple) or action (continuous)", "The soup tastes great. · He's tasting the soup."],
    ["be: state (simple) or temporary behaviour (continuous)", "He's rude. (always) · He's being rude. (now, unusually)"],
    ["Perfect tenses: state verbs take the simple form", "I've known her for years. (not have been knowing)"]
  ],
  q: [
    ["g", 2, "I ___ (not / understand) this question. Can you help me?", ["do not understand"], "understand is a state verb: present simple."],
    ["g", 2, "This book ___ (belong) to my sister.", ["belongs"], "Possession: belong is not used in the continuous."],
    ["g", 2, "What ___ (you / think) of my new haircut?", ["do you think"], "think = opinion: present simple."],
    ["g", 2, "Be quiet! I ___ (think).", ["am thinking"], "think = mental activity in progress: present continuous."],
    ["g", 2, "We ___ (have) dinner at the moment. Can I call you back?", ["are having"], "have = eat: an action, so the continuous is possible."],
    ["g", 2, "My brother ___ (have) a motorbike.", ["has"], "have = possess: present simple."],
    ["g", 2, "This soup ___ (taste) delicious!", ["tastes"], "taste describing a quality: present simple."],
    ["g", 2, "I ___ (want) a new phone for my birthday.", ["want"], "want is a state verb."],
    ["g", 2, "How much ___ (this jacket / cost)?", ["does this jacket cost"], "cost is a state verb: present simple."],
    ["g", 2, "I ___ (know) Marco since primary school.", ["have known"], "State verb + since: present perfect simple, not continuous."],
    ["m", 3, "I ___ my grandparents this weekend.", ["am seeing", "see", "am see", "have seen"], "see = meet: an arrangement, present continuous."],
    ["m", 3, "Why ___ so silly today? It isn't like you.", ["are you being", "are you", "do you be", "have you been"], "be for temporary behaviour: are you being."],
    ["m", 3, "Sorry, I ___ what you mean.", ["don't see", "am not seeing", "haven't been seeing", "not see"], "see = understand: present simple."],
    ["m", 3, "The chef ___ the sauce to check the salt.", ["is tasting", "tastes", "taste", "is taste"], "taste as an action: present continuous."],
    ["m", 3, "It ___ that the shop is closed.", ["seems", "is seeming", "seem", "has been seeming"], "seem is a state verb."],
    ["m", 3, "You ___ tired. Did you sleep badly?", ["look", "are looking", "looks", "have been looking"], "look = seem: usually simple (you look tired). ‘You're looking tired’ is also heard in informal speech."],
    ["m", 4, "I ___ about changing my job for months.", ["have been thinking", "have thought", "think", "am thinking"], "think = consider (activity): present perfect continuous with for."],
    ["m", 4, "She ___ this house for twenty years.", ["has owned", "has been owning", "owns", "is owning"], "own is a state verb: present perfect simple."],
    ["m", 4, "The bag ___ ten kilos, so I had to pay extra.", ["weighed", "was weighing", "weighs", "had been weighing"], "weigh = have a weight: simple."],
    ["m", 4, "Everything ___ on the weather.", ["depends", "is depending", "depend", "has depending"], "depend is a state verb."],
    ["j", 2, "I'm knowing the answer.", false, ["I know the answer."], "know is a state verb: present simple."],
    ["j", 2, "Are you liking the film?", false, ["Do you like the film?"], "like is a state verb (‘Are you enjoying the film?’ is fine)."],
    ["j", 3, "We're having a great time on holiday.", true, [], "Correct: have a good time is an experience, so the continuous is fine."],
    ["j", 3, "I've been knowing her since 2015.", false, ["I've known her since 2015.", "I have known her since 2015."], "State verbs take the perfect simple."],
    ["j", 3, "This room is smelling of paint.", false, ["This room smells of paint."], "smell describing a quality: simple."],
    ["j", 3, "He's being very kind today.", true, [], "Correct: be + -ing for temporary behaviour."]
  ] });
})(window.TenseDojo);
