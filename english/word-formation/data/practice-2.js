/* Word Formation — practice (2): verb suffixes, adverbs, negative prefixes, prefixes of degree, time and position. */

/* ---------- verb suffixes ---------- */
P({ id: "verbs-wf", lesson: "verbs", type: "wf", belt: 4, items: [
  ["The council plans to ___ the old railway station.", "MODERN", ["modernise", "modernize"], "verb", "After plans to we need a verb: modern → [modernise] / modernize (make modern)."],
  ["Could you ___ what you mean? I'm a bit confused.", "CLEAR", ["clarify"], "verb", "Make clear: spelling change clear → [clarify]."],
  ["They're going to ___ the road to reduce traffic jams.", "WIDE", ["widen"], "verb", "Make wider: wide → [widen]."],
  ["My teacher always ___ me to ask questions.", "COURAGE", ["encourages"], "verb (3rd person)", "en- + courage = [encourage]; the subject my teacher needs -s."],
  ["Please ___ the main points in no more than 50 words.", "SUMMARY", ["summarise", "summarize"], "verb", "Imperative: summary → [summarise] / summarize (y → ise)."],
  ["Doing exercise regularly will ___ your heart.", "STRONG", ["strengthen"], "verb", "Will + verb; two changes: strong → strength → [strengthen]."],
  ["This new software will ___ us to work from home.", "ABLE", ["enable"], "verb", "Will + verb + us to: [enable] (make able)."],
  ["We need to ___ the instructions: nobody understands them.", "SIMPLE", ["simplify"], "verb", "Make simple: [simplify]."],
  ["Can you help me ___ these words for the test?", "MEMORY", ["memorise", "memorize"], "verb", "Help me + verb: memory → [memorise] / memorize."],
  ["I'd like to ___ for being so late.", "APOLOGY", ["apologise", "apologize"], "verb", "Would like to + verb: apology → [apologise] / apologize."],
  ["The rain has ___ the ground, so the match is off.", "SOFT", ["softened"], "verb (past participle)", "Has + past participle: soft → soften → [softened]."],
  ["A good coach knows how to ___ the players.", "MOTIVE", ["motivate"], "verb", "How to + verb: motive → [motivate]."]
] });
P({ id: "verbs-mc", lesson: "verbs", type: "mc", belt: 4, items: [
  ["We should ___ the meeting: it's far too long.", ["shorten", "short", "shortage"], 0, "Make shorter: [shorten]."],
  ["Scientists ___ animals into groups.", ["classify", "classise", "classen"], 0, "Class → [classify]."],
  ["The photographer will ___ the photo for the exhibition.", ["enlarge", "largen", "largify"], 0, "Make larger: [enlarge] (prefix en-)."],
  ["The company ___ its products on TV and online.", ["advertises", "advertisizes", "advertifies"], 0, "Advertise is always spelt [-ise]."],
  ["Pollution ___ many species of birds.", ["endangers", "dangerises", "dangerifies"], 0, "Put in danger: [endanger]."],
  ["Please ___ us if you change your address.", ["notify", "notise", "noten"], 0, "Note → [notify] (inform officially)."],
  ["The new law aims to ___ women in the workplace.", ["empower", "powerise", "enpower"], 0, "Before p the prefix is [em-]: empower."],
  ["Don't ___ your sister: she's doing her best.", ["criticise", "critic", "criticism"], 0, "Don't + verb: [criticise] (criticize)."],
  ["The government wants to ___ the healthcare system.", ["privatise", "privatify", "privaten"], 0, "Private → [privatise] (privatize): -ise with adjectives in -al / -ate / -ic."],
  ["Heavy traffic can ___ the problem of air pollution.", ["worsen", "worsify", "worsise"], 0, "Make worse: [worsen]."],
  ["Did the hotel ___ your booking?", ["confirm", "confirmise", "confirmate"], 0, "Some verbs have no suffix: [confirm] (noun: confirmation)."],
  ["The teacher tried to ___ the importance of reading.", ["emphasise", "emphasify", "emphasen"], 0, "Emphasis → [emphasise] (emphasize)."]
] });
P({ id: "verbs-correct", lesson: "verbs", type: "correct", belt: 4, items: [
  ["They want to wide the bridge.", ["They want to widen the bridge."], "Wide is an adjective; the verb is [widen]."],
  ["Can you simple the text for younger readers?", ["Can you simplify the text for younger readers?"], "Simple → [simplify]."],
  ["My parents courage me to study abroad.", ["My parents encourage me to study abroad."], "The verb needs en-: [encourage]."],
  ["We need to modern our website.", ["We need to modernise our website.", "We need to modernize our website."], "Modern → [modernise] / modernize."],
  ["The doctor advized me to rest.", ["The doctor advised me to rest."], "Advise is always spelt [-ise]."],
  ["This exercise will strong your legs.", ["This exercise will strengthen your legs."], "Strong → strength → [strengthen]."],
  ["Can you clearify this point?", ["Can you clarify this point?"], "The spelling changes: [clarify]."],
  ["The new rules will able us to finish earlier.", ["The new rules will enable us to finish earlier."], "Make able: [enable]."],
  ["She tried to short the dress.", ["She tried to shorten the dress."], "Make shorter: [shorten]."],
  ["I must apology to my friend.", ["I must apologise to my friend.", "I must apologize to my friend."], "Apology is the noun; the verb is [apologise] / apologize."]
] });

