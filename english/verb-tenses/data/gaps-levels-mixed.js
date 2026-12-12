/* Verb Tenses — fill in the gaps for the mixed (summative) topics, one battery for every level (December 2026).
   Format reference: data/engine.js. Contractions typed by students are accepted automatically. */
(function (D) {
  "use strict";

  D.extend("all-present", [
    ["g", 2, "My brother ___ (play) the guitar in a band.", ["plays"], "A permanent situation: present simple."],
    ["g", 2, "Shh! I ___ (talk) on the phone.", ["am talking"], "Happening now: present continuous."],
    ["g", 2, "We ___ (know) each other since primary school.", ["have known"], "Since + state verb: present perfect simple."],
    ["g", 2, "___ (you / finish) your homework yet?", ["have you finished"], "Yet in questions: present perfect."],
    ["g", 2, "She ___ (not / like) horror films.", ["does not like"], "Like is a state verb: present simple."],
    ["g", 2, "Look! It ___ (snow)!", ["is snowing"], "Happening now: present continuous."],
    ["g", 2, "I ___ (never / be) to Spain.", ["have never been"], "Experience up to now: present perfect."],
    ["g", 2, "What time ___ (you / usually / get) up?", ["do you usually get"], "A routine: present simple."],
    ["g", 4, "I ___ (wait) here for forty minutes and the doctor still hasn't called me.", ["have been waiting"], "Duration of an unfinished activity: present perfect continuous."],
    ["g", 5, "The more I ___ (read) about the case, the less I understand it.", ["read"], "A general truth about now: present simple."],
    ["g", 5, "Lately, I ___ (find) it hard to concentrate.", ["have been finding", "have found"], "Lately + a recent, ongoing situation."],
    ["g", 5, "Hardly anyone ___ (realise) how much water a single burger requires.", ["realises", "realizes"], "A general fact: present simple."],
    ["g", 5, "We ___ (look) into the matter and will get back to you shortly.", ["are looking", "have looked"], "An activity in progress around now: present continuous."],
    ["g", 5, "This is the third complaint we ___ (receive) this week.", ["have received"], "It's the third … + present perfect."],
    ["g", 5, "She ___ (constantly / question) my decisions, which I find exhausting.", ["is constantly questioning"], "Constantly + present continuous: an irritating habit."],
    ["g", 5, "I ___ (mean) to ask you – how did the interview go?", ["have been meaning"], "Have been meaning to: an intention for some time."],
    ["g", 5, "The figures ___ (suggest) that the policy is working.", ["suggest"], "Suggest = indicate (a state): present simple."]
  ]);

  D.extend("all-past", [
    ["g", 5, "Only when the results came out ___ (she / realise) how close she had come.", ["did she realise", "did she realize"], "Only when … + inversion with did."],
    ["g", 5, "The team ___ (prepare) for the final for months, so the defeat was devastating.", ["had been preparing"], "Long activity up to a past moment: past perfect continuous."],
    ["g", 5, "We ___ (drive) along the coast when the engine started making a strange noise.", ["were driving"], "In progress when interrupted: past continuous."],
    ["g", 5, "Hardly had the speech begun when the microphone ___ (fail).", ["failed"], "Hardly had … when + past simple."],
    ["g", 5, "He ___ (never / feel) so humiliated in his life.", ["had never felt"], "Experience up to a past moment: past perfect."],
    ["g", 5, "As a child, I ___ (spend) every summer at my grandparents' farm.", ["spent", "used to spend", "would spend"], "A past habit: past simple, used to or would."]
  ]);

  D.extend("all-future", [
    ["g", 5, "By the time the guests arrive, the caterers ___ (set) up everything.", ["will have set"], "Completed before a future moment: future perfect."],
    ["g", 5, "This time next month, I ___ (start) my new job.", ["will be starting", "will have started"], "Around a future moment: future continuous (or perfect)."],
    ["g", 5, "The board ___ (meet) on Tuesday to discuss the proposal.", ["is meeting", "meets", "will meet"], "A scheduled arrangement."],
    ["g", 5, "Given the polls, the opposition ___ (win) by a landslide.", ["is going to win", "will win"], "A prediction based on evidence: going to (or will)."],
    ["g", 5, "We'll start the meeting as soon as everyone ___ (arrive).", ["arrives", "has arrived"], "Future time clause: present simple / perfect, not will."]
  ]);

  D.extend("present-past-mixed", [
    ["g", 2, "I ___ (visit) Rome last summer.", ["visited"], "Last summer = finished time: past simple."],
    ["g", 2, "My sister ___ (live) in Milan now.", ["lives"], "A present situation: present simple."],
    ["g", 2, "What ___ (you / do) at the moment?", ["are you doing"], "At the moment: present continuous."],
    ["g", 2, "We ___ (not / go) out last night because it was raining.", ["did not go"], "Last night: past simple."],
    ["g", 2, "I ___ (just / finish) my homework.", ["have just finished"], "Just: present perfect."],
    ["g", 2, "When I was a child, I ___ (have) a dog called Rex.", ["had"], "A finished period in the past: past simple."],
    ["g", 2, "He ___ (read) a book when I called him.", ["was reading"], "In progress when interrupted: past continuous."],
    ["g", 2, "They ___ (usually / have) lunch at one.", ["usually have"], "A routine: present simple."],
    ["g", 2, "I ___ (lose) my keys! Can you help me look for them?", ["have lost"], "A past action with a result now: present perfect."],
    ["g", 2, "Where ___ (you / go) on holiday last year?", ["did you go"], "Last year: past simple question."],
    ["g", 2, "Listen! The birds ___ (sing).", ["are singing"], "Listen! = now: present continuous."],
    ["g", 2, "She ___ (never / see) the sea.", ["has never seen"], "Experience up to now: present perfect."],
    ["g", 3, "I ___ (work) here since 2020, and I still enjoy it.", ["have worked", "have been working"], "Since + still now: present perfect."],
    ["g", 3, "While we ___ (have) dinner, the power went off.", ["were having"], "In progress when interrupted: past continuous."],
    ["g", 3, "How long ago ___ (you / move) to this town?", ["did you move"], "Ago = finished time: past simple."],
    ["g", 5, "It's high time we ___ (do) something about the traffic.", ["did"], "It's high time + past simple (unreal present)."],
    ["g", 5, "The company ___ (grow) steadily ever since it was founded.", ["has grown", "has been growing"], "Ever since + up to now: present perfect."],
    ["g", 5, "When I last saw him, he ___ (look) much thinner.", ["looked", "was looking"], "A past state at a finished time: past simple."],
    ["g", 5, "I'd rather you ___ (not / mention) this to anyone.", ["did not mention"], "I'd rather + past simple for the present."],
    ["g", 5, "She ___ (have) her hair cut, hasn't she? It looks great.", ["has had"], "Present result of a recent action: present perfect."],
    ["g", 5, "We ___ (sit) in the garden when it suddenly started to hail.", ["were sitting"], "In progress when interrupted: past continuous."]
  ]);

  D.extend("challenge-advanced", [
    ["g", 5, "Not until the late 1990s ___ (the internet / become) part of everyday life.", ["did the internet become"], "Not until … at the start → inversion with did."],
    ["g", 5, "By the time the dust settled, the company ___ (lose) half its market value.", ["had lost"], "Completed before a past moment: past perfect."]
  ]);
})(window.TenseDojo);
