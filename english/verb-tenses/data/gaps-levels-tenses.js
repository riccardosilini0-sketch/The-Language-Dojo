/* Verb Tenses — fill in the gaps, one battery for every level of every tense (December 2026).
   These sentences complete the levels that had fewer than twelve gap-fill items.
   Format reference: data/engine.js. Contractions typed by students are accepted automatically. */
(function (D) {
  "use strict";

  D.extend("present-simple", [
    ["g", 3, "My brother ___ (not / usually / drink) coffee after lunch.", ["does not usually drink"], "Frequency adverb between doesn't and the base form."],
    ["g", 3, "How much ___ (a return ticket / cost)?", ["does a return ticket cost"], "Question with a singular subject: does + subject + base form."],
    ["g", 3, "The Earth ___ (go) round the Sun once a year.", ["goes"], "A scientific fact: present simple."],
    ["g", 3, "I ___ (not / agree) with you about this film.", ["do not agree"], "Agree is a state verb: present simple, not continuous."],
    ["g", 3, "My parents ___ (own) a small restaurant by the sea.", ["own"], "Own is a state verb: present simple."],
    ["g", 4, "As soon as the bell ___ (ring), the students rush out of the classroom.", ["rings"], "A regular, repeated event in a time clause: present simple."],
    ["g", 4, "This soup ___ (taste) a bit too salty.", ["tastes"], "Taste describing a quality (not the action of tasting): present simple."],
    ["g", 4, "In the first chapter, the hero ___ (wake) up in a strange city with no memory of his past.", ["wakes"], "Summaries of stories and films use the present simple."]
  ]);

  D.extend("present-continuous", [
    ["g", 2, "Look! The children ___ (build) a snowman in the garden.", ["are building"], "Look! = something happening now: present continuous."],
    ["g", 3, "I ___ (read) a really good book about space at the moment.", ["am reading"], "A temporary activity around now, not exactly this second."],
    ["g", 3, "My sister ___ (stay) with us until she finds a flat.", ["is staying"], "A temporary situation: present continuous."],
    ["g", 3, "Why ___ (you / laugh)? What's so funny?", ["are you laughing"], "A question about an action happening now."],
    ["g", 4, "The climate ___ (get) warmer every year.", ["is getting"], "A gradual change in progress: present continuous."],
    ["g", 4, "He ___ (always / leave) his dirty socks on the floor! It drives me mad.", ["is always leaving"], "Always + present continuous = an annoying habit."]
  ]);

  D.extend("present-perfect-simple", [
    ["g", 3, "We ___ (not / see) each other since we left school.", ["have not seen"], "Since + a point in the past: present perfect."],
    ["g", 4, "This is the third time you ___ (forget) your homework this week.", ["have forgotten"], "It's the first / second / third time + present perfect."],
    ["g", 4, "Unemployment ___ (fall) by two per cent over the last year.", ["has fallen"], "A change measured up to now: present perfect."],
    ["g", 4, "I ___ (just / realise) that I left my wallet at home.", ["have just realised", "have just realized", "just realised", "just realized"], "Just + present perfect for a very recent event."],
    ["g", 4, "___ (you / ever / be) so tired that you fell asleep standing up?", ["have you ever been"], "Ever + present perfect for experience up to now."],
    ["g", 5, "Since the factory closed, the town ___ (lose) almost a third of its population.", ["has lost"], "A result up to now, from a starting point (since…)."],
    ["g", 5, "It's the most convincing argument I ___ (hear) so far.", ["have heard"], "Superlative + so far: present perfect."],
    ["g", 5, "Scientists ___ (not / yet / find) a cure for the common cold.", ["have not yet found"], "Not yet: something expected that hasn't happened up to now."],
    ["g", 5, "Hardly a day ___ (go) by without a new scandal in the papers.", ["has gone", "goes"], "Period up to now (lately): present perfect."],
    ["g", 5, "The government ___ (repeatedly / promise) to cut taxes, but nothing has changed.", ["has repeatedly promised"], "Repeated actions over a period that continues to now."],
    ["g", 5, "Now that she ___ (retire), she finally has time for painting.", ["has retired"], "Now that + present perfect: a past change with a present result."],
    ["g", 5, "Not once ___ (he / apologise) for what he said.", ["has he apologised", "has he apologized"], "Negative adverb at the start (not once) → inversion: has he apologised."]
  ]);

  D.extend("present-perfect-continuous", [
    ["g", 5, "Rumours ___ (circulate) for weeks that the CEO is about to resign.", ["have been circulating"], "An activity that started in the past and is still going on: present perfect continuous."],
    ["g", 5, "I ___ (mean) to call you all week, but I never found the time.", ["have been meaning"], "Have been meaning to = intended for some time (and still intend)."],
    ["g", 5, "Her eyes are red. She ___ (cry), hasn't she?", ["has been crying"], "Visible present evidence of a recent activity."]
  ]);

  D.extend("past-continuous", [
    ["g", 3, "The sun ___ (shine) and the birds were singing when we set off.", ["was shining"], "Background description of a past scene."],
    ["g", 3, "While I ___ (wait) for the bus, I met an old friend.", ["was waiting"], "While + an action in progress, interrupted by a shorter one."]
  ]);

  D.extend("past-perfect-simple", [
    ["g", 4, "She didn't recognise him because he ___ (grow) a beard.", ["had grown"], "An earlier past action that explains a later one."],
    ["g", 5, "No sooner ___ (we / sit) down than the fire alarm went off.", ["had we sat"], "No sooner + inverted past perfect … than + past simple."],
    ["g", 5, "By the time the ambulance arrived, a passer-by ___ (already / give) him first aid.", ["had already given"], "Completed before another past moment: past perfect."]
  ]);

  D.extend("past-perfect-continuous", [
    ["g", 5, "The negotiators ___ (talk) all night before they finally reached an agreement.", ["had been talking"], "A long activity up to a point in the past."],
    ["g", 6, "By the time the inquiry began, the documents ___ (gather) dust in a basement for decades.", ["had been gathering"], "A situation continuing up to a past moment, stressing its long duration."],
    ["g", 6, "It transpired that the accountant ___ (siphon) money from the charity for years.", ["had been siphoning"], "A long, repeated activity discovered later: past perfect continuous."],
    ["g", 6, "Little did they suspect that the neighbours ___ (listen) to every word.", ["had been listening"], "An activity in progress before the moment described, revealed later."]
  ]);

  D.extend("future-simple", [
    ["g", 3, "I'm sure you ___ (love) the new album – it's brilliant.", ["will love", "are going to love"], "A prediction based on opinion (I'm sure): will."],
    ["g", 4, "Don't worry about the dishes – I ___ (do) them later.", ["will do"], "An offer made at the moment of speaking: will."]
  ]);

  D.extend("be-going-to", [
    ["g", 2, "Look at those clouds! It ___ (rain).", ["is going to rain"], "A prediction based on present evidence: going to."]
  ]);

  D.extend("present-simple-future", [
    ["g", 3, "The conference ___ (start) at 9 a.m. on Monday.", ["starts"], "An official timetable: present simple."],
    ["g", 4, "Call me as soon as you ___ (arrive) at the station.", ["arrive"], "After as soon as (future time clause): present simple, not will."],
    ["g", 4, "We won't leave until everyone ___ (finish) eating.", ["has finished", "finishes"], "Future time clause after until: present simple or present perfect, not will."]
  ]);

  D.extend("future-continuous", [
    ["g", 4, "Don't phone at eight – we ___ (have) dinner then.", ["will be having"], "An action in progress at a future time."],
    ["g", 4, "___ (you / use) the car tomorrow? I'd like to borrow it.", ["will you be using"], "Polite question about someone's plans: future continuous."],
    ["g", 5, "In twenty years' time, most people ___ (work) from home.", ["will be working"], "A situation in progress at a future time."],
    ["g", 5, "Passengers ___ (now / board) through gate 12.", ["will now be boarding"], "Formal announcement of a scheduled action in progress."]
  ]);

  D.extend("future-perfect-simple", [
    ["g", 5, "By the time you get this letter, I ___ (leave) the country.", ["will have left"], "An action completed before a future moment."],
    ["g", 6, "By 2050, the city ___ (double) in size, according to some forecasts.", ["will have doubled"], "Completed before a future date: future perfect."],
    ["g", 6, "You ___ (no doubt / hear) the news by now.", ["will no doubt have heard"], "Future perfect for an assumption about the present."],
    ["g", 6, "By the end of his term, the president ___ (sign) more treaties than any of his predecessors.", ["will have signed"], "Achievement measured up to a future point."]
  ]);
})(window.TenseDojo);
