/* Questions and Question Tags — practice batteries.
   Formats (see english/basics/data/practice-1.js): mc, gap, correct, rewrite, order, translate, halves, text, sort.
   Contractions and full forms are accepted automatically. */
const P = x => GL.batteries.push(x);
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- yes / no ---------- */
P({ id: "yn-gap", lesson: "yes-no", type: "gap", belt: 1, instr: "Complete the questions with do, does, did, is, are, have, has or can.", items: [
  ["___ you like chocolate?", [["Do"]], "Present simple: [Do] you…?"],
  ["___ your sister play the piano?", [["Does"]], "He / she / it: [Does]."],
  ["___ you go to the party last night?", [["Did"]], "Past simple: [Did]."],
  ["___ they at home now?", [["Are"]], "Be: [Are] they…?"],
  ["___ you finished your homework yet?", [["Have"]], "Present perfect: [Have] you…?"],
  ["___ it raining?", [["Is"]], "Present continuous: [Is] it…?"],
  ["___ you swim?", [["Can"]], "Modal: [Can] you…?"],
  ["___ he ever been to London?", [["Has"]], "Present perfect, he: [Has]."],
  ["___ your parents work in the same office?", [["Do"]], "Plural: [Do]."],
  ["___ she happy with her new job?", [["Is"]], "Be + adjective: [Is] she…?"]
] });
P({ id: "yn-short", lesson: "yes-no", type: "mc", belt: 1, title: "Short answers", items: [
  ["Do you like jazz? – Yes, I ___.", ["do", "like", "am"], 0, "Repeat the auxiliary: [I do]."],
  ["Is she Spanish? – No, she ___.", ["isn't", "doesn't", "not"], 0, "Be: [she isn't]."],
  ["Did they win? – Yes, they ___.", ["did", "won", "do"], 0, "Past simple: [they did]."],
  ["Have you got a pen? – No, I ___.", ["haven't", "don't", "haven't got it"], 0, "[I haven't]."],
  ["Can he drive? – No, he ___.", ["can't", "doesn't", "isn't"], 0, "[he can't]."],
  ["Are you tired? – Yes, I ___.", ["am", "'m", "do"], 0, "Short answers don't contract in the positive: [I am]."],
  ["Does it work? – No, it ___.", ["doesn't", "isn't", "don't"], 0, "[it doesn't]."],
  ["Will you be home? – Yes, I ___.", ["will", "'ll", "am"], 0, "[I will]."],
  ["Has she called? – No, she ___.", ["hasn't", "didn't", "isn't"], 0, "[she hasn't]."],
  ["Were they late? – Yes, they ___.", ["were", "did", "was"], 0, "[they were]."]
] });
P({ id: "yn-errors", lesson: "yes-no", type: "correct", belt: 2, items: [
  ["You like pizza?", ["Do you like pizza?"], "[Do you] like…?"],
  ["Does she likes music?", ["Does she like music?"], "After does: [like]."],
  ["Did you went to school yesterday?", ["Did you go to school yesterday?"], "After did: [go]."],
  ["Do you can swim?", ["Can you swim?"], "Modal: [Can you]…?"],
  ["Are you like this song?", ["Do you like this song?"], "[Do you like]…?"],
  ["Has she a car?", ["Has she got a car?", "Does she have a car?"], "[Has she got] / [Does she have]."],
  ["Is working your dad today?", ["Is your dad working today?"], "Auxiliary + subject + verb."],
  ["Do you like it? – Yes, I like.", ["Do you like it? – Yes, I do."], "Short answer: [I do]."]
] });

