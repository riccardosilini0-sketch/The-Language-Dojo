/* Comparatives and Superlatives — practice batteries (4): more exercise types for each topic.
   Every battery practises one topic only. The items of the former mixed batteries (Mixed practice, the sorting of
   types of comparison, the two mixed texts) are in the battery of their own topic; the two texts keep their titles
   and now practise one topic each. Formats: see english/basics/data/practice-1.js. */

/* ---------- bored or boring? ---------- */
P({ id: "edi-sort", lesson: "ed-ing", type: "sort", belt: 2, instr: "-ed or -ing? Choose the adjective that completes each phrase.", cats: ["-ed", "-ing"], items: [
  ["I'm ___ (bore) – there's nothing to do.", 0, "How I feel: [bored]."], ["What a ___ (bore) lesson!", 1, "The lesson causes the feeling: [boring]."],
  ["She was ___ (amaze) by the view.", 0, "How she felt: [amazed]."], ["The view was ___ (amaze).", 1, "The view causes the feeling: [amazing]."],
  ["a ___ (tire) journey", 1, "The journey makes you tired: [tiring]."], ["___ (tire) children", 0, "How the children feel: [tired]."],
  ["We were ___ (worry) about you.", 0, "How we felt: [worried]."], ["The news is ___ (worry).", 1, "The news causes worry: [worrying]."],
  ["a ___ (frighten) film", 1, "The film causes fear: [frightening]."], ["I'm ___ (frighten) of spiders.", 0, "How I feel: [frightened] of."],
  ["Are you ___ (interest) in history?", 0, "How you feel: [interested] in."], ["an ___ (embarrass) mistake", 1, "The mistake causes embarrassment: [embarrassing]."]
] });
P({ id: "edi-translate", lesson: "ed-ing", type: "translate", belt: 2, items: [
  T("Mi annoio.", "", ["I'm bored.", "I am bored.", "I'm getting bored."], "How I feel: [bored] (not boring: that would mean you are a boring person)."),
  T("Il viaggio è stato stancante.", "", ["The journey was tiring.", "The trip was tiring."], "The journey causes the feeling: [tiring]."),
  T("Sono molto interessata all'arte.", "", ["I'm very interested in art.", "I am very interested in art.", "I'm really interested in art."], "How I feel: [interested in]."),
  T("Che film emozionante!", "", ["What an exciting film!", "What an exciting movie!"], "The film causes the feeling: [exciting]."),
  T("Eravamo delusi dal risultato.", "", ["We were disappointed with the result.", "We were disappointed by the result.", "We were disappointed with the score."], "How we felt: [disappointed] with."),
  T("Le istruzioni sono confuse.", "", ["The instructions are confusing."], "The instructions cause confusion: [confusing] (confused = how a person feels)."),
  T("Ero sorpreso di vederla.", "", ["I was surprised to see her."], "How I felt: [surprised]."),
  T("È stata una situazione imbarazzante.", "", ["It was an embarrassing situation.", "That was an embarrassing situation."], "The situation: [embarrassing]."),
  T("Sei preoccupato per l'esame?", "", ["Are you worried about the exam?"], "How you feel: [worried about]."),
  T("La notizia è scioccante.", "", ["The news is shocking."], "The news causes the feeling: [shocking]; news takes a singular verb.")
] });
P({ id: "edi-text", lesson: "ed-ing", type: "text", belt: 2, title: "My first concert", instr: "Read the whole text first, then complete each gap with the -ed or the -ing adjective of the verb in brackets.",
  parts: [
    ["", "Last Saturday I went to my first concert. I was so {1} (excite) that I couldn't eat. The queue was long and {2} (bore), but when the band came on stage, the atmosphere was {3} (amaze). The singer told some {4} (amuse) stories between the songs."],
    ["", "At the end I was {5} (exhaust) but very happy. On the way home, though, I lost my phone – how {6} (annoy)! My parents weren't {7} (surprise): I lose everything! But the next day a woman called to say she had found it. I was so {8} (relieve)!"]
  ],
  gaps: [
    [["excited"], "How I felt: [excited]."], [["boring"], "The queue caused the feeling: [boring]."], [["amazing"], "The atmosphere: [amazing]."],
    [["amusing"], "The stories made people laugh: [amusing]."], [["exhausted"], "How I felt: [exhausted]."], [["annoying"], "The situation: how [annoying]!"],
    [["surprised"], "How my parents felt: [surprised]."], [["relieved"], "How I felt: [relieved]."]
  ] });

