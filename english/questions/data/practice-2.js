/* Questions and Question Tags — practice batteries (2): more exercise types for each topic.
   Every battery practises one topic only. The former mixed dialogue "At the tourist office" is now a dialogue
   on indirect questions only. Formats: see english/basics/data/practice-1.js. */

/* ---------- yes / no questions and short answers ---------- */
P({ id: "yn-order", lesson: "yes-no", type: "order", belt: 1, items: [
  ["you / do / like / football", ["Do you like football?"], "[Do] + subject + base form."],
  ["your / does / brother / work / in / a / bank", ["Does your brother work in a bank?"], "He / she / it: [Does] + subject + base form."],
  ["they / are / at / home", ["Are they at home?"], "Be: [Are] + subject."],
  ["you / did / see / the / match", ["Did you see the match?"], "Past simple: [Did] + subject + base form."],
  ["she / can / speak / Chinese", ["Can she speak Chinese?"], "Modal: [Can] + subject + base form."],
  ["you / have / finished / your / homework", ["Have you finished your homework?"], "Present perfect: [Have] + subject + past participle."],
  ["it / is / raining / outside", ["Is it raining outside?"], "Present continuous: [Is] + subject + -ing."],
  ["your / parents / were / angry", ["Were your parents angry?"], "Past of be: [Were] + subject."],
  ["the / shop / does / open / on / Sundays", ["Does the shop open on Sundays?"], "[Does] + subject + base form."],
  ["you / will / be / at / the / party", ["Will you be at the party?"], "Future: [Will] + subject + base form."]
] });
P({ id: "yn-translate", lesson: "yes-no", type: "translate", belt: 1, items: [
  T("Ti piace la musica rock?", "", ["Do you like rock music?"], "In English a question needs an auxiliary: [Do you] like…?"),
  T("Tua sorella abita a Roma?", "", ["Does your sister live in Rome?"], "He / she: [Does] + base form (live, not lives)."),
  T("Sei stanco?", "", ["Are you tired?"], "Be goes before the subject: [Are you] …?"),
  T("Hai visto il film ieri sera?", "", ["Did you see the film last night?", "Did you watch the film last night?", "Did you see the movie last night?", "Did you watch the movie last night?"], "Finished past time: [Did you] + base form."),
  T("Sai nuotare?", "", ["Can you swim?"], "Ability: [Can you] …? (no do)."),
  T("Sono già arrivati?", "i tuoi amici", ["Have they arrived yet?", "Have they already arrived?"], "Present perfect: [Have they] arrived yet?"),
  T("Sta piovendo?", "", ["Is it raining?"], "[Is it] raining? – the subject it is necessary."),
  T("Lavori il sabato?", "", ["Do you work on Saturdays?", "Do you work on Saturday?"], "[Do you] work …?"),
  T("Era a casa tua madre?", "", ["Was your mother at home?", "Was your mum at home?", "Was your mom at home?"], "[Was] + subject: your mother comes after was."),
  T("Hai una penna?", "", ["Have you got a pen?", "Do you have a pen?"], "[Have you got] …? or [Do you have] …?")
] });
P({ id: "yn-dialogue", lesson: "yes-no", type: "text", belt: 1, title: "A new neighbour", instr: "Read the whole dialogue first, then complete each gap with one word: an auxiliary for the question or for the short answer.",
  parts: [
    ["Kate", "Hi! {1} you the new neighbour?"],
    ["Ravi", "Yes, I {2}. I moved in on Saturday."],
    ["Kate", "Welcome! {3} you like the flat?"],
    ["Ravi", "Yes, I {4}. It's very quiet."],
    ["Kate", "{5} you got any children?"],
    ["Ravi", "No, I {6}. But I've got a dog. {7} that a problem?"],
    ["Kate", "No, it {8}! I love dogs. {9} he friendly?"],
    ["Ravi", "Very! {10} you want to meet him?"],
    ["Kate", "Yes, please!"]
  ],
  gaps: [
    [["Are"], "Be: [Are] you …?"], [["am"], "Short answer with be: Yes, I [am] (no contraction in a positive short answer)."],
    [["Do"], "Present simple: [Do] you like …?"], [["do"], "Short answer: Yes, I [do]."], [["Have"], "[Have] you got …?"],
    [["haven't"], "Short answer: No, I [haven't]."], [["Is"], "Be: [Is] that a problem?"], [["isn't"], "Short answer: No, it [isn't]."],
    [["Is"], "Be + adjective: [Is] he friendly?"], [["Do"], "[Do] you want …?"]
  ] });

