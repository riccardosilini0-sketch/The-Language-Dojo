/* Verb Tenses — extra exercise bank: present tenses.
   Format reference: data/engine.js. Belts = difficulty (1 White … 6 Black). */
(function (D) {
  "use strict";

  D.extend("present-simple", [
    ["g", 1, "My sister ___ (live) in Milan.", ["lives"], "Present simple for a permanent situation; with he/she/it the verb adds -s."],
    ["m", 1, "Water ___ at 100 degrees Celsius.", ["boils", "is boiling", "boil", "boiled"], "A scientific fact takes the present simple, with -s after “water” (it)."],
    ["e", 1, "[He] [don't like] [coffee].", 1, ["doesn't like", "does not like"], "With he/she/it the negative is doesn't + base form."],
    ["i", 1, "Non mangio carne.", "I ___ meat.", ["do not eat"], "Present simple negative: do not (don't) + base form."],
    ["c", 2, "___ (you / speak) French?", ["Do you speak"], "Present simple questions: Do + subject + base form."],
    ["x", 2, "Tom is a nurse and works at night.", "He usually ___ (sleep) during the day.", ["sleeps"], "A routine with “usually” takes the present simple; he → sleeps."],
    ["t", 2, "Make the sentence negative.", "She watches TV in the evening.", "She ___ TV in the evening.", ["does not watch"], "Negative: does not (doesn't) + base form, without -s."],
    ["c", 3, "How often ___ (your parents / visit) you?", ["do your parents visit"], "Question with a plural subject: How often + do + subject + base form."],
    ["m", 3, "I ___ what you mean now.", ["understand", "am understanding", "understanding", "have understand"], "“Understand” is a state verb: it is normally not used in the continuous."],
    ["e", 3, "[This cake] [is tasting] [delicious].", 1, ["tastes"], "“Taste” describing a quality is a state verb, so it takes the present simple."],
    ["i", 3, "Il negozio chiude alle otto.", "The shop ___ at eight.", ["closes", "shuts"], "Fixed opening hours are expressed with the present simple."],
    ["x", 4, "A recipe: first you chop the onions.", "Then you ___ (fry) them in a little oil.", ["fry"], "Instructions and step-by-step sequences use the present simple."],
    ["t", 4, "Rewrite using “never”.", "She doesn't ever eat breakfast.", "She ___ breakfast.", ["never eats"], "“Never” replaces “not ever”, and the verb becomes affirmative: never eats."],
    ["e", 4, "[Every morning] [she is leaving] [home] [at seven].", 1, ["she leaves"], "A daily routine takes the present simple, not the continuous."],
    ["x", 5, "A football match on the radio.", "Rossi passes to Bianchi, Bianchi ___ (shoot)… and it's a goal!", ["shoots"], "Live sports commentary uses the present simple for quick, completed actions."],
    ["i", 5, "Questa borsa appartiene a mia madre.", "This bag ___ to my mother.", ["belongs"], "“Belong” is a state verb: present simple, never continuous."],
    ["e", 5, "[My uncle] [is owning] [three restaurants] [in Rome].", 1, ["owns"], "“Own” expresses possession, a state: present simple."],
    ["x", 5, "A newspaper headline.", "Prime Minister ___ (resign) after scandal", ["resigns"], "Headlines often use the present simple to report recent events."],
    ["t", 6, "Rewrite with “hardly ever”.", "He rarely loses his temper.", "He ___ his temper.", ["hardly ever loses"], "Frequency adverbs go before the main verb, which keeps its -s: hardly ever loses."],
    ["e", 6, "[I] [am not believing] [a word] [he says].", 1, ["do not believe", "don't believe"], "“Believe” is a state verb: I don't believe, not I'm not believing."],
    ["i", 6, "Sembra che tu abbia ragione.", "It ___ that you are right.", ["seems", "appears"], "“Seem” is a state verb and takes the present simple."],
    ["g", 6, "No matter how hard she ___ (try), she can't open the jar.", ["tries", "is trying"], "After “no matter how”, the present simple describes the general situation: she tries."]
  ]);

  D.extend("present-continuous", [
    ["g", 1, "Be quiet! The baby ___ (sleep).", ["is sleeping"], "An action happening right now: am/is/are + -ing."],
    ["m", 1, "Look! It ___ .", ["is raining", "rains", "raining", "rain"], "“Look!” shows the action is happening now: present continuous."],
    ["e", 1, "[They] [are play] [football] [now].", 1, ["are playing"], "The present continuous needs the -ing form: are playing."],
    ["i", 1, "Sto leggendo un libro.", "I ___ a book.", ["am reading"], "“Sto + gerundio” corresponds to the present continuous: I am reading."],
    ["c", 2, "What ___ (you / do) at the moment?", ["are you doing"], "Question: (question word) + am/is/are + subject + -ing."],
    ["t", 2, "Make it a question.", "She is working today.", "___ today?", ["Is she working"], "In questions, am/is/are goes before the subject."],
    ["x", 2, "It's 8 p.m. Dad is in the kitchen.", "He ___ (cook) dinner.", ["is cooking"], "Something in progress at this moment: present continuous."],
    ["g", 3, "This term I ___ (study) Spanish at evening classes.", ["am studying"], "A temporary situation around now (“this term”) takes the present continuous."],
    ["m", 3, "The climate ___ , and summers are getting hotter.", ["is changing", "changes", "change", "changed"], "A situation that is gradually changing takes the present continuous."],
    ["e", 3, "[I] [am usually walking] [to school], [but today I'm taking the bus].", 1, ["usually walk"], "A habit (“usually”) takes the present simple; “today” is the temporary exception."],
    ["i", 3, "In questi giorni mio fratello vive da noi.", "These days my brother ___ with us.", ["is living", "is staying"], "A temporary arrangement (“these days”) takes the present continuous."],
    ["x", 4, "You're complaining about your flatmate.", "He ___ (always / leave) his dirty dishes in the sink!", ["is always leaving"], "Always + present continuous expresses an annoying, repeated habit."],
    ["t", 4, "Rewrite with “right now”.", "Do you wear glasses?", "___ glasses right now?", ["Are you wearing"], "With “right now” the question is about this moment: Are you wearing…?"],
    ["e", 4, "[We] [have] [dinner] [right now], [can you call back later]?", 1, ["are having"], "“Have” meaning “eat” is an action verb and can be continuous: we are having dinner."],
    ["g", 5, "She ___ (be) very patient today, which is unusual for her.", ["is being"], "“Be” + -ing describes how someone is behaving at a particular time."],
    ["m", 5, "I ___ of selling my car.", ["am thinking", "think", "thinking", "have think"], "“Think of/about” meaning “consider” is an action: present continuous."],
    ["i", 5, "Sto assaggiando la salsa per vedere se è salata.", "I ___ the sauce to see if it's salty.", ["am tasting"], "“Taste” as a deliberate action can be continuous."],
    ["x", 5, "You meet a friend who started a new job last month.", "How ___ (you / get on) in your new job?", ["are you getting on"], "A developing, temporary situation: present continuous."],
    ["e", 5, "[Hurry up!] [Everyone] [waits] [for you].", 2, ["is waiting"], "Something happening now: everyone is waiting."],
    ["t", 6, "Rewrite with “forever” to express annoyance.", "He constantly interrupts me.", "He ___ me.", ["is forever interrupting", "is always interrupting", "is constantly interrupting", "is continually interrupting", "keeps interrupting"], "Forever/always/constantly + present continuous criticise a repeated habit."],
    ["g", 6, "I ___ (reconsider) the whole trip.", ["am reconsidering"], "Present continuous for a process happening around now."],
    ["e", 6, "[I] [am seeing] [what you mean], [but I disagree].", 1, ["see"], "“See” meaning “understand” is a state verb: I see what you mean."]
  ]);

  D.extend("present-perfect-simple", [
    ["g", 1, "I ___ (lose) my keys. Can you help me find them?", ["have lost"], "A past action with a result now (the keys are missing): present perfect."],
    ["m", 1, "I ___ never ___ to Japan.", ["have … been", "did … go", "was … been", "am … going"], "Life experience up to now: have never been."],
    ["e", 1, "[She] [has went] [home].", 1, ["has gone"], "The present perfect uses the past participle: go → gone."],
    ["i", 1, "Ho finito i compiti.", "I ___ my homework.", ["have finished", "have done"], "A recently completed action with a present result: have + past participle."],
    ["c", 2, "___ (you / finish) your project yet?", ["Have you finished"], "Questions with “yet”: Have + subject + past participle."],
    ["t", 2, "Rewrite with “just”.", "Tom arrived a moment ago.", "Tom ___ .", ["has just arrived"], "Just + present perfect for something that happened very recently."],
    ["x", 2, "Anna is crying because her cat is missing.", "She ___ (adopt) a cat.", ["has adopted"], "Present perfect: a past action with a result now."],
    ["g", 3, "We ___ (know) each other since primary school.", ["have known"], "“Know” is a state verb; with “since” it takes the present perfect simple."],
    ["m", 3, "She ___ in this company for ten years, and she still loves it.", ["has worked", "worked", "works", "is working"], "A situation that started in the past and continues now (“still”): present perfect."],
    ["e", 3, "[I] [have seen] [that film] [last week].", 1, ["saw"], "With a finished time (“last week”) use the past simple."],
    ["i", 3, "Non ho ancora parlato con lui.", "I ___ to him yet.", ["have not spoken", "have not talked"], "Negative with “yet”: haven't + past participle."],
    ["x", 4, "Your colleague asks about the report due tomorrow.", "Don't worry, I ___ (already / send) it.", ["have already sent"], "Already + present perfect: the action is complete before now."],
    ["t", 4, "Rewrite using “for”.", "I started learning English three years ago.", "I ___ English for three years.", ["have learnt", "have learned", "have been learning", "have studied", "have been studying"], "From a past start to now with “for”: present perfect (simple or continuous)."],
    ["e", 4, "[How long] [do you know] [your best friend]?", 1, ["have you known"], "Duration up to now with a state verb: How long have you known…?"],
    ["c", 5, "It's the best book I ___ (ever / read).", ["have ever read"], "Superlative + ever: present perfect."],
    ["m", 5, "She ___ three novels since 2020.", ["has written", "wrote", "writes", "had written"], "“Since 2020” connects the past to now: present perfect."],
    ["i", 5, "È la terza volta che perdi l'autobus questa settimana.", "It's the third time you ___ the bus this week.", ["have missed"], "“It's the third time” + present perfect."],
    ["x", 5, "The office is a mess: papers everywhere and the window is open.", "Someone ___ (break) in!", ["has broken"], "We see the present result of a recent past event: present perfect."],
    ["t", 5, "Rewrite using “never … before”.", "It's my first time in Paris.", "I ___ in Paris before.", ["have never been", "have not been"], "First time now = never before up to now: present perfect."],
    ["g", 6, "That's the third time this year the printer ___ (break down).", ["has broken down"], "“That's the third time” + present perfect."],
    ["e", 6, "[Since] [I was born], [I] [live] [in this town].", 3, ["have lived"], "From a past point (“since I was born”) up to now: present perfect."],
    ["i", 6, "Da quando è arrivato, non ha fatto altro che lamentarsi.", "Since he arrived, he ___ nothing but complain.", ["has done"], "Since + past simple, main clause in the present perfect."]
  ]);

  D.extend("present-perfect-continuous", [
    ["g", 1, "I'm tired because I ___ (run).", ["have been running"], "A recent activity explains the present situation: have been + -ing."],
    ["m", 1, "Your eyes are red. ___ you ___ ?", ["Have … been crying", "Did … cry", "Are … cry", "Have … cry"], "A recent activity with visible results: present perfect continuous."],
    ["e", 1, "[She] [has been work] [here] [since May].", 1, ["has been working"], "The present perfect continuous needs the -ing form."],
    ["i", 1, "Ti aspetto da un'ora!", "I ___ for you for an hour!", ["have been waiting"], "Italian present + “da” = English present perfect continuous for duration."],
    ["c", 2, "How long ___ (you / queue)?", ["have you been queuing", "have you been queueing"], "How long … up to now: present perfect continuous; queue → queuing (or queueing)."],
    ["x", 2, "Paul's hands are covered in paint.", "He ___ (paint) the kitchen.", ["has been painting"], "Present evidence of a recent activity."],
    ["t", 2, "Rewrite with “for two hours”.", "They started playing two hours ago. They are still playing.", "They ___ for two hours.", ["have been playing"], "An activity that started in the past and is still going on."],
    ["g", 3, "She ___ (learn) the piano since she was six.", ["has been learning", "has learnt", "has learned"], "Since + an activity continuing now: present perfect continuous (or simple)."],
    ["m", 3, "I ___ this book for weeks, but I'm only halfway through.", ["have been reading", "have read", "read", "am reading"], "Unfinished activity over a period: present perfect continuous."],
    ["e", 3, "[I] [have been knowing] [him] [for years].", 1, ["have known"], "State verbs like “know” use the present perfect simple."],
    ["i", 3, "Da quanto tempo studi l'inglese?", "How long ___ English?", ["have you been studying", "have you been learning", "have you studied"], "Italian “da quanto tempo” + present → How long have you been…?"],
    ["x", 4, "The floor is wet and your brother is holding a mop.", "What ___ (you / do)?", ["have you been doing"], "Asking about a recent activity that explains what we see."],
    ["t", 4, "Rewrite to focus on the activity.", "I've written emails all morning.", "I ___ emails all morning.", ["have been writing"], "The continuous form focuses on the activity and its duration."],
    ["e", 4, "[He] [has been writing] [three emails] [this morning].", 1, ["has written"], "With a number of completed items, use the present perfect simple."],
    ["g", 5, "Lately, I ___ (feel) a bit tired.", ["have been feeling", "have felt"], "“Lately” + a situation continuing up to now."],
    ["m", 5, "Who ___ my chocolate? There's only half left!", ["has been eating", "eats", "ate", "is eating"], "Half is left, so the activity is unfinished: has been eating."],
    ["i", 5, "Ultimamente lavoro troppo.", "Lately I ___ too much.", ["have been working"], "“Lately” suggests a recent, continuing activity."],
    ["x", 5, "The neighbours are complaining.", "They say our dog ___ (bark) all night.", ["has been barking", "barked", "was barking"], "A continuous activity up to now with consequences in the present."],
    ["e", 5, "[It] [has been raining] [twice] [this week].", 1, ["has rained"], "Counting occurrences (“twice”) takes the present perfect simple."],
    ["t", 6, "Begin with “How long…”.", "She started teaching here in 2015.", "How long ___ here?", ["has she been teaching", "has she taught"], "How long + present perfect continuous for an activity still going on."],
    ["c", 6, "You look exhausted. ___ (you / sleep) properly lately?", ["Have you been sleeping"], "A question about a recent, ongoing pattern."],
    ["e", 6, "[I] [have been visiting] [Rome] [three times].", 1, ["have visited"], "Number of times = completed experiences: present perfect simple."]
  ]);
})(window.TenseDojo);
