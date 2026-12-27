/* Conditionals — practice batteries (4): more exercise types for each topic.
   Every battery practises one topic only. The items of the former mixed battery "All the conditionals" are in the
   battery of their own topic; "The day everything went wrong" keeps its title and now practises the third
   conditional, and its other gaps are items in their own topics. Formats: see english/basics/data/practice-1.js. */

/* ---------- zero and first conditional ---------- */
P({ id: "zf-gap0", lesson: "zero-first", type: "gap", belt: 2, instr: "Complete the zero conditional sentences with the present simple of the verbs in brackets.", items: [
  ["If you mix red and blue, you ___ (get) purple.", [["get"]], "A fact that is always true: zero conditional, present simple + present simple."],
  ["If you heat ice, it ___ (melt).", [["melts"]], "A scientific fact: [melts]."],
  ["If I ___ (drink) coffee after six, I can't sleep.", [["drink"]], "Something that always happens to me: [drink]."],
  ["Plants ___ (die) if they don't get any water.", [["die"]], "A general truth: [die]."],
  ["If you ___ (press) this button, the machine starts.", [["press"]], "Instructions: [press]."],
  ["My dog ___ (bark) if somebody rings the doorbell.", [["barks"]], "A habit: [barks]."],
  ["If you don't water them, the plants ___ (turn) yellow.", [["turn"]], "A general truth: [turn]."],
  ["When it ___ (rain), the streets get flooded.", [["rains"]], "when = every time: [rains]."]
] });

/* ---------- first or second conditional? ---------- */
P({ id: "fs-sort", lesson: "first-second", type: "sort", belt: 3, instr: "First or second conditional? Decide how likely each situation is for the speaker.", cats: ["first: a real possibility", "second: unlikely or imaginary"], items: [
  ["If it rains tomorrow, we'll stay at home.", 0, "A real possibility: [first], if + present, will."], ["If I won the lottery, I'd buy a boat.", 1, "Very unlikely: [second], if + past, would."],
  ["If you study, you'll pass.", 0, "A real possibility: [first]."], ["If I were a bird, I'd fly to Africa.", 1, "Impossible: [second]."],
  ["If she calls, I'll tell her.", 0, "She may call: [first]."], ["If I had more time, I'd learn Chinese.", 1, "I haven't got the time: [second]."],
  ["If we miss the bus, we'll walk.", 0, "It could happen: [first]."], ["If I lived in London, I'd go to the theatre every week.", 1, "I don't live there: [second]."],
  ["If you don't hurry, you'll be late.", 0, "A real risk: [first]."], ["If dogs could talk, what would they say?", 1, "Imaginary: [second]."]
] });
P({ id: "fs-translate", lesson: "first-second", type: "translate", belt: 3, items: [
  T("Se piove, restiamo a casa.", "è possibile", ["If it rains, we'll stay at home.", "If it rains, we will stay at home.", "If it rains, we'll stay home.", "We'll stay at home if it rains."], "A real possibility: [first conditional]."),
  T("Se piovesse, resteremmo a casa.", "è improbabile", ["If it rained, we would stay at home.", "If it rained, we'd stay at home.", "If it rained, we'd stay home.", "We'd stay at home if it rained."], "Unlikely: [second conditional]."),
  T("Se vinco, ti offro la cena.", "", ["If I win, I'll buy you dinner.", "If I win, I will buy you dinner.", "I'll buy you dinner if I win."], "A real possibility: [first]."),
  T("Se vincessi, ti offrirei la cena.", "", ["If I won, I'd buy you dinner.", "If I won, I would buy you dinner.", "I'd buy you dinner if I won."], "Unlikely: [second]."),
  T("Se avessi un cane, lo porterei a passeggio ogni giorno.", "", ["If I had a dog, I'd take it for a walk every day.", "If I had a dog, I would take it for a walk every day.", "If I had a dog, I'd walk it every day.", "If I had a dog, I would walk it every day."], "Imaginary: [second]."),
  T("Se lo vedo, glielo dico.", "", ["If I see him, I'll tell him.", "If I see him, I will tell him.", "I'll tell him if I see him."], "A real possibility: [first]."),
  T("Se fossi in te, non lo farei.", "", ["If I were you, I wouldn't do it.", "If I were you, I would not do it.", "If I was you, I wouldn't do it.", "I wouldn't do it if I were you."], "Advice: [If I were you]."),
  T("Se non ti sbrighi, perderai il treno.", "", ["If you don't hurry, you'll miss the train.", "If you don't hurry up, you'll miss the train.", "If you do not hurry, you will miss the train.", "You'll miss the train if you don't hurry."], "A real risk: [first].")
] });
P({ id: "fs-errors", lesson: "first-second", type: "correct", belt: 3, items: [
  ["If it will rain, we'll stay at home.", ["If it rains, we'll stay at home.", "If it rains, we will stay at home."], "After if: present simple, not will."],
  ["If I would have more money, I'd travel.", ["If I had more money, I'd travel.", "If I had more money, I would travel."], "After if: past simple, not would."],
  ["If I won the lottery, I will buy a house.", ["If I won the lottery, I would buy a house.", "If I won the lottery, I'd buy a house."], "Second conditional: past + [would]."],
  ["If you study hard, you would pass.", ["If you study hard, you'll pass.", "If you study hard, you will pass."], "First conditional: present + [will]."],
  ["If I am you, I'd say sorry.", ["If I were you, I'd say sorry.", "If I were you, I would say sorry.", "If I was you, I'd say sorry."], "Advice: [If I were you]."],
  ["We'll go to the beach if it would be sunny.", ["We'll go to the beach if it's sunny.", "We'll go to the beach if it is sunny.", "We will go to the beach if it is sunny."], "After if: present simple."],
  ["If she knew the answer, she tells us.", ["If she knew the answer, she would tell us.", "If she knew the answer, she'd tell us."], "Second conditional: [would tell]."],
  ["What will you do if you lost your phone?", ["What would you do if you lost your phone?", "What will you do if you lose your phone?"], "Match the forms: would + lost, or will + lose."]
] });
P({ id: "fs-dialogue", lesson: "first-second", type: "text", belt: 3, title: "Weekend plans", instr: "Read the whole dialogue first, then complete each gap with the correct form of the verb in brackets: first or second conditional.",
  parts: [
    ["Nina", "What are you doing this weekend?"],
    ["Paul", "If the weather {1} (be) good, I'll go climbing with my brother."],
    ["Nina", "Lucky you! If I {2} (have) a brother who climbed, I'd go with him every weekend. What if it rains?"],
    ["Paul", "If it rains, we {3} (go) to the climbing wall in town instead."],
    ["Nina", "I'd love to try. If I {4} (not / be) so scared of heights, I'd come with you."],
    ["Paul", "Come to the wall on Sunday! If you {5} (come), I'll show you the basics."],
    ["Nina", "OK! But if I {6} (fall), you'll catch me, right?"],
    ["Paul", "Of course. And if you {7} (enjoy) it, you can join our club."]
  ],
  gaps: [
    [["is", "'s"], "A real possibility: first conditional, if + [is]."], [["had"], "Imaginary, she has no such brother: second conditional, [had]."],
    [["'ll go", "will go"], "First conditional: [will go]."], [["weren't", "wasn't", "were not", "was not"], "Imaginary: second conditional, [weren't]."],
    [["come"], "A real possibility: [come]."], [["fall"], "First conditional: [fall]."], [["enjoy"], "First conditional: [enjoy]."]
  ] });

