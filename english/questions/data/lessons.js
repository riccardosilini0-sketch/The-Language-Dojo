/* Questions and Question Tags — configuration and lessons (A1–B2).
   Lesson format: see english/basics/data/lessons.js (form, table, uses, mistakes, contrasts, task).
   [words] in square brackets are highlighted; ~~text~~ marks a wrong form. Reference variety: British English.
   The basic question words (what, who, where…) with be, can and have got are in Basics. */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "How to ask questions in English: yes / no questions and short answers, wh- questions in every tense, subject and object questions, questions that end with a preposition, question tags, indirect questions and short replies like So do I. Word order is what matters most, so every lesson builds it step by step.",
  lessonsLead: "One type of question per lesson, with the word order set out in a table.",
  groups: [["direct", "Direct questions"], ["more", "Tags, replies and indirect questions"]],
  levels: { 1: "Yes / no questions and short answers", 2: "Wh- questions in every tense; how long, how often, which", 3: "Subject and object questions; prepositions at the end; question tags; So do I", 4: "Indirect questions; negative questions" },
  reviewTitle: "Mixed questions",
  instr: {
    gap: "Complete the questions with the missing words.",
    mc: "Choose the correct option to complete each sentence.",
    correct: "Each sentence contains a mistake. Write the correct sentence.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

/* ============================== DIRECT QUESTIONS ============================== */
L({ id: "yes-no", group: "direct", belt: 1, title: "Yes / no questions and short answers", short: "Do you…? Is she…? Have you…? – Yes, I do.",
  intro: "In Italian a question can have the same word order as a statement; only the intonation changes. In English we need an [auxiliary verb] before the subject. In a short answer we repeat the auxiliary, not the main verb.",
  pattern: { key: {"k": "auxiliary", "x": "subject", "w": "main verb"},
    rows: [
      ["be", "{k:be} {x:subject} …?", "{k:Are} {x:you} tired?"],
      ["present simple", "{k:Do · Does} {x:subject} {w:base form}?", "{k:Does} {x:he} {w:play} tennis?"],
      ["past simple", "{k:Did} {x:subject} {w:base form}?", "{k:Did} {x:you} {w:see} the match?"],
      ["other tenses", "{k:first auxiliary} {x:subject} {w:verb}?", "{k:Have} {x:you} {w:finished}?"],
      ["modals", "{k:modal} {x:subject} {w:base form}?", "{k:Can} {x:you} {w:swim}?"],
      ["short answer", "Yes / No, {x:subject} {k:auxiliary}.", "Yes, {x:I} {k:do}. · No, {x:she} {k:isn't}."]] },
  form: [

  ],
  table: [["Tense", "Question", "Short answers"],
    ["be", "Are you ready?", "Yes, I am. / No, I'm not."],
    ["present simple", "Does she work here?", "Yes, she does. / No, she doesn't."],
    ["past simple", "Did they call?", "Yes, they did. / No, they didn't."],
    ["present continuous", "Is it raining?", "Yes, it is. / No, it isn't."],
    ["present perfect", "Have you eaten?", "Yes, I have. / No, I haven't."],
    ["future", "Will you be there?", "Yes, I will. / No, I won't."],
    ["modal", "Can he drive?", "Yes, he can. / No, he can't."]],
  uses: [
    ["Asking", "", [["[Do] you live near here?", "Abiti qui vicino?"], ["[Did] you enjoy the film?", "Ti è piaciuto il film?"]]],
    ["Answering", "A simple Yes or No can sound rude; a short answer is more polite.", [["Are you coming? – Yes, [I am].", "Vieni? – Sì."], ["Have you got a pen? – No, [I haven't], sorry.", "Hai una penna? – No, mi dispiace."]]]
  ],
  mistakes: [
    ["You like pizza?", "Do you like pizza?", "Present simple question: [Do] + subject."],
    ["Does she likes music?", "Does she like music?", "After does: base form [like]."],
    ["Did you went to the party?", "Did you go to the party?", "After did: base form [go]."],
    ["Do you can swim?", "Can you swim?", "Modals don't need do: [Can you] …?"],
    ["Are you like football?", "Do you like football?", "Like is not be: [Do you like]."],
    ["Do you like it? – Yes, I like.", "Do you like it? – Yes, I do.", "Short answer: repeat the auxiliary: [I do]."]
  ],
  contrasts: [
    ["Are you or do you?", "Be questions use be; other verbs in the present simple use do.", [["be", "[Are] you hungry?", "Hai fame?", "adjective"], ["do", "[Do] you want a sandwich?", "Vuoi un panino?", "main verb"]]]
  ],
  task: ["Write five yes / no questions to ask a new classmate, and imagine the short answers.",
    ["Do you live in the centre? – No, I don't.", "Have you got any brothers or sisters? – Yes, I have.", "Did you go to this school last year? – No, I didn't.", "Can you play an instrument? – Yes, I can.", "Are you good at maths? – No, I'm not!"]] });

L({ id: "wh", group: "direct", belt: 2, title: "Wh- questions in every tense", short: "Where did you go? How long have you lived here?",
  intro: "Wh- questions ask for information. The order is always the same: [question word + auxiliary + subject + main verb]. Many question words combine with how and what.",
  pattern: { key: {"k": "question word", "l": "auxiliary", "x": "subject", "w": "main verb"},
    rows: [
      ["the basic order", "{k:question word} {l:auxiliary} {x:subject} {w:verb}?", "{k:Where} {l:do} {x:you} {w:live}?"],
      ["what + noun", "{k:What} + noun {l:auxiliary} {x:subject} {w:verb}?", "{k:What time} {l:does} {x:the film} {w:start}?"],
      ["a limited choice", "{k:Which} + noun …?", "{k:Which bus} {w:goes} to the station?"],
      ["how + adjective or adverb", "{k:How old · How far · How often} {l:auxiliary} {x:subject} …?", "{k:How often} {l:does} {x:she} {w:go} swimming?"],
      ["duration", "{k:How long} {l:have} {x:subject} {w:past participle}?", "{k:How long} {l:have} {x:you} {w:lived} here?"]] },
  form: [
    "[What] + noun: What time, what colour, what kind of: [What time] does the film start?",
    "[Which] when there is a limited choice: [Which] bus goes to the station – the 3 or the 7?",
    "[How] + adjective or adverb: [How old], [how tall], [how far], [how often], [how long], [how much / how many].",
    "[How long] for duration: [How long have you lived] here? · [How long did] the film last?",
    "[Whose] for possession: [Whose] bag is this?"
  ],
  uses: [
    ["Information", "", [["[Where did] you buy that jacket?", "Dove hai comprato quella giacca?"], ["[What are] you doing this weekend?", "Cosa fai questo weekend?"]]],
    ["How + adjective", "", [["[How often] do you go to the gym?", "Ogni quanto vai in palestra?"], ["[How far] is the station?", "Quanto dista la stazione?"]]],
    ["How long", "", [["[How long have] you [known] her?", "Da quanto tempo la conosci?"], ["[How long does] it take to get there?", "Quanto ci vuole per arrivarci?"]]],
    ["What or which?", "", [["[What] music do you like?", "Che musica ti piace?"], ["[Which] one do you want, the red or the blue?", "Quale vuoi, il rosso o il blu?"]]]
  ],
  mistakes: [
    ["Where you live?", "Where do you live?", "Auxiliary needed: [Where do] you live?"],
    ["What did she said?", "What did she say?", "After did: base form [say]."],
    ["How much brothers have you got?", "How many brothers have you got?", "Countable: [How many]."],
    ["Since how long do you live here?", "How long have you lived here?", "Da quanto tempo = [How long] + present perfect."],
    ["Why you are sad?", "Why are you sad?", "Auxiliary before the subject: [are you]."],
    ["How is your sister old?", "How old is your sister?", "[How old] stays together."]
  ],
  contrasts: [
    ["How often or how long?", "", [["frequency", "[How often] do you train?", "Ogni quanto ti alleni?", "times per week"], ["duration", "[How long] do you train?", "Per quanto tempo ti alleni?", "minutes, hours"]]]
  ],
  task: ["Write five questions for an interview with a famous athlete or musician. Use five different question words.",
    ["When did you start playing football?", "How often do you train?", "What do you do to relax before a match?", "Which team was the hardest to play against?", "How long have you lived in Madrid?"]] });

L({ id: "subject-object", group: "direct", belt: 3, title: "Subject and object questions", short: "Who called you? / Who did you call?",
  intro: "When who or what asks about the [subject] of the sentence, we don't use do, does or did, and the word order is the same as in a statement. When it asks about the [object], we use the normal question order with an auxiliary.",
  pattern: { key: {"k": "who / what", "l": "auxiliary", "x": "subject", "w": "verb"},
    rows: [
      ["about the subject", "{k:Who · What} {w:verb} …?", "{k:Who} {w:broke} the window?"],
      ["about the object", "{k:Who · What} {l:auxiliary} {x:subject} {w:verb}?", "{k:What} {l:did} {x:Tom} {w:break}?"],
      ["which / whose + noun, subject", "{k:Which · Whose} + noun {w:verb}?", "{k:Which team} {w:won}?"]] },
  form: [
    "Subject questions take a singular verb: [Who lives] here? · [What happens] next?",
    "Also with which and whose + noun: [Which team won]? · [Whose phone rang]?",
    "With be and modals the difference is in meaning, not in the form: Who is she? (object) · Who is coming? (subject)."
  ],
  uses: [
    ["Subject questions", "", [["[Who wrote] ‘Romeo and Juliet’?", "Chi ha scritto ‘Romeo e Giulietta’?"], ["[What made] you change your mind?", "Cosa ti ha fatto cambiare idea?"]]],
    ["Object questions", "", [["[Who did you meet] at the party?", "Chi hai incontrato alla festa?"], ["[What does] this word [mean]?", "Cosa significa questa parola?"]]]
  ],
  mistakes: [
    ["Who did call you?", "Who called you?", "Subject question: no did."],
    ["What did happen?", "What happened?", "Subject question: [What happened]?"],
    ["Who you saw?", "Who did you see?", "Object question: [did you see]."],
    ["Who live in that house?", "Who lives in that house?", "Singular verb: [lives]."],
    ["Which team did win the cup?", "Which team won the cup?", "Subject question: [won]."]
  ],
  contrasts: [
    ["Who loves Anna?", "The same words, two different questions.", [["subject", "[Who loves] Anna? – Luca does.", "Chi ama Anna?", "Anna is the object"], ["object", "[Who does] Anna [love]? – She loves Luca.", "Chi ama Anna (lei)?", "Anna is the subject"]]]
  ],
  task: ["Write five questions about a famous event or story: some about the subject, some about the object.",
    ["Who discovered America in 1492?", "What did Columbus want to find?", "Which country paid for his journey?", "How many ships did he take?", "What happened when he arrived?"]] });

L({ id: "prep-end", group: "direct", belt: 3, title: "Prepositions at the end; What … like?", short: "Where are you from? What's it like? What for?",
  intro: "In English, when a question word is the object of a preposition, the preposition usually goes [at the end] of the question. Some very common questions only work this way.",
  pattern: { key: {"k": "question word", "l": "preposition"},
    rows: [
      ["preposition at the end", "{k:question word} … {l:preposition}?", "{k:Where} are you {l:from}?"],
      ["verb + fixed preposition", "{k:question word} … verb {l:preposition}?", "{k:What} are you worried {l:about}?"],
      ["a description", "{k:What} + be + … {l:like}?", "{k:What}'s your new teacher {l:like}?"],
      ["purpose", "{k:What} … {l:for}?", "{k:What} did you do that {l:for}?"]] },
  form: [
    "Verbs with fixed prepositions keep them: [What] are you worried [about]? · [Who] does this belong [to]?",
    "Formal English can put the preposition first with whom / which: [To whom] should I write?"
  ],
  table: [["Italian", "English", ""],
    ["Di dove sei?", "Where are you from?", "from at the end"],
    ["Con chi esci?", "Who are you going out with?", "with at the end"],
    ["A cosa pensi?", "What are you thinking about?", "about at the end"],
    ["Com'è Londra?", "What's London like?", "like = come"],
    ["A cosa serve?", "What is it for?", "for = purpose"],
    ["Di cosa parla il libro?", "What's the book about?", "about"]],
  uses: [
    ["Preposition at the end", "", [["[Who] did you go to the cinema [with]?", "Con chi sei andato al cinema?"], ["[What] are you so angry [about]?", "Perché sei così arrabbiato?"]]],
    ["What … like?", "", [["[What was] the hotel [like]? – Small but clean.", "Com'era l'albergo? – Piccolo ma pulito."], ["[What's] the weather [like] in Edinburgh?", "Che tempo fa a Edimburgo?"]]],
    ["What … for?", "", [["[What's] this button [for]?", "A cosa serve questo pulsante?"]]]
  ],
  mistakes: [
    ["From where are you?", "Where are you from?", "Preposition at the end: [Where are you from]?"],
    ["With who do you live?", "Who do you live with?", "Everyday English: [Who … with]?"],
    ["How is your new school like?", "What's your new school like?", "[What … like]?"],
    ["What are you thinking?", "What are you thinking about?", "Think [about]."],
    ["How is the weather like?", "What's the weather like?", "[What's … like]?"]
  ],
  contrasts: [
    ["How is she? or What is she like?", "", [["How is she?", "[How is] your mum? – She's fine.", "Come sta tua mamma?", "health"], ["What is she like?", "[What's] your mum [like]? – She's kind.", "Com'è tua mamma?", "character"]]]
  ],
  task: ["Write five questions to ask a friend about their holiday. Use at least three prepositions at the end and one What … like?",
    ["Where did you go on holiday?", "Who did you go with?", "What was the hotel like?", "What did you spend most of your money on?", "What are you most looking forward to next year?"]] });

/* ============================== TAGS, REPLIES AND INDIRECT QUESTIONS ============================== */
L({ id: "tags", group: "more", belt: 3, title: "Question tags", short: "It's cold, isn't it? You didn't call, did you?",
  intro: "A question tag is a short question at the end of a sentence, like ‘vero?’ or ‘no?’ in Italian. In English the tag changes with the verb: we use the [auxiliary] of the sentence, and a positive sentence takes a negative tag and vice versa.",
  pattern: { key: {"x": "sentence", "k": "auxiliary", "w": "pronoun"},
    rows: [
      ["positive sentence", "{x:positive sentence}, {k:negative auxiliary} {w:pronoun}?", "{x:It's hot}, {k:isn't} {w:it}?"],
      ["negative sentence", "{x:negative sentence}, {k:positive auxiliary} {w:pronoun}?", "{x:You aren't tired}, {k:are} {w:you}?"],
      ["no auxiliary in the sentence", "{x:sentence}, {k:don't · doesn't · didn't} {w:pronoun}?", "{x:She likes pizza}, {k:doesn't} {w:she}?"],
      ["special cases", "{x:I'm …}, {k:aren't} {w:I}? · {x:Let's …}, {k:shall} {w:we}?", "{x:Let's start}, {k:shall} {w:we}?"]] },
  form: [
    "Repeat the auxiliary or modal: You've finished, [haven't you]? · He can swim, [can't he]? · They'll come, [won't they]?",
    "No auxiliary in the sentence: use [do / does / did]: She plays tennis, [doesn't she]? · You saw it, [didn't you]?",
    "The subject of the tag is always a pronoun: [Marco] is late, isn't [he]?",
    "Special cases: I'm late, [aren't I]? · Let's go, [shall we]? · Open the door, [will you]? · Nobody came, [did they]?",
    "Intonation: falling ↘ = I expect you to agree; rising ↗ = a real question."
  ],
  table: [["Sentence", "Tag"],
    ["It's hot,", "isn't it?"],
    ["You aren't tired,", "are you?"],
    ["She likes pizza,", "doesn't she?"],
    ["They went home,", "didn't they?"],
    ["You've seen it,", "haven't you?"],
    ["He can't drive,", "can he?"],
    ["I'm right,", "aren't I?"],
    ["Let's start,", "shall we?"]],
  uses: [
    ["Checking information", "", [["You're coming tomorrow, [aren't you]?", "Vieni domani, vero?"], ["The shop doesn't open on Sundays, [does it]?", "Il negozio non apre la domenica, vero?"]]],
    ["Making conversation", "", [["Lovely weather, [isn't it]?", "Bel tempo, eh?"], ["That was a great match, [wasn't it]?", "Che bella partita, no?"]]],
    ["Special cases", "", [["I'm in the team, [aren't I]?", "Sono in squadra, no?"], ["[Let's] order a pizza, [shall we]?", "Ordiniamo una pizza, che ne dici?"]], 4]
  ],
  mistakes: [
    ["You're Italian, no?", "You're Italian, aren't you?", "Use a question tag, not ‘no’."],
    ["She plays the piano, isn't it?", "She plays the piano, doesn't she?", "Present simple: [doesn't she]."],
    ["You didn't see him, didn't you?", "You didn't see him, did you?", "Negative sentence → positive tag."],
    ["Marco is your brother, isn't Marco?", "Marco is your brother, isn't he?", "Tag subject: pronoun [he]."],
    ["I'm late, amn't I?", "I'm late, aren't I?", "I am → [aren't I]."],
    ["They have finished, didn't they?", "They have finished, haven't they?", "Same auxiliary: [haven't they]."]
  ],
  contrasts: [
    ["Falling or rising?", "The same tag, two meanings.", [["falling ↘", "It's your birthday, isn't it? ↘", "È il tuo compleanno, vero? (lo so)", "I'm sure"], ["rising ↗", "It's your birthday, isn't it? ↗", "È il tuo compleanno? (non sono sicuro)", "a real question"]]]
  ],
  task: ["You meet a person you think you know. Write five sentences with question tags to check information about them.",
    ["You're Giulia's cousin, aren't you?", "You went to the Liceo Copernico, didn't you?", "You don't live in Brescia any more, do you?", "You've been to London, haven't you?", "You can play the guitar, can't you?"]] });

L({ id: "replies", group: "more", belt: 3, title: "So do I, neither do I, I think so", short: "Short replies to agree, disagree and answer",
  intro: "English has short replies to agree with somebody (So do I, Neither can I), to show interest (Do you? Really?) and to answer without repeating the whole sentence (I think so, I hope not). They all use the [auxiliary].",
  pattern: { key: {"k": "so / neither", "l": "auxiliary", "x": "subject"},
    rows: [
      ["agreeing with a positive sentence", "{k:So} {l:auxiliary} {x:subject}.", "I love jazz. – {k:So} {l:do} {x:I}."],
      ["agreeing with a negative sentence", "{k:Neither · Nor} {l:auxiliary} {x:subject}.", "I can't swim. – {k:Neither} {l:can} {x:I}."],
      ["disagreeing", "{x:subject} {l:opposite auxiliary}.", "I didn't go. – {x:I} {l:did}."],
      ["showing interest", "{l:auxiliary} {x:pronoun}?", "I've got a new job. – {l:Have} {x:you}?"],
      ["instead of a clause", "{x:I think · I hope · I'm afraid} {k:so · not}", "Will it rain? – {x:I hope} {k:not}."]] },
  form: [
    "Showing interest (echo questions): I've got a new job. – [Have you]? · She doesn't eat meat. – [Doesn't she]?",
    "Replacing a clause: [I think so] / [I don't think so], [I hope so] / [I hope not], [I'm afraid so] / [I'm afraid not]."
  ],
  table: [["Statement", "Agree", "Disagree"],
    ["I like tea.", "So do I.", "I don't."],
    ["I don't like tea.", "Neither do I.", "I do."],
    ["I'm hungry.", "So am I.", "I'm not."],
    ["I can't cook.", "Neither can I.", "I can."],
    ["I went to bed late.", "So did I.", "I didn't."],
    ["I've never been to Paris.", "Neither have I.", "I have."]],
  uses: [
    ["Agreeing", "", [["I'm so bored. – [So am I].", "Mi annoio da morire. – Anch'io."], ["I didn't understand. – [Neither did I].", "Non ho capito. – Neanch'io."]]],
    ["Disagreeing", "", [["I don't like horror films. – [I do]! I love them.", "Non mi piacciono gli horror. – A me sì! Li adoro."]]],
    ["Answering", "", [["Will it rain tomorrow? – [I hope not].", "Pioverà domani? – Spero di no."], ["Is the shop open? – [I think so].", "Il negozio è aperto? – Credo di sì."]]]
  ],
  mistakes: [
    ["I like pizza. – Me too I like.", "I like pizza. – So do I. / Me too.", "[So do I] (or informal Me too)."],
    ["I can't swim. – Neither I can.", "I can't swim. – Neither can I.", "Inversion: [Neither can I]."],
    ["I'm tired. – So do I.", "I'm tired. – So am I.", "Same auxiliary: be → [am]."],
    ["I don't like it. – Me too.", "I don't like it. – Me neither. / Neither do I.", "Negative: [Me neither] / Neither do I."],
    ["Is it true? – I think yes.", "Is it true? – I think so.", "Credo di sì = [I think so]."],
    ["Will he come? – I hope no.", "Will he come? – I hope not.", "Spero di no = [I hope not]."]
  ],
  contrasts: [
    ["So do I or Neither do I?", "", [["positive", "I love it. – [So do I].", "Anch'io.", "agree with +"], ["negative", "I don't love it. – [Neither do I].", "Neanch'io.", "agree with –"]]]
  ],
  task: ["Write five short dialogues: a statement and a reply with So, Neither, an echo question or I think so / I hope not.",
    ["I've finished my homework. – So have I.", "I didn't sleep well last night. – Neither did I.", "I've just won a competition! – Have you? Congratulations!", "Is the test tomorrow? – I'm afraid so.", "Will we have homework this weekend? – I hope not!"]] });

L({ id: "indirect", group: "more", belt: 4, title: "Indirect questions", short: "Could you tell me where the station is?",
  intro: "Indirect questions are more polite. They start with a phrase like [Could you tell me…?] or [Do you know…?], and then the word order is the same as in a statement: [subject + verb], without do, does or did.",
  pattern: { key: {"k": "introduction", "l": "question word / if", "x": "subject", "w": "verb"},
    rows: [
      ["wh- question", "{k:Could you tell me} {l:question word} {x:subject} {w:verb}?", "{k:Could you tell me} {l:where} {x:the bank} {w:is}?"],
      ["no do, does, did", "{k:Do you know} {l:question word} {x:subject} {w:verb}?", "{k:Do you know} {l:what time} {x:it} {w:opens}?"],
      ["yes / no question", "{k:Do you know} {l:if · whether} {x:subject} {w:verb}?", "{k:Do you know} {l:if} {x:he} {w:is} at home?"],
      ["thinking aloud", "{k:I wonder} {l:question word} {x:subject} {w:verb}.", "{k:I wonder} {l:why} {x:she} {w:left}."]] },
  form: [
    "Introductory phrases: [Could you tell me…], [Do you know…], [I wonder…], [Can you remember…], [I'd like to know…].",
    "The question mark depends on the first part: Do you know…[?] but I wonder…[.]"
  ],
  table: [["Direct question", "Indirect question"],
    ["Where is the bank?", "Could you tell me where the bank is?"],
    ["What time does it open?", "Do you know what time it opens?"],
    ["Why did she leave?", "I wonder why she left."],
    ["Is he at home?", "Do you know if he is at home?"],
    ["Can I park here?", "Could you tell me whether I can park here?"],
    ["How much does it cost?", "I'd like to know how much it costs."]],
  uses: [
    ["Being polite", "", [["Excuse me, [could you tell me where the toilets are]?", "Scusi, potrebbe dirmi dove sono i bagni?"], ["[Do you know if] the bus stops here?", "Sa se l'autobus si ferma qui?"]]],
    ["Thinking aloud", "", [["[I wonder what] she's doing now.", "Mi chiedo cosa stia facendo adesso."], ["[I can't remember where] I put my keys.", "Non ricordo dove ho messo le chiavi."]]]
  ],
  mistakes: [
    ["Could you tell me where is the station?", "Could you tell me where the station is?", "Statement order: [the station is]."],
    ["Do you know what time does the train leave?", "Do you know what time the train leaves?", "No does: [the train leaves]."],
    ["Can you tell me did she call?", "Can you tell me if she called?", "Yes / no: [if] + statement order."],
    ["I wonder why did he say that.", "I wonder why he said that.", "No did: [he said]."],
    ["Do you know if is open the shop?", "Do you know if the shop is open?", "[if the shop is open]."]
  ],
  contrasts: [
    ["Direct or indirect?", "Indirect questions sound more polite, especially with strangers.", [["direct", "[Where is] the station?", "Dov'è la stazione?", "neutral, informal"], ["indirect", "Could you tell me [where the station is]?", "Potrebbe dirmi dov'è la stazione?", "polite"]]]
  ],
  task: ["You're at the tourist office in London. Write five polite indirect questions.",
    ["Could you tell me where the nearest Underground station is?", "Do you know what time the British Museum opens?", "Could you tell me how much a day ticket costs?", "Do you know if there are any free concerts this weekend?", "I'd like to know whether I need to book the London Eye in advance."]] });