/* ---------- wh- ---------- */
P({ id: "wh-order", lesson: "wh", type: "order", belt: 2, items: [
  ["you / where / live / do", ["Where do you live?"], "Wh + [do] + subject + verb."],
  ["did / what / say / she", ["What did she say?"], "Wh + [did] + subject + base form."],
  ["long / how / you / have / here / lived", ["How long have you lived here?"], "[How long] + present perfect."],
  ["often / go / how / you / do / swimming", ["How often do you go swimming?"], "[How often]."],
  ["crying / why / is / the baby", ["Why is the baby crying?"], "Wh + [is] + subject + -ing."],
  ["will / when / arrive / they", ["When will they arrive?"], "Wh + [will] + subject + verb."],
  ["time / what / the film / does / start", ["What time does the film start?"], "[What time] + does."],
  ["bag / is / whose / this", ["Whose bag is this?", "Whose is this bag?"], "[Whose] + noun."]
] });
P({ id: "wh-gap", lesson: "wh", type: "gap", belt: 2, instr: "Complete the questions with a question word: what, which, who, where, when, why, how, how long, how often, how far, how much, how many, whose.", items: [
  ["___ do you go to the cinema? – About once a month.", [["How often"]], "Frequency: [How often]."],
  ["___ have you been learning English? – For six years.", [["How long"]], "Duration: [How long]."],
  ["___ is it from here to the beach? – About 2 km.", [["How far"]], "Distance: [How far]."],
  ["___ sugar do you take in your coffee?", [["How much"]], "Uncountable: [How much]."],
  ["___ brothers and sisters have you got?", [["How many"]], "Countable: [How many]."],
  ["___ jacket is this? – It's Marta's.", [["Whose"]], "Possession: [Whose]."],
  ["___ one do you prefer, the red one or the blue one?", [["Which"]], "Limited choice: [Which]."],
  ["___ were you late? – I missed the bus.", [["Why"]], "Reason: [Why]."],
  ["___ did you meet at the party? – Some old friends.", [["Who"]], "People: [Who]."],
  ["___ old is your grandmother? – Ninety!", [["How"]], "[How old]."]
] });
P({ id: "wh-errors", lesson: "wh", type: "correct", belt: 3, items: [
  ["Where you live?", ["Where do you live?"], "[do you]."],
  ["What did she said?", ["What did she say?"], "[say]."],
  ["Since how long do you study English?", ["How long have you studied English?", "How long have you been studying English?", "How long have you been learning English?", "How long have you learnt English?", "How long have you learned English?"], "[How long] + present perfect."],
  ["Why you are sad?", ["Why are you sad?"], "[are you]."],
  ["How much people came?", ["How many people came?"], "Countable: [How many]."],
  ["How is your brother old?", ["How old is your brother?"], "[How old is]…?"],
  ["What time starts the match?", ["What time does the match start?"], "[does the match start]."],
  ["Where went you on holiday?", ["Where did you go on holiday?"], "[did you go]."]
] });
P({ id: "wh-translate", lesson: "wh", type: "translate", belt: 3, items: [
  T("Da quanto tempo vivi qui?", "", ["How long have you lived here?", "How long have you been living here?"], "[How long] + present perfect."),
  T("Ogni quanto vai in palestra?", "", ["How often do you go to the gym?"], "[How often]."),
  T("Cosa hai fatto ieri?", "", ["What did you do yesterday?"], "[What did you do]?"),
  T("Quale preferisci?", "", ["Which do you prefer?", "Which one do you prefer?"], "[Which]."),
  T("Di chi è questo telefono?", "", ["Whose phone is this?", "Whose is this phone?"], "[Whose]."),
  T("Perché ridi?", "", ["Why are you laughing?"], "[Why are you] + -ing."),
  T("Quanto dista la stazione?", "", ["How far is the station?", "How far away is the station?"], "[How far]."),
  T("A che ora parte il treno?", "", ["What time does the train leave?", "When does the train leave?"], "[What time does]…?")
] });