/* ---------- second conditional ---------- */
P({ id: "sc-translate", lesson: "second", type: "translate", belt: 3, items: [
  T("Se avessi più tempo, leggerei di più.", "", ["If I had more time, I would read more.", "If I had more time, I'd read more.", "I'd read more if I had more time."], "[If + past simple, would + base form]."),
  T("Cosa faresti se vincessi un milione?", "", ["What would you do if you won a million?", "What would you do if you won a million euros?", "If you won a million, what would you do?"], "[What would you do if …]?"),
  T("Se sapessi la risposta, te la direi.", "", ["If I knew the answer, I would tell you.", "If I knew the answer, I'd tell you."], "[If I knew …, I'd tell …]."),
  T("Se abitassimo al mare, nuoteremmo ogni giorno.", "", ["If we lived by the sea, we would swim every day.", "If we lived by the sea, we'd swim every day.", "If we lived at the seaside, we'd swim every day."], "[If we lived …, we'd swim …]."),
  T("Non lo farei se fossi in te.", "", ["I wouldn't do it if I were you.", "I would not do it if I were you.", "I wouldn't do that if I were you.", "I wouldn't do it if I was you."], "[if I were you]."),
  T("Se potessi volare, andrei in Giappone.", "", ["If I could fly, I would go to Japan.", "If I could fly, I'd go to Japan."], "[If I could …, I'd …]."),
  T("Se non piovesse, usciremmo.", "", ["If it wasn't raining, we would go out.", "If it weren't raining, we would go out.", "If it didn't rain, we would go out.", "If it wasn't raining, we'd go out.", "If it weren't raining, we'd go out."], "[If it weren't raining, we'd go out]."),
  T("Sarebbe meglio se partissimo adesso.", "", ["It would be better if we left now.", "It'd be better if we left now."], "[It would be better if] + past.")
] });

