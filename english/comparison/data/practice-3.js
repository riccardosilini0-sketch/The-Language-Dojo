/* Adjectives and Adverbs — practice for the lessons added in December 2026 (lessons-2.js).
   Formats: see english/basics/data/practice-1.js. */

/* ---------- -ed and -ing adjectives ---------- */
P({ id: "edi-mc", lesson: "ed-ing", type: "mc", belt: 2, items: [
  ["The film was so ___ that I fell asleep.", ["boring", "bored"], 0, "The film causes the feeling: [boring]."],
  ["I'm ___ in learning Japanese.", ["interested", "interesting"], 0, "How I feel: [interested] in."],
  ["We walked for six hours. It was very ___.", ["tiring", "tired"], 0, "The walk causes the feeling: [tiring]."],
  ["Why do you look so ___? Is something wrong?", ["worried", "worrying"], 0, "How you feel: [worried]."],
  ["The end of the book was really ___. I didn't expect it at all.", ["surprising", "surprised"], 0, "The end causes surprise: [surprising]."],
  ["I was so ___ when I fell over in front of the whole class!", ["embarrassed", "embarrassing"], 0, "How I felt: [embarrassed]."],
  ["These instructions are very ___. I don't understand them.", ["confusing", "confused"], 0, "The instructions cause confusion: [confusing]."],
  ["The children are ___ because tomorrow is their birthday party.", ["excited", "exciting"], 0, "How they feel: [excited]."],
  ["Our holiday was a bit ___: it rained every day.", ["disappointing", "disappointed"], 0, "The holiday causes disappointment: [disappointing]."],
  ["After a hot bath I always feel very ___.", ["relaxed", "relaxing"], 0, "How I feel: [relaxed]."]
] });
P({ id: "edi-gap", lesson: "ed-ing", type: "gap", belt: 2, instr: "Complete the sentences with the -ed or the -ing adjective of the verb in brackets.", items: [
  ["I'm ___ (bore). There's nothing to do here.", [["bored"]], "How I feel: [bored]."],
  ["It's an ___ (interest) idea. Let's try it.", [["interesting"]], "The idea: [interesting]."],
  ["The news was very ___ (shock). Nobody expected it.", [["shocking"]], "The news causes shock: [shocking]."],
  ["She was ___ (amaze) by the view from the top.", [["amazed"]], "How she felt: [amazed] by."],
  ["Don't watch that film. It's really ___ (frighten).", [["frightening"]], "The film causes fear: [frightening]."],
  ["My parents were very ___ (please) with my report.", [["pleased"]], "How they felt: [pleased] with."],
  ["Learning a new language can be ___ (frustrate) at first.", [["frustrating"]], "The activity causes the feeling: [frustrating]."],
  ["I'm ___ (exhaust). I've been working all day.", [["exhausted"]], "How I feel: [exhausted]."],
  ["The museum was ___ (fascinate). We stayed all morning.", [["fascinating"]], "The museum: [fascinating]."],
  ["Were you ___ (annoy) when he arrived late again?", [["annoyed"]], "How you felt: [annoyed]."]
] });
P({ id: "edi-errors", lesson: "ed-ing", type: "correct", belt: 3, items: [
  ["I'm really exciting about the trip.", ["I'm really excited about the trip.", "I am really excited about the trip."], "How I feel: [excited] about."],
  ["The lesson was so bored.", ["The lesson was so boring."], "The lesson causes boredom: [boring]."],
  ["Are you interesting in art?", ["Are you interested in art?"], "How you feel: [interested in]."],
  ["It was a very tired journey.", ["It was a very tiring journey."], "The journey: [tiring]."],
  ["She was disappointing with her result.", ["She was disappointed with her result."], "How she felt: [disappointed] with."],
  ["What an embarrassed situation!", ["What an embarrassing situation!"], "The situation: [embarrassing]."],
  ["I was very surprising to see him there.", ["I was very surprised to see him there."], "How I felt: [surprised]."],
  ["The rules of this game are confused.", ["The rules of this game are confusing."], "The rules cause confusion: [confusing]."]
] });
P({ id: "edi-check", lesson: "ed-ing", type: "mc", belt: 3, title: "Bored or boring? – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["I'm not ___ in football at all.", ["interested", "interesting", "interest"], 0, "[interested in]."],
  ["It was an ___ experience: I'll never forget it.", ["amazing", "amazed", "amaze"], 0, "The experience: [amazing]."],
  ["He's so ___! He talks about his car all the time.", ["boring", "bored", "bore"], 0, "Other people get bored with him: [boring]."],
  ["We were ___ to hear that the concert was cancelled.", ["disappointed", "disappointing", "disappoint"], 0, "How we felt: [disappointed]."],
  ["The situation is ___. We need to do something.", ["worrying", "worried", "worry"], 0, "The situation causes worry: [worrying]."],
  ["I always get ___ before exams.", ["nervous", "nervousing", "nervoused"], 0, "Nervous has no -ed / -ing form."],
  ["Thanks for the lovely evening. It was very ___.", ["relaxing", "relaxed", "relax"], 0, "The evening: [relaxing]."],
  ["Don't be ___: it's only a small spider.", ["scared", "scary", "scaring"], 0, "How you feel: [scared] (the spider is scary)."],
  ["The ending of the film was quite ___.", ["confusing", "confused", "confuse"], 0, "The ending: [confusing]."],
  ["Everyone was ___ by her speech.", ["impressed", "impressive", "impressing"], 0, "How they felt: [impressed] (the speech was impressive)."]
] });