/* ---------- subject / object ---------- */
P({ id: "so-mc", lesson: "subject-object", type: "mc", belt: 3, items: [
  ["Who ___ the window? – Tom did.", ["broke", "did break", "did Tom break"], 0, "Subject question: [broke]."],
  ["What ___ at the weekend? – I played tennis.", ["did you do", "you did", "did you"], 0, "Object question: [did you do]."],
  ["What ___? – There was an accident.", ["happened", "did happen", "happen"], 0, "Subject question: [happened]."],
  ["Who ___ in this flat? – An old lady.", ["lives", "does live", "live"], 0, "Subject question, singular: [lives]."],
  ["Who ___ last night? – I called my grandma.", ["did you call", "called you", "you called"], 0, "Object: [did you call]."],
  ["Which team ___ the match?", ["won", "did win", "did won"], 0, "Subject: [won]."],
  ["What ___ this word mean?", ["does", "is", "do"], 0, "Object question: [does … mean]."],
  ["Who ___ you that? – Paolo told me.", ["told", "did tell", "did you tell"], 0, "Subject: [told]."],
  ["Who ___ to the party? – I invited everyone!", ["did you invite", "invited you", "you invited"], 0, "Object: [did you invite]."],
  ["How many people ___ to the concert?", ["came", "did come", "did they come"], 0, "Subject: [came]."]
] });
P({ id: "so-gap", lesson: "subject-object", type: "gap", belt: 3, instr: "Write the question for the answer. The words in capitals are the answer.", items: [
  ["___ (who / invent) the telephone? – BELL invented the telephone.", [["Who invented"]], "Subject: [Who invented]."],
  ["___ (what / you / buy)? – I bought A NEW PHONE.", [["What did you buy"]], "Object: [What did you buy]."],
  ["___ (who / you / see) at the station? – I saw MARCO.", [["Who did you see"]], "Object: [Who did you see]."],
  ["___ (who / see) you at the station? – MARCO saw me.", [["Who saw"]], "Subject: [Who saw]."],
  ["___ (what / happen) yesterday? – THERE WAS A STORM.", [["What happened"]], "Subject: [What happened]."],
  ["___ (which film / win) the Oscar? – OPPENHEIMER won.", [["Which film won"]], "Subject: [Which film won]."],
  ["___ (what / she / say)? – She said GOODBYE.", [["What did she say"]], "Object: [What did she say]."],
  ["___ (who / live) next door? – THE ROSSIS live next door.", [["Who lives"]], "Subject: [Who lives]."]
] });

/* ---------- prepositions at the end ---------- */
P({ id: "pe-gap", lesson: "prep-end", type: "gap", belt: 3, instr: "Complete the questions with the missing preposition.", items: [
  ["Where are you ___? – I'm from Naples.", [["from"]], "[from]."],
  ["Who are you talking ___? – My cousin.", [["to"]], "[talk to]."],
  ["What are you looking ___? – That bird!", [["at"]], "[look at]."],
  ["What's the film ___? – A girl who travels in time.", [["about"]], "[about]."],
  ["Who did you go to the concert ___? – With Luca.", [["with"]], "[with]."],
  ["What's this tool ___? – It's for opening bottles.", [["for"]], "Purpose: [for]."],
  ["What are you worried ___? – The exam.", [["about"]], "[worried about]."],
  ["Who does this umbrella belong ___?", [["to"]], "[belong to]."],
  ["What's your new house ___? – It's big and sunny.", [["like"]], "[What's … like]?"],
  ["Who are you waiting ___? – My mum.", [["for"]], "[wait for]."]
] });
P({ id: "pe-errors", lesson: "prep-end", type: "correct", belt: 3, items: [
  ["From where are you?", ["Where are you from?"], "[Where … from]?"],
  ["With who do you live?", ["Who do you live with?"], "[Who … with]?"],
  ["How is your new school like?", ["What is your new school like?", "What's your new school like?"], "[What … like]?"],
  ["How is the weather like today?", ["What is the weather like today?", "What's the weather like today?"], "[What's … like]?"],
  ["Of what are you afraid?", ["What are you afraid of?"], "[What … of]?"],
  ["What are you waiting?", ["What are you waiting for?"], "[wait for]."]
] });