/* ---------- third conditional ---------- */
P({ id: "review-text", lesson: "third", type: "text", belt: 4, title: "The day everything went wrong", instr: "Read the whole text first, then complete each gap with the correct form of the verb in brackets: third conditional.",
  parts: [
    ["", "Last Monday was a disaster. I forgot to set my alarm, and if I {1} (set) it, I wouldn't have woken up at 8.15. I ran to the bus stop, but the bus had just left. If I {2} (leave) five minutes earlier, I {3} (catch) it."],
    ["", "I arrived at school during the maths test. If I {4} (be) on time, I {5} (finish) it. And I left my lunch at home: if my mum {6} (not / call) me, I {7} (not / know) where it was all day!"]
  ],
  gaps: [
    [["had set", "'d set"], "Third conditional: if + past perfect [had set]."], [["had left", "'d left"], "if + past perfect: [had left]."],
    [["would have caught", "'d have caught"], "Result: [would have caught]."], [["had been", "'d been"], "if + past perfect: [had been]."],
    [["would have finished", "'d have finished", "could have finished"], "Result: [would have finished]."], [["hadn't called", "had not called"], "Negative: [hadn't called]."],
    [["wouldn't have known", "would not have known"], "Negative result: [wouldn't have known]."]
  ] });

/* ---------- mixed conditionals ---------- */
P({ id: "mx-translate", lesson: "mixed", type: "translate", belt: 5, items: [
  T("Se fossi andato a letto prima, ora non sarei così stanco.", "", ["If I had gone to bed earlier, I wouldn't be so tired now.", "If I'd gone to bed earlier, I wouldn't be so tired now.", "If I had gone to bed earlier, I would not be so tired now."], "Past condition, present result: [had gone …, wouldn't be]."),
  T("Se parlassi inglese, avrei ottenuto quel lavoro.", "", ["If I spoke English, I would have got that job.", "If I spoke English, I'd have got that job.", "If I could speak English, I would have got that job.", "If I spoke English, I would have gotten that job."], "Present condition, past result: [spoke …, would have got]."),
  T("Se avessimo preso quel treno, ora saremmo a Roma.", "", ["If we had taken that train, we would be in Rome now.", "If we'd taken that train, we'd be in Rome now.", "If we had caught that train, we would be in Rome now."], "[had taken …, would be]."),
  T("Se non fosse così timida, sarebbe venuta alla festa.", "", ["If she wasn't so shy, she would have come to the party.", "If she weren't so shy, she would have come to the party.", "If she wasn't so shy, she'd have come to the party.", "If she weren't so shy, she'd have come to the party."], "[weren't …, would have come]."),
  T("Se avessi studiato medicina, ora sarei un medico.", "", ["If I had studied medicine, I would be a doctor now.", "If I'd studied medicine, I'd be a doctor now.", "If I had studied medicine, I'd be a doctor now."], "[had studied …, would be]."),
  T("Se avessi più soldi, ti avrei prestato la macchina.", "non ho la macchina perché non ho soldi", ["If I had more money, I would have lent you the car.", "If I had more money, I'd have lent you the car.", "If I had more money, I would have lent you my car."], "[had …, would have lent]."),
  T("Se non avessi perso il telefono, ora potrei chiamarla.", "", ["If I hadn't lost my phone, I could call her now.", "If I had not lost my phone, I could call her now.", "If I hadn't lost my phone, I would be able to call her now."], "[hadn't lost …, could call]."),
  T("Se fosse una persona più organizzata, non avrebbe dimenticato l'esame.", "lui", ["If he was more organised, he wouldn't have forgotten the exam.", "If he were more organised, he wouldn't have forgotten the exam.", "If he were a more organised person, he wouldn't have forgotten the exam.", "If he was a more organised person, he wouldn't have forgotten the exam."], "[were …, wouldn't have forgotten].")
] });
P({ id: "mx-errors", lesson: "mixed", type: "correct", belt: 5, items: [
  ["If I had gone to bed earlier, I wouldn't have been so tired now.", ["If I had gone to bed earlier, I wouldn't be so tired now.", "If I'd gone to bed earlier, I wouldn't be so tired now."], "now = a present result: [wouldn't be]."],
  ["If I didn't miss the plane, I would be in Paris now.", ["If I hadn't missed the plane, I would be in Paris now.", "If I had not missed the plane, I would be in Paris now.", "If I hadn't missed the plane, I'd be in Paris now."], "A past condition: [hadn't missed]."],
  ["If she was braver, she would apply for the job last year.", ["If she was braver, she would have applied for the job last year.", "If she were braver, she would have applied for the job last year."], "last year = a past result: [would have applied]."],
  ["If we would have taken a map, we wouldn't be lost now.", ["If we had taken a map, we wouldn't be lost now.", "If we'd taken a map, we wouldn't be lost now."], "After if: past perfect [had taken]."],
  ["If I had learnt to drive, I can drive you home now.", ["If I had learnt to drive, I could drive you home now.", "If I'd learnt to drive, I could drive you home now.", "If I had learned to drive, I could drive you home now."], "Present result: [could drive]."],
  ["If he weren't so lazy, he would pass the exam yesterday.", ["If he weren't so lazy, he would have passed the exam yesterday.", "If he wasn't so lazy, he would have passed the exam yesterday."], "yesterday = past result: [would have passed]."]
] });

