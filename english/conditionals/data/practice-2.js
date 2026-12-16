/* Conditionals — more practice (November 2026). Same formats as practice-1.js. */

/* ---------- zero and first ---------- */
P({ id: "zf-translate", lesson: "zero-first", type: "translate", belt: 2, items: [
  T("Se piove, restiamo a casa.", "", ["If it rains, we'll stay at home.", "If it rains, we will stay at home.", "If it rains, we'll stay home.", "We'll stay at home if it rains."], "[if + present, will]."),
  T("Se scaldi il ghiaccio, si scioglie.", "", ["If you heat ice, it melts."], "Zero conditional."),
  T("Se vedi Marco, digli di chiamarmi.", "", ["If you see Marco, tell him to call me.", "If you see Marco, ask him to call me."], "if + present, imperative."),
  T("Ti chiamo quando arrivo.", "", ["I'll call you when I arrive.", "I'll call you when I get there.", "I'll phone you when I arrive."], "[when] + present."),
  T("Se non studi, non passerai l'esame.", "", ["If you don't study, you won't pass the exam.", "If you do not study, you will not pass the exam.", "Unless you study, you won't pass the exam."], "if + present, won't.")
] });
P({ id: "zf-text", lesson: "zero-first", type: "text", belt: 2, title: "A note from Mum", instr: "Read the note first, then complete the gaps with the correct form of the verbs in brackets.",
  parts: [
    ["#", "A note from Mum"],
    ["", "Hi Sara! I'm at work until 7. If you {1} (be) hungry when you get home, there's some pasta in the fridge. If you {2} (heat) it for two minutes, it {3} (be) ready."],
    ["", "If Grandma {4} (call), tell her I {5} (phone) her tonight. And please take the dog out: if he {6} (not / go) out by 5, he {7} (start) barking!"],
    ["", "If you {8} (finish) your homework early, you can watch TV. See you later! Mum"]
  ],
  gaps: [
    [["are"], "if + present."], [["heat"], "Zero conditional: present."], [["is"], "Zero conditional: present."],
    [["calls"], "if + present."], [["'ll phone", "will phone", "'ll call", "will call"], "Result: [will]."],
    [["doesn't go", "does not go"], "if + present negative."], [["'ll start", "will start", "starts"], "Result: [will start]."], [["finish"], "if + present."]
  ] });

/* ---------- second ---------- */
P({ id: "sc-text", lesson: "second", type: "text", belt: 3, title: "If I ruled the school", instr: "Read the whole text first, then complete the gaps with the correct form of the verbs in brackets.",
  parts: [
    ["#", "If I ruled the school"],
    ["", "If I {1} (be) the head teacher, I would change lots of things. First of all, lessons {2} (start) at ten, because nobody can think at eight in the morning. If students {3} (sleep) more, they would learn better."],
    ["", "If I {4} (have) more money, I {5} (build) a swimming pool and a recording studio. And if teachers {6} (give) less homework, we {7} (have) more time for sport and music."],
    ["", "Of course, if I really {8} (run) the school, I {9} (probably / make) lots of mistakes. But it's nice to dream!"]
  ],
  gaps: [
    [["were", "was"], "Second conditional: [were]."], [["would start", "'d start", "could start"], "[would start]."], [["slept"], "[slept]."],
    [["had"], "[had]."], [["would build", "'d build"], "[would build]."], [["gave"], "[gave]."], [["would have", "'d have", "could have"], "[would have]."],
    [["ran"], "[ran]."], [["would probably make", "'d probably make"], "[would probably make]."]
  ] });

/* ---------- third ---------- */
P({ id: "th-text", lesson: "third", type: "text", belt: 4, title: "The day everything went wrong", instr: "Read the whole text first, then complete the gaps with the correct form of the verbs in brackets.",
  parts: [
    ["#", "The day everything went wrong"],
    ["", "Last Monday was a disaster. My alarm didn't go off. If it {1} (go) off, I {2} (not / miss) the bus. If I {3} (catch) the bus, I {4} (arrive) on time for my maths test."],
    ["", "Because I was late, the teacher didn't let me in. If she {5} (let) me in, I {6} (do) the test with the others. Now I have to do it next week."],
    ["", "Of course, if I {7} (go) to bed earlier, I {8} (wake up) without an alarm. Lesson learnt!"]
  ],
  gaps: [
    [["had gone"], "[had gone]."], [["wouldn't have missed", "would not have missed"], "[wouldn't have missed]."],
    [["had caught"], "[had caught]."], [["would have arrived", "'d have arrived"], "[would have arrived]."],
    [["had let"], "[had let]."], [["would have done", "could have done", "'d have done"], "[would have done]."],
    [["had gone"], "[had gone]."], [["would have woken up", "might have woken up", "'d have woken up"], "[would have woken up]."]
  ] });