/* ---------- tags ---------- */
P({ id: "tag-gap", lesson: "tags", type: "gap", belt: 3, instr: "Complete the sentences with a question tag.", items: [
  ["It's cold today, ___?", [["isn't it"]], "Positive → [isn't it]."],
  ["You don't like coffee, ___?", [["do you"]], "Negative → [do you]."],
  ["She plays the violin, ___?", [["doesn't she"]], "Present simple → [doesn't she]."],
  ["They went to Spain, ___?", [["didn't they"]], "Past simple → [didn't they]."],
  ["You've met my brother, ___?", [["haven't you"]], "[haven't you]."],
  ["He can't drive, ___?", [["can he"]], "Negative modal → [can he]."],
  ["We'll see you tomorrow, ___?", [["won't we"]], "will → [won't we]."],
  ["Marco isn't here yet, ___?", [["is he"]], "Pronoun: [is he]."],
  ["I'm late again, ___?", [["aren't I"]], "I am → [aren't I]."],
  ["Let's have a break, ___?", [["shall we"]], "Let's → [shall we]."],
  ["You weren't at the party, ___?", [["were you"]], "[were you]."],
  ["Your parents have got a dog, ___?", [["haven't they"]], "[haven't they]."]
] });
P({ id: "tag-mc", lesson: "tags", type: "mc", belt: 3, items: [
  ["You live in Milan, ___?", ["don't you", "isn't it", "aren't you"], 0, "[don't you]."],
  ["She hasn't finished, ___?", ["has she", "hasn't she", "does she"], 0, "[has she]."],
  ["The film was great, ___?", ["wasn't it", "isn't it", "didn't it"], 0, "[wasn't it]."],
  ["You'd like a drink, ___?", ["wouldn't you", "hadn't you", "didn't you"], 0, "You'd = you would: [wouldn't you]."],
  ["Nobody called, ___?", ["did they", "didn't they", "did he"], 0, "Nobody → [did they]."],
  ["Open the window, ___?", ["will you", "do you", "don't you"], 0, "Imperative: [will you]."],
  ["Paolo and Sara are married, ___?", ["aren't they", "isn't it", "aren't you"], 0, "[aren't they]."],
  ["You should apologise, ___?", ["shouldn't you", "don't you", "should you"], 0, "[shouldn't you]."],
  ["It rained a lot last week, ___?", ["didn't it", "wasn't it", "hasn't it"], 0, "[didn't it]."],
  ["There's no milk left, ___?", ["is there", "isn't there", "isn't it"], 0, "No = negative → [is there]."]
] });
P({ id: "tag-errors", lesson: "tags", type: "correct", belt: 4, items: [
  ["You're from Rome, no?", ["You're from Rome, aren't you?", "You are from Rome, aren't you?"], "[aren't you]."],
  ["She likes pasta, isn't it?", ["She likes pasta, doesn't she?"], "[doesn't she]."],
  ["You didn't call him, didn't you?", ["You didn't call him, did you?"], "Negative → [did you]."],
  ["Anna is your sister, isn't Anna?", ["Anna is your sister, isn't she?"], "Pronoun [she]."],
  ["I'm right, amn't I?", ["I'm right, aren't I?", "I am right, aren't I?"], "[aren't I]."],
  ["They've left, didn't they?", ["They've left, haven't they?", "They have left, haven't they?"], "[haven't they]."]
] });

/* ---------- replies ---------- */
P({ id: "rp-mc", lesson: "replies", type: "mc", belt: 3, items: [
  ["I love chocolate. – ___.", ["So do I", "So am I", "Neither do I"], 0, "Positive: [So do I]."],
  ["I'm really tired. – ___.", ["So am I", "So do I", "Me neither"], 0, "Be: [So am I]."],
  ["I can't swim. – ___.", ["Neither can I", "So can I", "Neither I can"], 0, "Negative: [Neither can I]."],
  ["I didn't do the homework. – ___.", ["Neither did I", "So did I", "Me too"], 0, "[Neither did I]."],
  ["I've been to Paris. – ___.", ["So have I", "So did I", "So am I"], 0, "[So have I]."],
  ["I don't like horror films. – ___! I love them.", ["I do", "So do I", "Neither do I"], 0, "Disagree: [I do]."],
  ["Is it going to rain? – I hope ___.", ["not", "no", "don't"], 0, "[I hope not]."],
  ["Is the museum open today? – I think ___.", ["so", "yes", "it"], 0, "[I think so]."],
  ["I've got a new puppy! – ___? What's its name?", ["Have you", "Do you", "Are you"], 0, "Echo: [Have you]?"],
  ["Did we fail the test? – I'm afraid ___.", ["so", "yes", "it"], 0, "[I'm afraid so]."]
] });
P({ id: "rp-gap", lesson: "replies", type: "gap", belt: 3, instr: "Agree with each sentence. Use So or Neither.", items: [
  ["I like reading. – ___.", [["So do I"]], "[So do I]."],
  ["I'm not hungry. – ___.", [["Neither am I", "Nor am I"]], "[Neither am I]."],
  ["I went to bed late. – ___.", [["So did I"]], "[So did I]."],
  ["I haven't seen that film. – ___.", [["Neither have I", "Nor have I"]], "[Neither have I]."],
  ["I can speak French. – ___.", [["So can I"]], "[So can I]."],
  ["I won't be at school tomorrow. – ___.", [["Neither will I", "Nor will I"]], "[Neither will I]."],
  ["I was very nervous. – ___.", [["So was I"]], "[So was I]."],
  ["I don't understand this exercise. – ___.", [["Neither do I", "Nor do I"]], "[Neither do I]."]
] });

