/* Emphasis and Style — lessons, part 2: shorter sentences and formal style. Same format as lessons.js. */

/* ============================== SHORTER SENTENCES ============================== */
L({ id: "participle-clauses", group: "compact", belt: 5, title: "Participle clauses: Having finished…, Not knowing…", short: "-ing, having + past participle, past participle; with + noun + -ing",
  intro: "A participle clause replaces a full clause (when…, because…, after…, if…) with a participle, so the sentence is [shorter and more formal]. It is typical of writing, especially narratives, reports and essays. (For participles that replace a relative clause, the man [sitting] there, see Relative Clauses, Shortened relative clauses.)",
  pattern: { key: {"k": "participle", "x": "main clause"},
    rows: [
      ["same time or reason, active", "{k:-ing} …, {x:main clause}", "{k:Opening} the door, {x:I saw a strange light}."],
      ["before the main action", "{k:Having + past participle} …, {x:main clause}", "{k:Having read} the book, {x:I didn't want to see the film}."],
      ["passive", "{k:past participle} …, {x:main clause}", "{k:Written} in 1850, {x:the novel is still popular}."],
      ["negative", "{k:Not + participle} …, {x:main clause}", "{k:Not wanting} to wake her, {x:I left quietly}."],
      ["after a conjunction", "{k:before · after · when + -ing} …, {x:main clause}", "{k:Before signing}, {x:read the contract}."],
      ["a circumstance", "{k:With} + noun + {k:-ing}, {x:main clause}", "{k:With} everyone {k:watching}, {x:I felt nervous}."]] },
  form: [
    "After conjunctions and prepositions: [after / before / while / when / since / on / by] + -ing: [After leaving] school, he joined the army. [On arriving], please go to reception. [If stored] correctly, it lasts a week.",
    "The subject of the participle must be the [same] as the subject of the main clause. Otherwise the sentence is wrong (or funny): ~~Walking down the street, a tree fell on me~~ → [Walking down the street, I] was hit by a falling tree."
  ],
  uses: [
    ["Time", "", [["[Having said] goodbye, they left.", "Dopo aver salutato, se ne andarono."], ["[While waiting] for the bus, I read the news.", "Mentre aspettavo l'autobus, ho letto le notizie."]]],
    ["Reason", "", [["[Being] the oldest, she looked after her brothers.", "Essendo la più grande, si occupava dei fratelli."], ["[Not having] a car, we went by train.", "Non avendo la macchina, siamo andati in treno."]]],
    ["Passive", "", [["[Made] in Italy, these shoes are expensive.", "Prodotte in Italia, queste scarpe sono costose."], ["[Asked] about the accident, he refused to comment.", "Interrogato sull'incidente, si è rifiutato di commentare."]]],
    ["Circumstance with with", "", [["[With] so many people [watching], she forgot her lines.", "Con così tante persone a guardarla, ha dimenticato le battute."]]]
  ],
  mistakes: [
    ["Arriving at the station, the train had already left.", "Arriving at the station, I found that the train had already left.", "The subject must be the same: who arrived? [I] did."],
    ["Having finish the test, I went home.", "Having finished the test, I went home.", "[Having + past participle]."],
    ["Not knowing what to do it, I waited.", "Not knowing what to do, I waited.", "No extra object: what to do."],
    ["Building in 1500, the church is very old.", "Built in 1500, the church is very old.", "Passive meaning: [Built]."],
    ["After to finish dinner, we went out.", "After finishing dinner, we went out.", "After + [-ing]."]
  ],
  contrasts: [
    ["-ing or having + past participle?", "", [["-ing", "[Opening] the letter, she started to cry.", "Aprendo la lettera, scoppiò a piangere.", "at the same time"], ["having done", "[Having opened] the letter, she put it in a drawer.", "Dopo aver aperto la lettera, la mise in un cassetto.", "one action before the other"]]]
  ] });