/* ---------- wh- questions ---------- */
P({ id: "wh-mc", lesson: "wh", type: "mc", belt: 2, items: [
  ["___ have you known Sara? – Since primary school.", ["How long", "When", "How often"], 0, "Duration up to now: [How long] + present perfect."],
  ["___ did you start school? – In 2016.", ["When", "How long", "How often"], 0, "A point in time: [When]."],
  ["___ does it take to get to school? – About twenty minutes.", ["How long", "How much", "How far"], 0, "Time taken: [How long] does it take?"],
  ["___ do you spend on clothes? – Not much.", ["How much", "How many", "How often"], 0, "Money is uncountable: [How much]."],
  ["___ is your house from the station? – Two kilometres.", ["How far", "How long", "How much"], 0, "Distance: [How far]."],
  ["___ kind of music do you like?", ["What", "Which", "How"], 0, "An open choice: [What kind of]."],
  ["There are two buses to the centre. ___ one do you usually take?", ["Which", "What", "Who"], 0, "A choice between a few: [Which]."],
  ["___ were you doing at eight last night?", ["What", "Which", "Who"], 0, "[What] + past continuous."],
  ["___ hasn't he called? – His phone is broken.", ["Why", "How", "When"], 0, "Reason: [Why]."],
  ["___ are you going to stay? – At my cousin's.", ["Where", "When", "Who"], 0, "Place: [Where]."],
  ["How much ___ the ticket cost? – Eight euros.", ["does", "is", "do"], 0, "Present simple, the ticket = it: How much [does] … cost?"],
  ["___ did you hear about our town? – A friend told me.", ["How", "What", "Which"], 0, "The way: [How] did you hear …?"]
] });
P({ id: "wh-dialogue", lesson: "wh", type: "text", belt: 2, title: "An interview with a young chef", instr: "Read the whole interview first, then complete each gap with one or two words: a question word or expression.",
  parts: [
    ["Reporter", "{1} old are you, Leo?"],
    ["Leo", "I'm sixteen."],
    ["Reporter", "{2} did you start cooking?"],
    ["Leo", "When I was eight. My grandmother taught me."],
    ["Reporter", "{3} is your favourite dish?"],
    ["Leo", "Risotto with mushrooms."],
    ["Reporter", "{4} do you cook at home?"],
    ["Leo", "Almost every day!"],
    ["Reporter", "{5} have you worked in this restaurant?"],
    ["Leo", "For six months, on Saturdays."],
    ["Reporter", "{6} did you choose this restaurant?"],
    ["Leo", "Because the chef is amazing and I learn a lot."],
    ["Reporter", "{7} people do you cook for on a Saturday night?"],
    ["Leo", "About a hundred."],
    ["Reporter", "And {8} do you want to be in ten years?"],
    ["Leo", "In my own kitchen, with my own restaurant!"]
  ],
  gaps: [
    [["How"], "Age: [How] old …?"], [["When"], "A point in time: [When] did you start?"], [["What"], "[What] is your favourite dish?"],
    [["How often"], "Frequency: [How often] …? – Almost every day."], [["How long"], "Duration up to now: [How long] have you worked …?"],
    [["Why"], "Reason: [Why] …? – Because …"], [["How many"], "Countable noun: [How many] people …?"], [["where"], "Place: [where] do you want to be?"]
  ] });