/* ---------- adverbs ---------- */
P({ id: "adv-wf", lesson: "adverbs", type: "wf", belt: 3, items: [
  ["She closed the door ___ so as not to wake the baby.", "QUIET", ["quietly"], "adverb", "How she closed it: adverb [quietly]."],
  ["The children played ___ in the garden.", "HAPPY", ["happily"], "adverb", "y → [ily]: happily."],
  ["You can ___ walk to the station from here.", "EASY", ["easily"], "adverb", "Adverb before the verb walk: [easily]."],
  ["Please hold the baby ___.", "GENTLE", ["gently"], "adverb", "-le → -ly: [gently]."],
  ["Prices have risen ___ this year.", "DRAMATIC", ["dramatically"], "adverb", "-ic → [-ically]."],
  ["___, nobody was hurt in the accident.", "LUCK", ["luckily"], "adverb (comment)", "Comment adverb at the start: luck → lucky → [luckily]."],
  ["I'm ___ sorry for what I said.", "TRUE", ["truly"], "adverb", "True drops the e: [truly]."],
  ["Despite all the problems, the project was ___ successful.", "SURPRISE", ["surprisingly"], "adverb", "Before an adjective: surprise → surprising → [surprisingly]. Despite all the problems shows the success was not expected, so not unsurprisingly."],
  ["He ___ forgot his keys again!", "PROBABLE", ["probably"], "adverb", "-le → -ly: [probably]."],
  ["I'm not ___ sure what happened.", "COMPLETE", ["completely"], "adverb", "Keep the e: [completely]."],
  ["She answered all the questions ___ and got full marks.", "CORRECT", ["correctly"], "adverb", "How she answered; full marks shows the answers were right: [correctly]."],
  ["We ___ believe that everyone deserves a second chance.", "STRONG", ["strongly"], "adverb", "Adverb before believe: [strongly]."]
] });
P({ id: "adv-mc", lesson: "adverbs", type: "mc", belt: 4, items: [
  ["I've been feeling very tired ___.", ["lately", "late", "latest"], 0, "Recently: [lately]."],
  ["She can ___ walk after the accident: she needs help.", ["hardly", "hard", "hardy"], 0, "Almost not: [hardly]."],
  ["He's a ___ respected doctor.", ["highly", "high", "height"], 0, "Very, very much (before a participle): [highly]."],
  ["We arrived ___ and missed the start of the film.", ["late", "lately", "lateness"], 0, "Not on time: [late]."],
  ["She works very ___ to support her family.", ["hard", "hardly", "hardily"], 0, "With effort: [hard]."],
  ["Children under five travel ___.", ["free", "freely", "freedom"], 0, "Without paying: [free]. Freely = without limits (speak freely)."],
  ["I ___ missed the bus: I caught it by one second.", ["nearly", "near", "nearby"], 0, "Almost: [nearly]."],
  ["The audience was ___ teenagers.", ["mostly", "most", "almost"], 0, "Mainly: [mostly]."],
  ["She plays the piano very ___.", ["well", "good", "goodly"], 0, "Adverb of good: [well]."],
  ["He spoke to me in a very ___ way.", ["friendly", "friendlily", "friend"], 0, "Friendly is an adjective with no adverb: [in a friendly way]."],
  ["The plane flew ___ over the city.", ["low", "lowly", "lowness"], 0, "Low is both adjective and adverb: [low]."],
  ["The results were ___ wrong.", ["basically", "basicly", "basic"], 0, "-ic → [-ically]: basically."]
] });
P({ id: "adv-correct", lesson: "adverbs", type: "correct", belt: 4, items: [
  ["He drives very careful.", ["He drives very carefully."], "After the verb drives: adverb [carefully]."],
  ["You speak English very good.", ["You speak English very well."], "The adverb of good is [well]."],
  ["I worked hardly all day.", ["I worked hard all day."], "With effort = [hard]."],
  ["Have you seen any good films late?", ["Have you seen any good films lately?", "Have you seen any good films recently?"], "Recently = [lately]."],
  ["The test was surprising easy.", ["The test was surprisingly easy."], "Before an adjective we need an adverb: [surprisingly]."],
  ["She sang beautifuly.", ["She sang beautifully."], "beautiful + ly = [beautifully] (double l)."],
  ["He answered angryly.", ["He answered angrily."], "y → i: [angrily]."],
  ["Scientificly, this is not possible.", ["Scientifically, this is not possible."], "-ic → [-ically]."],
  ["It's high unlikely that he'll come.", ["It's highly unlikely that he'll come.", "It is highly unlikely that he will come.", "It's highly unlikely that he will come."], "Very = [highly]."],
  ["She is true sorry.", ["She is truly sorry."], "The adverb of true is [truly] (no e)."]
] });