P({ id: "th-translate", lesson: "third", type: "translate", belt: 4, items: [
  T("Se avessi studiato, avrei passato l'esame.", "", ["If I had studied, I would have passed the exam.", "If I'd studied, I'd have passed the exam.", "If I had studied, I would have passed."], "Third conditional."),
  T("Se me l'avessi detto, ti avrei aiutato.", "", ["If you had told me, I would have helped you.", "If you'd told me, I'd have helped you.", "If you had told me, I could have helped you."], "[had told], [would have helped]."),
  T("Se fossimo partiti prima, non avremmo perso il treno.", "", ["If we had left earlier, we wouldn't have missed the train.", "If we'd left earlier, we wouldn't have missed the train.", "If we had left earlier, we would not have missed the train."], "Third conditional."),
  T("Se non avesse piovuto, avremmo giocato fuori.", "", ["If it hadn't rained, we would have played outside.", "If it had not rained, we would have played outside.", "If it hadn't rained, we'd have played outside."], "[hadn't rained].")
] });

/* ---------- mixed ---------- */
P({ id: "mx-rewrite", lesson: "mixed", type: "rewrite", belt: 4, instr: "Write a mixed conditional sentence about each situation.", items: [
  ["I didn't sleep last night, so I'm tired now.", ["If I had slept last night, I wouldn't be tired now.", "If I'd slept last night, I wouldn't be tired now.", "If I had slept last night, I would not be tired now."], "Past condition → present result."],
  ["I didn't study medicine, so I'm not a doctor.", ["If I had studied medicine, I would be a doctor.", "If I'd studied medicine, I'd be a doctor.", "If I had studied medicine, I would be a doctor now."], "[had studied], [would be]."],
  ["I'm not good at maths, so I didn't solve the problem.", ["If I were good at maths, I would have solved the problem.", "If I was good at maths, I would have solved the problem.", "If I were good at maths, I'd have solved the problem."], "Present condition → past result."],
  ["She missed the plane, so she isn't here now.", ["If she hadn't missed the plane, she would be here now.", "If she had not missed the plane, she would be here now.", "If she hadn't missed the plane, she'd be here now."], "[hadn't missed], [would be]."],
  ["He doesn't speak English, so he didn't understand the film.", ["If he spoke English, he would have understood the film.", "If he spoke English, he'd have understood the film."], "[spoke], [would have understood]."]
] });

/* ---------- unless, wish ---------- */
P({ id: "uw-gap", lesson: "unless-wish", type: "gap", belt: 4, instr: "Complete the sentences with the correct form of the verbs in brackets.", items: [
  ["I wish I ___ (have) a bigger bedroom.", [["had"]], "Present wish: [had]."],
  ["I wish I ___ (not / eat) so much last night.", [["hadn't eaten", "had not eaten"]], "Past regret: [hadn't eaten]."],
  ["If only I ___ (be) taller!", [["were", "was"]], "Present wish: [were]."],
  ["I wish you ___ (stop) interrupting me!", [["would stop"]], "Annoyance: [would stop]."],
  ["If only we ___ (take) a taxi – now we're soaked!", [["had taken", "'d taken"]], "Past regret: [had taken]."],
  ["We'll miss the bus unless we ___ (hurry).", [["hurry"]], "[unless] + present."],
  ["Take some money in case you ___ (need) it.", [["need"]], "[in case] + present."],
  ["You can borrow my car as long as you ___ (drive) carefully.", [["drive"]], "[as long as] + present."],
  ["I wish I ___ (can) speak Japanese.", [["could"]], "can → [could]."],
  ["I wish the baby ___ (stop) crying. I need to sleep!", [["would stop"]], "[would stop]."]
] });

/* ---------- first or second ---------- */
P({ id: "fs-mc", lesson: "first-second", type: "mc", belt: 3, items: [
  ["If it ___ dry on Sunday, we'll have a barbecue.", ["is", "were", "will be"], 0, "Real possibility: [is]."],
  ["If I ___ a dragon, I'd fly to school.", ["had", "have", "would have"], 0, "Imaginary: [had]."],
  ["If I ___ you, I'd call her.", ["were", "am", "will be"], 0, "[If I were you]."],
  ["If you ___ me your notes, I'll copy them tonight.", ["lend", "lent", "would lend"], 0, "First: present simple after if: [lend]."],
  ["I ___ more if I didn't have so much homework.", ["would read", "will read", "read"], 0, "Second: [would read]."],
  ["If she ___ in Rome, she'd visit the Colosseum every week. (She doesn't.)", ["lived", "lives", "would live"], 0, "Not true now: [lived]."],
  ["If we leave now, we ___ the train.", ["'ll catch", "'d catch", "caught"], 0, "First: [will catch]."],
  ["It would be great if you ___ come.", ["could", "can", "will"], 0, "Polite second: [could]."],
  ["If I ___ the lottery, I'd give up work.", ["won", "win", "would win"], 0, "Unlikely: [won]."],
  ["If you don't hurry, you ___ late.", ["'ll be", "'d be", "were"], 0, "First: [will be]."]
] });
P({ id: "fs-gap", lesson: "first-second", type: "gap", belt: 3, instr: "Complete the sentences with the first or the second conditional. Think about how likely the situation is.", items: [
  ["I've got a good chance. If I ___ (get) the job, I'll move to Milan.", [["get"]], "Possible: first."],
  ["It's very unlikely, but if I ___ (meet) a famous footballer, I'd ask for a selfie.", [["met"]], "Imaginary: second."],
  ["If you ___ (need) a pen, there's one on my desk.", [["need"]], "Real: first."],
  ["If I ___ (be) invisible for a day, I'd go into the cinema for free.", [["were", "was"]], "Imaginary: second."],
  ["If it ___ (snow) tonight, the schools will close tomorrow.", [["snows"]], "Possible: first."],
  ["If I ___ (speak) perfect English, I'd work as a translator.", [["spoke"]], "Not true: second."],
  ["We ___ (go) for a walk if it stops raining.", [["'ll go", "will go"]], "First: [will go]."],
  ["If humans ___ (can) fly, there would be no need for planes.", [["could"]], "Imaginary: [could]."]
] });