L({ id: "ellipsis", group: "compact", belt: 5, title: "Ellipsis and substitution: I hope so, I'd love to, one, do so", short: "Leaving out words and replacing them: so, not, one, do, auxiliaries, to",
  intro: "Natural English avoids repeating words. It either [leaves them out] (ellipsis) or [replaces them] with a short word (substitution): so, not, one(s), do so, an auxiliary, to. Italian does the same with different words (‘credo di sì’, ‘mi piacerebbe’, ‘quello rosso’).",
  pattern: { key: {"k": "substitute", "x": "what it replaces"},
    rows: [
      ["a clause after think, hope", "I {x:think · hope · am afraid} {k:so · not}", "Is it true? – I'm {x:afraid} {k:so}."],
      ["a verb phrase", "… but {x:subject} {k:auxiliary}", "I didn't like it, but {x:Tom} {k:did}."],
      ["an infinitive phrase", "{x:I'd love · I meant} {k:to}", "Would you like to? – {x:I'd love} {k:to}."],
      ["a countable noun", "the {x:adjective} {k:one · ones}", "Which cake? – The {x:chocolate} {k:one}."],
      ["an action, formal", "{k:do so}", "If you wish to leave, please {k:do so} quietly."]] },
  form: [
    "[so] / [not] after think, hope, expect, suppose, believe, be afraid, guess: Will it rain? – [I hope not]. Is she coming? – [I think so]. · Negative: [I don't think so] (more common than I think not).",
    "Auxiliary instead of the whole verb phrase: I can't swim, but my sister [can]. She's never been to Paris, but I [have]. He said he'd call, and he [did].",
    "[to] instead of the infinitive phrase: Would you like to come? – [I'd love to]. I meant to call you, but I forgot [to].",
    "[one / ones] instead of a countable noun: I don't like the red shirt; I prefer [the blue one]. These shoes are nicer than [those ones / those].",
    "[do so / do it / do that] instead of an action: He promised to help, and he [did so]. (formal) · I asked her to call, but she didn't [do it].",
    "[so] / [neither / nor] + auxiliary + subject: I love jazz. – [So do I]. I wasn't there. – [Neither was I].",
    "Ellipsis after and / but / or: She [can sing and dance]. (= can dance) · I [went] to the shop and [bought] some milk.",
    "Ellipsis at the start of a sentence in informal speech: [Sounds good]. (= That sounds good) [Seen] Marco? (= Have you seen) [Want] a coffee?",
    "Ellipsis of a clause: I'll help you [if necessary] (= if it is necessary). [When ready], press start."
  ],
  table: [["Word", "Replaces", "Example"],
    ["so / not", "a clause after think, hope…", "Is it true? – I'm afraid so."],
    ["auxiliary", "a verb phrase", "I didn't like it, but Tom did."],
    ["to", "to + infinitive phrase", "Would you like to? – I'd love to."],
    ["one / ones", "a countable noun", "Which cake? – The chocolate one."],
    ["do so", "an action (formal)", "If you wish to leave, please do so quietly."],
    ["so / neither + auxiliary", "agreement", "I'm hungry. – So am I."]],
  uses: [
    ["Short answers with so and not", "", [["Are we late? – [I don't think so].", "Siamo in ritardo? – Non credo."], ["Will they fire him? – [I hope not].", "Lo licenzieranno? – Spero di no."]]],
    ["Auxiliaries and to", "", [["I haven't finished, but Sara [has].", "Io non ho finito, ma Sara sì."], ["Can you come tonight? – I'd like [to], but I can't.", "Puoi venire stasera? – Mi piacerebbe, ma non posso."]]],
    ["One and ones", "", [["Which jacket do you want? – [The black one].", "Quale giacca vuoi? – Quella nera."]]],
    ["Do so", "", [["Visitors may take photos, but must [do so] without flash.", "I visitatori possono scattare foto, ma senza flash."]], 6]
  ],
  mistakes: [
    ["Is he coming? – I think yes.", "Is he coming? – I think so.", "[I think so]."],
    ["Will it rain? – I don't hope.", "Will it rain? – I hope not.", "[I hope not]."],
    ["Would you like to come? – Yes, I'd love.", "Would you like to come? – Yes, I'd love to.", "Keep [to]: I'd love to."],
    ["I don't like this shirt. I prefer the blue.", "I don't like this shirt. I prefer the blue one.", "A countable noun: [the blue one]."],
    ["She can't drive, but I can drive it.", "She can't drive, but I can.", "Auxiliary only: [I can]."],
    ["I like tea. – Me too do.", "I like tea. – So do I.", "[So do I] (or Me too)."]
  ],
  contrasts: [
    ["I don't think so or I think not?", "", [["usual", "Is it ready? – [I don't think so].", "È pronto? – Non credo.", "normal in speech and writing"], ["formal / rare", "Is it ready? – [I think not].", "È pronto? – Credo di no.", "formal, old-fashioned (but I hope not, I'm afraid not are normal)"]]]
  ] });