/* ---------- subject and object questions ---------- */
P({ id: "so-sort", lesson: "subject-object", type: "sort", belt: 3, instr: "Is the question word the subject (who does the action) or the object (who receives it)?", cats: ["subject question", "object question"], items: [
  ["Who called you?", 0, "Someone called you: [who] is the subject, so no did."], ["Who did you call?", 1, "You called someone: [who] is the object, so did is needed."],
  ["What happened?", 0, "Something happened: [what] is the subject."], ["What did you see?", 1, "You saw something: [what] is the object."],
  ["Who wrote this book?", 0, "Someone wrote it: [who] is the subject."], ["What do you want?", 1, "You want something: [what] is the object."],
  ["Which team won?", 0, "A team won: [which team] is the subject."], ["Which film did you watch?", 1, "You watched a film: [which film] is the object."],
  ["Who lives here?", 0, "Someone lives here: [who] is the subject (lives, with -s)."], ["Who does she live with?", 1, "She lives with someone: [who] is the object of with."],
  ["How many people came?", 0, "People came: [how many people] is the subject."], ["How many people did you invite?", 1, "You invited people: [how many people] is the object."]
] });
P({ id: "so-errors", lesson: "subject-object", type: "correct", belt: 3, items: [
  ["Who did break the window?", ["Who broke the window?"], "Someone broke it: subject question, [no did]."],
  ["What did happen at school today?", ["What happened at school today?"], "Subject question: [What happened]."],
  ["Who you met at the party?", ["Who did you meet at the party?"], "You met someone: object question, [did you meet]."],
  ["Who did teach you to swim?", ["Who taught you to swim?"], "Subject question: [Who taught] you?"],
  ["What you bought for Mum?", ["What did you buy for Mum?"], "Object question: [did you buy]."],
  ["Who live in that big house?", ["Who lives in that big house?"], "Subject who takes a singular verb: [Who lives]."],
  ["Which bus does go to the airport?", ["Which bus goes to the airport?"], "Subject question: [Which bus goes]."],
  ["Who does make dinner in your family?", ["Who makes dinner in your family?"], "Subject question: [Who makes]."],
  ["What did she said to you?", ["What did she say to you?"], "Object question: did + base form [say]."],
  ["How many students did pass the exam?", ["How many students passed the exam?"], "Subject question: [How many students passed]."]
] });
P({ id: "so-translate", lesson: "subject-object", type: "translate", belt: 3, items: [
  T("Chi ti ha chiamato?", "", ["Who called you?", "Who phoned you?", "Who rang you?", "Who has called you?"], "Someone called you: subject question, [Who called] you?"),
  T("Chi hai chiamato?", "", ["Who did you call?", "Who did you phone?", "Who did you ring?", "Who have you called?"], "You called someone: object question, [Who did you call]?"),
  T("Cos'è successo?", "", ["What happened?", "What has happened?"], "Subject question: [What happened]?"),
  T("Chi ha vinto la partita?", "", ["Who won the match?", "Who won the game?"], "Subject question: [Who won]?"),
  T("Cosa ti ha detto?", "lei", ["What did she tell you?", "What did she say to you?"], "She said something: object question, [What did she tell you]?"),
  T("Chi ti ha detto questo?", "", ["Who told you that?", "Who told you this?"], "Someone told you: subject question, [Who told] you?"),
  T("Quale squadra ha segnato per prima?", "", ["Which team scored first?"], "Subject question: [Which team scored]?"),
  T("Chi abita al piano di sopra?", "", ["Who lives upstairs?"], "Subject question: [Who lives] (singular verb)."),
  T("Chi hai visto al cinema?", "", ["Who did you see at the cinema?"], "Object question: [Who did you see]?"),
  T("Quante persone sono venute alla festa?", "", ["How many people came to the party?"], "Subject question: [How many people came]?")
] });

