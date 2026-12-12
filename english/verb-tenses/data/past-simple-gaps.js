/* Verb Tenses — more gap-fill practice on the past simple.
   Format reference: data/engine.js. Belts = difficulty (1 White … 4 Green). */
(function (D) {
  "use strict";

  D.extend("past-simple", [
    /* White (A1): affirmative, regular and common irregular verbs */
    ["g", 1, "I ___ (watch) a film last night.", ["watched"], "A finished action (last night): regular verb + -ed."],
    ["g", 1, "She ___ (visit) her grandparents on Saturday.", ["visited"], "Regular verb + -ed: visited."],
    ["g", 1, "We ___ (have) pizza for dinner yesterday.", ["had"], "Have is irregular: have → had."],
    ["g", 1, "My brother ___ (buy) a new phone last week.", ["bought"], "Buy is irregular: buy → bought."],
    ["g", 1, "They ___ (be) very happy at the party.", ["were"], "Past of be with they: were."],
    ["g", 1, "I ___ (see) Anna at the station this morning.", ["saw"], "See is irregular: see → saw. This morning is finished."],
    ["g", 1, "The film ___ (start) at eight o'clock.", ["started"], "A finished past event: regular verb + -ed."],
    ["g", 1, "He ___ (study) English and French at school.", ["studied"], "Consonant + y → -ied: study → studied."],
    ["g", 1, "We ___ (stop) at a café on the way.", ["stopped"], "One vowel + one consonant: double the consonant, stop → stopped."],
    ["g", 1, "My parents ___ (live) in Rome in 2010.", ["lived"], "Verb ending in -e: add -d, live → lived."],
    ["g", 1, "I ___ (write) a long email to my friend.", ["wrote"], "Write is irregular: write → wrote."],
    ["g", 1, "She ___ (come) home very late last night.", ["came"], "Come is irregular: come → came."],
    ["g", 1, "The children ___ (eat) all the cake!", ["ate"], "Eat is irregular: eat → ate."],
    ["g", 1, "I ___ (get) up at seven yesterday.", ["got"], "Get is irregular: get → got."],

    /* Yellow (A2): negatives, questions, spelling */
    ["g", 2, "I ___ (not / go) to school yesterday because I was ill.", ["did not go"], "Negative: did not (didn't) + base form."],
    ["g", 2, "___ (you / enjoy) the concert last night?", ["did you enjoy"], "Question: Did + subject + base form."],
    ["g", 2, "She ___ (not / like) the food at the hotel.", ["did not like"], "Negative: didn't + base form (not ~~didn't liked~~)."],
    ["g", 2, "Where ___ (you / go) on holiday last summer?", ["did you go"], "Wh- question: where + did + subject + base form."],
    ["g", 2, "We ___ (not / have) time to visit the museum.", ["did not have"], "Negative of have: didn't have."],
    ["g", 2, "What ___ (he / say) when you told him the news?", ["did he say"], "What + did + subject + base form."],
    ["g", 2, "The weather ___ (not / be) very good last week.", ["was not"], "Be does not use did: was not (wasn't)."],
    ["g", 2, "___ (they / be) at home when you called?", ["were they"], "Questions with be: were + subject."],
    ["g", 2, "I ___ (lose) my keys again this morning.", ["lost", "have lost"], "Lose is irregular: lose → lost."],
    ["g", 2, "Tom ___ (try) to call you three times.", ["tried", "has tried"], "Consonant + y → -ied: try → tried."],
    ["g", 2, "She ___ (plan) the whole trip herself.", ["planned"], "Short verb ending in one vowel + one consonant: plan → planned."],
    ["g", 2, "How much ___ (your new bike / cost)?", ["did your new bike cost"], "How much + did + subject + base form."],
    ["g", 2, "We ___ (meet) our new neighbours two days ago.", ["met"], "Ago goes with the past simple. Meet → met."],
    ["g", 2, "I ___ (not / understand) the question, so I asked again.", ["did not understand"], "Negative: didn't + base form."],

    /* Orange (B1): more irregular verbs, subject questions, past habits */
    ["g", 3, "When I was young, we ___ (spend) every summer at the seaside.", ["spent", "used to spend"], "A past habit: past simple (or used to). Spend → spent."],
    ["g", 3, "She ___ (teach) maths for thirty years before she retired.", ["taught"], "A finished period of her life: past simple. Teach → taught."],
    ["g", 3, "The thief ___ (run) away when he saw the police.", ["ran"], "Run is irregular: run → ran."],
    ["g", 3, "I ___ (fall) asleep during the film.", ["fell"], "Fall is irregular: fall → fell."],
    ["g", 3, "We ___ (leave) the party early because we were tired.", ["left"], "Leave is irregular: leave → left."],
    ["g", 3, "Shakespeare ___ (write) Romeo and Juliet in the 1590s.", ["wrote"], "A historical fact about a dead writer: past simple."],
    ["g", 3, "The Romans ___ (build) roads all over Europe.", ["built"], "A historical fact: build → built."],
    ["g", 3, "He ___ (forget) his passport and missed the flight.", ["forgot"], "A sequence of finished actions: forget → forgot."],
    ["g", 3, "I ___ (feel) much better after a good night's sleep.", ["felt"], "Feel is irregular: feel → felt."],
    ["g", 3, "Who ___ (break) the window?", ["broke"], "Question about the subject (who did it): no did. Break → broke."],
    ["g", 3, "What ___ (happen) at the end of the film?", ["happened"], "Question about the subject: no did. What happened?"],
    ["g", 3, "My grandmother ___ (grow) up in a small village in Sicily.", ["grew"], "Grow is irregular: grow → grew."],

    /* Green (B2): past simple with present or unreal meaning, less common verbs */
    ["g", 4, "I wish I ___ (know) the answer.", ["knew"], "Wish + past simple for a present situation we would like to be different."],
    ["g", 4, "If only we ___ (have) more time!", ["had"], "If only + past simple: a wish about the present."],
    ["g", 4, "Who ___ (tell) you about the party?", ["told"], "Subject question: no did. Tell → told."],
    ["g", 4, "How long ago ___ (you / move) to Milan?", ["did you move"], "How long ago asks about a point in the past: past simple question."],
    ["g", 4, "The meeting ___ (not / last) as long as we expected.", ["did not last"], "Negative past simple: didn't last."],
    ["g", 4, "The company ___ (lay) off two hundred workers last year.", ["laid"], "Lay (put down, make redundant) → laid."],
    ["g", 4, "He ___ (lie) on the beach all afternoon.", ["lay"], "Lie (be horizontal) → lay. Do not confuse it with lay → laid."],
    ["g", 4, "The ship ___ (sink) in less than an hour.", ["sank"], "Sink → sank → sunk."],
    ["g", 4, "Suppose you ___ (win) the lottery: what would you do?", ["won"], "Suppose + past simple for an imaginary situation."],
    ["g", 4, "I'd rather you ___ (tell) me the truth.", ["told"], "I'd rather + another subject + past simple (present meaning)."],

    /* texts */
    ["p", 1, "A weekend in London", [
      "Last weekend my family and I ___ (go) to London by train. We ___ (arrive) on Saturday morning and ___ (visit) the Tower of London. In the afternoon we ___ (walk) along the river and ___ (take) a lot of photos.",
      "In the evening we ___ (have) dinner in a small Italian restaurant. The food ___ (be) delicious! On Sunday it ___ (rain), so we ___ (stay) in a museum all day. We ___ (come) home tired but happy."
    ], [["went"], ["arrived"], ["visited"], ["walked"], ["took"], ["had"], ["was"], ["rained"], ["stayed"], ["came"]], [
      "Go → went.", "Regular verb ending in -e: arrived.", "Regular: visited.", "Regular: walked.", "Take → took.",
      "Have → had.", "Be with the food (it): was.", "Regular: rained.", "Regular: stayed (vowel + y: no change).", "Come → came."
    ], "Read Lucy's message about her weekend."],
    ["p", 2, "The lost dog", [
      "Yesterday something strange ___ (happen) in our street. At about seven o'clock a little dog ___ (appear) outside our house. It ___ (not / have) a collar and it ___ (look) very hungry.",
      "My sister ___ (give) it some water and I ___ (find) some bread in the kitchen. Then we ___ (put) a message on the neighbourhood website: “___ (anyone / lose) a small brown dog?”",
      "An hour later a woman ___ (ring) our doorbell. She ___ (be) so happy to see her dog that she ___ (cry)!"
    ], [["happened"], ["appeared"], ["did not have"], ["looked"], ["gave"], ["found"], ["put"], ["did anyone lose"], ["rang"], ["was"], ["cried"]], [
      "Regular: happened.", "Regular: appeared.", "Negative: didn't have.", "Regular: looked.", "Give → gave.", "Find → found.",
      "Put → put (same form).", "Question: Did + subject + base form.", "Ring → rang.", "Be with she: was.", "Consonant + y → -ied: cried."
    ], "Read the story."]
  ]);
})(window.TenseDojo);