/* ---------- too, enough, so and such ---------- */
P({ id: "aa-text", lesson: "too-enough", type: "text", belt: 3, title: "A disappointing weekend", instr: "Read the whole text first, then complete each gap with too, enough, so or such.",
  parts: [
    ["", "Last weekend my friends and I went camping. On Saturday it was {1} cold that we couldn't sleep: our sleeping bags weren't warm {2}. On Sunday it rained {3} hard that the path to the lake turned into a river."],
    ["", "Still, it was {4} a funny experience that we want to try again. Next time we'll take bigger tents: ours were {5} small for four people. We also didn't have {6} food, so we were hungry all the time. And we'll choose a campsite that isn't {7} far from the village – it was {8} a long walk to the shop!"]
  ],
  gaps: [
    [["so"], "[so] + adjective + that."], [["enough"], "Adjective + [enough]."], [["so"], "[so] + adverb + that."], [["such"], "[such] a + adjective + noun."],
    [["too"], "More than the right amount: [too] small for four people."], [["enough"], "[enough] + noun."], [["too"], "A problem: [too] far."],
    [["such"], "[such] a + noun."]
  ] });
P({ id: "te-translate", lesson: "too-enough", type: "translate", belt: 3, items: [
  T("È troppo tardi.", "", ["It's too late.", "It is too late."], "More than is right: [too] + adjective."),
  T("Non sono abbastanza alto.", "", ["I'm not tall enough.", "I am not tall enough."], "Adjective + [enough]."),
  T("Era così stanco che si è addormentato.", "", ["He was so tired that he fell asleep.", "He was so tired he fell asleep."], "[so] + adjective + (that)."),
  T("È una ragazza così simpatica!", "", ["She's such a nice girl!", "She is such a nice girl!", "She's such a friendly girl!", "She is such a friendly girl!"], "[such] a + adjective + noun."),
  T("Non abbiamo abbastanza tempo.", "", ["We haven't got enough time.", "We don't have enough time."], "[enough] + noun."),
  T("Il caffè è troppo caldo da bere.", "", ["The coffee is too hot to drink."], "[too] + adjective + to-infinitive (no it at the end)."),
  T("C'era così tanta gente!", "", ["There were so many people!"], "Countable: [so many]."),
  T("Non corri abbastanza veloce.", "", ["You don't run fast enough.", "You aren't running fast enough."], "Adverb + [enough]."),
  T("Fa troppo freddo per uscire.", "", ["It's too cold to go out.", "It is too cold to go out."], "[too] + adjective + to-infinitive."),
  T("Ha fatto così tanti errori!", "lui", ["He made so many mistakes!", "He's made so many mistakes!", "He has made so many mistakes!"], "Countable: [so many].")
] });
P({ id: "te-errors", lesson: "too-enough", type: "correct", belt: 3, items: [
  ["I'm not enough old to drive.", ["I'm not old enough to drive.", "I am not old enough to drive."], "[enough] goes after the adjective."],
  ["It was so a good film.", ["It was such a good film."], "With a noun: [such] a good film."],
  ["The soup is too much hot.", ["The soup is too hot."], "[too] + adjective, without much."],
  ["She's such kind.", ["She's so kind.", "She is so kind."], "Adjective alone: [so] kind."],
  ["We haven't got money enough.", ["We haven't got enough money.", "We don't have enough money."], "[enough] goes before the noun."],
  ["It's too heavy for carry.", ["It's too heavy to carry.", "It is too heavy to carry."], "[too] + adjective + to-infinitive."],
  ["The box is too heavy for me to lift it.", ["The box is too heavy for me to lift."], "No object at the end: too heavy for me [to lift]."],
  ["It was such hot that we stayed inside.", ["It was so hot that we stayed inside.", "It was so hot we stayed inside."], "Adjective alone: [so] hot."],
  ["There were too much people.", ["There were too many people."], "Countable: [too many]."],
  ["He's very tired to work.", ["He's too tired to work.", "He is too tired to work."], "A problem that stops something: [too] tired to."]
] });