/* ---------- prepositions at the end; What … like? ---------- */
P({ id: "pe-order", lesson: "prep-end", type: "order", belt: 3, items: [
  ["are / where / from / you", ["Where are you from?"], "The preposition goes at the end: Where are you [from]?"],
  ["like / what's / the / weather", ["What's the weather like?"], "Description: What's … [like]?"],
  ["talking / are / who / to / you", ["Who are you talking to?"], "talk to → Who are you talking [to]?"],
  ["about / is / what / the / book", ["What is the book about?"], "[about] at the end."],
  ["for / waiting / who / you / are", ["Who are you waiting for?"], "wait for → Who are you waiting [for]?"],
  ["of / afraid / what / is / she", ["What is she afraid of?"], "afraid of → What is she afraid [of]?"],
  ["with / did / who / go / you", ["Who did you go with?"], "Who did you go [with]?"],
  ["like / is / new / teacher / your / what", ["What is your new teacher like?"], "[What] is … [like]? – a description of a person."],
  ["for / is / this / what / button", ["What is this button for?"], "Purpose: What is it [for]?"],
  ["looking / are / at / what / you", ["What are you looking at?"], "look at → What are you looking [at]?"]
] });
P({ id: "pe-match", lesson: "prep-end", type: "halves", belt: 3, instr: "Match each question with its answer.",
  left: ["What's she like?", "What does she like?", "What does she look like?", "How is she?", "What's it for?", "Who's it from?", "What's it about?", "Where's it from?"],
  right: ["Much better, thanks – she's back at school.", "It's from Japan.", "Tall, with long dark hair.", "It's for cutting paper.", "From my grandparents.", "A boy who can talk to animals.", "Very friendly and funny.", "Dancing and pizza."],
  answers: ["g", "h", "c", "a", "d", "e", "f", "b"],
  why: ["[What's she like?] asks about personality.", "[What does she like?] asks about her tastes: like is a verb here.", "[What does she look like?] asks about appearance.", "[How is she?] asks about health or how she feels now.", "Purpose: What's it [for]? – It's for + -ing.", "The sender: Who's it [from]?", "The subject of a book or film: What's it [about]?", "The origin of a thing: Where's it [from]?"] });
P({ id: "pe-translate", lesson: "prep-end", type: "translate", belt: 3, items: [
  T("Di dove sei?", "", ["Where are you from?"], "[Where] … [from]? – the preposition goes at the end."),
  T("Com'è la tua nuova scuola?", "", ["What is your new school like?", "What's your new school like?"], "A description: [What] is … [like]? (not How is … like)."),
  T("Con chi vivi?", "", ["Who do you live with?"], "[Who] … [with]?"),
  T("Di cosa parla il film?", "", ["What is the film about?", "What's the film about?", "What is the movie about?", "What's the movie about?"], "[What] … [about]?"),
  T("A cosa serve?", "", ["What is it for?", "What's it for?"], "Purpose: [What] is it [for]?"),
  T("Chi stai aspettando?", "", ["Who are you waiting for?"], "wait for: Who are you waiting [for]?"),
  T("Di cosa hai paura?", "", ["What are you afraid of?", "What are you scared of?"], "afraid of: What are you afraid [of]?"),
  T("Che tempo fa a Londra?", "", ["What is the weather like in London?", "What's the weather like in London?"], "[What's the weather like]?"),
  T("A chi appartiene questa giacca?", "", ["Who does this jacket belong to?"], "belong to: Who does it belong [to]?"),
  T("Con chi stai parlando?", "", ["Who are you talking to?", "Who are you speaking to?", "Who are you talking with?"], "talk to: Who are you talking [to]?")
] });