/* ---------- indirect ---------- */
P({ id: "ind-gap", lesson: "indirect", type: "gap", belt: 4, instr: "Complete the indirect questions.", items: [
  ["Where is the station? → Could you tell me where ___?", [["the station is"]], "Statement order: [the station is]."],
  ["What time does the film start? → Do you know what time ___?", [["the film starts"]], "No does: [the film starts]."],
  ["Is the museum open? → Do you know ___ the museum is open?", [["if", "whether"]], "Yes / no: [if]."],
  ["Why did she leave? → I wonder why ___.", [["she left"]], "No did: [she left]."],
  ["How much does it cost? → Could you tell me how much ___?", [["it costs"]], "[it costs]."],
  ["Can I park here? → Do you know ___ I can park here?", [["if", "whether"]], "[if / whether]."],
  ["When will they arrive? → Do you know when ___?", [["they will arrive", "they'll arrive"]], "[they will arrive]."],
  ["What has happened? → Can you tell me what ___?", [["has happened"]], "Subject question: same order [what has happened]."],
  ["Where did I put my keys? → I can't remember where ___.", [["I put my keys"]], "[I put my keys]."],
  ["Is there a bank near here? → Could you tell me if ___ a bank near here?", [["there is", "there's"]], "[there is]."]
] });
P({ id: "ind-errors", lesson: "indirect", type: "correct", belt: 4, items: [
  ["Could you tell me where is the post office?", ["Could you tell me where the post office is?"], "[the post office is]."],
  ["Do you know what time does the shop close?", ["Do you know what time the shop closes?"], "[the shop closes]."],
  ["Can you tell me did the bus leave?", ["Can you tell me if the bus left?", "Can you tell me whether the bus left?", "Can you tell me if the bus has left?"], "[if] + statement order."],
  ["I wonder why did she cry.", ["I wonder why she cried."], "[she cried]."],
  ["Do you know if is the library open?", ["Do you know if the library is open?", "Do you know whether the library is open?"], "[the library is open]."],
  ["I'd like to know how much do the tickets cost.", ["I'd like to know how much the tickets cost.", "I would like to know how much the tickets cost."], "[the tickets cost]."]
] });
P({ id: "ind-rewrite", lesson: "indirect", type: "rewrite", belt: 4, instr: "Make the questions more polite. Begin with the words given.", items: [
  ["Where's the nearest chemist's? (Could you tell me…)", ["Could you tell me where the nearest chemist's is?"], "[where the nearest chemist's is]."],
  ["When does the next train leave? (Do you know…)", ["Do you know when the next train leaves?"], "[when the next train leaves]."],
  ["Is this seat free? (Do you know…)", ["Do you know if this seat is free?", "Do you know whether this seat is free?"], "[if this seat is free]."],
  ["How long does the tour take? (Could you tell me…)", ["Could you tell me how long the tour takes?"], "[how long the tour takes]."],
  ["Did my parcel arrive? (Can you tell me…)", ["Can you tell me if my parcel arrived?", "Can you tell me whether my parcel arrived?", "Can you tell me if my parcel has arrived?"], "[if my parcel arrived]."],
  ["Why is the flight late? (I'd like to know…)", ["I'd like to know why the flight is late.", "I would like to know why the flight is late."], "[why the flight is late]."]
] });

