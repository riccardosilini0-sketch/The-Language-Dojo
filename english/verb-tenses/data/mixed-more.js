/* Verb Tenses — more mixed practice at every level: sentences for the mixed groups and whole texts
   (December 2026). Format reference: data/engine.js. */
(function (D) {
  "use strict";

  D.extend("all-present", [
    ["g", 2, "Shh! The baby ___ (sleep).", ["is sleeping"], "Happening now: present continuous."],
    ["g", 2, "My sister ___ (work) in a hospital.", ["works"], "A permanent job: present simple."],
    ["g", 2, "I ___ (just / make) some tea. Do you want a cup?", ["have just made"], "Just: present perfect."],
    ["g", 2, "We ___ (not / go) to school on Sundays.", ["do not go"], "A routine: present simple negative."],
    ["g", 2, "___ (you / ever / try) Indian food?", ["have you ever tried"], "Experience: present perfect."],
    ["g", 2, "Look! It ___ (snow)!", ["is snowing"], "Look! = now: present continuous."],
    ["g", 3, "I ___ (wait) for the bus for twenty minutes and it still isn't here.", ["have been waiting"], "Duration up to now, unfinished: present perfect continuous."],
    ["g", 3, "He ___ (not / understand) the question. Can you explain it again?", ["does not understand"], "Understand is a state verb: present simple."],
    ["g", 3, "This week I ___ (stay) with my cousins in Florence.", ["am staying"], "A temporary situation: present continuous."],
    ["g", 3, "They ___ (be) married for twenty years.", ["have been"], "A state up to now + for: present perfect simple."],
    ["g", 3, "Why are you so dirty? What ___ (you / do)?", ["have you been doing"], "A present result of a recent activity: present perfect continuous."],
    ["g", 3, "Water ___ (boil) at 100 degrees.", ["boils"], "A scientific fact: present simple."],
    ["g", 4, "I ___ (think) of moving to Spain next year.", ["am thinking"], "Think = consider (an activity): present continuous."],
    ["g", 4, "She ___ (always / borrow) my clothes without asking!", ["is always borrowing"], "Always + present continuous = an annoying habit."],
    ["g", 4, "How many times ___ (I / tell) you to close the door?", ["have I told"], "How many times up to now: present perfect simple."],
    ["g", 4, "The world's population ___ (grow) every year.", ["is growing", "grows"], "A changing situation: present continuous (present simple also possible)."],
    ["g", 4, "I ___ (learn) English for six years, but I still find phrasal verbs hard.", ["have been learning", "have learnt", "have learned"], "Six years up to now: present perfect continuous."],
    ["g", 4, "This soup ___ (taste) delicious. Did you make it?", ["tastes"], "Taste describing a quality: state verb, present simple."],
    ["g", 5, "We ___ (look into) your complaint and will reply within ten days.", ["are looking into"], "A process in progress (formal): present continuous."],
    ["g", 5, "Prices ___ (rise) steadily since the beginning of the year.", ["have been rising", "have risen"], "A trend up to now: present perfect continuous (or simple)."],
    ["g", 5, "Ronaldo ___ (shoot)… and it's a goal! (live commentary)", ["shoots"], "Live commentary: present simple."],
    ["g", 5, "I ___ (see) my lawyer this afternoon about the contract.", ["am seeing", "am going to see"], "See = meet (an arrangement): present continuous."],
    ["g", 5, "Not only ___ (she / speak) five languages, she also writes poetry in two of them.", ["does she speak"], "Not only at the start: inversion with do."]
  ]);

  D.extend("present-past-mixed", [
    ["g", 2, "I ___ (go) to the cinema yesterday.", ["went"], "Yesterday: past simple."],
    ["g", 2, "I usually ___ (go) to the cinema on Fridays.", ["go"], "Usually: present simple."],
    ["g", 2, "I ___ (never / be) to the USA.", ["have never been"], "Experience: present perfect."],
    ["g", 2, "What ___ (you / do) at the moment?", ["are you doing"], "At the moment: present continuous."],
    ["g", 2, "She ___ (watch) TV when I arrived.", ["was watching"], "An action in progress in the past: past continuous."],
    ["g", 2, "___ (you / see) Tom yesterday?", ["did you see"], "Yesterday: past simple question."],
    ["g", 3, "When I got home, my parents ___ (already / have) dinner.", ["had already had"], "An action before another past action: past perfect."],
    ["g", 3, "I ___ (live) here since I was five.", ["have lived", "have been living"], "Since + a point: present perfect."],
    ["g", 3, "While we ___ (walk) home, it started to rain.", ["were walking"], "Background action: past continuous."],
    ["g", 3, "I ___ (use to / play) the piano, but I stopped at fourteen.", ["used to play"], "A past habit that has stopped: used to."],
    ["g", 3, "He ___ (just / pass) his driving test!", ["has just passed"], "Recent news: present perfect with just."],
    ["g", 3, "I ___ (not / know) anyone when I first moved here.", ["did not know"], "A past state at a finished time: past simple."],
    ["g", 4, "By the time the police arrived, the thieves ___ (escape).", ["had escaped"], "Before another past moment: past perfect."],
    ["g", 4, "She was tired because she ___ (work) all night.", ["had been working"], "A long activity before a past moment: past perfect continuous."],
    ["g", 4, "I ___ (read) three books this month, and I'm halfway through the fourth.", ["have read"], "This month, unfinished, counting: present perfect simple."],
    ["g", 4, "We ___ (drive) along the coast when the car suddenly broke down.", ["were driving"], "Interrupted action: past continuous."],
    ["g", 4, "He ___ (not / smoke) since he gave up five years ago.", ["has not smoked"], "Since + event: present perfect negative."],
    ["g", 4, "It's the third time this month she ___ (be) late.", ["has been"], "It's the third time + present perfect."],
    ["g", 5, "Had I known about the strike, I ___ (take) the car.", ["would have taken"], "Inverted third conditional: would have + past participle."],
    ["g", 5, "Hardly ___ (we / sit) down when the fire alarm went off.", ["had we sat"], "Hardly … when: inversion with the past perfect."],
    ["g", 5, "The documents ___ (lose) somewhere between the two offices.", ["were lost", "have been lost"], "Passive: past simple or present perfect depending on the time focus."],
    ["g", 5, "I ___ (mean) to call you all week, but I've been so busy.", ["have been meaning"], "An intention up to now: present perfect continuous."],
    ["g", 5, "It's high time we ___ (leave) – it's nearly midnight.", ["left"], "It's high time + past simple (present meaning)."],
    ["g", 5, "No sooner ___ (she / arrive) than the phone rang.", ["had she arrived"], "No sooner … than: inversion with the past perfect."]
  ]);

  D.extend("all-past", [
    ["g", 3, "I ___ (see) Maria in town this morning.", ["saw"], "A finished time: past simple."],
    ["g", 3, "The sun ___ (shine) and the birds were singing.", ["was shining"], "Background description: past continuous."],
    ["g", 3, "We arrived late: the film ___ (already / start).", ["had already started"], "Before our arrival: past perfect."],
    ["g", 3, "When I was a child, we ___ (use to / spend) every summer by the sea.", ["used to spend"], "A past habit: used to."],
    ["g", 3, "He ___ (fall) while he was skiing.", ["fell"], "A short action that interrupts: past simple."],
    ["g", 3, "I ___ (not / sleep) well because the neighbours were having a party.", ["did not sleep"], "A finished event: past simple negative."],
    ["g", 4, "Her eyes were red: she ___ (cry).", ["had been crying"], "A past result of a longer earlier activity: past perfect continuous."],
    ["g", 4, "They ___ (know) each other for years before they got married.", ["had known"], "A state before a past moment: past perfect simple."],
    ["g", 4, "At midnight we ___ (still / dance).", ["were still dancing"], "In progress at a past moment: past continuous."],
    ["g", 4, "My grandfather ___ (would / tell) us stories every evening.", ["would tell", "used to tell"], "Would for repeated past actions."],
    ["g", 4, "I recognised him because I ___ (meet) him before.", ["had met"], "Before the moment of recognising: past perfect."],
    ["g", 4, "She ___ (drive) for six hours when she finally stopped for a rest.", ["had been driving"], "Duration up to a past moment: past perfect continuous."],
    ["g", 5, "Scarcely ___ (the plane / take off) when the pilot announced a problem.", ["had the plane taken off"], "Scarcely … when: inversion with the past perfect."],
    ["g", 5, "He was arrested at the airport. He ___ (plan) to leave the country.", ["had been planning", "was planning"], "An intention up to that moment: past perfect continuous."],
    ["g", 5, "We ___ (be) about to leave when the phone rang.", ["were"], "Be about to in the past: was / were about to."],
    ["g", 5, "I ___ (hope) to see you at the party, but you weren't there.", ["had hoped", "was hoping"], "An unfulfilled past hope: had hoped / was hoping."],
    ["g", 5, "The castle ___ (build) in the twelfth century and has been restored twice since.", ["was built"], "A finished historical event: past simple passive."],
    ["g", 5, "Little ___ (she / know) that her life was about to change for ever.", ["did she know"], "Little at the start: inversion with did."]
  ]);

  D.extend("all-future", [
    ["g", 3, "Look at those clouds! It ___ (rain).", ["is going to rain"], "A prediction based on present evidence: going to."],
    ["g", 3, "I'm meeting Sara tomorrow. – Oh, I ___ (come) with you!", ["will come"], "A decision made now: will."],
    ["g", 3, "The train ___ (leave) at 7.15 tomorrow morning.", ["leaves", "is leaving"], "A timetable: present simple."],
    ["g", 3, "We ___ (have) a party on Saturday. Can you come?", ["are having", "are going to have"], "A fixed arrangement: present continuous."],
    ["g", 3, "I think Italy ___ (win) the match.", ["will win", "are going to win", "is going to win"], "An opinion about the future: will."],
    ["g", 3, "What ___ (you / study) at university? Have you decided?", ["are you going to study", "are you studying", "will you study"], "A plan or intention: going to."],
    ["g", 4, "This time tomorrow I ___ (lie) on a beach in Greece.", ["will be lying"], "In progress at a future moment: future continuous."],
    ["g", 4, "By June I ___ (finish) all my exams.", ["will have finished"], "Completed before a future moment: future perfect."],
    ["g", 4, "Don't call at eight – we ___ (have) dinner.", ["will be having"], "In progress at a future time: future continuous."],
    ["g", 4, "I'll phone you as soon as I ___ (arrive).", ["arrive"], "After as soon as: present simple with future meaning."],
    ["g", 4, "___ (you / use) the car tonight? I need to borrow it.", ["will you be using", "are you using", "are you going to use"], "Polite question about plans: future continuous."],
    ["g", 4, "By the end of this year, she ___ (work) here for ten years.", ["will have been working", "will have worked"], "Duration up to a future point: future perfect continuous."],
    ["g", 5, "The Prime Minister ___ (visit) Japan next week.", ["is to visit", "is visiting", "will visit", "will be visiting"], "Formal arrangement: be to (also present continuous)."],
    ["g", 5, "Hurry up! The concert ___ (start).", ["is about to start", "is starting", "is going to start", "is just about to start"], "Be about to = very soon."],
    ["g", 5, "By the time you read this, I ___ (leave) the country.", ["will have left"], "Completed before a future moment: future perfect."],
    ["g", 5, "Once you ___ (sign) the contract, you can't change your mind.", ["have signed", "sign"], "After once: present perfect for a completed action in the future."],
    ["g", 5, "She's bound ___ (pass) – she's worked so hard.", ["to pass"], "Be bound to + infinitive = certainly will."],
    ["g", 5, "In fifty years' time, people ___ (probably / live) on Mars.", ["will probably be living", "will probably live", "are probably going to live"], "A prediction about a situation in progress: future continuous."]
  ]);

  D.extend("mixed-texts", [
    ["p", 1, "My weekend", [
      "On Saturdays I usually ___ (get up) late. Last Saturday, though, I ___ (wake up) at seven because my dog ___ (bark).",
      "Today is Sunday. Right now I ___ (sit) in the garden and my brother ___ (play) football. Tomorrow we ___ (go) back to school."
    ], [["get up"], ["woke up"], ["was barking"], ["am sitting"], ["is playing"], ["are going", "will go", "are going to go"]], [
      "A routine: present simple.", "Last Saturday: past simple.", "Background action: past continuous.", "Right now: present continuous.", "Now: present continuous.", "Tomorrow: a plan."
    ], "Read the text first. Present, past or future?"],
    ["p", 2, "The new neighbours", [
      "A new family ___ (move) into the house next door last month. They ___ (come) from Brazil and they ___ (have) two children.",
      "I ___ (already / make) friends with Lucas, their son. Yesterday we ___ (play) video games for three hours! Next week his family ___ (have) a barbecue and they ___ (invite) everyone in the street."
    ], [["moved"], ["come"], ["have"], ["have already made"], ["played"], ["are having", "are going to have"], ["have invited", "are inviting", "are going to invite", "invited"]], [
      "Last month: past simple.", "Where they are from: present simple.", "A state: present simple.", "Already: present perfect.", "Yesterday: past simple.", "An arrangement: present continuous.", "A result now: present perfect."
    ], "Read the text first. Which tense fits each gap?"],
    ["p", 3, "The lost wallet", [
      "Last Tuesday I ___ (walk) to work when I ___ (notice) a wallet on the pavement. Someone ___ (drop) it just a few minutes before.",
      "Inside there was €300 and an ID card. I ___ (take) it to the police station. Since then I ___ (receive) a lovely letter from the owner, a student who ___ (study) in my town this year.",
      "She ___ (invite) me to her graduation next month, and I ___ (definitely / go)."
    ], [["was walking"], ["noticed"], ["had dropped"], ["took"], ["have received"], ["is studying"], ["has invited", "invited"], ["will definitely go", "am definitely going"]], [
      "Background: past continuous.", "Interrupting action: past simple.", "Earlier: past perfect.", "A finished action: past simple.", "Since then: present perfect.", "Temporary: present continuous.", "A result now: present perfect.", "A decision about the future: will."
    ], "Read the text first. Which tense fits each gap?"],
    ["p", 4, "From hobby to business", [
      "When Giulia ___ (start) baking bread in her kitchen in 2020, she never imagined it would become her job. She ___ (lose) her job in a travel agency a few months earlier and ___ (look) for something to do.",
      "Today she ___ (run) a bakery with six employees, and she ___ (just / open) a second shop. ‘I ___ (work) seven days a week for years,’ she says, ‘but I've never been happier.’",
      "Next year she ___ (launch) an online course, and by 2028 she hopes she ___ (open) a third bakery."
    ], [["started"], ["had lost"], ["was looking"], ["runs"], ["has just opened"], ["have been working"], ["is launching", "is going to launch", "will launch"], ["will have opened"]], [
      "In 2020: past simple.", "Before 2020: past perfect.", "In progress at that time: past continuous.", "A permanent situation now: present simple.", "Just: present perfect.", "Duration up to now: present perfect continuous.", "A plan: going to / present continuous.", "Completed before 2028: future perfect."
    ], "Read the article first. Which tense fits each gap?"],
    ["p", 5, "An unexpected discovery", [
      "Archaeologists ___ (dig) on the site for nearly three years when, last spring, one of them ___ (uncover) a small bronze box. Nobody ___ (expect) to find anything so well preserved.",
      "Since then the box ___ (study) by experts all over Europe. Tests ___ (show) that it is over 2,000 years old, and researchers ___ (now / try) to decipher the inscription on its lid.",
      "If they succeed, it ___ (change) what we know about the region. By the time the museum opens next year, the team ___ (hopefully / publish) their results."
    ], [["had been digging"], ["uncovered"], ["had expected"], ["has been studied"], ["have shown", "showed"], ["are now trying"], ["will change", "could change", "may change", "might change"], ["will hopefully have published"]], [
      "Duration up to a past moment: past perfect continuous.", "Last spring: past simple.", "Before the discovery: past perfect.", "Since then, passive: present perfect.", "A result now: present perfect.", "In progress now: present continuous.", "First conditional: will / could.", "Before a future moment: future perfect."
    ], "Read the article first. Which tense fits each gap?"]
  ]);
})(TenseDojo);