/* ---------- question tags ---------- */
P({ id: "tag-match", lesson: "tags", type: "halves", belt: 3, instr: "Match each sentence with its question tag.",
  left: ["You're coming tonight,", "She doesn't eat meat,", "They've already left,", "He won't be late,", "We had a great time,", "I'm in the team,", "Nobody saw us,", "Let's order a pizza,", "Pass me the salt,", "There's a bus at six,"],
  right: ["will he?", "did they?", "isn't there?", "shall we?", "aren't you?", "haven't they?", "does she?", "aren't I?", "didn't we?", "will you?"],
  answers: ["e", "g", "f", "a", "i", "h", "b", "d", "j", "c"],
  why: ["Positive be → negative tag: [aren't you]?", "Negative present simple → positive tag: [does she]?", "Present perfect: [haven't they]?", "won't → positive tag: [will he]?", "Past simple had a time → [didn't we]?", "I am → [aren't I]?", "Nobody is negative and takes they: [did they]?", "Let's → [shall we]?", "A request with the imperative: [will you]?", "there is → [isn't there]? (there, not it)."] });
P({ id: "tag-dialogue", lesson: "tags", type: "text", belt: 3, title: "Waiting for the results", instr: "Read the whole dialogue first, then complete each gap with a question tag.",
  parts: [
    ["Amy", "The results come out today, {1}?"],
    ["Joe", "Yes, at twelve. You aren't worried, {2}?"],
    ["Amy", "A bit. You studied a lot, {3}?"],
    ["Joe", "Not really. But the maths exam wasn't too difficult, {4}?"],
    ["Amy", "No, it wasn't. And we can do it again in September if we fail, {5}?"],
    ["Joe", "Yes, we can. Let's check the website now, {6}?"],
    ["Amy", "OK. Oh no, it's not working! It'll be back soon, {7}?"],
    ["Joe", "I hope so. I'm always the last one to know, {8}?"]
  ],
  gaps: [
    [["don't they"], "Positive present simple, the results = they: [don't they]?"], [["are you"], "Negative be → positive tag: [are you]?"],
    [["didn't you"], "Positive past simple: [didn't you]?"], [["was it"], "Negative past of be → [was it]?"],
    [["can't we"], "Positive can → [can't we]?"], [["shall we"], "Let's → [shall we]?"],
    [["won't it"], "It'll = it will → [won't it]?"], [["aren't I"], "I am → [aren't I]?"]
  ] });
P({ id: "tag-translate", lesson: "tags", type: "translate", belt: 4, instr: "Translate into English. Use a question tag for “vero?”, “no?” and “eh?”.", items: [
  T("Fa freddo oggi, vero?", "", ["It's cold today, isn't it?", "It is cold today, isn't it?"], "Positive → negative tag: [isn't it]?"),
  T("Non ti piace il pesce, vero?", "", ["You don't like fish, do you?"], "Negative → positive tag: [do you]?"),
  T("Sei stato tu, vero?", "", ["It was you, wasn't it?"], "[wasn't it]?"),
  T("Hai finito, no?", "", ["You've finished, haven't you?", "You have finished, haven't you?"], "Present perfect: [haven't you]?"),
  T("Andiamo a casa, eh?", "", ["Let's go home, shall we?"], "Let's → [shall we]?"),
  T("Sua sorella parla tedesco, vero?", "", ["His sister speaks German, doesn't she?", "Her sister speaks German, doesn't she?"], "The tag uses a pronoun: [doesn't she]?"),
  T("Non sono in ritardo, vero?", "", ["I'm not late, am I?", "I am not late, am I?"], "Negative I am → [am I]?"),
  T("Verrai alla festa, vero?", "", ["You'll come to the party, won't you?", "You will come to the party, won't you?", "You're coming to the party, aren't you?"], "will → [won't you]?"),
  T("Non c'era nessuno, vero?", "", ["There was nobody there, was there?", "There wasn't anybody there, was there?", "There wasn't anyone there, was there?", "There was no one there, was there?"], "there was … → [was there]?"),
  T("Sai nuotare, vero?", "", ["You can swim, can't you?"], "can → [can't you]?")
] });

