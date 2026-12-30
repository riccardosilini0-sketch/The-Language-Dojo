/* English Basics — "Towards B1": bridge lessons between A2 and B1 (added November 2026). Same format as lessons.js. */
GL.config.groups.push(["bridge", "Towards B1"]);
GL.config.levels[3] = "Towards B1: adjectives and adverbs, reflexive pronouns, prepositions of movement, adjective order, one and ones";

L({ id: "adj-adv", group: "bridge", belt: 2, title: "Adjectives and adverbs", short: "Quick → quickly, good → well, hard, fast",
  intro: "An [adjective] describes a noun (a [careful] driver); an [adverb of manner] describes how we do something (she drives [carefully]). Most adverbs are formed by adding [-ly] to the adjective, but some common ones are irregular.",
  pattern: { key: {"w": "adjective", "k": "adverb ending", "x": "verb"},
    rows: [
      ["most adjectives", "{w:adjective}{k:-ly}", "He ate {w:quick}{k:ly}."],
      ["-y, -le, -ic", "{w:adjective}{k:-ily · -ly · -ically}", "I found it {w:eas}{k:ily}."],
      ["irregular", "{w:good} → {k:well} · {k:fast · hard · late}", "She plays the piano {k:well}."],
      ["position", "{x:verb} (+ object) {k:adverb}", "She {x:speaks} English {k:well}."],
      ["after be, look, feel, taste …", "{x:verb} {w:adjective}", "You {x:look} {w:tired}."]] },
  form: [
    "Careful: [hardly] = quasi per niente; [lately] = recentemente. They are not the adverbs of hard and late.",
    "Position: the adverb of manner usually goes after the verb, or after the object: She speaks English [well] (not ~~She speaks well English~~).",
    "After [be, look, feel, seem, sound, taste, smell]: adjective, not adverb: You look [tired]. The soup tastes [good]."
  ],
  uses: [
    ["How we do things", "", [["Please speak [slowly].", "Per favore, parla lentamente."], ["She answered the question [easily].", "Ha risposto alla domanda con facilità."]]],
    ["Good and well", "", [["He's a [good] swimmer. He swims [well].", "È un bravo nuotatore. Nuota bene."]]],
    ["Verbs of the senses", "", [["This cake smells [delicious].", "Questa torta ha un profumo delizioso."], ["You sound [happy] today!", "Oggi sembri felice!"]]]
  ],
  mistakes: [
    ["She speaks English very good.", "She speaks English very well.", "Adverb of good: [well]."],
    ["He drives very careful.", "He drives very carefully.", "How he drives: adverb [carefully]."],
    ["I work hardly every day.", "I work hard every day.", "Adverb of hard: [hard]; hardly = quasi per niente."],
    ["She speaks well English.", "She speaks English well.", "Verb + object + adverb."],
    ["You look tiredly.", "You look tired.", "After look: adjective."],
    ["He runs fastly.", "He runs fast.", "[fast] has no -ly."]
  ],
  contrasts: [
    ["Hard or hardly?", "Two different words.", [["hard", "I studied [hard].", "Ho studiato molto.", "a lot, with effort"], ["hardly", "I [hardly] studied.", "Non ho quasi studiato.", "almost not"]]],
    ["Good or well?", "", [["adjective", "a [good] cook", "un bravo cuoco", "+ noun / after be"], ["adverb", "She cooks [well].", "Cucina bene.", "+ verb"]]]
  ],
  task: ["Describe how five people you know do things, using five different adverbs.",
    ["My dad drives very carefully.", "My little sister talks loudly all the time.", "My best friend plays the guitar really well.", "My grandma walks slowly, but she never stops.", "My English teacher explains everything clearly."]] });