/* ---------- review ---------- */
P({ id: "rev-dialogue", lesson: "review", type: "text", belt: 3, title: "At the tourist office", instr: "Read the whole dialogue first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "At the tourist office"],
    ["", "TOURIST: Good morning. Could you tell me where the castle {1}? ASSISTANT: Of course. It's on the hill. Have you got a map? TOURIST: No, I {2}. ASSISTANT: Here you are. It's not far, {3} it? About fifteen minutes on foot."],
    ["", "TOURIST: Great. And do you know {4} it's open on Mondays? ASSISTANT: I think {5}. Let me check… yes, from ten to six. TOURIST: How much {6} the ticket cost? ASSISTANT: Eight euros, or five for students. Are you a student? TOURIST: Yes, I {7}."],
    ["", "ASSISTANT: {8} did you hear about our town, by the way? TOURIST: A friend told me. She came here last year. ASSISTANT: {9} she? I hope she liked it! TOURIST: She loved it. Who {10} the castle, do you know? ASSISTANT: A local family, in the twelfth century."]
  ],
  gaps: [
    [["is"], "Indirect question: [where the castle is]."],
    [["haven't"], "Short answer: [I haven't]."],
    [["is"], "Negative sentence → positive tag: [is it]."],
    [["if", "whether"], "[if] + statement order."],
    [["so"], "[I think so]."],
    [["does"], "[How much does] … cost?"],
    [["am"], "Short answer: [I am]."],
    [["How", "Where"], "[How] did you hear…?"],
    [["Did"], "Echo question: [Did she]?"],
    [["built"], "Subject question: [Who built]…?"]
  ] });
P({ id: "rev-test", lesson: "review", type: "mc", belt: 3, test: true, title: "Questions – Final test",
  instr: "20 questions, 5 points each: 100 points in all. The pass mark is 60 / 100 (6 / 10); the mark is the score divided by ten, rounded to the nearest half.", items: [
  ["___ you like pizza?", ["Do", "Are", "Have"], 0, "[Do you] like…?"],
  ["Did you ___ the match?", ["watch", "watched", "watching"], 0, "After did: base form."],
  ["Is she coming? – Yes, she ___.", ["is", "does", "comes"], 0, "[she is]."],
  ["Where ___ you go last summer?", ["did", "do", "were"], 0, "[did]."],
  ["___ have you lived here? – Since 2018.", ["How long", "How often", "When"], 0, "[How long]."],
  ["___ do you see your cousins? – Every Sunday.", ["How often", "How long", "How much"], 0, "[How often]."],
  ["___ one do you want, this or that?", ["Which", "What", "Who"], 0, "[Which]."],
  ["Who ___ you this present? – My aunt.", ["gave", "did give", "did you give"], 0, "Subject question."],
  ["What ___ you buy at the market yesterday?", ["did", "were", "have"], 0, "Object question: [did you buy]."],
  ["What ___? – Nothing, don't worry.", ["happened", "did happen", "happen"], 0, "Subject question."],
  ["Where are you ___?", ["from", "of", "by"], 0, "[Where … from]?"],
  ["What's your new teacher ___?", ["like", "how", "as"], 0, "[What's … like]?"],
  ["It's hot, ___?", ["isn't it", "is it", "doesn't it"], 0, "[isn't it]."],
  ["You didn't call me, ___?", ["did you", "didn't you", "do you"], 0, "[did you]."],
  ["Let's go, ___?", ["shall we", "will we", "don't we"], 0, "[shall we]."],
  ["I love this song. – ___.", ["So do I", "So am I", "Neither do I"], 0, "[So do I]."],
  ["I can't come. – ___.", ["Neither can I", "So can I", "Neither I can"], 0, "[Neither can I]."],
  ["Will it rain? – I hope ___.", ["not", "no", "don't"], 0, "[I hope not]."],
  ["Could you tell me where ___?", ["the bank is", "is the bank", "the bank does"], 0, "[the bank is]."],
  ["Do you know ___ the shop is open?", ["if", "that", "what"], 0, "[if]."]
] });