/* ---------- too, enough, so, such ---------- */
P({ id: "te-gap", lesson: "too-enough", type: "gap", belt: 3, instr: "Complete the sentences with too or enough and the word in brackets.", items: [
  ["I can't drink this tea. It's ___ (hot).", [["too hot"]], "More than necessary: [too hot]."],
  ["He can't drive yet. He isn't ___ (old).", [["old enough"]], "Less than necessary: [not old enough]."],
  ["Can you speak up? You aren't speaking ___ (loudly).", [["loudly enough"]], "Adverb + [enough]."],
  ["These shoes are ___ (small) for me. I need a bigger size.", [["too small"]], "[too small]."],
  ["Is the water ___ (warm) to swim in?", [["warm enough"]], "[warm enough] to."],
  ["She's ___ (young) to watch that film. It's for adults.", [["too young"]], "[too young] to."],
  ["We didn't leave ___ (early), so we missed the train.", [["early enough"]], "[early enough]."],
  ["This bag is ___ (heavy) for me to carry.", [["too heavy"]], "[too heavy] for me to carry."],
  ["My marks weren't ___ (good) to get into that school.", [["good enough"]], "[good enough] to."],
  ["You're driving ___ (fast)! Slow down!", [["too fast"]], "[too fast]."]
] });
P({ id: "te-sosuch", lesson: "too-enough", type: "gap", belt: 3, instr: "Complete the sentences with so or such (a / an).", items: [
  ["It was ___ lovely day that we had lunch outside.", [["such a"]], "[such a] + adjective + singular noun."],
  ["The film was ___ long that I fell asleep.", [["so"]], "[so] + adjective."],
  ["They're ___ nice people. You'll like them.", [["such"]], "Plural noun: [such] + adjective + noun, no article."],
  ["Why are you ___ angry with me?", [["so"]], "[so] + adjective."],
  ["I've never seen ___ beautiful sunset.", [["such a"]], "[such a] beautiful sunset."],
  ["We had ___ good weather on holiday!", [["such"]], "Uncountable noun: [such] good weather."],
  ["She spoke ___ quickly that I didn't understand.", [["so"]], "[so] + adverb."],
  ["It was ___ interesting book that I read it in two days.", [["such an"]], "[such an] + vowel sound."],
  ["There were ___ many people that we couldn't get in.", [["so"]], "[so many] + noun."],
  ["You're ___ good friend. Thank you!", [["such a"]], "[such a] good friend."]
] });
P({ id: "te-transform", lesson: "too-enough", type: "transform", belt: 4, items: [
  ["The box is very heavy. I can't lift it.", "TOO", "The box is", "for me to lift.", ["too heavy"], "[too heavy] for me to lift."],
  ["She's sixteen. She can't vote.", "ENOUGH", "She isn't", "to vote.", ["old enough"], "[not old enough] to."],
  ["The film was so exciting.", "SUCH", "It was", "film.", ["such an exciting"], "[such an exciting] film."],
  ["It was such a cold night that the lake froze.", "SO", "The night was", "the lake froze.", ["so cold that", "so cold"], "[so cold (that)]."],
  ["The water is too cold to swim in.", "ENOUGH", "The water isn't", "to swim in.", ["warm enough"], "too cold = [not warm enough]."],
  ["He's too short to play basketball.", "TALL", "He isn't", "to play basketball.", ["tall enough"], "too short = [not tall enough]."],
  ["They are very kind people.", "SO", "They are", ".", ["so kind"], "Without a noun: [so kind]."],
  ["The coffee was so strong that I couldn't sleep.", "SUCH", "It was", "that I couldn't sleep.", ["such strong coffee"], "Uncountable noun: [such strong coffee]."]
] });
P({ id: "te-check", lesson: "too-enough", type: "mc", belt: 3, title: "Too, enough, so and such – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["I'm not ___ to reach the top shelf.", ["tall enough", "enough tall", "too tall"], 0, "Adjective + [enough]."],
  ["It's ___ cold to go swimming today.", ["too", "enough", "such"], 0, "A problem: [too] cold to."],
  ["We had ___ fun at the party!", ["such", "so", "such a"], 0, "Uncountable noun: [such] fun."],
  ["The music was ___ loud that we couldn't talk.", ["so", "such", "too"], 0, "Result: [so] + adjective + that."],
  ["Have you got ___ to buy the tickets?", ["enough money", "money enough", "too money"], 0, "[enough] + noun."],
  ["It's ___ expensive for me. I can't afford it.", ["too", "so", "enough"], 0, "[too] expensive for me."],
  ["She's ___ clever girl!", ["such a", "so", "such"], 0, "[such a] + adjective + noun."],
  ["This soup isn't hot ___.", ["enough", "too", "so"], 0, "[not hot enough]."],
  ["He ran ___ fast that nobody could catch him.", ["so", "such", "too"], 0, "[so] + adverb + that."],
  ["The questions were ___ for me to answer.", ["too difficult", "difficult enough", "so difficult"], 0, "[too difficult for me to] answer."]
] });

