/* Verb Tenses — extra exercise bank: past tenses.
   Format reference: data/engine.js. Belts = difficulty (1 White … 6 Black). */
(function (D) {
  "use strict";

  D.extend("past-simple", [
    ["g", 1, "We ___ (go) to the beach yesterday.", ["went"], "A finished action at a past time (“yesterday”): past simple. Go → went."],
    ["m", 1, "She ___ a new phone last week.", ["bought", "buys", "has bought", "buyed"], "“Last week” is finished time: past simple. Buy → bought."],
    ["e", 1, "[Did you] [saw] [the match] [last night]?", 1, ["see"], "After “did”, use the base form: Did you see…?"],
    ["i", 1, "Ieri ho visto Marco.", "Yesterday I ___ Marco.", ["saw"], "Italian passato prossimo with a finished time = English past simple."],
    ["c", 2, "Where ___ (you / go) on holiday last summer?", ["did you go"], "Past simple questions: did + subject + base form."],
    ["t", 2, "Make it negative.", "He passed the exam.", "He ___ the exam.", ["did not pass"], "Negative: did not (didn't) + base form."],
    ["x", 2, "Last Saturday was Lucy's birthday.", "She ___ (have) a party at her house.", ["had"], "A finished event in the past. Have → had."],
    ["g", 3, "When I was a child, I ___ (not / like) vegetables.", ["did not like"], "A past state that is no longer true: past simple."],
    ["m", 3, "I ___ him two days ago.", ["met", "have met", "meet", "had meet"], "“Ago” always takes the past simple."],
    ["e", 3, "[Two years ago] [I] [have visited] [Rome].", 2, ["visited"], "“Ago” requires the past simple, not the present perfect."],
    ["i", 3, "Quando sei arrivato?", "When ___ ?", ["did you arrive"], "Questions about the time of a past event take the past simple."],
    ["x", 4, "Last night someone knocked at the door.", "I ___ (open) it, but nobody was there.", ["opened"], "A sequence of finished past actions: past simple."],
    ["t", 4, "Write the question for this answer.", "She left at six.", "What time ___ ?", ["did she leave"], "What time + did + subject + base form."],
    ["e", 4, "[The Romans] [have built] [this bridge] [in 100 AD].", 1, ["built"], "A finished historical event with a date: past simple."],
    ["g", 5, "It's time we ___ (go) home.", ["went"], "After “It's time + subject”, English uses the past simple form with present meaning."],
    ["m", 5, "I wish I ___ more free time.", ["had", "have", "have had", "will have"], "Wish + past simple for a present situation we would like to be different."],
    ["i", 5, "Che cosa hai fatto lo scorso fine settimana?", "What ___ last weekend?", ["did you do"], "“Last weekend” is finished time: past simple."],
    ["x", 5, "Grandpa likes to talk about his youth.", "He ___ (grow up) on a farm in the 1950s.", ["grew up"], "A finished period in the past: past simple. Grow → grew."],
    ["e", 5, "[When] [did] [you] [moved] [here]?", 3, ["move"], "After “did”, use the base form, not the past form."],
    ["t", 6, "Begin with “It's ages since…”.", "I haven't seen a film for ages.", "It's ages since I last ___ a film.", ["saw", "watched"], "It's (time) since + past simple."],
    ["c", 6, "I'd rather you ___ (not / tell) anyone about this.", ["did not tell"], "I'd rather + subject + past simple refers to the present or future."],
    ["e", 6, "[My grandfather] [was born] [in 1930] [and has grown up] [in Naples].", 3, ["and grew up"], "His childhood is finished: past simple."]
  ]);

  D.extend("past-continuous", [
    ["g", 1, "At eight o'clock last night I ___ (watch) TV.", ["was watching"], "An action in progress at a specific past time: was/were + -ing."],
    ["m", 1, "They ___ football when it started to rain.", ["were playing", "played", "are playing", "was playing"], "A longer action interrupted by a shorter one; “they” → were."],
    ["e", 1, "[We] [was waiting] [for the bus].", 1, ["were waiting"], "With we/you/they use were."],
    ["i", 1, "Stavo dormendo quando hai chiamato.", "I ___ when you called.", ["was sleeping"], "“Stavo + gerundio” = past continuous."],
    ["c", 2, "What ___ (you / do) at 10 p.m. yesterday?", ["were you doing"], "Question: were + subject + -ing."],
    ["x", 2, "The phone rang during my shower.", "I ___ (have) a shower when the phone rang.", ["was having"], "The longer background action takes the past continuous."],
    ["t", 2, "Make it a question.", "She was studying.", "___ ?", ["Was she studying"], "Invert was and the subject."],
    ["g", 3, "While she ___ (walk) home, she met an old friend.", ["was walking"], "Background action in progress + shorter event in the past simple."],
    ["m", 3, "I didn't hear the doorbell because I ___ to music.", ["was listening", "listened", "am listening", "have listened"], "An action in progress at the moment of another past event."],
    ["e", 3, "[I] [was knowing] [the answer] [all along].", 1, ["knew"], "“Know” is a state verb: past simple."],
    ["i", 3, "Cosa stavi facendo ieri alle cinque?", "What ___ at five yesterday?", ["were you doing"], "Activity in progress at a past time."],
    ["x", 4, "A witness describes a robbery.", "Two men ___ (stand) outside the bank when the alarm went off.", ["were standing"], "The background scene at the moment of the event."],
    ["t", 4, "Join the sentences with “when”.", "I was crossing the road. I saw an accident.", "I ___ the road when I saw an accident.", ["was crossing"], "Longer action (past continuous) + shorter action (past simple)."],
    ["e", 4, "[When] [the teacher came in], [the students] [talked] [loudly].", 3, ["were talking"], "The students' action was already in progress: past continuous."],
    ["g", 5, "He ___ (constantly / complain) about his job, so in the end he quit.", ["was constantly complaining"], "Constantly + past continuous for an irritating repeated habit in the past."],
    ["m", 5, "This time last year I ___ around Australia.", ["was travelling", "travelled", "have travelled", "travel"], "“This time last year” points to an activity in progress then."],
    ["i", 5, "Mentre lui leggeva, lei preparava la cena.", "While he was reading, she ___ dinner.", ["was making", "was cooking", "was preparing"], "Two actions in progress at the same time: past continuous."],
    ["x", 5, "The opening of a story.", "It was midnight. Rain ___ (fall) heavily on the empty streets.", ["was falling"], "The past continuous sets the scene in a narrative."],
    ["e", 5, "[Sorry,] [I] [didn't listen]. [Could you repeat that?]", 2, ["was not listening", "wasn't listening"], "You weren't paying attention at that moment: past continuous."],
    ["t", 6, "Rewrite with “all day” to stress the duration.", "She worked in the garden from morning to evening.", "She ___ in the garden all day.", ["was working", "worked"], "The continuous stresses the activity filling the whole period."],
    ["g", 6, "I ___ (wonder) if you could help me with something.", ["was wondering"], "The past continuous makes a request sound more polite and tentative."],
    ["e", 6, "[I] [was meeting] [her] [for the first time] [in 2015].", 1, ["met"], "A single completed event at a past time: past simple."]
  ]);

  D.extend("past-perfect-simple", [
    ["c", 1, "When we arrived, the film ___ (already / start).", ["had already started"], "One past action before another: had + past participle."],
    ["m", 1, "She was hungry because she ___ breakfast.", ["had not eaten", "has not eaten", "did not eaten", "was not eat"], "The earlier past explains the later past situation."],
    ["e", 1, "[I] [had forget] [my keys].", 1, ["had forgotten"], "The past perfect uses the past participle: forget → forgotten."],
    ["i", 1, "Il treno era già partito.", "The train ___ .", ["had already left", "had already gone", "had left"], "Italian trapassato prossimo = English past perfect."],
    ["c", 2, "___ (you / ever / see) snow before that trip?", ["Had you ever seen"], "Experience before a past moment: Had + subject + ever + past participle."],
    ["x", 2, "Lisa got to the party at ten.", "Most of the guests ___ (go) home.", ["had gone", "had left"], "They left before she arrived: past perfect."],
    ["t", 2, "Join the sentences with “after”.", "She finished her homework. Then she went out.", "After she ___ her homework, she went out.", ["had finished", "finished"], "With “after”, the past perfect is common (the past simple is also possible)."],
    ["g", 3, "By the time the police arrived, the thief ___ (escape).", ["had escaped"], "By the time + past simple, main clause in the past perfect."],
    ["m", 3, "It was the first time I ___ a horse.", ["had ridden", "rode", "have ridden", "was riding"], "“It was the first time” + past perfect."],
    ["e", 3, "[When I got] [to the station], [the train] [already left].", 3, ["had already left"], "The train left before I got there: past perfect."],
    ["i", 3, "Non avevo mai visto il mare prima di allora.", "I ___ the sea before then.", ["had never seen"], "Never … before a past moment: past perfect."],
    ["x", 4, "Mark failed his driving test yesterday.", "He was upset because he ___ (practise) a lot.", ["had practised", "had practiced", "had been practising", "had been practicing"], "The practice happened before the test."],
    ["t", 4, "Rewrite with “before”.", "First he lived in Rome. Then, in 2010, he moved to Paris.", "He ___ in Rome before he moved to Paris.", ["had lived", "lived"], "The earlier action can take the past perfect."],
    ["e", 4, "[He] [said] [he] [has finished] [the report].", 3, ["had finished"], "In reported speech after “said”, the present perfect shifts to the past perfect."],
    ["c", 5, "No sooner ___ (we / sit down) than the phone rang.", ["had we sat down"], "No sooner + inverted past perfect + than + past simple."],
    ["m", 5, "If you ___ me, I would have helped.", ["had told", "told", "have told", "would tell"], "Third conditional: if + past perfect."],
    ["i", 5, "Quando mi sono svegliato, avevano già fatto colazione.", "When I woke up, they ___ breakfast.", ["had already had", "had already eaten"], "Breakfast happened before I woke up."],
    ["x", 5, "Emma finally saw the Eiffel Tower last year.", "She ___ (want) to visit Paris for years.", ["had wanted", "had been wanting"], "A state lasting up to a past moment: past perfect."],
    ["e", 5, "[I] [wish] [I] [have studied] [harder].", 3, ["had studied"], "Regret about the past: wish + past perfect."],
    ["t", 6, "Begin with “Hardly”.", "As soon as I got home, it started to rain.", "Hardly ___ home when it started to rain.", ["had I got", "had I gotten"], "Hardly + inverted past perfect + when."],
    ["c", 6, "I'd rather you ___ (not / say) that at the meeting yesterday.", ["had not said"], "I'd rather + past perfect for regret about a past action."],
    ["e", 6, "[By] [the end of the day], [she] [wrote] [twenty emails].", 3, ["had written"], "By + a past time: completed before then, past perfect."]
  ]);

  D.extend("past-perfect-continuous", [
    ["g", 1, "She was tired because she ___ (work) all day.", ["had been working"], "Activity over a period before a past moment: had been + -ing."],
    ["m", 1, "His eyes were red. He ___ .", ["had been crying", "has been crying", "cries", "had cry"], "Past evidence of an earlier activity."],
    ["e", 1, "[They] [had been wait] [for an hour].", 1, ["had been waiting"], "The past perfect continuous needs -ing."],
    ["i", 1, "Aspettavo da due ore quando è arrivato.", "I ___ for two hours when he arrived.", ["had been waiting"], "Italian imperfetto + “da” = past perfect continuous."],
    ["c", 2, "How long ___ (you / live) there before you moved?", ["had you been living", "had you lived"], "Duration up to a past moment."],
    ["x", 2, "The ground was wet when we went out.", "It ___ (rain) all night.", ["had been raining"], "An earlier activity explains a past situation."],
    ["t", 2, "Use “for” and the past perfect continuous.", "We started driving at 6. We stopped at 10.", "We ___ for four hours when we stopped.", ["had been driving"], "Duration of an activity up to a past point."],
    ["g", 3, "He ___ (study) English for five years before he moved to London.", ["had been studying", "had studied"], "An activity lasting up to a past point."],
    ["m", 3, "I was out of breath because I ___ .", ["had been running", "have been running", "ran", "was run"], "A recent activity before a past moment, with visible effects."],
    ["e", 3, "[She] [had been knowing] [him] [for years].", 1, ["had known"], "State verbs use the past perfect simple."],
    ["i", 3, "Da quanto lavorava lì quando è stato promosso?", "How long ___ there when he was promoted?", ["had he been working", "had he worked"], "How long + past perfect continuous."],
    ["x", 4, "The kitchen smelled of smoke when I got home.", "Dad ___ (try) to cook a roast.", ["had been trying"], "An earlier activity explains the past situation."],
    ["t", 4, "Rewrite to focus on the activity.", "She had worked on the novel for years before it was published.", "She ___ on the novel for years before it was published.", ["had been working"], "The continuous stresses the duration of the activity."],
    ["e", 4, "[By the time] [I left], [I] [had been drinking] [four cups of coffee].", 3, ["had drunk"], "A number of completed items takes the past perfect simple."],
    ["g", 5, "Their relationship ___ (go) badly for months before they split up.", ["had been going"], "A situation developing up to a past event."],
    ["m", 5, "The company ___ money for years before it finally closed in 2019.", ["had been losing", "has been losing", "is losing", "loses"], "Ongoing activity before a past event."],
    ["i", 5, "Era nervosa perché aspettava notizie da giorni.", "She was nervous because she ___ for news for days.", ["had been waiting"], "Duration before a past situation."],
    ["x", 5, "The band finally came on stage at nine.", "The fans ___ (queue) outside since the morning.", ["had been queuing", "had been queueing"], "Activity from the morning up to a past moment."],
    ["e", 5, "[He] [had been visiting] [the museum] [three times] [before].", 1, ["had visited"], "Counting occurrences takes the past perfect simple."],
    ["t", 6, "Begin with “How long”.", "She had been teaching for 20 years when she retired.", "How long ___ when she retired?", ["had she been teaching"], "Question about duration up to a past event."],
    ["g", 6, "I realised I ___ (pronounce) his name wrong the whole time.", ["had been pronouncing"], "A repeated activity up to the moment of realising."],
    ["e", 6, "[She] [was] [tired] [because] [she has been working] [late].", 4, ["she had been working"], "In a past narrative the earlier activity takes the past perfect continuous."]
  ]);
})(window.TenseDojo);
