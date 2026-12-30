/* Adjectives and Adverbs — more exercise types for the other points about adjectives and adverbs (lessons-2.js).
   Every battery practises one topic only. Formats: see english/basics/data/practice-1.js. */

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

/* ---------- much bigger, the more … the better ---------- */