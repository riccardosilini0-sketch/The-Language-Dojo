/* Verb Patterns — practice for the lessons added in December 2026 (lessons-2.js).
   Formats: see english/basics/data/practice-1.js. */

/* ---------- verbs of perception ---------- */
P({ id: "pc-mc", lesson: "perception", type: "mc", belt: 3, items: [
  ["I saw the boy ___ the ball and run away.", ["take", "to take", "took"], 0, "The whole action: base form [take], no to."],
  ["When I looked out, I saw two men ___ in the street.", ["arguing", "to argue", "argued"], 0, "In progress when I looked: [arguing]."],
  ["Did you hear the phone ___? It rang twice.", ["ring", "to ring", "rang"], 0, "A short, complete action: [ring]."],
  ["I can smell something ___. Did you leave the oven on?", ["burning", "burn", "to burn"], 0, "[smell] + object + [-ing]."],
  ["We watched the sun ___ behind the hills.", ["set", "to set", "sets"], 0, "From start to finish: [set]."],
  ["I heard my neighbours ___ all night.", ["shouting", "to shout", "shouted"], 0, "A long, repeated action: [shouting]."],
  ["She felt somebody ___ her shoulder.", ["touch", "to touch", "touched"], 0, "A short action: [touch]."],
  ["He was seen ___ the building at midnight.", ["to leave", "leave", "left"], 0, "Passive: [was seen to leave]."],
  ["I found my little brother ___ on the sofa.", ["sleeping", "sleep", "to sleep"], 0, "[find] + object + [-ing]."],
  ["Did you notice anyone ___ the room?", ["enter", "to enter", "entered"], 0, "[notice] + object + base form."]
] });
P({ id: "pc-gap", lesson: "perception", type: "gap", belt: 3, instr: "Complete the sentences with the base form or the -ing form of the verb in brackets. Sometimes both are possible.", items: [
  ["I heard someone ___ (knock) at the door, so I opened it.", [["knock", "knocking"]], "Base form for the complete action; -ing is also possible."],
  ["We saw the plane ___ (land) and then went to meet Grandma.", [["land"]], "The whole action, from start to finish: [land]."],
  ["As I walked past, I heard him ___ (talk) on the phone.", [["talking"]], "Only part of the action: [talking]."],
  ["Have you ever seen her ___ (dance)? She's amazing.", [["dance", "dancing"]], "Both are possible."],
  ["I watched the children ___ (play) in the garden for a while.", [["playing"]], "Part of the action (for a while): [playing]."],
  ["Nobody saw the thief ___ (take) the bag.", [["take"]], "A complete action: [take]."],
  ["I can feel the floor ___ (shake)!", [["shaking"]], "In progress: [shaking]."],
  ["She was heard ___ (say) that she wanted to resign.", [["to say"]], "Passive: [was heard to say]."]
] });
P({ id: "pc-errors", lesson: "perception", type: "correct", belt: 4, items: [
  ["I saw him to get on the bus.", ["I saw him get on the bus.", "I saw him getting on the bus."], "No to after see: [saw him get]."],
  ["We heard they arguing next door.", ["We heard them arguing next door."], "Object pronoun: [them]."],
  ["He was seen enter the shop.", ["He was seen to enter the shop.", "He was seen entering the shop."], "Passive: [was seen to enter]."],
  ["I can smell something cook.", ["I can smell something cooking."], "smell + object + [-ing]."],
  ["Did you watch him to score the goal?", ["Did you watch him score the goal?"], "watch + object + base form."],
  ["I heard her to sing in the shower.", ["I heard her singing in the shower.", "I heard her sing in the shower."], "No to: [heard her singing]."]
] });