/* ---------- formal ---------- */
P({ id: "fm-rewrite", lesson: "formal", type: "rewrite", belt: 5, instr: "Rewrite each sentence starting with the word in capitals.", items: [
  ["If you need any help, please contact reception. (SHOULD)", ["Should you need any help, please contact reception."], "[Should you need]."],
  ["If I had known about the party, I would have come. (HAD)", ["Had I known about the party, I would have come."], "[Had I known]."],
  ["If I were in your position, I would accept the offer. (WERE)", ["Were I in your position, I would accept the offer."], "[Were I]."],
  ["If it hadn't been for your help, I would have failed. (BUT)", ["But for your help, I would have failed."], "[But for] + noun."],
  ["If we hadn't left early, we would have missed the flight. (HAD)", ["Had we not left early, we would have missed the flight."], "[Had we not]."],
  ["If they lowered the prices, more people would buy. (WERE)", ["Were they to lower the prices, more people would buy."], "[Were they to] + infinitive."],
  ["Hurry up. If you don't, you'll be late. (OTHERWISE)", ["Hurry up, otherwise you'll be late.", "Hurry up, otherwise you will be late.", "Hurry up; otherwise, you'll be late."], "[otherwise]."],
  ["Imagine you lost your phone. What would you do? (SUPPOSING)", ["Supposing you lost your phone, what would you do?"], "[Supposing]."]
] });
P({ id: "fm-mc", lesson: "formal", type: "mc", belt: 5, items: [
  ["___ you have any questions, please email us.", ["Should", "Would", "Had"], 0, "[Should] + base form."],
  ["___ I known, I would have helped.", ["Had", "Were", "Should"], 0, "[Had] + past participle."],
  ["___ I you, I'd apologise.", ["Were", "Was", "Had"], 0, "[Were I you]."],
  ["___ your advice, I'd have made a terrible mistake.", ["But for", "Unless", "Otherwise"], 0, "[But for] + noun."],
  ["Write it down, ___ you'll forget.", ["otherwise", "unless", "in case"], 0, "[otherwise]."],
  ["I'll finish this ___ it takes all night.", ["even if", "unless", "as long as"], 0, "[even if]."],
  ["___ I not seen the car, I would have been hit.", ["Had", "Should", "Were"], 0, "[Had I not]."],
  ["If it ___ for the traffic, we'd be there by now.", ["weren't", "hadn't", "wouldn't be"], 0, "[If it weren't for]."]
] });

/* ---------- review ---------- */
P({ id: "rev-mixed", lesson: "review", type: "gap", belt: 4, title: "All the conditionals", instr: "Complete the sentences with the correct form of the verbs in brackets.", items: [
  ["If you mix red and blue, you ___ (get) purple.", [["get"]], "Zero."],
  ["If it's sunny tomorrow, we ___ (have) a picnic.", [["'ll have", "will have", "are going to have", "'re going to have"]], "First."],
  ["If I ___ (have) a million euros, I'd buy an island.", [["had"]], "Second."],
  ["If she ___ (study), she would have passed.", [["had studied", "'d studied"]], "Third."],
  ["If I had gone to bed earlier, I ___ (not / be) so tired now.", [["wouldn't be", "would not be"]], "Mixed."],
  ["I wish I ___ (know) the answer.", [["knew"]], "Present wish."],
  ["Unless you ___ (apologise), she won't speak to you.", [["apologise", "apologize"]], "[unless] + present."],
  ["I wish I ___ (listen) to your advice.", [["had listened", "'d listened"]], "Past regret."],
  ["___ (should) you need anything, just ask.", [["Should"]], "Formal: [Should]."],
  ["If I ___ (be) you, I'd take the job.", [["were", "was"]], "[If I were you]."]
] });