/* ---------- like or as ---------- */
P({ id: "la-gap", lesson: "like-as", type: "gap", belt: 3, instr: "Complete the sentences with like or as.", items: [
  ["My sister works ___ a nurse in a big hospital.", [["as"]], "Her real job: [as] a nurse."],
  ["He eats ___ a horse!", [["like"]], "Similar to: [like] a horse (he isn't one)."],
  ["___ I told you yesterday, the meeting is at three.", [["As"]], "Before a clause: [As] I told you."],
  ["What's the weather ___ in Scotland in May?", [["like"]], "[What's it like?]"],
  ["That sounds ___ a great plan.", [["like"]], "[sound like] + noun."],
  ["I used my scarf ___ a pillow on the train.", [["as"]], "Its function: [as] a pillow."],
  ["Your trainers are the same ___ mine.", [["as"]], "[the same as]."],
  ["She looks just ___ her mother.", [["like"]], "[look like] + person."],
  ["___ your doctor, I advise you to rest.", [["As"]], "In my role: [As] your doctor."],
  ["Do it exactly ___ I showed you.", [["as"]], "Before a clause: [as] I showed you."]
] });
P({ id: "la-errors", lesson: "like-as", type: "correct", belt: 3, items: [
  ["He worked like a waiter last summer.", ["He worked as a waiter last summer."], "His real job: [as] a waiter."],
  ["You look as a film star!", ["You look like a film star!"], "Similar appearance: [look like]."],
  ["My phone is the same like yours.", ["My phone is the same as yours."], "[the same as]."],
  ["It smells as smoke in here.", ["It smells like smoke in here."], "[smell like] + noun."],
  ["She sings as a bird.", ["She sings like a bird."], "A comparison with something similar: [like] a bird."],
  ["I play sports such like tennis and basketball.", ["I play sports such as tennis and basketball.", "I play sports like tennis and basketball."], "Examples: [such as] (or like)."]
] });