/* ---------- like or as? ---------- */
P({ id: "la-mc", lesson: "like-as", type: "mc", belt: 3, items: [
  ["She works ___ a teacher in a primary school.", ["as", "like", "how"], 0, "Her real job: [as] a teacher."],
  ["You look ___ your mother.", ["like", "as", "how"], 0, "Similar to: look [like] + noun."],
  ["Do ___ I say, not as I do!", ["as", "like", "same"], 0, "Before a clause, in careful English: [as] I say."],
  ["He swims ___ a fish.", ["like", "as", "how"], 0, "Similar to (he isn't a fish): [like]."],
  ["___ your teacher, I must tell you the truth.", ["As", "Like", "How"], 0, "In my role: [As] your teacher."],
  ["It tastes ___ chicken.", ["like", "as", "how"], 0, "Sense verbs + noun: tastes [like]."],
  ["I used my scarf ___ a pillow.", ["as", "like", "for"], 0, "Its function: [as] a pillow."],
  ["___ I told you, the shop is closed on Mondays.", ["As", "Like", "How"], 0, "Fixed phrase: [As] I told you."],
  ["Some sports, ___ tennis and golf, are expensive.", ["like", "as", "how"], 0, "Examples: [like] tennis (or such as)."],
  ["It sounds ___ a good idea.", ["like", "as", "how"], 0, "sound [like] + noun."]
] });
P({ id: "la-translate", lesson: "like-as", type: "translate", belt: 3, items: [
  T("Lavora come cameriere.", "lui", ["He works as a waiter."], "His real job: [as] a waiter."),
  T("Somigli a tuo padre.", "", ["You look like your father.", "You look like your dad."], "look [like] + noun."),
  T("Parla come un professore.", "ma non lo è", ["He talks like a teacher.", "He speaks like a teacher.", "She talks like a teacher.", "She speaks like a teacher."], "Similar, but not true: [like] a teacher."),
  T("Come ti ho detto, domani non c'è scuola.", "", ["As I told you, there's no school tomorrow.", "As I told you, there is no school tomorrow."], "[As] I told you."),
  T("Sembra una buona idea.", "", ["It sounds like a good idea.", "That sounds like a good idea."], "sound [like] + noun."),
  T("Usa la scatola come tavolo.", "", ["Use the box as a table."], "Its function: [as] a table."),
  T("Sa di fragola.", "", ["It tastes like strawberry.", "It tastes of strawberry.", "It tastes like strawberries.", "It tastes of strawberries."], "taste [like] / of + noun."),
  T("Come genitore, sono preoccupato.", "", ["As a parent, I'm worried.", "As a parent, I am worried."], "In my role: [As] a parent."),
  T("Mi piacciono gli sport come il nuoto.", "", ["I like sports like swimming.", "I like sports such as swimming."], "Examples: [like] / such as."),
  T("Corre come il vento.", "", ["He runs like the wind.", "She runs like the wind."], "Similar to: [like] the wind.")
] });
P({ id: "la-sort", lesson: "like-as", type: "sort", belt: 3, instr: "Like or as? Choose the word that completes each phrase.", cats: ["like", "as", "both are possible"], items: [
  ["work ___ a doctor", 1, "A real job: [as]."], ["fight ___ a lion", 0, "Similar to, not a real lion: [like]."], ["look ___ a model", 0, "look + noun: [like]."],
  ["___ a child, I lived in Rome", 1, "When I was a child: [as] a child."], ["smell ___ roses", 0, "Sense verb + noun: [like]."], ["use it ___ a knife", 1, "Its function: [as]."],
  ["___ I said before", 2, "Before a clause: [as] I said (like I said is common in speech)."], ["cities ___ London and Paris", 0, "Examples: [like] London and Paris (or such as); as alone is wrong here."],
  ["dress ___ a pirate", 0, "Similar to: [like] a pirate."], ["known ___ the Big Apple", 1, "A name or role: known [as]."]
] });

