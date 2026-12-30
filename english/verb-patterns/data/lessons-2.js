/* Verb Patterns — more lessons (December 2026): verbs of perception and fixed expressions followed by -ing.
   Same lesson format as lessons.js. */
GL.config.groups.push(["perception", "Perception verbs and fixed expressions"]);
GL.config.levels[3] = GL.config.levels[3] + "; see someone do / doing";
GL.config.levels[4] = GL.config.levels[4] + "; it's no use, it's worth, can't help, there's no point + -ing";

/* ============================== VERBS OF PERCEPTION ============================== */
L({ id: "perception", group: "perception", belt: 3, title: "Verbs of perception: see someone do or doing", short: "I saw him cross the road · I heard her singing",
  intro: "After the verbs of perception ([see, watch, notice, hear, listen to, feel, smell]) + object, English uses the [base form] (without to) or the [-ing form]. The choice depends on whether we perceive the [whole action] or only [part of it, while it is in progress].",
  pattern: { key: {"k": "verb of perception", "x": "object", "w": "verb"},
    rows: [
      ["the whole action", "{k:see · hear · watch} {x:object} {w:base form}", "I {k:heard} {x:her} {w:open} the door."],
      ["the action in progress", "{k:see · hear · feel} {x:object} {w:-ing}", "I {k:heard} {x:her} {w:singing} in the shower."],
      ["smell, find", "{k:smell · find} {x:object} {w:-ing}", "I can {k:smell} {x:something} {w:burning}."],
      ["passive", "{x:subject} {k:be seen · be heard} {w:to + verb · -ing}", "{x:He} {k:was seen} {w:to leave} at ten."]] },
  form: [
    "Short, complete actions usually take the base form: I [heard the door slam]. · Long or repeated actions usually take -ing: I [heard the dog barking] all night.",
    "In the [passive], to comes back: He [was seen to leave] the building at ten. · With -ing: He [was seen leaving].",
    "[smell] and [find] normally take -ing: I can [smell something burning]. I [found him sleeping] on the sofa.",
    "[can / could] are very common with these verbs: I [can hear] someone [knocking]."
  ],
  uses: [
    ["The whole action (base form)", "", [["I [saw] the thief [jump] over the wall.", "Ho visto il ladro saltare il muro."], ["Did you [hear] him [say] goodbye?", "L'hai sentito salutare?"]]],
    ["The action in progress (-ing)", "", [["I [saw] two girls [playing] tennis in the park.", "Ho visto due ragazze che giocavano a tennis nel parco."], ["Can you [hear] the birds [singing]?", "Senti gli uccelli che cantano?"]]],
    ["Smell, find", "", [["I can [smell] something [burning]!", "Sento odore di bruciato!"], ["We [found] the cat [sleeping] in the wardrobe.", "Abbiamo trovato il gatto che dormiva nell'armadio."]]],
    ["The passive", "In the passive, to + infinitive or -ing.", [["He [was seen to enter] the bank at 9.30.", "È stato visto entrare in banca alle 9.30."]], 4]
  ],
  mistakes: [
    ["I saw him to leave the shop.", "I saw him leave the shop.", "No [to] after a verb of perception in the active."],
    ["I heard she singing.", "I heard her singing.", "Object pronoun: [her]."],
    ["I saw that he was crossing the street. (to describe what you saw)", "I saw him crossing the street.", "English prefers [see + object + -ing / base form]. ‘I saw that…’ is used for something you understood."],
    ["He was seen leave the house.", "He was seen to leave the house.", "Passive: [was seen to leave]."],
    ["I can smell something burn.", "I can smell something burning.", "smell + object + [-ing]."]
  ],
  contrasts: [
    ["Base form or -ing?", "The same scene, seen in two ways.", [["base form", "I watched them [play] the match.", "Li ho guardati giocare la partita.", "I watched the whole match"], ["-ing", "I watched them [playing] for a few minutes.", "Li ho guardati mentre giocavano per qualche minuto.", "only part of it"]]]
  ] });