/* ============================== FORMAL STYLE ============================== */
L({ id: "subjunctive", group: "formal", belt: 6, title: "The formal subjunctive and fixed formal phrases", short: "I insist that he be present · It is essential that she attend · if need be",
  intro: "English has almost lost the subjunctive, but a [base form] (the same for every person) is still used in formal English after verbs, adjectives and nouns of [demand, recommendation and importance]: It is essential that every student [attend]. Informal and British English often use [should] + base form instead. A few fixed phrases also keep an old subjunctive.",
  pattern: { key: {"k": "trigger", "x": "subject", "w": "base form"},
    rows: [
      ["verbs", "{k:insist · suggest · recommend that} {x:subject} {w:base form}", "I {k:insist that} {x:he} {w:apologise}."],
      ["adjectives", "{k:It is essential · vital that} {x:subject} {w:base form}", "{k:It's important that} {x:everyone} {w:be} on time."],
      ["nouns", "{k:the demand · suggestion that} {x:subject} {w:base form}", "Her {k:demand that} {x:he} {w:leave} was ignored."],
      ["negative", "{k:that} {x:subject} {w:not + base form}", "We asked {k:that} {x:he} {w:not be} told."],
      ["alternative", "{k:that} {x:subject} {w:should + base form}", "I suggest {k:that} {x:you} {w:should see} a doctor."]] },
  form: [
    "The base form has [no -s] and no past: He insisted that she [come] (not ~~comes~~, not ~~came~~). Negative: [not] + base form: I suggest that he [not go] alone.",
    "With be: [be] for every person: It is essential that all documents [be] signed.",
    "Alternatives: [should] + base form (formal BrE): It is essential that she [should attend]. · Informal: present or past tense: I suggest you [call] him.",
    "[were] for every person in unreal situations: If I [were] you… · as if he [were]…",
    "Fixed phrases: [God save the King], [Long live…], [Be that as it may] (comunque sia), [Come what may] (succeda quel che succeda), [if need be] (se necessario), [so be it], [suffice it to say] (basti dire)."
  ],
  uses: [
    ["Demands and recommendations", "", [["The committee recommends that the plan [be] approved.", "Il comitato raccomanda che il piano venga approvato."], ["She insisted that he [take] the money.", "Ha insistito perché lui prendesse i soldi."]]],
    ["Importance", "", [["It is crucial that the patient [not eat] before the operation.", "È fondamentale che il paziente non mangi prima dell'operazione."]]],
    ["Fixed phrases", "", [["[Be that as it may], we still need a decision.", "Comunque sia, abbiamo ancora bisogno di una decisione."], ["We can stay another day, [if need be].", "Possiamo restare un altro giorno, se necessario."]]]
  ],
  mistakes: [
    ["The teacher insisted that he stays after class.", "The teacher insisted that he stay after class.", "Subjunctive: base form, no -s: [stay]."],
    ["It is essential that she is informed immediately.", "It is essential that she be informed immediately.", "Formal: [be] (or should be)."],
    ["I suggest that he doesn't go alone.", "I suggest that he not go alone.", "Negative subjunctive: [not go]."],
    ["They demanded that the money was returned.", "They demanded that the money be returned.", "[be] returned."],
    ["I recommend him to that he rests.", "I recommend that he rest.", "recommend + that + subject + base form."]
  ],
  contrasts: [
    ["Formal, neutral, informal", "Three ways of saying the same thing.", [["formal", "I suggest that he [take] a break.", "Suggerisco che si prenda una pausa.", "subjunctive"], ["neutral (BrE)", "I suggest that he [should take] a break.", "", "should + base form"], ["informal", "I suggest he [takes] a break.", "", "present tense"]]]
  ] });