/* ---------- unless, in case, I wish, if only ---------- */
P({ id: "uw-translate", lesson: "unless-wish", type: "translate", belt: 4, items: [
  T("Magari sapessi cantare!", "", ["I wish I could sing!", "If only I could sing!"], "A wish about now: [I wish I could]."),
  T("Vorrei non averlo detto.", "", ["I wish I hadn't said it.", "I wish I hadn't said that.", "I wish I had not said it.", "If only I hadn't said it."], "A regret about the past: [I wish I hadn't] + past participle."),
  T("Non vengo a meno che tu non venga con me.", "", ["I won't come unless you come with me.", "I'm not coming unless you come with me.", "I will not come unless you come with me."], "[unless] = if … not, + present."),
  T("Porta l'ombrello nel caso piova.", "", ["Take an umbrella in case it rains.", "Take your umbrella in case it rains."], "[in case] + present simple."),
  T("Vorrei che smettessi di lamentarti.", "", ["I wish you would stop complaining.", "I wish you'd stop complaining."], "Annoyance: [I wish you would] stop."),
  T("Se solo avessi più tempo!", "", ["If only I had more time!", "I wish I had more time!"], "[If only] + past simple."),
  T("Vorrei vivere al mare.", "magari!", ["I wish I lived by the sea.", "I wish I lived at the seaside.", "If only I lived by the sea."], "[I wish] + past simple."),
  T("A meno che non piova, giochiamo fuori.", "", ["Unless it rains, we'll play outside.", "We'll play outside unless it rains.", "Unless it rains, we will play outside."], "[Unless] + present.")
] });

/* ---------- the unreal past ---------- */
P({ id: "up-translate", lesson: "unreal-past", type: "translate", belt: 5, items: [
  T("È ora che tu vada a letto.", "", ["It's time you went to bed.", "It is time you went to bed.", "It's high time you went to bed.", "It's time for you to go to bed."], "[It's time] + past simple."),
  T("Preferirei che tu non fumassi qui.", "", ["I'd rather you didn't smoke here.", "I would rather you didn't smoke here.", "I'd prefer it if you didn't smoke here."], "[would rather] + person + past simple."),
  T("Si comporta come se fosse il capo.", "lui", ["He behaves as if he were the boss.", "He behaves as if he was the boss.", "He acts as if he were the boss.", "He acts as if he was the boss.", "He behaves like he's the boss."], "[as if] + past simple: not true."),
  T("Era ora che ce lo dicessero!", "", ["It was about time they told us!", "It was high time they told us!", "It was time they told us!", "About time they told us!"], "[It was about time] + past."),
  T("Preferirei restare qui.", "", ["I'd rather stay here.", "I would rather stay here."], "Same subject: [would rather] + base form."),
  T("Sembra che abbia visto un fantasma.", "lei", ["She looks as if she has seen a ghost.", "She looks as if she had seen a ghost.", "She looks as though she has seen a ghost.", "She looks like she's seen a ghost."], "[as if] + present perfect / past perfect."),
  T("Supponiamo che tu perda il lavoro: cosa faresti?", "", ["Suppose you lost your job: what would you do?", "Suppose you lost your job, what would you do?", "Supposing you lost your job, what would you do?"], "[Suppose] + past simple."),
  T("È ora di partire.", "", ["It's time to leave.", "It is time to leave.", "It's time to go.", "It's time we left.", "It's time we went."], "[It's time to] + base form / It's time we left.")
] });