L({ id: "reflexive", group: "bridge", belt: 3, title: "Reflexive pronouns and each other", short: "Myself, yourself, by myself, each other",
  intro: "Reflexive pronouns (myself, yourself…) are used when the subject and the object are the same person. English uses them much [less often] than Italian: many Italian reflexive verbs (alzarsi, vestirsi, lavarsi) are not reflexive in English.",
  pattern: { key: {"x": "subject", "k": "reflexive pronoun", "w": "verb"},
    rows: [
      ["same person", "{x:subject} {w:verb} {k:myself · yourself · himself …}", "{x:I} {w:hurt} {k:myself}."],
      ["emphasis: without help", "{x:subject} {w:verb} … {k:-self}", "{x:I} {w:made} it {k:myself}."],
      ["alone", "{k:by myself · by yourself …}", "I live {k:by myself}."],
      ["to each other", "{x:subject} {w:verb} {k:each other}", "{x:They} {w:love} {k:each other}."]] },
  form: [
    "Same person as subject and object: I cut [myself]. · Did you enjoy [yourselves]? · She taught [herself] Spanish.",
    "Emphasis = ‘personally, without help’: I made it [myself]. · The head teacher [herself] came.",
    "[by myself] = alone, without help: I live [by myself]. · Did you do it [by yourself]?",
    "[each other] = l'un l'altro (two or more people doing the same thing to the other): They love [each other]. Compare: They love [themselves] (each loves himself).",
    "Not reflexive in English: [get up], [wake up], [get dressed], [wash], [have a shower], [feel], [relax], [meet], [remember], [worry], [sit down]."
  ],
  table: [["Subject", "Reflexive", "Example"],
    ["I", "myself", "I hurt myself."],
    ["you (singular)", "yourself", "Help yourself!"],
    ["he / she / it", "himself / herself / itself", "She looked at herself in the mirror."],
    ["we", "ourselves", "We enjoyed ourselves."],
    ["you (plural)", "yourselves", "Be careful, kids – don't hurt yourselves!"],
    ["they", "themselves", "They built the house themselves."]],
  uses: [
    ["Reflexive", "", [["Be careful, you'll hurt [yourself]!", "Attento, ti farai male!"], ["[Help yourself] to some cake.", "Serviti pure della torta."]]],
    ["Emphasis and alone", "", [["Did you paint it [yourself]?", "L'hai dipinto tu?"], ["She went to London [by herself].", "È andata a Londra da sola."]]],
    ["Each other", "", [["Marco and Anna text [each other] every day.", "Marco e Anna si scrivono ogni giorno."]]]
  ],
  mistakes: [
    ["I wake myself up at seven.", "I wake up at seven.", "Svegliarsi = [wake up], not reflexive."],
    ["She dressed herself quickly.", "She got dressed quickly.", "Vestirsi = [get dressed]."],
    ["We met ourselves at the station.", "We met at the station.", "Incontrarsi = [meet]."],
    ["They hate themselves. (= l'un l'altro)", "They hate each other.", "Reciprocal: [each other]."],
    ["I relax myself on Sundays.", "I relax on Sundays.", "Rilassarsi = [relax]."],
    ["He did it by him own.", "He did it by himself. / He did it on his own.", "[by himself] / [on his own]."]
  ],
  contrasts: [
    ["Themselves or each other?", "", [["themselves", "They looked at [themselves] in the mirror.", "Si sono guardati allo specchio.", "each one at himself"], ["each other", "They looked at [each other].", "Si sono guardati (l'un l'altro).", "one at the other"]]]
  ],
  task: ["Write five sentences about your daily life and your friends. Use at least two reflexive pronouns, by myself and each other – and remember the verbs that are not reflexive in English!",
    ["I get up at seven and get dressed quickly.", "I usually walk to school by myself.", "My best friend and I have known each other since primary school.", "Last weekend we cooked dinner ourselves for the first time.", "We really enjoyed ourselves, even if the pasta was a bit salty!"]] });

L({ id: "movement", group: "bridge", belt: 2, title: "Prepositions of movement", short: "Into, out of, across, through, along, past",
  intro: "Prepositions of movement say where something or someone [goes]. English uses many more of them than Italian, which often uses a verb instead (attraversare = go [across]; entrare = go [into]).",
  pattern: { key: {"w": "verb of movement", "k": "preposition", "x": "place"},
    rows: [
      ["entering, leaving", "{w:verb} {k:into · out of} {x:place}", "She {w:walked} {k:into} {x:the room}."],
      ["onto, off a surface", "{w:verb} {k:onto · off} {x:surface}", "He {w:fell} {k:off} {x:his bike}."],
      ["from one side to the other", "{w:verb} {k:across · through} {x:place}", "We {w:swam} {k:across} {x:the lake}."],
      ["following a line", "{w:verb} {k:along} {x:place}", "We {w:walked} {k:along} {x:the beach}."],
      ["direction", "{w:verb} {k:up · down · past · towards · around} {x:place}", "{w:Go} {k:past} {x:the church}."]] },
  form: [
    "[into] / [out of]: enter / leave a space: She ran [into] the house. He jumped [out of] the pool.",
    "[onto] / [off]: move to / from a surface: The cat jumped [onto] the table. He fell [off] his bike.",
    "[across]: from one side to the other of a flat surface: walk [across] the road / the bridge.",
    "[through]: from one side to the other of a space with sides: go [through] the tunnel / the forest / the door.",
    "[along]: following a line: walk [along] the river / the beach.",
    "[up] / [down], [over] (sopra, scavalcando), [under], [past] (oltre, davanti a), [towards] (verso), [around] (intorno)."
  ],
  table: [["Preposition", "Italian", "Example"],
    ["into", "dentro (entrando)", "She walked into the room."],
    ["out of", "fuori da", "Get out of the car!"],
    ["across", "attraverso (superficie)", "We swam across the lake."],
    ["through", "attraverso (spazio chiuso)", "The train went through a tunnel."],
    ["along", "lungo", "We walked along the beach."],
    ["past", "oltre, davanti a", "Go past the church and turn left."],
    ["towards", "verso", "He ran towards me."],
    ["over / under", "sopra / sotto", "The dog jumped over the fence."]],
  uses: [
    ["Directions", "", [["Go [along] this street, [past] the bank, and [across] the square.", "Vai lungo questa strada, oltre la banca e attraversa la piazza."]]],
    ["In and out", "", [["She jumped [into] the swimming pool.", "Si è tuffata in piscina."], ["Take your hands [out of] your pockets!", "Togli le mani di tasca!"]]],
    ["Up, down, over, through", "", [["We climbed [up] the hill and ran [down] the other side.", "Abbiamo scalato la collina e siamo corsi giù dall'altra parte."], ["The burglar came in [through] the window.", "Il ladro è entrato dalla finestra."]]]
  ],
  mistakes: [
    ["She went in the room.", "She went into the room.", "Movement inside: [into]."],
    ["We crossed through the road.", "We walked across the road. / We crossed the road.", "Flat surface: [across]; cross needs no preposition."],
    ["He fell from his bike.", "He fell off his bike.", "From a surface: [off]."],
    ["We walked long the river.", "We walked along the river.", "[along]."],
    ["The train went across the tunnel.", "The train went through the tunnel.", "A space with sides: [through]."],
    ["Go after the church and turn right.", "Go past the church and turn right.", "Oltre = [past]."]
  ],
  contrasts: [
    ["Across or through?", "", [["across", "walk [across] the park", "attraversare il parco (sul prato)", "a flat surface"], ["through", "walk [through] the forest", "attraversare il bosco", "between things, with sides"]]],
    ["In or into?", "", [["in", "We were swimming [in] the pool.", "Nuotavamo in piscina.", "position"], ["into", "We jumped [into] the pool.", "Ci siamo tuffati in piscina.", "movement"]]]
  ],
  task: ["Describe the way from your home to your school (or to a place you like) in five sentences. Use at least five prepositions of movement.",
    ["I go out of my building and walk along Via Roma.", "I go past the supermarket and across the square.", "Then I go through a small park.", "I walk up a hill towards the old castle.", "My school is on the left, just past the bus station."]] });