/* ---------- adverbs of frequency and word order ---------- */
P({ id: "ap-translate", lesson: "adverb-position", type: "translate", belt: 2, items: [
  T("Arrivo sempre in ritardo.", "", ["I'm always late.", "I am always late.", "I always arrive late."], "After be: I'm [always] late; before other verbs: I always arrive."),
  T("Non guardo quasi mai la TV.", "", ["I hardly ever watch TV.", "I rarely watch TV.", "I seldom watch TV."], "Before the main verb: [hardly ever] watch."),
  T("Di solito pranziamo alle una.", "", ["We usually have lunch at one.", "We usually have lunch at one o'clock.", "We usually eat lunch at one."], "Before the main verb: [usually] have."),
  T("È spesso stanca.", "", ["She's often tired.", "She is often tired."], "After be: is [often] tired."),
  T("Non sono mai stato a Londra.", "", ["I've never been to London.", "I have never been to London."], "Between auxiliary and verb: have [never] been."),
  T("A volte vado a scuola a piedi.", "", ["Sometimes I walk to school.", "I sometimes walk to school.", "Sometimes I go to school on foot.", "I sometimes go to school on foot."], "[sometimes]: before the verb or at the start."),
  T("Parla inglese molto bene.", "lei", ["She speaks English very well."], "Object first, then the adverb: speaks English [very well]."),
  T("Lo vedo ogni giorno.", "", ["I see him every day."], "Time phrases go at the end: [every day]."),
  T("Puoi sempre chiamarmi.", "", ["You can always call me.", "You can always phone me."], "After a modal: can [always] call."),
  T("Mio padre non beve mai caffè.", "", ["My father never drinks coffee.", "My dad never drinks coffee."], "Before the main verb: [never] drinks (no don't).")
] });
P({ id: "ap-rewrite", lesson: "adverb-position", type: "rewrite", belt: 2, instr: "Rewrite each sentence with the adverb in brackets in the correct position.", items: [
  ["I go to the gym. (twice a week)", ["I go to the gym twice a week."], "Time phrases at the end: [twice a week].", "I go"],
  ["She is late. (never)", ["She is never late.", "She's never late."], "After be: is [never] late.", "She"],
  ["We have lunch at home. (usually)", ["We usually have lunch at home."], "Before the main verb: [usually] have.", "We"],
  ["Have you been to Japan? (ever)", ["Have you ever been to Japan?"], "Between subject and past participle: have you [ever] been.", "Have you"],
  ["They play tennis. (well)", ["They play tennis well."], "After the object: play tennis [well].", "They play"],
  ["I can remember his name. (never)", ["I can never remember his name."], "After a modal: can [never] remember.", "I can"],
  ["My brother helps with the housework. (hardly ever)", ["My brother hardly ever helps with the housework."], "Before the main verb: [hardly ever] helps.", "My brother"],
  ["He drives his car. (carefully)", ["He drives his car carefully.", "He carefully drives his car."], "Manner, after the object: drives his car [carefully].", "He"],
  ["Are you tired in the morning? (often)", ["Are you often tired in the morning?"], "After be: are you [often] tired.", "Are you"],
  ["We have finished. (already)", ["We have already finished.", "We've already finished."], "Between auxiliary and verb: have [already] finished.", "We"]
] });

/* ---------- comparative of equality ---------- */
P({ id: "eq-order", lesson: "equality", type: "order", belt: 2, items: [
  ["as / tall / is / she / as / her / brother", ["She is as tall as her brother.", "Is she as tall as her brother?"], "[as] + adjective + [as]."],
  ["same / my / is / phone / the / as / yours", ["My phone is the same as yours."], "[the same as]."],
  ["similar / is / to / your / jacket / mine", ["Your jacket is similar to mine."], "[similar to]."],
  ["as / many / I / books / as / you / read", ["I read as many books as you."], "Countable: [as many] + noun + as."],
  ["as / much / he / eats / as / me", ["He eats as much as me."], "With a verb: [as much as]."],
  ["the / age / same / we / are", ["We are the same age."], "[the same] + noun."],
  ["different / Spanish / from / is / Italian", ["Spanish is different from Italian."], "[different from]."],
  ["fast / run / as / can / I / as / you", ["I can run as fast as you.", "Can I run as fast as you?"], "Adverb: [as fast as]."],
  ["as / quickly / possible / as / come", ["Come as quickly as possible."], "[as … as possible]."],
  ["as / old / as / my / grandmother / is / this / house", ["This house is as old as my grandmother.", "My grandmother is as old as this house.", "Is this house as old as my grandmother?"], "[as old as]."]
] });