/* ---------- adverbs and word order ---------- */
P({ id: "ap-order", lesson: "adverb-position", type: "order", belt: 2, instr: "Put the words in the correct order to make a sentence.", items: [
  ["always / I / at seven / get up", ["I always get up at seven."], "Before the main verb: [always get up]."],
  ["late / is / never / she", ["She is never late."], "After be: [is never]."],
  ["been / have / to Japan / never / I", ["I have never been to Japan."], "After the first auxiliary: [have never been]."],
  ["often / we / to the cinema / go", ["We often go to the cinema.", "Often we go to the cinema.", "We go to the cinema often."], "[often go]."],
  ["English / speaks / very well / he", ["He speaks English very well."], "Verb + object + [very well]."],
  ["football / on Saturdays / usually / they / play", ["They usually play football on Saturdays.", "Usually they play football on Saturdays."], "[usually play] … on Saturdays."],
  ["finished / already / I've / my homework", ["I've already finished my homework."], "[already] after the auxiliary."],
  ["twice a week / swimming / go / I", ["I go swimming twice a week."], "Frequency expressions at the [end]."],
  ["still / she / with her parents / lives", ["She still lives with her parents."], "[still] before the main verb."],
  ["can / you / call me / always", ["You can always call me."], "After the modal: [can always call]."]
] });
P({ id: "ap-errors", lesson: "adverb-position", type: "correct", belt: 2, items: [
  ["I go always to bed at ten.", ["I always go to bed at ten."], "[always] before the main verb."],
  ["He usually is very busy.", ["He is usually very busy.", "He's usually very busy."], "After be: [is usually]."],
  ["I like very much this song.", ["I like this song very much."], "Not between the verb and the object."],
  ["We have been never to Spain.", ["We have never been to Spain.", "We've never been to Spain."], "[have never been]."],
  ["She plays well the guitar.", ["She plays the guitar well."], "Verb + object + adverb: [plays the guitar well]."],
  ["I every day walk to school.", ["I walk to school every day."], "[every day] at the end."],
  ["Do you go often to concerts?", ["Do you often go to concerts?"], "[often] before the main verb."],
  ["He doesn't eat never meat.", ["He never eats meat.", "He doesn't ever eat meat."], "One negative only: [never eats] (or doesn't ever eat)."]
] });
P({ id: "ap-check", lesson: "adverb-position", type: "mc", belt: 3, title: "Adverbs and word order – Check yourself", instr: "Choose the correct sentence. Then read the explanations of the answers you got wrong.", items: [
  ["Which sentence is correct?", ["I rarely watch TV.", "I watch rarely TV.", "Rarely I watch TV."], 0, "[rarely] before the main verb."],
  ["Which sentence is correct?", ["They are always friendly.", "They always are friendly.", "Always they are friendly."], 0, "After be: [are always]."],
  ["Which sentence is correct?", ["I've just seen your brother.", "I've seen just your brother.", "I just have seen your brother."], 0, "After the auxiliary: [have just seen]."],
  ["Which sentence is correct?", ["She drives very carefully.", "She very carefully drives.", "She drives carefully very."], 0, "Manner at the end: [drives very carefully]."],
  ["Which sentence is correct?", ["We visit our grandparents once a month.", "We once a month visit our grandparents.", "We visit once a month our grandparents."], 0, "Frequency expressions at the end."],
  ["Which sentence is correct?", ["He also speaks French.", "He speaks also French.", "Also he speaks French."], 0, "[also] before the main verb."],
  ["Which sentence is correct?", ["She sang beautifully at the concert last night.", "She sang at the concert beautifully last night.", "She sang last night beautifully at the concert."], 0, "Manner → place → time."],
  ["Which sentence is correct?", ["You should never lie to your friends.", "You never should lie to your friends.", "You should lie never to your friends."], 0, "After the modal: [should never lie]."]
] });

/* ---------- review ---------- */
P({ id: "aa-text", lesson: "review", type: "text", belt: 3, title: "A disappointing weekend", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A disappointing weekend"],
    ["", "Last weekend my friends and I went camping. We were really {1} (excite) about it, but the weekend was quite {2} (disappoint). On Saturday it was {3} cold that we couldn't sleep: our sleeping bags weren't warm {4}. On Sunday it rained, and the walk to the lake was very {5} (tire)."],
    ["", "Still, it was {6} a funny experience that we want to try again. Next time we'll {7} check the weather forecast before we leave, and we'll take bigger tents: ours were {8} small for four people. Marco, who works {9} a mountain guide, has promised to come with us. He knows the mountains {10} the back of his hand."]
  ],
  gaps: [
    [["excited"], "How we felt: [excited]."], [["disappointing"], "The weekend: [disappointing]."], [["so"], "[so] cold that."], [["enough"], "[warm enough]."], [["tiring"], "The walk: [tiring]."],
    [["such"], "[such a] funny experience."], [["always", "definitely", "first"], "An adverb before the main verb: [always] check."], [["too"], "[too] small for four people."], [["as"], "His real job: [as] a guide."], [["like"], "A comparison: [like] the back of his hand."]
  ] });
