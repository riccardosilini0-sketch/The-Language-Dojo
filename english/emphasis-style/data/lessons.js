/* Emphasis and Style — configuration and lessons (C1–C2), part 1: inversion and emphasis.
   Lesson format: see english/basics/data/lessons.js (form, table, uses, mistakes, contrasts).
   [words] in square brackets are highlighted; ~~text~~ marks a wrong form. Reference variety: British English. */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "Advanced grammar is less about new tenses and more about how a sentence is built: what comes first, what is stressed, what can be left out, and how formal it sounds. These lessons cover inversion (Never have I seen…), cleft sentences (What I need is…), other ways of adding emphasis, participle clauses, ellipsis and substitution, the formal subjunctive and nominalisation: the structures that make writing and speaking sound natural at C1 and C2, and that are tested in Cambridge Advanced and Proficiency.",
  lessonsLead: "Four groups: changing the word order, giving emphasis, making sentences shorter, and writing in a formal style.",
  groups: [["inversion", "Changing the word order: inversion"], ["focus", "Focus and emphasis"], ["compact", "Shorter sentences"], ["formal", "Formal style"]],
  levels: { 5: "Negative inversion, cleft sentences, emphatic do, participle clauses, ellipsis and substitution", 6: "Inversion after only, so and such; the formal subjunctive; nominalisation and formal register" },
  reviewTitle: "Mixed Emphasis and Style",
  instr: {
    gap: "Complete the sentences with one suitable word or the correct form.",
    mc: "Choose the correct option to complete each sentence.",
    correct: "Each sentence contains a mistake. Write the correct sentence.",
    transform: "Complete the second sentence so that it has a similar meaning to the first. Use the word given, where there is one.",
    rewrite: "Rewrite each sentence as shown in the instruction.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

/* ============================== INVERSION ============================== */
L({ id: "negative-inversion", group: "inversion", belt: 5, title: "Negative inversion: Never have I…", short: "Never, rarely, not only, hardly … when, no sooner … than, little, under no circumstances",
  intro: "When a [negative or restrictive expression] is put at the beginning of a sentence for emphasis, the subject and the auxiliary change places, as in a question: [Never have I] seen such a mess. This is typical of formal writing, speeches and storytelling, and is a favourite of Cambridge exams (Use of English, Part 4).",
  pattern: { key: {"k": "negative expression", "l": "auxiliary", "x": "subject", "w": "main verb"},
    rows: [
      ["frequency", "{k:Never · Rarely · Seldom} {l:auxiliary} {x:subject} {w:verb}", "{k:Rarely} {l:have} {x:I} {w:seen} him so angry."],
      ["no auxiliary: do", "{k:Seldom} {l:did} {x:subject} {w:base form}", "{k:Seldom} {l:did} {x:he} {w:visit} us."],
      ["one event straight after another", "{k:No sooner} {l:had} {x:subject} {w:past participle} … than", "{k:No sooner} {l:had} {x:we} {w:arrived} than it began to snow."],
      ["not only", "{k:Not only} {l:auxiliary} {x:subject} {w:verb}, but … also", "{k:Not only} {l:is} {x:it} cheap, but it's also fast."],
      ["little, not until", "{k:Little · Not until …} {l:did} {x:subject} {w:base form}", "{k:Little} {l:did} {x:I} {w:know} that …"],
      ["rules and warnings", "{k:Under no circumstances · On no account} {l:modal} {x:subject} {w:verb}", "{k:On no account} {l:must} {x:you} {w:tell} her."]] },
  form: [
    "Expressions of frequency: [never, rarely, seldom, hardly ever]: [Seldom have we] had such a good time.",
    "Expressions of time: [no sooner … than], [hardly / scarcely / barely … when], usually with the [past perfect]: [No sooner had I] sat down [than] the phone rang. [Hardly had we] left [when] it started to rain.",
    "[Not only … but (also)]: [Not only did he] forget my birthday, [but] he [also] forgot our anniversary.",
    "[Little] (= not at all) with verbs of knowing: [Little did they know] what was waiting for them.",
    "[Not until] + time / clause, [Not once], [Not a single] + noun: [Not until] I got home [did I] realise I'd lost my keys. [Not a single word did he] say.",
    "Prohibition and emphasis with [no]: [Under no circumstances], [On no account], [In no way], [At no time], [Nowhere]: [Under no circumstances should you] open this door.",
    "Inversion only happens when the expression comes [first]: You should open this door [under no circumstances] (no inversion)."
  ],
  table: [["Expression", "Typical tense", "Example"],
    ["Never / Rarely / Seldom", "any", "Rarely have I seen him so angry."],
    ["No sooner … than", "past perfect", "No sooner had we arrived than it began to snow."],
    ["Hardly / Scarcely … when", "past perfect", "Hardly had she finished when the bell rang."],
    ["Not only … but also", "any", "Not only is it cheap, but it's also fast."],
    ["Little", "past simple", "Little did I know that…"],
    ["Not until", "any", "Not until the end did we understand."],
    ["Under no circumstances / On no account", "modal / present", "On no account must you tell her."]],
  uses: [
    ["Never, rarely, seldom", "", [["[Never have I] heard such nonsense!", "Non ho mai sentito simili sciocchezze!"], ["[Seldom does] it snow in Naples.", "Raramente nevica a Napoli."]]],
    ["One event immediately after another", "", [["[No sooner had] the match started [than] it began to pour.", "La partita era appena iniziata quando è venuto giù un acquazzone."], ["[Hardly had] I closed my eyes [when] the alarm went off.", "Avevo appena chiuso gli occhi quando è suonata la sveglia."]]],
    ["Not only … but also", "", [["[Not only does] she speak five languages, [but] she [also] plays the violin.", "Non solo parla cinque lingue, ma suona anche il violino."]]],
    ["Little, not until", "", [["[Little did] we [realise] how dangerous it was.", "Non ci rendevamo minimamente conto di quanto fosse pericoloso."], ["[Not until] I read the letter [did I] understand.", "Solo dopo aver letto la lettera ho capito."]]],
    ["Rules and warnings", "", [["[Under no circumstances should] passengers [leave] their luggage unattended.", "In nessun caso i passeggeri devono lasciare il bagaglio incustodito."]]]
  ],
  mistakes: [
    ["Never I have seen such a beautiful place.", "Never have I seen such a beautiful place.", "After a negative adverbial at the start: [have I], auxiliary before the subject."],
    ["Rarely she goes out in the evening.", "Rarely does she go out in the evening.", "No auxiliary: add [does] and use the base form."],
    ["No sooner had I arrived when he left.", "No sooner had I arrived than he left.", "[No sooner … than]; [Hardly … when]."],
    ["Not only he forgot my birthday, but also…", "Not only did he forget my birthday, but he also…", "Invert after [Not only]: did he forget."],
    ["Little they knew about the plan.", "Little did they know about the plan.", "[Little did they know]."],
    ["Under no circumstances you should touch it.", "Under no circumstances should you touch it.", "Modal before the subject: [should you]."]
  ],
  contrasts: [
    ["Neutral or emphatic?", "The meaning is the same; the inverted version is more dramatic and more formal.", [["neutral", "I have [never] seen anything like it.", "Non ho mai visto niente del genere.", "normal word order"], ["inverted", "[Never have I] seen anything like it.", "Mai avevo visto niente del genere.", "emphatic, formal"]]],
    ["Hardly: two uses", "", [["inside the sentence", "I can [hardly] hear you.", "Ti sento a malapena.", "= almost not"], ["at the start", "[Hardly had] I sat down when…", "Mi ero appena seduto quando…", "inversion, one event after another"]]]
  ] });

L({ id: "other-inversion", group: "inversion", belt: 6, title: "Inversion after only, so, such and place expressions", short: "Only then did I… · So strong was the wind… · Such was… · Here comes the bus",
  intro: "Inversion is also used after expressions with [only], after [so + adjective] and [such + be] at the start of a sentence, and, in descriptions and stories, after [adverbs of place and movement]. In the last case it is the [main verb], not an auxiliary, that comes before the subject.",
  pattern: { key: {"k": "expression", "l": "auxiliary or verb", "x": "subject"},
    rows: [
      ["only", "{k:Only then · Only later} {l:auxiliary} {x:subject} + verb", "{k:Only later} {l:did} {x:I} find out the truth."],
      ["only + clause", "{k:Only when + clause}, {l:auxiliary} {x:subject} + verb", "{k:Only when it was dark} {l:did} {x:they} stop."],
      ["so + adjective", "{k:So} + adjective + {l:be · auxiliary} {x:subject} {k:that} …", "{k:So} tired {l:was} {x:I} {k:that} I fell asleep."],
      ["such + be", "{k:Such} {l:be} {x:noun} {k:that} …", "{k:Such} {l:was} {x:the demand} {k:that} it sold out."],
      ["place and movement", "{k:adverb of place} {l:main verb} {x:noun subject}", "{k:Into the room} {l:walked} {x:a tall man}."],
      ["pronoun subject: no inversion", "{k:Here · There · Off} {x:pronoun} {l:verb}", "{k:There} {x:she} {l:is}!"]] },
  form: [
    "Conditional inversion (formal): [Should] you need help…, [Were] I in your position…, [Had] I known… (see Conditionals and Wishes, Formal conditionals).",
    "[So / Neither / Nor] + auxiliary + subject to agree: I'm tired. – [So am I]. I can't swim. – [Neither can I]. (see Questions and Question Tags)"
  ],
  uses: [
    ["Only", "", [["[Only by] working together [can we] solve this problem.", "Solo lavorando insieme possiamo risolvere questo problema."], ["[Only then did] she [realise] her mistake.", "Solo allora si rese conto del suo errore."]]],
    ["So and such", "", [["[So beautiful was] the view [that] we stayed for hours.", "La vista era così bella che restammo per ore."], ["[Such was] his talent [that] he was famous at twenty.", "Il suo talento era tale che a vent'anni era famoso."]]],
    ["Place and movement in stories", "", [["At the top of the stairs [stood] a small boy.", "In cima alle scale c'era un bambino."], ["[Here comes] your sister.", "Ecco tua sorella."]]]
  ],
  mistakes: [
    ["Only then I understood what he meant.", "Only then did I understand what he meant.", "After [Only then]: did I understand."],
    ["Only when he left I could relax.", "Only when he left could I relax.", "Inversion in the [second] clause: could I relax."],
    ["So cold it was that the lake froze.", "So cold was it that the lake froze.", "[So + adjective + be + subject]."],
    ["Such the noise was that we left.", "Such was the noise that we left.", "[Such was] + noun + that."],
    ["Here comes it!", "Here it comes!", "With a pronoun subject: no inversion."]
  ],
  contrasts: [
    ["Inversion with an auxiliary or with the main verb?", "", [["auxiliary", "[Only then did] he speak.", "Solo allora parlò.", "after negative / only expressions"], ["main verb", "[In came] the teacher.", "Entrò l'insegnante.", "after place and movement, noun subject"]]]
  ] });

/* ============================== FOCUS AND EMPHASIS ============================== */
L({ id: "cleft", group: "focus", belt: 5, title: "Cleft sentences: It was Marco who… / What I need is…", short: "It-clefts, wh-clefts, all, the thing, the reason, the place",
  intro: "A cleft sentence splits one idea into two clauses so as to put the [focus] on one part of it. It is very common in speech, where Italian often uses word order or stress instead (È stato Marco a… · Quello che mi serve è…).",
  pattern: { key: {"k": "cleft frame", "w": "the focus", "x": "the rest"},
    rows: [
      ["it-cleft", "{k:It + be} {w:focus} {k:who · that} {x:rest}", "{k:It was} {w:Anna} {k:who} {x:called}."],
      ["wh-cleft", "{k:What} {x:clause} {k:be} {w:focus}", "{k:What} {x:I love} {k:is} {w:the sea}."],
      ["focus on an action", "{k:What} {x:subject + do} {k:be} {w:(to) + verb}", "{k:What} {x:he did} {k:was} {w:leave}."],
      ["the only thing", "{k:All} {x:clause} {k:be} {w:focus}", "{k:All} {x:I need} {k:is} {w:time}."],
      ["with a noun", "{k:The reason · The thing} {x:clause} {k:be} {w:focus}", "{k:The reason} {x:I'm late} {k:is} {w:the traffic}."],
      ["reversed", "{w:focus} {k:be what} {x:clause}", "{w:That}{k:'s what} {x:I said}."]] },
  form: [
    "Any part can be focused: [It was the window that] Marco broke. [It was yesterday that] it happened. [It was in Rome that] they met.",
    "Other nouns: [The thing (that) …], [The reason (why) …], [The place where …], [The person who …], [The first / last time …]: [The reason I came is] to apologise. [The thing I like most about her is] her honesty.",
    "The verb [be] usually agrees with what follows in it-clefts: [It's] the details [that] matter. In wh-clefts it is usually singular: [What we need is] more volunteers."
  ],
  uses: [
    ["Correcting or contrasting", "", [["It wasn't me who ate the cake, [it was] Luca!", "Non sono stato io a mangiare la torta, è stato Luca!"], ["[It's] English [that] I find difficult, not maths.", "È l'inglese che trovo difficile, non la matematica."]]],
    ["Introducing the important information", "", [["[What I'd like to know is] who told her.", "Quello che vorrei sapere è chi gliel'ha detto."], ["[What surprised me was] how calm he was.", "Ciò che mi ha sorpreso è stata la sua calma."]]],
    ["Focus on an action", "", [["[What you need to do is] fill in this form.", "Quello che devi fare è compilare questo modulo."]]],
    ["Only this", "", [["[All I said was] that I was tired.", "Ho detto soltanto che ero stanco."]]]
  ],
  mistakes: [
    ["It was Sara which won the prize.", "It was Sara who won the prize.", "A person: [who] (or that)."],
    ["What I need it is a rest.", "What I need is a rest.", "No extra subject: [What I need is]."],
    ["What she did was she called the police.", "What she did was (to) call the police.", "After What … did was: (to) + base form."],
    ["The thing what I like is the music.", "The thing (that) I like is the music.", "After a noun: [that] or nothing, never what."],
    ["All what I want is sleep.", "All I want is sleep.", "[All I want], not all what."]
  ],
  contrasts: [
    ["It-cleft or wh-cleft?", "", [["it-cleft", "[It was] the price [that] shocked me.", "È stato il prezzo a scioccarmi.", "focus on one element, often in contrast"], ["wh-cleft", "[What shocked me was] the price.", "Ciò che mi ha scioccato è stato il prezzo.", "builds up to the new information"]]]
  ] });

L({ id: "emphasis", group: "focus", belt: 5, title: "Other ways to add emphasis", short: "I do like it · the very best · at all · whatsoever · on earth · myself",
  intro: "Besides inversion and cleft sentences, English has many small tools for emphasis: the auxiliary [do], intensifying words ([the very], [at all], [whatsoever], [on earth], [ever]), emphatic [reflexive pronouns] and [fronting]. In speech, the stressed word does most of the work.",
  pattern: { key: {"k": "emphasis", "w": "word emphasised"},
    rows: [
      ["insisting, contradicting", "{k:do · does · did} + {w:base form}", "I {k:did} {w:lock} the door!"],
      ["exactly", "{k:the very} + {w:noun}", "At that {k:very} {w:moment} the phone rang."],
      ["emphatic negatives", "no + {w:noun} {k:whatsoever} · not … {k:at all}", "I have no {w:idea} {k:whatsoever}."],
      ["surprised questions", "{w:wh-word} {k:on earth} …?", "{w:Where} {k:on earth} have you been?"],
      ["personally", "{w:noun} {k:himself · herself …}", "The {w:President} {k:himself} came."],
      ["although", "{w:adjective} {k:as} + subject + verb", "{w:Strange} {k:as} it sounds, it's true."]] },
  form: [
    "Emphatic [do / does / did] + base form in affirmative sentences, to contradict or insist: I [do like] your dress! (really) · She [did call] you: I saw her. · [Do sit] down. (polite insistence)",
    "[the very] + noun / superlative: That's [the very] book I was looking for. (proprio quello) · It's [the very best] hotel in town.",
    "Negatives and questions: [at all], [whatsoever] (after a noun), [in the least]: I'm not tired [at all]. There's no evidence [whatsoever]. I'm not [in the least] worried.",
    "Questions: [on earth], [ever] (attached to a wh-word): What [on earth] are you doing? [Why ever] did you say that? [Whoever] can that be?",
    "Reflexive pronouns for emphasis (= personally, without help): I painted it [myself]. The town [itself] is quite ugly, but the countryside is beautiful.",
    "[such / so] and [what a]: It was [such] a mess! [What a] mess!",
    "Fronting (formal or literary): put the object or the complement first: [This] I will never forget. [Strange] as it may seem, I agree. (= although it may seem strange)",
    "[Adjective / adverb + as / though + subject + verb] = although: [Tired as she was], she kept working. [Much as I like] him, I can't trust him."
  ],
  table: [["Tool", "Use", "Example"],
    ["do / does / did + verb", "insisting, contradicting", "I did lock the door!"],
    ["the very", "exactly, precisely", "At that very moment the phone rang."],
    ["at all / whatsoever", "emphatic negatives", "I have no idea whatsoever."],
    ["on earth / -ever", "surprised or annoyed questions", "Where on earth have you been?"],
    ["reflexive pronoun", "personally, without help", "The President himself came."],
    ["adjective + as + clause", "although", "Strange as it sounds, it's true."]],
  uses: [
    ["Emphatic do", "", [["I know you don't believe me, but I [did] [see] a ghost!", "So che non mi credi, ma ho visto davvero un fantasma!"], ["You [do] [look] tired. Are you OK?", "Hai proprio l'aria stanca. Tutto bene?"]]],
    ["Intensifiers", "", [["He arrived at [the very] last minute.", "È arrivato proprio all'ultimo minuto."], ["I didn't enjoy it [at all].", "Non mi è piaciuto per niente."], ["What [on earth] is that noise?", "Che diavolo è questo rumore?"]]],
    ["Reflexives and fronting", "", [["The manager [herself] apologised.", "Si è scusata la direttrice in persona."], ["[Much as I'd like to] help, I can't.", "Per quanto mi piacerebbe aiutare, non posso."]]]
  ],
  mistakes: [
    ["I do liked the film.", "I did like the film.", "Emphatic do carries the tense: [did like]."],
    ["She does speaks French very well.", "She does speak French very well.", "After does: base form."],
    ["I have whatsoever no idea.", "I have no idea whatsoever.", "[whatsoever] goes after the noun: no idea whatsoever."],
    ["What on the earth are you doing?", "What on earth are you doing?", "[on earth], without the."],
    ["Tired as was she, she kept working.", "Tired as she was, she kept working.", "Adjective + as + [subject + verb]."]
  ],
  contrasts: [
    ["Neutral or emphatic?", "", [["neutral", "I like your new haircut.", "Mi piace il tuo nuovo taglio.", ""], ["emphatic", "I [do] like your new haircut!", "Mi piace proprio il tuo nuovo taglio!", "stress on do"]]]
  ] });