/* ---------- fixed expressions + -ing ---------- */
P({ id: "ie-gap", lesson: "ing-expressions", type: "gap", belt: 4, instr: "Complete the sentences with the correct form of the verb in brackets.", items: [
  ["It's no use ___ (cry) about it now.", [["crying"]], "[it's no use] + -ing."],
  ["This exhibition is definitely worth ___ (see).", [["seeing"]], "[worth] + -ing."],
  ["I couldn't help ___ (laugh) when he fell into the pool.", [["laughing"]], "[can't help] + -ing."],
  ["There's no point in ___ (buy) a new car if you never drive.", [["buying"]], "[no point in] + -ing."],
  ["She had difficulty ___ (find) a parking space.", [["finding"]], "[have difficulty] + -ing."],
  ["We spent the whole weekend ___ (paint) the kitchen.", [["painting"]], "[spend time] + -ing."],
  ["Sorry, I can't talk now. I'm busy ___ (cook) dinner.", [["cooking"]], "[be busy] + -ing."],
  ["Don't waste your time ___ (argue) with him.", [["arguing"]], "[waste time] + -ing."],
  ["Is it worth ___ (repair) this old bike?", [["repairing"]], "[worth] + -ing."],
  ["I can't stand ___ (queue) at the post office.", [["queuing", "queueing"]], "[can't stand] + -ing."]
] });
P({ id: "ie-transform", lesson: "ing-expressions", type: "transform", belt: 4, items: [
  ["You shouldn't bother calling him; he won't answer.", "POINT", "There's", "him; he won't answer.", ["no point in calling", "no point calling"], "[There's no point (in) calling]."],
  ["It's a good idea to visit the old town.", "WORTH", "The old town", ".", ["is worth visiting", "'s worth visiting"], "[is worth visiting]."],
  ["I found it hard to sleep last night.", "DIFFICULTY", "I", "last night.", ["had difficulty sleeping", "had difficulty in sleeping"], "[had difficulty (in) sleeping]."],
  ["When I saw his face, I had to laugh.", "HELP", "When I saw his face, I", ".", ["couldn't help laughing", "could not help laughing"], "[couldn't help laughing]."],
  ["Complaining is useless; they won't give you a refund.", "USE", "It's", "; they won't give you a refund.", ["no use complaining"], "[It's no use complaining]."],
  ["She painted for three hours.", "SPENT", "She", "painting.", ["spent three hours"], "[spent three hours painting]."],
  ["It isn't a good idea to fix this printer.", "WORTH", "This printer", ".", ["isn't worth fixing", "is not worth fixing", "isn't worth repairing"], "[isn't worth fixing]."],
  ["I'm doing my homework at the moment.", "BUSY", "I'm", "my homework at the moment.", ["busy doing"], "[busy doing]."]
] });
P({ id: "ie-check", lesson: "ing-expressions", type: "mc", belt: 4, title: "Fixed expressions + -ing – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["It's no good ___ him: he's made up his mind.", ["persuading", "to persuade", "persuade"], 0, "[It's no good] + -ing."],
  ["Is this film worth ___?", ["watching", "to watch", "watch"], 0, "[worth] + -ing."],
  ["I can't help ___ that something is wrong.", ["feeling", "to feel", "feel"], 0, "[can't help] + -ing."],
  ["What's the point ___ if nobody reads it?", ["of writing", "to write", "writing"], 0, "[What's the point of] + -ing?"],
  ["He had trouble ___ the instructions.", ["understanding", "to understand", "understand"], 0, "[have trouble] + -ing."],
  ["I wasted the whole morning ___ for the plumber.", ["waiting", "to wait", "wait"], 0, "[waste time] + -ing."],
  ["It's a waste of money ___ bottled water.", ["buying", "buy", "bought"], 0, "[It's a waste of money] + -ing."],
  ["They were busy ___ for the exam.", ["revising", "to revise", "revise"], 0, "[be busy] + -ing."]
] });

/* ---------- review ---------- */
P({ id: "vp2-text", lesson: "review", type: "text", belt: 4, title: "The night of the noises", instr: "Read the whole text first, then complete the gaps with the correct form of the verbs in brackets.",
  parts: [
    ["#", "The night of the noises"],
    ["", "Last night I couldn't help {1} (feel) a bit nervous. I was alone at home, and at about midnight I heard something {2} (move) in the kitchen. I went downstairs and saw a shadow {3} (run) across the room, then I heard the back door {4} (close) with a bang."],
    ["", "It was no use {5} (call) the police: by then, whoever it was had gone. This morning I found the cat {6} (sleep) on the kitchen table, next to an empty packet of biscuits. So, was it worth {7} (lose) a night's sleep? Probably not. But I'll spend this evening {8} (check) every window."]
  ],
  gaps: [
    [["feeling"], "[can't help] + -ing."], [["moving"], "In progress: [moving]."], [["run", "running"], "Base form or -ing."], [["close"], "A short, complete action: [close]."],
    [["calling"], "[It was no use] + -ing."], [["sleeping"], "[find] + object + -ing."], [["losing"], "[worth] + -ing."], [["checking"], "[spend time] + -ing."]
  ] });