L({ id: "nominalisation", group: "formal", belt: 6, title: "Nominalisation and formal register", short: "They decided → the decision · impersonal structures · formal vocabulary",
  intro: "Academic and formal English often turns verbs and adjectives into [nouns] (nominalisation), uses [impersonal] structures and prefers longer, Latin-based words. The result is denser and more objective: compare ‘[Because prices rose quickly], people bought less’ with ‘[The rapid rise in prices] led to [a fall in consumption]’. This is essential for essays, reports and Cambridge C1–C2 writing.",
  pattern: { key: {"w": "verb or adjective", "k": "noun"},
    rows: [
      ["verb → noun", "{w:decide · fail · arrive} → {k:decision · failure · arrival}", "{w:The factory closed} → {k:the closure} of the factory"],
      ["adjective → noun", "{w:important · aware} → {k:importance · awareness}", "There is growing {k:awareness} of the problem."],
      ["adverb → adjective + noun", "{w:rose rapidly} → a rapid {k:rise}", "a rapid {k:rise} in prices"],
      ["linking the ideas", "{k:noun} + result in · lead to + {k:noun}", "{k:The closure} resulted in {k:unemployment}."],
      ["impersonal", "It is {w:believed · likely} that …", "It is {w:likely} that the plan will fail."]] },
  form: [
    "The subject and object become [of]-phrases or possessives: The government decided → [the government's decision] / [the decision of the government]. They built the bridge → [the construction of the bridge].",
    "Adverbs become adjectives: prices rose [rapidly] → [a rapid rise] in prices.",
    "Verbs that connect nominalised ideas: [lead to, result in, cause, bring about, contribute to, be due to, stem from, give rise to].",
    "Impersonal structures instead of I / you / people: [It is widely believed that…], [There is evidence that…], [It can be argued that…], the [passive]: [It was decided that…].",
    "Formal vocabulary: get → [obtain / receive], buy → [purchase], help → [assist], need → [require], start → [commence], enough → [sufficient], a lot of → [a considerable number / amount of], but → [however], so → [therefore / consequently].",
    "Avoid in formal writing: contractions (don't → [do not]), phrasal verbs where a single verb exists (find out → [discover], put off → [postpone]), and vague words (thing, stuff, nice)."
  ],
  table: [["Informal / verbal", "Formal / nominal"],
    ["Because the factory closed, many people lost their jobs.", "The closure of the factory resulted in widespread unemployment."],
    ["People are more and more aware of the problem.", "There is growing awareness of the problem."],
    ["We need to improve the service a lot.", "Considerable improvement of the service is required."],
    ["They refused to help, and this surprised everyone.", "Their refusal to help came as a surprise to everyone."],
    ["I think the plan will fail.", "It is likely that the plan will fail."]],
  uses: [
    ["Nominalisation", "", [["[The introduction of] the new law [led to] protests.", "L'introduzione della nuova legge ha provocato proteste."], ["[A lack of] funding [resulted in] the cancellation of the project.", "La mancanza di fondi ha portato alla cancellazione del progetto."]]],
    ["Impersonal structures", "", [["[It is generally accepted that] exercise improves mental health.", "È generalmente accettato che l'esercizio fisico migliori la salute mentale."], ["[There has been a significant increase in] online shopping.", "C'è stato un aumento significativo degli acquisti online."]]],
    ["Formal vocabulary", "", [["Applicants are [required] to [submit] the form by Friday.", "I candidati devono presentare il modulo entro venerdì."]]]
  ],
  mistakes: [
    ["The decide of the government was unpopular.", "The decision of the government was unpopular.", "Noun: [decision]."],
    ["There was a rapidly increase in prices.", "There was a rapid increase in prices.", "Before a noun: adjective [rapid]."],
    ["The arrive of the guests was delayed.", "The arrival of the guests was delayed.", "Noun: [arrival]."],
    ["The closure of the factory resulted to unemployment.", "The closure of the factory resulted in unemployment.", "[result in] (but lead to)."],
    ["It's widely believed that the plan won't work.", "It is widely believed that the plan will not work.", "Formal writing: no contractions."]
  ],
  contrasts: [
    ["Verbal or nominal style?", "", [["verbal (speech)", "We [failed] because we didn't [plan] carefully.", "Abbiamo fallito perché non abbiamo pianificato con cura.", "clear, personal"], ["nominal (writing)", "[Our failure] was due to [poor planning].", "Il nostro fallimento è stato dovuto a una cattiva pianificazione.", "dense, objective"]]]
  ] });