/* ---------- so do I, neither do I, I think so ---------- */
P({ id: "rp-dialogue", lesson: "replies", type: "text", belt: 3, title: "Planning a class trip", instr: "Read the whole dialogue first, then complete each gap with one word.",
  parts: [
    ["Ella", "I really want to go to the science museum."],
    ["Max", "So {1} I! I loved it last year."],
    ["Ella", "I didn't go last year – I was ill."],
    ["Max", "Oh, neither {2} Tom. Is he coming this time?"],
    ["Ella", "I think {3}. He said he was."],
    ["Max", "Great. I'm not very good at organising things."],
    ["Ella", "Neither {4} I! Will the teacher help us?"],
    ["Max", "I hope {5}. Do we need to pay for the bus?"],
    ["Ella", "I'm afraid {6}. It's ten euros."],
    ["Max", "I can't pay until Friday."],
    ["Ella", "Neither {7} I. Let's tell the teacher."],
    ["Max", "Will she be angry?"],
    ["Ella", "I don't think {8}. She's always very kind."]
  ],
  gaps: [
    [["do"], "Agreeing with a positive present simple: So [do] I."], [["did"], "Tom didn't go either: neither [did] Tom (past simple)."],
    [["so"], "A positive answer: I think [so]."], [["am"], "Agreeing with a negative be: Neither [am] I."], [["so"], "A positive hope: I hope [so]."],
    [["so"], "Bad news, positive answer: I'm afraid [so]."], [["can"], "Agreeing with can't: Neither [can] I."],
    [["so"], "A negative answer: I don't think [so] (not I think not, which is very formal)."]
  ] });
P({ id: "rp-errors", lesson: "replies", type: "correct", belt: 3, items: [
  ["I'm hungry. – So do I.", ["I'm hungry. – So am I.", "I am hungry. – So am I."], "Repeat the auxiliary of the first sentence: be → So [am] I."],
  ["I don't like tea. – So do I.", ["I don't like tea. – Neither do I.", "I do not like tea. – Neither do I.", "I don't like tea. – Nor do I."], "Agreeing with a negative: [Neither] do I."],
  ["I can't swim. – Neither I can.", ["I can't swim. – Neither can I.", "I cannot swim. – Neither can I.", "I can't swim. – Nor can I."], "Inversion: Neither [can I]."],
  ["I went to bed late. – So went I.", ["I went to bed late. – So did I."], "Past simple: So [did] I."],
  ["Is it going to rain? – I hope no.", ["Is it going to rain? – I hope not."], "A negative hope: I hope [not]."],
  ["Will she pass? – I think yes.", ["Will she pass? – I think so."], "[I think so] (not I think yes)."],
  ["I've never been to Paris. – Neither I have.", ["I've never been to Paris. – Neither have I.", "I have never been to Paris. – Neither have I.", "I've never been to Paris. – Nor have I."], "Never is negative: Neither [have I]."],
  ["I love this song. – Me neither.", ["I love this song. – Me too.", "I love this song. – So do I."], "Agreeing with a positive: [Me too] or So do I."],
  ["I'm not ready. – I'm too.", ["I'm not ready. – Neither am I.", "I am not ready. – Neither am I.", "I'm not ready. – Nor am I.", "I'm not ready. – Me neither."], "Agreeing with a negative: [Neither am I] or Me neither."],
  ["Is the shop closed? – I'm afraid it.", ["Is the shop closed? – I'm afraid so.", "Is the shop closed? – I am afraid so."], "Bad news: I'm afraid [so]."]
] });
P({ id: "rp-match", lesson: "replies", type: "halves", belt: 3, instr: "Match each sentence with the best reply.",
  left: ["I'm so tired today.", "I didn't understand the lesson.", "I'll be there at eight.", "I haven't got any money.", "I've got a new puppy!", "Did we miss the bus?", "Is it going to snow?", "I can't stand horror films."],
  right: ["I'm afraid so. The next one is in an hour.", "Neither did I. Let's ask the teacher.", "Have you? What's its name?", "I hope not. I've got no boots!", "So am I. I went to bed at one.", "Really? I love them!", "Neither have I. Let's stay in.", "So will I. See you there."],
  answers: ["e", "b", "h", "g", "c", "a", "d", "f"],
  why: ["Be: So [am] I.", "Past simple, negative: Neither [did] I.", "will: So [will] I.", "Present perfect, negative: Neither [have] I.", "An echo question shows interest: [Have you]?", "Bad news, yes: I'm afraid [so].", "A negative hope: I hope [not].", "Disagreeing: [Really? I love them!]"] });