/* ---------- comparative of superiority ---------- */
P({ id: "rev-text2", lesson: "comparatives", type: "text", belt: 2, title: "Two very different brothers", instr: "Read the whole text first, then complete each gap with the comparative of the adjective in brackets, or with than.",
  parts: [
    ["", "My brothers, Leo and Matteo, are twins, so they are the same age, but they are very different. Leo is two centimetres {1} (tall) than Matteo, and he's much {2} (sporty): he plays football, basketball and tennis."],
    ["", "Matteo is {3} (quiet) and {4} (serious) than Leo. His marks at school are {5} (good) than his brother's, but his handwriting is {6} (bad)! Leo's room is always {7} (messy) {8} Matteo's. And me? I'm the youngest, so I'm {9} (short) than both of them – for now!"]
  ],
  gaps: [
    [["taller"], "One syllable: [taller]."], [["sportier", "more sporty"], "Two syllables in -y: [sportier] (more sporty is also used)."], [["quieter", "more quiet"], "[quieter] (more quiet is also possible)."],
    [["more serious"], "Long adjective: [more serious]."], [["better"], "Irregular: good → [better]."], [["worse"], "Irregular: bad → [worse]."],
    [["messier"], "Consonant + y → -ier: [messier]."], [["than"], "Comparative + [than]."], [["shorter"], "One syllable: [shorter]."]
  ] });
P({ id: "cmp-translate", lesson: "comparatives", type: "translate", belt: 1, items: [
  T("Roma è più grande di Milano.", "", ["Rome is bigger than Milan.", "Rome is larger than Milan."], "One syllable, double the consonant: [bigger than]."),
  T("Mia sorella è più alta di me.", "", ["My sister is taller than me.", "My sister is taller than I am."], "[taller than]."),
  T("Questo esercizio è più difficile.", "", ["This exercise is more difficult.", "This exercise is harder."], "Long adjective: [more difficult]."),
  T("Oggi mi sento meglio.", "", ["I feel better today.", "Today I feel better."], "Irregular: good / well → [better]."),
  T("Il tempo è peggio di ieri.", "", ["The weather is worse than yesterday.", "The weather is worse than it was yesterday."], "Irregular: bad → [worse]."),
  T("Il tuo telefono è più caro del mio.", "", ["Your phone is more expensive than mine."], "Long adjective: [more expensive than]."),
  T("Sei più felice adesso?", "", ["Are you happier now?"], "Consonant + y → -ier: [happier]."),
  T("Il treno è più comodo dell'aereo.", "", ["The train is more comfortable than the plane.", "Trains are more comfortable than planes."], "[more comfortable than]."),
  T("La mia casa è più lontana della tua.", "", ["My house is further than yours.", "My house is farther than yours.", "My house is further away than yours.", "My house is farther away than yours."], "Irregular: far → [further / farther]."),
  T("Gli esami sono più facili quest'anno.", "", ["The exams are easier this year.", "Exams are easier this year."], "[easier].")
] });

/* ---------- comparative of inferiority ---------- */
P({ id: "inf-translate", lesson: "inferiority", type: "translate", belt: 2, items: [
  T("Il film non è bello come il libro.", "", ["The film isn't as good as the book.", "The film is not as good as the book.", "The movie isn't as good as the book.", "The film isn't so good as the book."], "[not as … as]."),
  T("Questo hotel è meno caro.", "", ["This hotel is less expensive.", "This hotel is cheaper."], "[less] + adjective, or cheaper."),
  T("Questo libro è meno interessante dell'altro.", "", ["This book is less interesting than the other one.", "This book isn't as interesting as the other one.", "This book is less interesting than the other."], "[less] + long adjective + than."),
  T("Non sono alto come te.", "", ["I'm not as tall as you.", "I am not as tall as you.", "I'm shorter than you."], "Short adjectives: [not as … as] is more natural than less tall."),
  T("Oggi fa meno freddo.", "", ["It's less cold today.", "It isn't as cold today.", "It's not as cold today.", "It's warmer today."], "[less cold] / not as cold / warmer."),
  T("La seconda parte era meno difficile.", "", ["The second part was less difficult.", "The second part was easier.", "The second part wasn't as difficult."], "[less difficult]."),
  T("Il mio zaino non è pesante come il tuo.", "", ["My backpack isn't as heavy as yours.", "My bag isn't as heavy as yours.", "My rucksack isn't as heavy as yours.", "My schoolbag isn't as heavy as yours."], "[not as heavy as]."),
  T("Questa strada è meno pericolosa.", "", ["This road is less dangerous.", "This road is safer."], "[less dangerous]."),
  T("Non è intelligente come pensa.", "lui", ["He isn't as clever as he thinks.", "He is not as clever as he thinks.", "He's not as clever as he thinks.", "He isn't as intelligent as he thinks.", "He's not as intelligent as he thinks."], "[not as … as] + clause."),
  T("Il pullman è meno comodo del treno.", "", ["The coach is less comfortable than the train.", "The bus is less comfortable than the train.", "The coach isn't as comfortable as the train.", "The bus isn't as comfortable as the train."], "[less comfortable than].")
] });