/* ============================== FIXED EXPRESSIONS + -ING ============================== */
L({ id: "ing-expressions", group: "perception", belt: 4, title: "It's no use, it's worth, can't help + -ing", short: "Fixed expressions followed by the -ing form",
  intro: "Some fixed expressions are always followed by the [-ing form]. They are very frequent in speech and in exams (Use of English, Part 4), and in Italian they usually correspond to an infinitive.",
  pattern: { key: {"k": "fixed expression", "w": "-ing"},
    rows: [
      ["useless", "{k:It's no use · It's no good} {w:-ing}", "{k:It's no use} {w:calling} him."],
      ["not sensible", "{k:There's no point (in)} {w:-ing}", "{k:There's no point in} {w:arguing}."],
      ["worth it", "{k:It's worth} {w:-ing}", "Rome {k:is worth} {w:visiting}."],
      ["I can't stop myself", "{k:can't help} {w:-ing}", "I {k:can't help} {w:thinking} about it."],
      ["difficulty, time, busy", "{k:have difficulty · spend time · be busy} {w:-ing}", "She {k:spends hours} {w:drawing}."]] },
  form: [
    "[It's no use / It's no good] + -ing = it's useless: [It's no use crying]. (È inutile piangere.)",
    "[There's no point (in)] + -ing = it's not sensible: [There's no point (in) waiting]. · [What's the point of] + -ing?",
    "[It's (not) worth] + -ing = it's (not) a good idea, it's (not) useful: The film [is worth seeing]. [It isn't worth repairing] the old phone.",
    "[can't help] + -ing = I can't stop myself: I [couldn't help laughing]. (Non sono riuscito a trattenermi dal ridere.)",
    "[can't stand / can't bear] + -ing: I [can't stand waiting] in queues.",
    "[have difficulty / have trouble / have problems] (+ in) + -ing: She [had difficulty finding] a flat.",
    "[spend / waste] + time / money + -ing: We [spent the afternoon walking]. Don't [waste time worrying].",
    "[be busy] + -ing: I'm [busy studying].",
    "[feel like] + -ing: I [don't feel like going] out. (see Verbs followed by -ing)",
    "[It's a waste of time / money] + -ing: [It's a waste of money buying] that."
  ],
  table: [["Expression", "Italian", "Example"],
    ["it's no use + -ing", "è inutile", "It's no use calling him: he's asleep."],
    ["there's no point (in) + -ing", "non ha senso", "There's no point in arguing."],
    ["it's worth + -ing", "vale la pena", "Rome is worth visiting."],
    ["can't help + -ing", "non riesco a non…", "I can't help thinking about it."],
    ["have difficulty + -ing", "faticare a", "He has difficulty sleeping."],
    ["spend time + -ing", "passare il tempo a", "She spends hours drawing."],
    ["be busy + -ing", "essere impegnato a", "They're busy packing."]],
  uses: [
    ["Useless or not sensible", "", [["[It's no use] [complaining]: the shop won't change it.", "È inutile lamentarsi: il negozio non lo cambierà."], ["[There's no point] [in going] now: the film has started.", "Non ha senso andare adesso: il film è iniziato."]]],
    ["Worth", "Worth is followed by -ing (or by a noun: it's worth the money).", [["The museum [is] really [worth visiting].", "Il museo merita davvero una visita."], ["[Is it worth asking] him? – No, he never knows anything.", "Vale la pena chiederglielo? – No, non sa mai niente."]]],
    ["Can't help", "", [["I [can't help] [smiling] when I see that photo.", "Non riesco a non sorridere quando vedo quella foto."]]],
    ["Difficulty, time and money", "", [["I [had trouble] [finding] your house.", "Ho fatto fatica a trovare casa tua."], ["He [spends] all his money [buying] video games.", "Spende tutti i suoi soldi a comprare videogiochi."]]]
  ],
  mistakes: [
    ["It's no use to call him now.", "It's no use calling him now.", "[it's no use] + -ing."],
    ["This book is worth to read.", "This book is worth reading.", "[worth] + -ing."],
    ["I couldn't help to laugh.", "I couldn't help laughing.", "[can't help] + -ing."],
    ["She has difficulty to understand him.", "She has difficulty understanding him.", "[have difficulty] + -ing."],
    ["There's no point to wait.", "There's no point (in) waiting.", "[there's no point (in)] + -ing."],
    ["I spent two hours to do my homework.", "I spent two hours doing my homework.", "[spend time] + -ing."]
  ],
  contrasts: [
    ["Can't help or can't stand?", "", [["can't help", "I [can't help] eating chocolate.", "Non riesco a fare a meno di mangiare cioccolato.", "I can't stop myself"], ["can't stand", "I [can't stand] eating fish.", "Non sopporto mangiare il pesce.", "I hate it"]]]
  ] });