/* ---------- negative prefixes ---------- */
P({ id: "neg-wf", lesson: "negative", type: "wf", belt: 3, items: [
  ["It's ___ to finish all this work today.", "POSSIBLE", ["impossible"], "adjective (negative)", "Before p: [im-]."],
  ["Parking here is ___: you'll get a fine.", "LEGAL", ["illegal"], "adjective (negative)", "You'll get a fine: not legal. Before l: [il-]."],
  ["I'm afraid I ___ with you completely.", "AGREE", ["disagree"], "verb (negative)", "Opposite action: [disagree]."],
  ["The waiter was so ___ that we left without paying the tip.", "POLITE", ["impolite"], "adjective (negative)", "We left without a tip: [impolite]."],
  ["This is an ___ verb: the past is went.", "REGULAR", ["irregular"], "adjective (negative)", "Before r: [ir-]."],
  ["I think you ___ me: I said Tuesday, not Thursday.", "UNDERSTAND", ["misunderstood"], "verb (past)", "Understood wrongly: [mis-]; past tense."],
  ["___ is a serious problem here: one young person in four has no job.", "EMPLOY", ["unemployment"], "noun (negative)", "Having no job: two changes, un- + employ + -ment = [unemployment]."],
  ["Take the chicken out of the freezer to ___ it.", "FROST", ["defrost"], "verb", "Remove the ice: [de-]."],
  ["Don't be so ___! The bus will be here soon.", "PATIENT", ["impatient"], "adjective (negative)", "Before p: [im-]."],
  ["It was ___ of him to take the money.", "HONEST", ["dishonest"], "adjective (negative)", "Taking money is not honest: [dishonest]."],
  ["The details are ___: let's focus on the main idea.", "RELEVANT", ["irrelevant"], "adjective (negative)", "Before r: [ir-]."],
  ["The children ___ all day and the teacher was exhausted.", "BEHAVE", ["misbehaved"], "verb (past)", "Behaved badly: [misbehaved]."]
] });
P({ id: "neg-mc", lesson: "negative", type: "mc", belt: 4, items: [
  ["His handwriting is completely ___.", ["illegible", "unlegible", "inlegible"], 0, "Before l: [il-]."],
  ["This sweater is ___: it only cost ten euros.", ["inexpensive", "unexpensive", "disexpensive"], 0, "Expensive takes [in-]."],
  ["The magician made the rabbit ___.", ["disappear", "unappear", "misappear"], 0, "Opposite action: [disappear]."],
  ["Be careful: some of the figures in the report are ___.", ["inaccurate", "unaccurate", "misaccurate"], 0, "Accurate takes [in-]."],
  ["I'm sorry, I ___ the situation completely.", ["misjudged", "disjudged", "unjudged"], 0, "Judged wrongly: [mis-]."],
  ["He's very ___: he still behaves like a teenager.", ["immature", "inmature", "unmature"], 0, "Before m: [im-]."],
  ["The restaurant has a ___ area outside.", ["non-smoking", "dissmoking", "unsmoking"], 0, "Not for smokers: [non-]."],
  ["I ___ my suitcase as soon as I got home.", ["unpacked", "dispacked", "depacked"], 0, "Reverse the action of packing: [un-]."],
  ["It's ___ to leave children alone at home.", ["irresponsible", "inresponsible", "unresponsible"], 0, "Before r: [ir-]."],
  ["The title of the article is ___: the story is not about money at all.", ["misleading", "disleading", "unleading"], 0, "Gives a wrong idea: [misleading]."],
  ["Most people ___ waiting in long queues.", ["dislike", "unlike", "mislike"], 0, "The opposite of like (verb): [dislike]. Unlike is a preposition."],
  ["His theory is completely ___.", ["illogical", "unlogical", "inlogical"], 0, "Before l: [il-]."]
] });
P({ id: "neg-correct", lesson: "negative", type: "correct", belt: 4, items: [
  ["It's unpossible to sleep with this noise.", ["It's impossible to sleep with this noise.", "It is impossible to sleep with this noise."], "Before p: [im-]."],
  ["Don't be so unpatient!", ["Don't be so impatient!", "Do not be so impatient!"], "Before p: [im-]."],
  ["This information is unrelevant.", ["This information is irrelevant."], "Before r: [ir-]."],
  ["I unagree with the decision.", ["I disagree with the decision."], "Agree takes [dis-]."],
  ["Selling alcohol to children is unlegal.", ["Selling alcohol to children is illegal."], "Before l: [il-]."],
  ["Sorry, I disunderstood your question.", ["Sorry, I misunderstood your question."], "Understood wrongly: [mis-]."],
  ["This trip was unnecesary.", ["This trip was unnecessary."], "un + necessary: [unnecessary] (double n, one c)."],
  ["The figures in the article were unaccurate.", ["The figures in the article were inaccurate."], "Accurate takes [in-]."],
  ["She was very dissatisfyed with the service.", ["She was very dissatisfied with the service."], "dis + satisfied: [dissatisfied] (double s, y → i)."],
  ["He is a very unresponsible driver.", ["He is a very irresponsible driver."], "Before r: [ir-]."]
] });