/* ---------- comparing adverbs ---------- */
P({ id: "adv-order", lesson: "adverbs", type: "order", belt: 3, items: [
  ["faster / runs / than / me / she", ["She runs faster than me."], "Adverb comparative: [faster than]."],
  ["more / carefully / drive / please", ["Please drive more carefully.", "Drive more carefully, please."], "Long adverb: [more carefully]."],
  ["better / he / English / speaks / than / I / do", ["He speaks English better than I do."], "well → [better]; the object before the adverb."],
  ["earlier / we / got / up / than / usual", ["We got up earlier than usual."], "early → [earlier]."],
  ["as / well / can't / I / cook / as / you", ["I can't cook as well as you."], "[as well as]."],
  ["more / slowly / you / speak / could", ["Could you speak more slowly?"], "[more slowly]."],
  ["worse / I / did / than / last / time", ["I did worse than last time."], "badly → [worse]."],
  ["less / often / we / now / meet", ["We meet less often now.", "Now we meet less often."], "[less often]."],
  ["the / hardest / works / in / she / the / class", ["She works the hardest in the class."], "Superlative adverb: [the hardest]."],
  ["harder / try / you / must", ["You must try harder.", "Must you try harder?"], "hard → [harder]."]
] });

/* ---------- comparatives with verbs and nouns ---------- */
P({ id: "vn-translate", lesson: "verbs-nouns", type: "translate", belt: 2, items: [
  T("Mi piace il tè più del caffè.", "", ["I like tea more than coffee.", "I like tea better than coffee.", "I prefer tea to coffee."], "Verb + object + [more than]."),
  T("Lei ha più amici di me.", "", ["She has more friends than me.", "She's got more friends than me.", "She has got more friends than me.", "She has more friends than I do."], "[more] + noun + than."),
  T("Abbiamo meno compiti oggi.", "", ["We have less homework today.", "We've got less homework today.", "We have got less homework today."], "Uncountable: [less] homework."),
  T("C'erano meno persone dell'anno scorso.", "", ["There were fewer people than last year."], "Countable: [fewer] people."),
  T("Mangia quanto me.", "lui", ["He eats as much as me.", "He eats as much as I do."], "[as much as] with a verb."),
  T("Ho tanti libri quanto te.", "", ["I've got as many books as you.", "I have as many books as you.", "I have got as many books as you."], "Countable: [as many] + noun + as."),
  T("Studio più di mio fratello.", "", ["I study more than my brother.", "I study more than my brother does."], "Verb + [more than]."),
  T("Dorme meno di prima.", "lei", ["She sleeps less than before.", "She sleeps less than she used to."], "Verb + [less than]."),
  T("Non ho tanto tempo quanto vorrei.", "", ["I haven't got as much time as I'd like.", "I don't have as much time as I'd like.", "I haven't got as much time as I would like.", "I don't have as much time as I would like."], "Uncountable: [as much] time as."),
  T("Spendo più soldi in vestiti che in libri.", "", ["I spend more money on clothes than on books.", "I spend more on clothes than on books."], "[more money] … [than].")
] });