L({ id: "adj-order", group: "bridge", belt: 3, title: "Order of adjectives; one and ones", short: "A lovely old wooden table · the red one",
  intro: "In English adjectives go [before] the noun and do not change for plural. When there are two or more, they follow a fixed order: opinion first, then fact. To avoid repeating a noun, we use [one] or [ones].",
  pattern: { key: {"k": "opinion", "w": "fact (size, age, colour, origin, material)", "x": "noun"},
    rows: [
      ["one adjective", "{w:adjective} {x:noun}", "a {w:red} {x:car}"],
      ["opinion + fact", "{k:opinion} {w:fact} {x:noun}", "a {k:lovely} {w:old} {x:house}"],
      ["the full order", "{k:opinion} {w:size} {w:age} {w:colour} {w:origin} {w:material} {x:noun}", "a {k:beautiful} {w:small} {w:black} {w:Italian} {w:leather} {x:bag}"],
      ["two colours", "{w:colour} and {w:colour} {x:noun}", "a {w:black} and {w:white} {x:cat}"],
      ["instead of a noun", "{w:adjective} {k:one · ones}", "I prefer the {w:blue} {k:one}."]] },
  form: [
    "Adjectives before the noun, no plural -s: a [red] car, two [red] cars (not ~~reds cars~~).",
    "Opinion adjectives (nice, beautiful, ugly, horrible) always come first.",
    "Usually no more than two or three adjectives before a noun; no [and] between them, but [and] between two colours: a [black and white] cat.",
    "[one] (singular) / [ones] (plural) replace a countable noun: I don't like this jacket. I prefer the [blue one]. · Which shoes? – The [black ones].",
    "Not with uncountable nouns: I prefer white wine to [red] (not ~~red one~~)."
  ],
  uses: [
    ["Two or three adjectives", "", [["She bought a [beautiful long red] dress.", "Ha comprato un bellissimo vestito lungo rosso."], ["We stayed in a [small old] hotel.", "Siamo stati in un piccolo albergo antico."]]],
    ["One and ones", "", [["This phone is too expensive. Have you got a cheaper [one]?", "Questo telefono è troppo caro. Ne avete uno più economico?"], ["I like the green trainers, but my sister prefers the white [ones].", "A me piacciono le scarpe verdi, ma mia sorella preferisce quelle bianche."]]]
  ],
  mistakes: [
    ["I have a car red.", "I have a red car.", "Adjective [before] the noun."],
    ["They are news phones.", "They are new phones.", "Adjectives have no plural."],
    ["a wooden old beautiful table", "a beautiful old wooden table", "Opinion → age → material."],
    ["I don't like this shirt; I prefer the blue.", "I don't like this shirt; I prefer the blue one.", "Replace the noun with [one]."],
    ["These shoes are nice, but I prefer the black one.", "These shoes are nice, but I prefer the black ones.", "Plural: [ones]."]
  ],
  contrasts: [
    ["Opinion or fact first?", "", [["right", "a [nice new] car", "una bella macchina nuova", "opinion → fact"], ["wrong", "~~a new nice car~~", "", "fact → opinion"]]]
  ],
  task: ["Describe five objects in your room using two or three adjectives in the correct order. Use one or ones at least once.",
    ["I've got a big old wooden desk near the window.", "On the desk there's a small black lamp.", "My favourite thing is a beautiful blue Japanese vase.", "I have two pairs of trainers: white ones and red ones.", "My bag is a cheap grey one, but I want a nice leather one."]] });