/* ---------- indirect questions ---------- */
P({ id: "ind-dialogue", lesson: "indirect", type: "text", belt: 4, title: "At the tourist office", instr: "Read the whole dialogue first, then complete each gap with one word.",
  parts: [
    ["Tourist", "Good morning. Could you tell me where the castle {1}?"],
    ["Assistant", "Of course. It's on the hill, about fifteen minutes on foot."],
    ["Tourist", "Thanks. And do you know {2} it's open on Mondays?"],
    ["Assistant", "Yes, from ten to six."],
    ["Tourist", "Great. Could you tell me how much the ticket {3}?"],
    ["Assistant", "Eight euros, or five for students."],
    ["Tourist", "I was wondering if there {4} a guided tour in English."],
    ["Assistant", "There's one at eleven. I'm not sure how long it {5}, but I think about an hour."],
    ["Tourist", "Perfect. Do you know who {6} the castle?"],
    ["Assistant", "A local family, in the twelfth century."],
    ["Tourist", "Interesting! One more thing: can you tell me where I {7} buy a bus ticket?"],
    ["Assistant", "At the newsagent's opposite. Do you know what time your bus {8}?"],
    ["Tourist", "At half past five, I think."]
  ],
  gaps: [
    [["is"], "Indirect question: statement order, where the castle [is]."], [["if", "whether"], "A yes / no question: [if] or whether + statement order."],
    [["costs"], "No does: how much the ticket [costs]."], [["is", "'s"], "Statement order: if there [is]."], [["takes", "lasts"], "No does: how long it [takes]."],
    [["built"], "Subject question: the order doesn't change, who [built] the castle."], [["can"], "Statement order: where I [can] buy."],
    [["leaves", "goes"], "No does: what time your bus [leaves]."]
  ] });