/* ---------- the superlative ---------- */
P({ id: "sup-errors", lesson: "superlatives", type: "correct", belt: 2, items: [
  ["It's the most big city in Italy.", ["It's the biggest city in Italy.", "It is the biggest city in Italy."], "One syllable: [the biggest]."],
  ["She's the cleverest student of the class.", ["She's the cleverest student in the class.", "She is the cleverest student in the class."], "Places and groups: [in] the class."],
  ["This is the most good pizza I've ever had.", ["This is the best pizza I've ever had.", "This is the best pizza I have ever had."], "Irregular: good → [the best]."],
  ["Everest is highest mountain in the world.", ["Everest is the highest mountain in the world."], "A superlative needs [the]."],
  ["It was the worse day of my life.", ["It was the worst day of my life."], "bad → worse → [the worst]."],
  ["He's the more intelligent person I know.", ["He's the most intelligent person I know.", "He is the most intelligent person I know."], "Long adjective: [the most]."],
  ["It's one of the oldest city in Europe.", ["It's one of the oldest cities in Europe.", "It is one of the oldest cities in Europe."], "one of the + superlative + plural noun: [cities]."],
  ["This is the most easiest exercise.", ["This is the easiest exercise."], "Not both: [the easiest]."],
  ["She's the happyest girl in the world.", ["She's the happiest girl in the world.", "She is the happiest girl in the world."], "Consonant + y → [-iest]."],
  ["It's the less expensive phone in the shop.", ["It's the least expensive phone in the shop.", "It is the least expensive phone in the shop."], "Superlative of less: [the least]."]
] });
P({ id: "sup-translate", lesson: "superlatives", type: "translate", belt: 2, items: [
  T("È il giorno più bello della mia vita.", "", ["It's the best day of my life.", "It is the best day of my life.", "It's the most beautiful day of my life.", "This is the best day of my life."], "[the best] … of my life."),
  T("È la ragazza più alta della classe.", "", ["She's the tallest girl in the class.", "She is the tallest girl in the class.", "She's the tallest girl in her class."], "[the tallest] … [in] the class."),
  T("È il film più noioso che abbia mai visto.", "", ["It's the most boring film I've ever seen.", "It is the most boring film I have ever seen.", "It's the most boring movie I've ever seen.", "That's the most boring film I've ever seen."], "[the most boring] + present perfect with ever."),
  T("Roma è una delle città più antiche d'Europa.", "", ["Rome is one of the oldest cities in Europe."], "[one of the oldest] + plural noun + in."),
  T("Qual è il modo più veloce per arrivarci?", "", ["What's the quickest way to get there?", "What is the quickest way to get there?", "What's the fastest way to get there?", "What is the fastest way to get there?"], "[the quickest / fastest]."),
  T("È stato il peggior esame dell'anno.", "", ["It was the worst exam of the year.", "That was the worst exam of the year."], "bad → [the worst]."),
  T("Questo è il telefono meno caro.", "", ["This is the least expensive phone.", "This is the cheapest phone."], "[the least expensive] / the cheapest."),
  T("Chi è la persona più divertente che conosci?", "", ["Who's the funniest person you know?", "Who is the funniest person you know?"], "funny → [the funniest]."),
  T("È il negozio più vicino.", "", ["It's the nearest shop.", "It is the nearest shop.", "It's the closest shop.", "It is the closest shop."], "[the nearest / closest]."),
  T("Agosto è il mese più caldo.", "", ["August is the hottest month.", "August is the hottest month of the year."], "hot → [the hottest] (double t).")
] });
P({ id: "sup-text", lesson: "superlatives", type: "text", belt: 2, title: "A record-breaking country", instr: "Read the whole text first, then complete each gap with the superlative of the adjective in brackets.",
  parts: [
    ["", "Canada is one of {1} (large) countries in the world, but it has one of {2} (small) populations for its size. Its {3} (long) river, the Mackenzie, is over 4,000 kilometres long, and {4} (high) mountain, Mount Logan, is almost 6,000 metres high."],
    ["", "Many people think Toronto is {5} (beautiful) city, but for others Vancouver is {6} (good) place to live. Winter is {7} (bad) time to visit the north: it's {8} (cold) season, and the nights are {9} (dark) of the year. Summer is probably {10} (easy) time to travel around."]
  ],
  gaps: [
    [["the largest", "the biggest"], "[the largest]."], [["the smallest"], "[the smallest]."], [["longest"], "After a possessive, no the: its [longest] river."],
    [["the highest", "its highest"], "[the highest] mountain."], [["the most beautiful"], "Long adjective: [the most beautiful]."], [["the best"], "Irregular: good → [the best]."],
    [["the worst"], "Irregular: bad → [the worst]."], [["the coldest"], "[the coldest]."], [["the darkest"], "[the darkest]."], [["the easiest"], "Consonant + y → [the easiest]."]
  ] });

