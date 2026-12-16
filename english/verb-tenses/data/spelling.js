/* Verb Tenses — spelling of verb forms.
   Sentences that make students write the forms whose spelling changes:
   -es / -ies in the third person, -ing (lying, dyeing, swimming, panicking…),
   -ed (stopped, preferred, studied, travelled…) and irregular past forms and participles.
   Each item is placed at the level where the form is normally taught. */
(function (D) {
  D.extend("present-simple", [
    ["g", 1, "My dad ___ (wash) the car every Sunday.", ["washes"], "He / she / it: after sh, add -es: washes."],
    ["g", 1, "She ___ (watch) cartoons before school.", ["watches"], "After ch, add -es: watches."],
    ["g", 1, "My grandpa ___ (go) for a walk after lunch.", ["goes"], "go → goes."],
    ["g", 1, "Sara ___ (do) yoga twice a week.", ["does"], "do → does."],
    ["g", 1, "The baby ___ (cry) when she's hungry.", ["cries"], "Consonant + y: y → ies (cry → cries)."],
    ["g", 1, "Leo ___ (play) the drums in a band.", ["plays"], "Vowel + y: just add s (play → plays)."],
    ["g", 2, "The mechanic ___ (fix) bikes in his garage.", ["fixes"], "After x, add -es: fixes."],
    ["g", 2, "He ___ (miss) his family when he's away.", ["misses"], "After ss, add -es: misses."],
    ["g", 2, "Our coach ___ (push) us to do our best.", ["pushes"], "After sh, add -es: pushes."],
    ["g", 2, "Paolo ___ (carry) his guitar everywhere.", ["carries"], "Consonant + y → ies: carries."],
    ["g", 2, "My mum ___ (worry) about everything.", ["worries"], "Consonant + y → ies: worries."],
    ["g", 2, "Time ___ (fly) when you're having fun.", ["flies"], "fly → flies."],
    ["g", 2, "Marco ___ (enjoy) cooking for his friends.", ["enjoys"], "Vowel + y: just add s (enjoy → enjoys)."],
    ["g", 2, "A bee ___ (buzz) around the flowers.", ["buzzes"], "After z, add -es: buzzes."],
    ["g", 2, "She ___ (relax) by listening to music.", ["relaxes"], "After x, add -es: relaxes."],
    ["g", 2, "The river ___ (reach) the sea near Venice.", ["reaches"], "After ch, add -es: reaches."],
    ["g", 2, "My cousin ___ (study) medicine in Padua.", ["studies"], "Consonant + y → ies: studies."],
    ["g", 2, "My brother ___ (stay) up late at weekends.", ["stays"], "Vowel + y: just add s: stays."],
    ["g", 2, "___ (she / wash) her hair every day?", ["Does she wash"], "Question: does + subject + base form (no -es on the verb)."],
    ["e", 1, "[She] [gos] [to school] [by bike].", 1, ["goes"], "go → goes."],
    ["e", 2, "[He] [watchs] [cartoons] [every morning].", 1, ["watches"], "After ch, add -es."],
    ["e", 2, "[My brother] [studys] [engineering] [in Turin].", 1, ["studies"], "Consonant + y → ies."],
    ["e", 2, "[He] [playes] [the guitar] [in a band].", 1, ["plays"], "Vowel + y: just add s."],
    ["e", 2, "[My mum] [worrys] [about me] [a lot].", 1, ["worries"], "Consonant + y → ies."],
    ["e", 2, "[Luca] [fixs] [old radios] [as a hobby].", 1, ["fixes"], "After x, add -es."],
    ["m", 2, "Tom ___ the dishes after dinner.", ["washes", "washs", "washies", "wash"], "After sh, add -es."]
  ]);

  D.extend("present-continuous", [
    ["g", 1, "Look! The cat ___ (lie) on my bed.", ["is lying"], "lie → lying: ie becomes y before -ing."],
    ["g", 1, "We ___ (swim) in the lake.", ["are swimming"], "One vowel + one consonant: double it: swimming."],
    ["g", 1, "She ___ (make) a cake for her brother.", ["is making"], "make → making: drop the final e."],
    ["g", 1, "They ___ (sit) on the grass.", ["are sitting"], "sit → sitting: double the t."],
    ["g", 1, "I ___ (write) a message to my friend.", ["am writing"], "write → writing: drop the e (one t only)."],
    ["g", 1, "Why ___ (you / run)?", ["are you running"], "run → running: double the n."],
    ["g", 2, "He ___ (tie) his shoelaces.", ["is tying"], "tie → tying: ie becomes y."],
    ["g", 2, "My aunt ___ (dye) her hair red for the party.", ["is dyeing"], "dye (to colour) → dyeing: keep the e, so it is not confused with dying (die)."],
    ["g", 2, "Nobody waters this plant: it ___ (die).", ["is dying"], "die → dying: ie becomes y."],
    ["g", 2, "Stop it! You ___ (lie)! I know the truth.", ["are lying"], "lie (not tell the truth) → lying."],
    ["g", 2, "The audience ___ (clap) loudly.", ["is clapping", "are clapping"], "clap → clapping: double the p."],
    ["g", 2, "I ___ (plan) a surprise for Mum.", ["am planning"], "plan → planning: double the n."],
    ["g", 2, "She ___ (shop) for a new dress.", ["is shopping"], "shop → shopping."],
    ["g", 2, "Who ___ (open) the window? It's freezing!", ["is opening"], "OPen: the stress is on the first syllable, so the n is not doubled."],
    ["g", 2, "The children ___ (visit) the castle today.", ["are visiting"], "VISit: stress on the first syllable, no doubling."],
    ["g", 2, "My phone ___ (vibrate) in your bag.", ["is vibrating"], "vibrate → vibrating: drop the e."],
    ["g", 3, "Look at him! He ___ (panic).", ["is panicking"], "panic → panicking: add k before -ing."],
    ["g", 3, "Our neighbours ___ (ski) in the Alps this week.", ["are skiing"], "ski → skiing: keep both i's."],
    ["g", 3, "I ___ (begin) to understand the problem.", ["am beginning"], "beGIN: stress on the last syllable, so double the n."],
    ["g", 3, "My grandpa ___ (forget) a lot of things these days.", ["is forgetting"], "forGET: stress on the last syllable, double the t."],
    ["g", 3, "She ___ (travel) around Asia this year.", ["is travelling", "is traveling"], "travel → travelling (British) / traveling (American)."],
    ["g", 3, "Officers ___ (control) the traffic at the crossroads.", ["are controlling"], "conTROL: double the l."],
    ["g", 3, "He ___ (hum) the same tune all morning.", ["is humming", "has been humming"], "hum → humming: double the m."],
    ["g", 4, "We ___ (picnic) by the river today.", ["are picnicking"], "picnic → picnicking: add k before -ing."],
    ["g", 4, "Prices ___ (rise) and salaries aren't.", ["are rising"], "rise → rising: drop the e."],
    ["e", 2, "[Look!] [The cat] [is lieing] [on my bed].", 2, ["is lying"], "lie → lying."],
    ["e", 2, "[I] [am writting] [an email] [to my teacher].", 1, ["am writing"], "write → writing: drop the e, don't double the t."],
    ["e", 2, "[They] [are swiming] [in the sea].", 1, ["are swimming"], "swim → swimming: double the m."],
    ["e", 2, "[She] [is makeing] [a cake].", 1, ["is making"], "make → making: drop the e."],
    ["e", 2, "[The kids] [are runing] [in the park].", 1, ["are running"], "run → running: double the n."],
    ["e", 3, "[He] [is tieing] [his shoelaces].", 1, ["is tying"], "tie → tying."],
    ["e", 3, "[My sister] [is dying] [her hair] [purple].", 1, ["is dyeing"], "Colour = dye → dyeing; die → dying is about death."],
    ["e", 3, "[They] [are skying] [in the Alps] [this week].", 1, ["are skiing"], "ski → skiing."],
    ["m", 2, "Look! The children ___ in the river.", ["are swimming", "are swiming", "are swimeing", "is swimming"], "swim → swimming."],
    ["m", 3, "Grandma ___ her hair purple – she says it's fun!", ["is dyeing", "is dying", "is dyying", "dyeing"], "dye (colour) → dyeing."]
  ]);

  D.extend("past-simple", [
    ["g", 1, "We ___ (stop) for lunch at a small café.", ["stopped"], "One vowel + one consonant: double it: stopped."],
    ["g", 1, "The baby ___ (cry) all night.", ["cried"], "Consonant + y → ied: cried."],
    ["g", 1, "We ___ (enjoy) the concert a lot.", ["enjoyed"], "Vowel + y: just add -ed: enjoyed."],
    ["g", 1, "I ___ (pay) for the tickets online.", ["paid"], "pay → paid (irregular spelling)."],
    ["g", 1, "She ___ (say) goodbye and left.", ["said"], "say → said."],
    ["g", 2, "She ___ (plan) the whole trip herself.", ["planned"], "plan → planned: double the n."],
    ["g", 2, "We ___ (try) the new Thai restaurant.", ["tried"], "try → tried."],
    ["g", 2, "They ___ (hurry) to catch the train.", ["hurried"], "hurry → hurried."],
    ["g", 2, "My grandfather ___ (die) in 2010.", ["died"], "die → died (just add d)."],
    ["g", 2, "She ___ (dye) her hair blue last summer.", ["dyed"], "dye (colour) → dyed."],
    ["g", 2, "He ___ (lie) to his parents about the exam.", ["lied"], "lie (not tell the truth) → lied."],
    ["g", 2, "Two men ___ (rob) the bank on Friday.", ["robbed"], "rob → robbed: double the b."],
    ["g", 2, "I ___ (beg) him to stay, but he left.", ["begged"], "beg → begged."],
    ["g", 2, "She ___ (swim) across the lake.", ["swam"], "swim → swam (irregular)."],
    ["g", 2, "I ___ (ring) the bell, but nobody answered.", ["rang"], "ring → rang."],
    ["g", 2, "The Titanic ___ (sink) in 1912.", ["sank"], "sink → sank."],
    ["g", 2, "They ___ (obey) every rule.", ["obeyed"], "Vowel + y: just add -ed."],
    ["g", 3, "I ___ (prefer) the first film to the second.", ["preferred"], "preFER: stress on the last syllable, double the r."],
    ["g", 3, "He finally ___ (admit) he was wrong.", ["admitted"], "adMIT: double the t."],
    ["g", 3, "They ___ (travel) by train across Europe.", ["travelled", "traveled"], "travel → travelled (British) / traveled (American)."],
    ["g", 3, "He ___ (lay) the table for dinner.", ["laid"], "lay (put) → laid."],
    ["g", 3, "She ___ (regret) her decision immediately.", ["regretted"], "reGRET: double the t."],
    ["g", 3, "We ___ (visit) the Colosseum on our last day.", ["visited"], "VISit: stress on the first syllable, no doubling."],
    ["g", 3, "Everybody ___ (panic) when the lights went out.", ["panicked"], "panic → panicked: add k."],
    ["g", 3, "She ___ (cancel) the meeting at the last minute.", ["cancelled", "canceled"], "cancel → cancelled (British) / canceled (American)."],
    ["g", 3, "He ___ (quit) his job in March.", ["quit", "quitted"], "quit → quit."],
    ["g", 4, "The dog ___ (lie) down next to the fire and fell asleep.", ["lay"], "lie (rest) → lay → lain. Lay (put) → laid."],
    ["g", 4, "We ___ (picnic) in the park on Sunday.", ["picnicked"], "picnic → picnicked."],
    ["g", 4, "An accident ___ (occur) on the motorway this morning.", ["occurred"], "ocCUR: double the r."],
    ["g", 4, "They ___ (label) all the boxes before the move.", ["labelled", "labeled"], "label → labelled (British) / labeled (American)."],
    ["g", 5, "In his speech he ___ (refer) to the crisis only once.", ["referred"], "reFER: double the r."],
    ["e", 2, "[We] [stoped] [at a café] [for lunch].", 1, ["stopped"], "stop → stopped."],
    ["e", 2, "[The baby] [cryed] [all night].", 1, ["cried"], "cry → cried."],
    ["e", 2, "[I] [payed] [for the tickets] [online].", 1, ["paid"], "pay → paid."],
    ["e", 2, "[My grandmother] [dyed] [in 2015].", 1, ["died"], "die (stop living) → died; dye (colour) → dyed."],
    ["e", 3, "[She] [prefered] [the first version] [of the song].", 1, ["preferred"], "preFER → preferred."],
    ["e", 3, "[We] [visitted] [the museum] [yesterday].", 1, ["visited"], "VISit → visited (no doubling)."],
    ["e", 3, "[He] [layed] [the table] [for dinner].", 1, ["laid"], "lay → laid."],
    ["e", 3, "[Everybody] [paniced] [when] [the alarm went off].", 1, ["panicked"], "panic → panicked."],
    ["e", 4, "[The dog] [laid] [in the sun] [all afternoon].", 1, ["lay"], "lie (rest) → lay; lay (put) → laid."],
    ["m", 2, "We ___ the whole holiday ourselves.", ["planned", "planed", "planneed", "plannd"], "plan → planned."],
    ["m", 3, "She ___ to her parents about where she had been.", ["lied", "lay", "laid", "lyed"], "lie (not tell the truth) → lied."]
  ]);

  D.extend("past-continuous", [
    ["g", 2, "A man ___ (lie) on the beach when the storm started.", ["was lying"], "lie → lying."],
    ["g", 2, "I ___ (jog) in the park when I met Luca.", ["was jogging"], "jog → jogging."],
    ["g", 2, "The kids ___ (swim) when the lifeguard blew his whistle.", ["were swimming"], "swim → swimming."],
    ["g", 2, "She ___ (skate) on the frozen lake when the ice cracked.", ["was skating"], "skate → skating: drop the e."],
    ["g", 3, "She ___ (dye) her hair when the doorbell rang.", ["was dyeing"], "dye → dyeing (keep the e)."],
    ["g", 3, "He ___ (tie) his tie when he noticed a stain.", ["was tying"], "tie → tying."],
    ["g", 3, "The flowers ___ (die) because it hadn't rained for weeks.", ["were dying"], "die → dying."],
    ["g", 3, "People ___ (panic) and running towards the exits.", ["were panicking"], "panic → panicking."],
    ["g", 3, "They ___ (travel) through France when the car broke down.", ["were travelling", "were traveling"], "travel → travelling (British) / traveling (American)."],
    ["g", 4, "We ___ (picnic) by the lake when a swan stole our sandwiches.", ["were picnicking"], "picnic → picnicking."],
    ["e", 3, "[She] [was dying] [her old jeans] [black].", 1, ["was dyeing"], "Colour: dye → dyeing."],
    ["e", 3, "[People] [were panicing] [in the street].", 1, ["were panicking"], "panic → panicking."]
  ]);

  D.extend("present-perfect-simple", [
    ["g", 2, "My phone battery ___ (die) again.", ["has died"], "die → died."],
    ["g", 2, "We ___ (pay) all the bills this month.", ["have paid"], "pay → paid."],
    ["g", 2, "She ___ (dye) her hair pink!", ["has dyed"], "dye → dyed."],
    ["g", 2, "Who ___ (steal) my sandwich?", ["has stolen"], "steal → stole → stolen."],
    ["g", 2, "The government ___ (ban) plastic bags.", ["has banned"], "ban → banned."],
    ["g", 3, "___ (you / ever / ride) a camel?", ["Have you ever ridden"], "ride → rode → ridden."],
    ["g", 3, "We ___ (swim) in this lake many times.", ["have swum"], "swim → swam → swum."],
    ["g", 3, "___ (you / ever / shake) hands with a famous person?", ["Have you ever shaken"], "shake → shook → shaken."],
    ["g", 3, "The company ___ (cancel) the order.", ["has cancelled", "has canceled"], "cancel → cancelled (British) / canceled (American)."],
    ["g", 3, "Prices ___ (rise) again this month.", ["have risen"], "rise → rose → risen."],
    ["g", 4, "He ___ (lie) to me so many times that I don't trust him.", ["has lied"], "lie (not tell the truth) → lied."],
    ["g", 4, "They ___ (lay) the foundations of the new school.", ["have laid"], "lay (put) → laid → laid."],
    ["g", 5, "The letter ___ (lie) unopened on the desk for weeks.", ["has lain", "has been lying"], "lie (rest) → lay → lain."],
    ["e", 3, "[Have you] [ever] [rode] [a horse]?", 2, ["ridden"], "ride → rode → ridden."],
    ["e", 3, "[We] [have swam] [in this lake] [before].", 1, ["have swum"], "swim → swam → swum."]
  ]);

  D.extend("all-present", [
    ["g", 2, "My brother ___ (fix) his bike in the garage right now.", ["is fixing"], "Now: present continuous; fix → fixing."],
    ["g", 2, "She usually ___ (catch) the 8 o'clock bus.", ["catches"], "Routine: present simple; catch → catches."],
    ["g", 3, "I ___ (lie) on the sofa all afternoon. I feel lazy!", ["have been lying"], "Duration up to now: present perfect continuous; lie → lying."],
    ["g", 3, "Grandma ___ (dye) her hair every month.", ["dyes"], "A routine: present simple; dye → dyes."]
  ]);

  D.extend("all-past", [
    ["g", 3, "The cat ___ (lie) in the sun when I came home.", ["was lying"], "In progress: past continuous; lie → lying."],
    ["g", 3, "We ___ (travel) for hours before we found a hotel.", ["had been travelling", "had been traveling"], "Duration before a past point: past perfect continuous."],
    ["g", 4, "She ___ (lay) the table before the guests arrived.", ["had laid"], "Earlier: past perfect; lay → laid."]
  ]);
})(window.TenseDojo);