/* ---------- prefixes of degree, time, repetition and position ---------- */
P({ id: "deg-wf", lesson: "degree", type: "wf", belt: 4, items: [
  ["I made so many mistakes that I had to ___ the essay.", "WRITE", ["rewrite"], "verb", "Write again: [re-]."],
  ["The pasta is ___: it's too soft.", "COOK", ["overcooked"], "adjective (participle)", "Cooked too much: [over-] + -ed."],
  ["Nurses are often ___ for the work they do.", "PAY", ["underpaid"], "adjective (participle)", "Not paid enough: [under-] + paid (irregular)."],
  ["The film is in French with English ___.", "TITLE", ["subtitles"], "noun (plural)", "Text under the picture: [sub-]; plural."],
  ["We should never ___ the power of a good team.", "ESTIMATE", ["underestimate"], "verb", "Think something is smaller than it is: [under-]."],
  ["She was born in 1946 and grew up in the ___ years.", "WAR", ["post-war", "postwar"], "adjective", "Born in 1946, after the Second World War: [post-]."],
  ["The museum is famous for its ___ cave paintings.", "HISTORY", ["prehistoric"], "adjective", "Two changes: pre- + history + -ic = [prehistoric]."],
  ["The ___ conference brought together experts from 40 countries.", "NATION", ["international"], "adjective", "Between nations: inter- + nation + -al = [international]."],
  ["Thanks for your ___: we couldn't have done it without you.", "OPERATE", ["cooperation", "co-operation"], "noun", "Working together: co- + operate + -ion = [cooperation]."],
  ["The trains are always ___ in the morning.", "CROWD", ["overcrowded"], "adjective", "Too full: [over-] + crowded."],
  ["In this town, cats ___ people!", "NUMBER", ["outnumber"], "verb", "Are more numerous than: [out-]."],
  ["Can I ___ my water bottle here?", "FILL", ["refill"], "verb", "Fill again: [re-]."]
] });
P({ id: "deg-mc", lesson: "degree", type: "mc", belt: 5, items: [
  ["Most critics think the film is ___: it deserves more attention.", ["underrated", "overrated", "rerated"], 0, "Not appreciated enough: [under-]."],
  ["I think he ___ to the criticism: it wasn't so serious.", ["overreacted", "underreacted", "outreacted"], 0, "Reacted too strongly: [over-]."],
  ["The benefits of the plan ___ the risks.", ["outweigh", "overweigh", "underweigh"], 0, "Are greater than: [outweigh]."],
  ["She's doing a ___ course in engineering.", ["postgraduate", "pregraduate", "subgraduate"], 0, "After a first degree: [post-]."],
  ["The meeting has been ___ until next week.", ["postponed", "overponed", "reponed"], 0, "Moved to a later time: [postpone]."],
  ["Many animals and plants ___ in this forest.", ["coexist", "outexist", "subexist"], 0, "Live together: [co-]."],
  ["The library books are ___: you have to pay a fine.", ["overdue", "underdue", "postdue"], 0, "Late (after the date): [overdue]."],
  ["The village children go to a ___ before primary school.", ["preschool", "postschool", "subschool"], 0, "Before school: [pre-]."],
  ["We need to ___ our strategy: it isn't working.", ["rethink", "overthink", "outthink"], 0, "Think again, in a new way: [re-]."],
  ["The city's ___ system is the oldest in the world.", ["underground", "overground", "subground"], 0, "The metro: [underground]."],
  ["Grandma ___ all her brothers and sisters.", ["outlived", "overlived", "relived"], 0, "Lived longer than: [out-]."],
  ["The company has a large ___ in Spain.", ["subsidiary", "subsidy", "subdivision"], 0, "A company owned by another company: [subsidiary]. A subsidy is money from the state."]
] });