/* ---------- much bigger, the more … the better ---------- */
P({ id: "mod-errors", lesson: "modifiers", type: "correct", belt: 3, items: [
  ["It's very more expensive.", ["It's much more expensive.", "It's far more expensive.", "It's a lot more expensive."], "[much / far / a lot] + comparative."],
  ["More you study, more you learn.", ["The more you study, the more you learn."], "[The more …, the more …]."],
  ["Bigger it is, better it is.", ["The bigger it is, the better it is.", "The bigger, the better."], "[The …-er, the …-er]."],
  ["My new school is very bigger than my old one.", ["My new school is much bigger than my old one.", "My new school is far bigger than my old one.", "My new school is a lot bigger than my old one."], "Not very: [much] + comparative."],
  ["Can you speak a bit more slow?", ["Can you speak a bit more slowly?"], "Adverb: a bit [more slowly]."],
  ["The sooner we leave, the early we arrive.", ["The sooner we leave, the earlier we arrive.", "The sooner we leave, the earlier we'll arrive."], "Both parts need a comparative: [the earlier]."],
  ["It's getting more and more cold.", ["It's getting colder and colder.", "It is getting colder and colder."], "Short adjective: [colder and colder]."],
  ["This test is a lot of easier.", ["This test is a lot easier."], "[a lot] + comparative, without of."],
  ["He's more and more tall every year.", ["He's taller and taller every year.", "He is taller and taller every year.", "He gets taller every year."], "[taller and taller]."],
  ["The more I practise, the more good I get.", ["The more I practise, the better I get.", "The more I practice, the better I get."], "good → [better]."]
] });
P({ id: "mod-translate", lesson: "modifiers", type: "translate", belt: 3, items: [
  T("Oggi fa molto più freddo.", "", ["It's much colder today.", "Today it's much colder.", "It's a lot colder today.", "It's far colder today."], "[much] + comparative."),
  T("Puoi parlare un po' più piano?", "più lentamente", ["Can you speak a bit more slowly?", "Can you speak a little more slowly?", "Could you speak a bit more slowly?", "Could you speak a little more slowly?"], "[a bit] + comparative."),
  T("Più studi, più impari.", "", ["The more you study, the more you learn."], "[The more …, the more …]."),
  T("Il treno è molto più veloce dell'autobus.", "", ["The train is much faster than the bus.", "The train is far faster than the bus.", "The train is a lot faster than the bus."], "[much] + comparative + than."),
  T("Prima è, meglio è.", "", ["The sooner, the better."], "[The sooner, the better]."),
  T("Fa sempre più caldo.", "", ["It's getting hotter and hotter.", "It is getting hotter and hotter.", "It's getting warmer and warmer."], "[hotter and hotter]."),
  T("Questo è leggermente più caro.", "", ["This is slightly more expensive.", "This one is slightly more expensive.", "This is a bit more expensive.", "This is a little more expensive."], "[slightly] + comparative."),
  T("Diventa sempre più difficile.", "", ["It's getting more and more difficult.", "It is getting more and more difficult.", "It's getting harder and harder."], "Long adjective: [more and more difficult]."),
  T("Più dormo, più sono stanco.", "", ["The more I sleep, the more tired I am.", "The more I sleep, the more tired I feel.", "The more I sleep, the more tired I get."], "[The more …, the more tired …]."),
  T("Il secondo esame era molto meno difficile.", "", ["The second exam was much less difficult.", "The second exam was far less difficult.", "The second exam was a lot less difficult.", "The second exam was much easier."], "[much less] + adjective.")
] });
P({ id: "mod-order", lesson: "modifiers", type: "order", belt: 3, items: [
  ["much / is / better / this / one", ["This one is much better.", "Is this one much better?"], "[much] + comparative."],
  ["more / the / the / merrier", ["The more, the merrier."], "Fixed phrase: [The more, the merrier]."],
  ["far / is / expensive / more / it", ["It is far more expensive.", "Is it far more expensive?"], "[far] + comparative."],
  ["bit / a / taller / I'm / now", ["I'm a bit taller now."], "[a bit] + comparative."],
  ["and / colder / getting / it's / colder", ["It's getting colder and colder."], "[colder and colder]."],
  ["sooner / the / better / the", ["The sooner the better."], "[The sooner, the better]."],
  ["lot / a / this / is / easier / test", ["This test is a lot easier.", "Is this test a lot easier?"], "[a lot] + comparative."],
  ["slightly / it's / cheaper / online", ["It's slightly cheaper online."], "[slightly] + comparative."],
  ["more / and / more / popular / becoming / it's", ["It's becoming more and more popular."], "[more and more] + long adjective."],
  ["even / is / worse / the / second / film", ["The second film is even worse.", "Is the second film even worse?"], "[even] + comparative: worse than you expected."]
] });