P({ id: "ind-order", lesson: "indirect", type: "order", belt: 4, items: [
  ["tell / could / you / me / where / the / toilets / are", ["Could you tell me where the toilets are?"], "Indirect question: statement order, [the toilets are]."],
  ["know / you / do / what / time / it / is", ["Do you know what time it is?"], "Statement order: what time [it is]."],
  ["wonder / I / why / she / is / so / late", ["I wonder why she is so late."], "Statement order: why [she is] late; a statement, so a full stop."],
  ["if / do / know / you / the / bank / open / is", ["Do you know if the bank is open?"], "Yes / no question: [if] + statement order."],
  ["me / can / tell / you / how / this / works / machine", ["Can you tell me how this machine works?"], "No does: how this machine [works]."],
  ["know / I'd / to / like / when / leaves / the / train", ["I'd like to know when the train leaves."], "No does: when the train [leaves]."],
  ["remember / I / can't / where / my / parked / I / car", ["I can't remember where I parked my car."], "No did: where [I parked]."],
  ["whether / sure / not / I'm / is / coming / he", ["I'm not sure whether he is coming."], "[whether] + statement order."],
  ["you / have / any / idea / who / this / bag / owns / do", ["Do you have any idea who owns this bag?"], "Subject question: who [owns] this bag."],
  ["tell / me / could / you / how / far / the / beach / is", ["Could you tell me how far the beach is?"], "Statement order: how far [the beach is]."]
] });
P({ id: "ind-mc", lesson: "indirect", type: "mc", belt: 4, items: [
  ["Excuse me, could you tell me where ___?", ["the bus station is", "is the bus station", "the bus station does"], 0, "Indirect question: statement order, [the bus station is]."],
  ["Do you know what time ___?", ["the shop closes", "does the shop close", "closes the shop"], 0, "No does: [the shop closes]."],
  ["I wonder ___ they've forgotten about us.", ["if", "that", "what"], 0, "A yes / no question: [if]."],
  ["Can you tell me how much ___?", ["these shoes cost", "do these shoes cost", "cost these shoes"], 0, "No do: [these shoes cost]."],
  ["I'm not sure ___ he lives.", ["where", "if where", "that where"], 0, "Wh- word + statement order: [where] he lives."],
  ["Do you know who ___ this picture?", ["painted", "did paint", "did he paint"], 0, "Subject question: [painted]."],
  ["Could you tell me ___ I need to book in advance?", ["whether", "that", "which"], 0, "Yes / no question: [whether] or if."],
  ["I'd like to know why ___ late again.", ["you were", "were you", "did you be"], 0, "Statement order: [you were]."],
  ["Have you any idea how long ___?", ["the film lasts", "does the film last", "lasts the film"], 0, "No does: [the film lasts]."],
  ["Can you remember what ___ at the meeting?", ["she said", "did she say", "said she"], 0, "No did: [she said]."]
] });
P({ id: "ind-translate", lesson: "indirect", type: "translate", belt: 4, items: [
  T("Mi sa dire dov'è la stazione?", "", ["Could you tell me where the station is?", "Can you tell me where the station is?"], "Statement order: where [the station is]."),
  T("Sai a che ora inizia il concerto?", "", ["Do you know what time the concert starts?", "Do you know when the concert starts?", "Do you know what time the concert begins?", "Do you know when the concert begins?"], "No does: [the concert starts]."),
  T("Mi chiedo perché non abbia chiamato.", "lui", ["I wonder why he didn't call.", "I wonder why he hasn't called.", "I wonder why he didn't phone.", "I wonder why he hasn't phoned."], "Statement order: why [he didn't call]."),
  T("Sai se il museo è aperto oggi?", "", ["Do you know if the museum is open today?", "Do you know whether the museum is open today?"], "[if / whether] + statement order."),
  T("Non so quanto costa.", "", ["I don't know how much it costs.", "I don't know how much it is."], "No does: how much [it costs]."),
  T("Potrebbe dirmi chi è il responsabile?", "", ["Could you tell me who is in charge?", "Could you tell me who the manager is?", "Can you tell me who is in charge?", "Can you tell me who the manager is?"], "Statement order: who [the manager is] (or who is in charge, a subject question)."),
  T("Ti ricordi dove abbiamo parcheggiato?", "", ["Do you remember where we parked?", "Can you remember where we parked?"], "No did: where [we parked]."),
  T("Vorrei sapere quando arriva il pacco.", "", ["I'd like to know when the parcel arrives.", "I would like to know when the parcel arrives.", "I'd like to know when the parcel will arrive.", "I would like to know when the parcel will arrive.", "I'd like to know when the package arrives.", "I'd like to know when the package will arrive."], "Statement order: when [the parcel arrives]."),
  T("Non sono sicuro se verrà.", "lei", ["I'm not sure if she'll come.", "I'm not sure whether she'll come.", "I'm not sure if she will come.", "I'm not sure whether she will come.", "I'm not sure if she's coming.", "I'm not sure whether she's coming."], "[if / whether] + statement order."),
  T("Hai idea di che ore sono?", "", ["Do you have any idea what time it is?", "Have you got any idea what time it is?", "Have you any idea what time it is?"], "Statement order: what time [it is].")
] });
