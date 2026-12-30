/* Collocations and Idioms — configuration and lessons (B1–C1).
   Lesson format (read by assets/js/grammar-lab.js):
     form: [lines]  ·  table: [[header…], [row…], …]
     uses: [[title, explanation, [[example, Italian], …], belt?], …]
     mistakes: [[wrong, right, why], …]
     contrasts: [[title, explanation, [[label, example, Italian, note], …]], …]
   [words] in square brackets are highlighted; ~~words~~ are wrong forms. Reference variety: British English. */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "Words that go together (make a mistake, heavy rain, pay attention), the false friends that trap Italian speakers, and the most useful idioms. These are the combinations that make English sound natural – and the ones you can't work out from grammar alone.",
  lessonsLead: "Each lesson collects one group of combinations: a table with translations, the combinations in context, the typical mistakes of Italian speakers and confusing pairs.",
  groups: [["collocations", "Collocations"], ["false-friends", "False friends"], ["idioms", "Idioms"]],
  levels: { 3: "Make and do; have, take, get, go; prepositional phrases; the most common false friends", 4: "Adjective + noun and verb + noun collocations; more false friends; everyday idioms", 5: "Idioms for work, study, feelings and opinions" },
  reviewTitle: "Mixed collocations and idioms",
  instr: {
    gap: "Complete the sentences with the missing word.",
    mc: "Choose the correct word to complete each sentence.",
    correct: "Each sentence contains a wrong word. Write the correct sentence.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

/* ============================== COLLOCATIONS ============================== */
L({ id: "make-do", group: "collocations", belt: 3, title: "Make or do?", short: "Make a mistake, do your homework",
  intro: "Italian uses ‘fare’ for both, but English chooses between [make] and [do]. As a general rule, [make] is for creating or producing something; [do] is for activities, jobs and tasks. Many combinations simply have to be learnt.",
  pattern: { key: {"k": "verb", "w": "noun"},
    rows: [
      ["creating, producing, causing", "{k:make} {w:noun}", "{k:make} {w:a cake} · {k:make} {w:a noise}"],
      ["talking and plans", "{k:make} {w:a call · a promise · plans}", "{k:make} {w:a decision}"],
      ["activities, jobs, tasks", "{k:do} {w:noun}", "{k:do} {w:homework} · {k:do} {w:the shopping}"],
      ["general actions", "{k:do} {w:something · your best · a favour}", "{k:do} {w:your best}"]] },
  form: [
    "[make] = create, produce, cause: [make] a cake, [make] a noise, [make] a mess, [make] a decision, [make] a mistake, [make] money, [make] friends.",
    "[make] + talking: [make] a phone call, [make] a complaint, [make] a suggestion, [make] an excuse, [make] a promise, [make] a joke.",
    "[make] + plans: [make] an appointment, [make] plans, [make] arrangements, [make] an effort, [make] progress, [make] sure.",
    "[do] = activities and work: [do] homework, [do] housework, [do] the shopping, [do] the washing-up, [do] a job, [do] an exercise, [do] a course.",
    "[do] + general actions: [do] something / nothing / anything, [do] your best, [do] a favour, [do] business, [do] damage, [do] research.",
    "Careful: [make] the bed, but [do] the washing; [make] a cake, but [do] the cooking."
  ],
  table: [["make", "do"],
    ["a mistake · fare un errore", "homework · fare i compiti"],
    ["a decision · prendere una decisione", "the shopping · fare la spesa"],
    ["a noise · fare rumore", "an exercise · fare un esercizio"],
    ["friends · fare amicizia", "your best · fare del tuo meglio"],
    ["money · fare soldi", "a favour · fare un favore"],
    ["a phone call · fare una telefonata", "a course · fare un corso"],
    ["an effort · fare uno sforzo", "research · fare ricerca"],
    ["progress · fare progressi", "damage · fare danni"],
    ["the bed · rifare il letto", "the washing · fare il bucato"]],
  uses: [
    ["Make: creating and causing", "", [["Sorry, I [made a mistake] in your name.", "Scusa, ho fatto un errore nel tuo nome."], ["Don't [make a noise]: the baby is sleeping.", "Non fare rumore: il bambino dorme."]]],
    ["Make: decisions and plans", "", [["We need to [make a decision] today.", "Dobbiamo prendere una decisione oggi."], ["I've [made an appointment] for Tuesday.", "Ho preso un appuntamento per martedì."]]],
    ["Do: tasks and activities", "", [["I [do my homework] after dinner.", "Faccio i compiti dopo cena."], ["Can you [do me a favour]?", "Puoi farmi un favore?"]]],
    ["Do: general actions", "", [["Just [do your best].", "Fai solo del tuo meglio."], ["The storm [did] a lot of [damage].", "La tempesta ha fatto molti danni."]], 4]
  ],
  mistakes: [
    ["I did a mistake in the test.", "I made a mistake in the test.", "[make] a mistake."],
    ["I have to make my homework.", "I have to do my homework.", "[do] homework."],
    ["She did a lot of friends at camp.", "She made a lot of friends at camp.", "[make] friends."],
    ["Can you make me a favour?", "Can you do me a favour?", "[do] somebody a favour."],
    ["We must take a decision now.", "We must make a decision now.", "[make] a decision (take a decision is also British, but make is more common)."],
    ["I'm making a course in photography.", "I'm doing a course in photography.", "[do] a course."]
  ],
  contrasts: [
    ["Make the bed or do the washing?", "Two housework jobs, two different verbs.", [["make", "[make] the bed · [make] dinner", "rifare il letto · preparare la cena", "you produce something"], ["do", "[do] the washing · [do] the ironing", "fare il bucato · stirare", "a task"]]]
  ],
  task: ["Write five sentences about your last week with at least three collocations with make and three with do.",
    ["Last week I did a lot of homework for my maths test.", "I made a few mistakes in the practice exercises, but I did my best.", "On Saturday I did the shopping with my mum.", "I made a cake for my grandad's birthday.", "I also made a decision: I'm going to do a course in photography."]] });

L({ id: "have-take", group: "collocations", belt: 3, title: "Have, take, get, go", short: "Have a shower, take a photo, get lost, go wrong",
  intro: "These four verbs form hundreds of common collocations. Italian often uses a different verb (fare, prendere, avere), so it is worth learning them in groups.",
  pattern: { key: {"k": "verb", "w": "what follows"},
    rows: [
      ["meals, experiences", "{k:have} {w:breakfast · a good time · a rest}", "{k:have} {w:a good time}"],
      ["actions, time, transport", "{k:take} {w:a photo · a bus · two hours}", "{k:take} {w:a photo}"],
      ["change of state", "{k:get} {w:adjective · past participle}", "{k:get} {w:lost} · {k:get} {w:married}"],
      ["receive, arrive", "{k:get} {w:a message · a job · home}", "{k:get} {w:home}"],
      ["change, often negative", "{k:go} {w:wrong · bad · crazy}", "{k:go} {w:wrong}"]] },
  form: [
    "[have] + meals and drinks: [have] breakfast / lunch / a coffee. [have] + experiences: [have] a good time, [have] a party, [have] a rest, [have] an argument, [have] a look.",
    "[take] + time and transport: [take] a bus / taxi, it [takes] two hours. [take] + actions: [take] a photo, [take] notes, [take] an exam, [take] a break, [take] care, [take] part in (partecipare a).",
    "[get] + change of state: [get] lost (perdersi), [get] married, [get] angry, [get] tired, [get] better, [get] ready, [get] wet.",
    "[get] = receive / obtain / arrive: [get] a message, [get] a job, [get] home, [get] to school.",
    "[go] + change (often negative): [go] wrong, [go] bad (andare a male), [go] grey, [go] crazy, [go] missing. [go] + -ing: [go] shopping, [go] swimming.",
    "[have] or [take] a shower / bath / break: both are correct; [have] is more common in British English."
  ],
  table: [["Verb", "Collocations", "Italian"],
    ["have", "a good time, a party, a look, a rest", "divertirsi, fare una festa, dare un'occhiata, riposarsi"],
    ["have", "an argument, a chat, fun", "litigare, fare due chiacchiere, divertirsi"],
    ["take", "a photo, notes, a break", "fare una foto, prendere appunti, fare una pausa"],
    ["take", "part in, care of, place", "partecipare, prendersi cura, avere luogo"],
    ["get", "lost, ready, wet, angry", "perdersi, prepararsi, bagnarsi, arrabbiarsi"],
    ["get", "a job, home, better", "trovare lavoro, arrivare a casa, migliorare"],
    ["go", "wrong, bad, crazy, missing", "andare storto, andare a male, impazzire, scomparire"]],
  uses: [
    ["Have", "", [["[Have a good time] at the party!", "Divertiti alla festa!"], ["Can I [have a look]?", "Posso dare un'occhiata?"]]],
    ["Take", "", [["Can you [take a photo] of us?", "Puoi farci una foto?"], ["Thirty countries [took part in] the competition.", "Trenta paesi hanno partecipato alla gara."]]],
    ["Get", "", [["We [got lost] in Venice.", "Ci siamo persi a Venezia."], ["Hurry up and [get ready]!", "Sbrigati a prepararti!"]]],
    ["Go", "", [["Everything [went wrong] today.", "Oggi è andato tutto storto."], ["The milk has [gone bad].", "Il latte è andato a male."]], 4]
  ],
  mistakes: [
    ["We made a party for her birthday.", "We had a party for her birthday.", "[have] a party."],
    ["Can you make a photo of me?", "Can you take a photo of me?", "[take] a photo."],
    ["I lost myself in London.", "I got lost in London.", "Perdersi = [get lost]."],
    ["The meeting will have place tomorrow.", "The meeting will take place tomorrow.", "Avere luogo = [take place]."],
    ["I participated to the competition.", "I took part in the competition.", "[take part in] (participate in is also correct, with in)."],
    ["The fish became bad.", "The fish went bad.", "Andare a male = [go bad]."]
  ],
  contrasts: [
    ["Get or go?", "Both describe a change, but go is often for a bad or complete change.", [["get", "[get] tired, [get] better", "stancarsi, migliorare", "gradual"], ["go", "[go] wrong, [go] grey", "andare storto, diventare grigio", "often negative or final"]]]
  ],
  task: ["Describe a day out that didn't go as planned. Use at least five collocations with have, take, get and go.",
    ["Last Sunday we took the train to Lake Garda to have a day out.", "First we got lost, because my dad didn't want to use the map.", "Then it started raining and we all got wet.", "We had lunch in a small restaurant and took lots of photos.", "In the end, even if everything went wrong, we had a great time!"]] });

L({ id: "prep-phrases", group: "collocations", belt: 3, title: "Prepositional phrases", short: "On time, in time, by mistake, on purpose",
  intro: "Some expressions with a preposition are fixed: you can't change the preposition, and it is often different from Italian.",
  pattern: { key: {"k": "preposition", "w": "noun"},
    rows: [
      ["time", "{k:on · in · at} {w:time · the end · first}", "{k:on} {w:time} · {k:in} {w:time} · {k:at} {w:first}"],
      ["intentions", "{k:by} {w:mistake · chance} · {k:on} {w:purpose}", "He broke it {k:on} {w:purpose}!"],
      ["state", "{k:in} {w:a hurry · danger · love}", "I'm {k:in} {w:a hurry}."],
      ["not working, not available", "{k:out of} {w:order · date · stock}", "The lift is {k:out of} {w:order}."]] },
  form: [
    "[on time] (puntuale) · [in time] (in tempo, prima che sia tardi) · [at the last minute].",
    "[by mistake] (per errore) · [on purpose] (apposta) · [by chance] (per caso) · [by heart] (a memoria).",
    "[in a hurry] (di fretta) · [in danger] · [in love with] · [in my opinion] · [in the end] (alla fine).",
    "[on holiday] · [on foot] · [on the phone] · [on fire] (in fiamme) · [on sale] · [on the other hand].",
    "[at the moment] · [at first] (all'inizio) · [at least] (almeno) · [at once] (subito) · [at the end of].",
    "[out of order] (guasto) · [out of date] (scaduto, superato) · [out of breath] (senza fiato) · [out of stock] (esaurito)."
  ],
  table: [["Phrase", "Italian", "Example"],
    ["on time", "puntuale", "The train arrived on time."],
    ["in time", "in tempo", "We got there just in time."],
    ["by mistake", "per errore", "I took your bag by mistake."],
    ["on purpose", "apposta", "He broke it on purpose!"],
    ["by heart", "a memoria", "Learn the poem by heart."],
    ["in the end", "alla fine", "In the end we stayed at home."],
    ["at the end of", "alla fine di", "at the end of the film"],
    ["at first", "all'inizio", "At first I didn't like it."],
    ["at least", "almeno", "It costs at least 50 euros."],
    ["out of order", "guasto", "The lift is out of order."]],
  uses: [
    ["Time", "", [["Please be [on time]: the exam starts at 9.", "Per favore siate puntuali: l'esame inizia alle 9."], ["We arrived just [in time] for the start of the film.", "Siamo arrivati giusto in tempo per l'inizio del film."]]],
    ["Intentions", "", [["Sorry, I deleted your file [by mistake].", "Scusa, ho cancellato il tuo file per errore."], ["You did that [on purpose]!", "L'hai fatto apposta!"]]],
    ["Other", "", [["[At first] I was nervous, but [in the end] I enjoyed it.", "All'inizio ero nervoso, ma alla fine mi è piaciuto."], ["The ticket machine is [out of order].", "La macchinetta dei biglietti è guasta."]]]
  ],
  mistakes: [
    ["I learnt the poem at memory.", "I learnt the poem by heart.", "A memoria = [by heart]."],
    ["He did it for purpose.", "He did it on purpose.", "Apposta = [on purpose]."],
    ["I took your phone for error.", "I took your phone by mistake.", "Per errore = [by mistake]."],
    ["At the end we decided to stay home.", "In the end we decided to stay home.", "Alla fine (= finally) = [in the end]; at the end of + noun."],
    ["I'm in holiday next week.", "I'm on holiday next week.", "[on holiday]."],
    ["The lift is broken out.", "The lift is out of order.", "Guasto = [out of order]."]
  ],
  contrasts: [
    ["On time or in time?", "", [["on time", "The bus came [on time].", "L'autobus è arrivato puntuale.", "at the planned time"], ["in time", "I got home [in time] to see the match.", "Sono arrivato a casa in tempo per vedere la partita.", "early enough"]]],
    ["In the end or at the end?", "", [["in the end", "[In the end] we won.", "Alla fine abbiamo vinto.", "finally"], ["at the end of", "[at the end of] the match", "alla fine della partita", "+ noun"]]]
  ],
  task: ["Tell the story of a mistake you made in five sentences. Use at least five prepositional phrases.",
    ["Last month I was in a hurry and I took the wrong bus by mistake.", "At first I didn't notice, because I was on the phone.", "When I realised, I got off and went back on foot.", "I didn't arrive at school on time, but at least I wasn't too late.", "In the end the teacher just laughed and said: ‘Not on purpose, I hope!’"]] });

L({ id: "adj-noun", group: "collocations", belt: 4, title: "Adjective + noun collocations", short: "Heavy rain, strong coffee, high price",
  intro: "English adjectives combine with nouns in fixed ways: we say [heavy rain], not ~~strong rain~~, and [strong coffee], not ~~heavy coffee~~. Translating word by word from Italian often gives the wrong adjective.",
  pattern: { key: {"k": "adjective", "w": "noun"},
    rows: [
      ["weather", "{k:heavy · strong · thick} {w:rain · wind · fog}", "{k:heavy} {w:rain} · {k:thick} {w:fog}"],
      ["food and drink", "{k:strong · weak · stale} {w:coffee · tea · bread}", "{k:strong} {w:coffee}"],
      ["amount, price, habits", "{k:high · low · heavy} {w:price · salary · smoker}", "a {k:high} {w:price}"],
      ["people and ideas", "{k:close · serious · deep} {w:friend · problem · sleep}", "a {k:close} {w:friend}"]] },
  form: [
    "Weather: [heavy] rain / snow / traffic, [strong] wind, [thick] fog (nebbia fitta), [bright] sunshine, [light] rain.",
    "Food and drink: [strong] coffee / tea, [weak] tea, [fresh] bread, [stale] bread (raffermo), [heavy] meal (pasto pesante), [light] snack.",
    "Size and amount: [high] price / temperature / speed, [low] cost / salary, [large] amount / number, [heavy] smoker / drinker.",
    "People and relationships: [close] friend (amico intimo), [best] friend, [old] friend, [great] success, [bitter] disappointment.",
    "Opinions and ideas: [strong] opinion / argument, [main] reason, [good] point, [serious] problem / illness, [deep] sleep."
  ],
  table: [["Collocation", "Italian", "Not"],
    ["heavy rain", "pioggia forte", "strong rain"],
    ["heavy traffic", "traffico intenso", "strong traffic"],
    ["strong coffee", "caffè forte", "heavy coffee"],
    ["thick fog", "nebbia fitta", "heavy fog (possible but less common)"],
    ["high price", "prezzo alto", "expensive price"],
    ["close friend", "amico intimo", "near friend"],
    ["heavy smoker", "fumatore accanito", "strong smoker"],
    ["serious illness", "malattia grave", "heavy illness"],
    ["deep sleep", "sonno profondo", "heavy sleep"],
    ["stale bread", "pane raffermo", "old bread"]],
  uses: [
    ["Weather", "", [["There was [heavy rain] all night.", "Ha piovuto forte tutta la notte."], ["[Thick fog] closed the motorway.", "La nebbia fitta ha chiuso l'autostrada."]]],
    ["Food", "", [["I need a [strong coffee].", "Mi serve un caffè forte."], ["Christmas lunch is always a [heavy meal].", "Il pranzo di Natale è sempre un pasto pesante."]]],
    ["People and ideas", "", [["She's one of my [closest friends].", "È una delle mie amiche più intime."], ["That's a [good point].", "È un'osservazione giusta."]]]
  ],
  mistakes: [
    ["There was a strong rain yesterday.", "There was heavy rain yesterday.", "[heavy] rain."],
    ["The prices here are very expensive.", "The prices here are very high.", "A price is [high]; a product is expensive."],
    ["He's a strong smoker.", "He's a heavy smoker.", "[heavy] smoker."],
    ["We were stuck in strong traffic.", "We were stuck in heavy traffic.", "[heavy] traffic."],
    ["She's a near friend of mine.", "She's a close friend of mine.", "[close] friend."],
    ["He has a heavy illness.", "He has a serious illness.", "[serious] illness."]
  ],
  contrasts: [
    ["Heavy or strong?", "", [["heavy", "[heavy] rain, traffic, smoker", "pioggia, traffico, fumatore", "quantity, intensity"], ["strong", "[strong] wind, coffee, opinion", "vento, caffè, opinione", "force, flavour"]]],
    ["High or expensive?", "", [["high", "a [high] price", "un prezzo alto", "the price itself"], ["expensive", "an [expensive] car", "una macchina cara", "the thing you buy"]]]
  ],
  task: ["Describe a bad journey in five sentences. Use at least five adjective + noun collocations.",
    ["Last winter I drove to Milan in thick fog.", "There was heavy traffic on the motorway because of an accident.", "Then heavy rain started, and a strong wind was blowing.", "When I finally arrived, I needed a strong coffee.", "The main reason I was so tired was that I hadn't had a good night's sleep."]] });

L({ id: "verb-noun", group: "collocations", belt: 4, title: "Verb + noun collocations", short: "Pay attention, keep a promise, save time",
  intro: "Many nouns go with one particular verb. In Italian we ‘fare’ attention or ‘mantenere’ a promise; in English we [pay] attention and [keep] a promise.",
  pattern: { key: {"k": "verb", "w": "noun"},
    rows: [
      ["pay", "{k:pay} {w:attention · a visit · the bill}", "{k:Pay} {w:attention}!"],
      ["keep, break", "{k:keep · break} {w:a promise · a secret · the law}", "{k:keep} {w:a promise}"],
      ["tell, say", "{k:tell} {w:the truth · a lie} · {k:say} {w:hello · sorry}", "{k:tell} {w:the truth}"],
      ["catch, lose", "{k:catch} {w:a cold · a bus} · {k:lose} {w:your temper}", "{k:catch} {w:a cold}"],
      ["save, spend, waste", "{k:save · spend · waste} {w:time · money}", "{k:save} {w:time}"]] },
  form: [
    "[pay]: attention (fare attenzione), a visit, a compliment, the bill.",
    "[keep]: a promise (mantenere), a secret, calm, an eye on (tenere d'occhio), in touch (restare in contatto).",
    "[break]: a promise, a record, the law, the rules, the news (dare una notizia).",
    "[save / spend / waste]: time, money, energy · [save] a life, [save] a file.",
    "[tell]: the truth, a lie, a story, a joke · [say]: hello, goodbye, sorry, yes / no.",
    "[catch]: a cold, a bus, fire (prendere fuoco) · [lose]: weight, your temper (perdere la pazienza), your way."
  ],
  table: [["Collocation", "Italian", "Not"],
    ["pay attention", "fare attenzione", "make attention"],
    ["keep a promise", "mantenere una promessa", "maintain a promise"],
    ["break a promise", "non mantenere una promessa", "–"],
    ["keep in touch", "restare in contatto", "stay in contact (possible)"],
    ["tell the truth", "dire la verità", "say the truth"],
    ["tell a lie", "dire una bugia", "say a lie"],
    ["break the law", "violare la legge", "–"],
    ["save time", "risparmiare tempo", "–"],
    ["catch a cold", "prendere il raffreddore", "take a cold"],
    ["lose your temper", "perdere la pazienza", "lose the patience"]],
  uses: [
    ["Pay and keep", "", [["Please [pay attention]: this is important.", "Per favore fate attenzione: è importante."], ["Can you [keep a secret]?", "Sai mantenere un segreto?"]]],
    ["Tell and say", "", [["Always [tell the truth].", "Di' sempre la verità."], ["She left without [saying goodbye].", "È andata via senza salutare."]]],
    ["Catch and lose", "", [["I [caught a cold] at the stadium.", "Ho preso il raffreddore allo stadio."], ["He [lost his temper] and started shouting.", "Ha perso la pazienza e ha iniziato a urlare."]]],
    ["Break", "", [["She [broke the world record].", "Ha battuto il record mondiale."], ["Who's going to [break the news] to him?", "Chi gli darà la notizia?"]], 5]
  ],
  mistakes: [
    ["Make attention to the teacher.", "Pay attention to the teacher.", "[pay] attention."],
    ["He always maintains his promises.", "He always keeps his promises.", "[keep] a promise."],
    ["Say the truth!", "Tell the truth!", "[tell] the truth."],
    ["I took a cold.", "I caught a cold.", "[catch] a cold."],
    ["She said me a lie.", "She told me a lie.", "[tell] somebody a lie."],
    ["He lost the patience.", "He lost his temper. / He lost patience.", "[lose your temper]."]
  ],
  contrasts: [
    ["Say or tell?", "", [["tell", "[tell] the truth, a lie, a story, somebody", "dire la verità, una bugia", "tell + person / tell + story"], ["say", "[say] hello, sorry, something", "salutare, chiedere scusa", "say + words"]]]
  ],
  task: ["Write five rules for a good friendship using verb + noun collocations.",
    ["A good friend always keeps your secrets.", "A good friend tells you the truth, even when it's hard.", "A good friend never breaks a promise.", "A good friend pays attention when you're talking.", "And when you move away, a good friend keeps in touch."]] });

/* ============================== FALSE FRIENDS ============================== */
L({ id: "false-1", group: "false-friends", belt: 3, title: "False friends (1)", short: "Actually, eventually, library, sensible",
  intro: "False friends are English words that look like Italian words but mean something different. They cause some of the most common mistakes of Italian speakers.",
  pattern: { key: {"k": "English word", "w": "what it means", "l": "the Italian look-alike"},
    rows: [
      ["actually", "{k:actually} = {w:in realtà} · {l:attualmente} = currently", "{k:Actually}, I'm not tired."],
      ["eventually", "{k:eventually} = {w:alla fine} · {l:eventualmente} = if necessary", "{k:Eventually} we found it."],
      ["library", "{k:library} = {w:biblioteca} · {l:libreria} = bookshop", "I study at the {k:library}."],
      ["sensible", "{k:sensible} = {w:assennato} · {l:sensibile} = sensitive", "That's a {k:sensible} idea."],
      ["pretend", "{k:pretend} = {w:fingere} · {l:pretendere} = expect", "He {k:pretended} to be ill."]] },
  form: [
    "[actually] = in realtà (NOT attualmente = [currently / at the moment]).",
    "[eventually] = alla fine, prima o poi (NOT eventualmente = [if necessary / possibly]).",
    "[library] = biblioteca (NOT libreria = [bookshop]).",
    "[sensible] = assennato (NOT sensibile = [sensitive]).",
    "[argument] = litigio, argomentazione (NOT argomento = [topic / subject]).",
    "[pretend] = fingere (NOT pretendere = [expect / demand]).",
    "[camera] = macchina fotografica (NOT camera = [room / bedroom]).",
    "[parents] = genitori (NOT parenti = [relatives])."
  ],
  table: [["English", "means", "Italian word → English"],
    ["actually", "in realtà", "attualmente → currently"],
    ["eventually", "alla fine", "eventualmente → if necessary"],
    ["library", "biblioteca", "libreria → bookshop"],
    ["sensible", "assennato", "sensibile → sensitive"],
    ["argument", "litigio", "argomento → topic"],
    ["pretend", "fingere", "pretendere → expect"],
    ["camera", "macchina fotografica", "camera → room"],
    ["parents", "genitori", "parenti → relatives"]],
  uses: [
    ["Actually and eventually", "", [["I thought he was English, but [actually] he's Australian.", "Pensavo fosse inglese, ma in realtà è australiano."], ["After three hours, we [eventually] found the hotel.", "Dopo tre ore, alla fine abbiamo trovato l'albergo."]]],
    ["Library and argument", "", [["I study in the [library] after school.", "Studio in biblioteca dopo la scuola."], ["They had an [argument] about money.", "Hanno litigato per i soldi."]]],
    ["Pretend", "", [["He [pretended] to be ill.", "Ha finto di essere malato."]]]
  ],
  mistakes: [
    ["Actually I live in Brescia, but I was born in Rome. (= at the moment)", "At the moment I live in Brescia, but I was born in Rome.", "Attualmente = [at the moment / currently]."],
    ["Eventually, you can call me tomorrow.", "If necessary, you can call me tomorrow.", "Eventualmente = [if necessary]."],
    ["I bought the book in a library.", "I bought the book in a bookshop.", "Libreria = [bookshop]."],
    ["The argument of the lesson was the Romans.", "The topic of the lesson was the Romans.", "Argomento = [topic]."],
    ["My teacher pretends a lot from us.", "My teacher expects a lot from us.", "Pretendere = [expect]."],
    ["My camera is upstairs, next to the bathroom.", "My bedroom is upstairs, next to the bathroom.", "Camera = [room / bedroom]."]
  ],
  contrasts: [
    ["Actually or currently?", "", [["actually", "[Actually], I don't agree.", "In realtà non sono d'accordo.", "in reality"], ["currently", "I'm [currently] unemployed.", "Attualmente sono disoccupato.", "now"]]]
  ],
  task: ["Write five sentences about your school life using five of the false friends correctly.",
    ["Our school library is small, but it's quiet and I often study there.", "Actually, I prefer studying at home with music.", "Last week I had an argument with my best friend about a stupid thing.", "We eventually made up after a few days.", "My parents are quite sensible: they don't get angry about bad marks."]] });

L({ id: "false-2", group: "false-friends", belt: 4, title: "False friends (2)", short: "Attend, assist, fabric, comprehensive",
  intro: "More false friends, a little less frequent but just as dangerous in writing and in exams.",
  pattern: { key: {"k": "English word", "w": "what it means", "l": "the Italian look-alike"},
    rows: [
      ["attend", "{k:attend} = {w:frequentare} · {l:attendere} = wait for", "I {k:attend} a music school."],
      ["assist", "{k:assist} = {w:aiutare} · {l:assistere a} = watch", "Can I {k:assist} you?"],
      ["sympathetic", "{k:sympathetic} = {w:comprensivo} · {l:simpatico} = nice", "She was very {k:sympathetic}."],
      ["rumour", "{k:rumour} = {w:diceria} · {l:rumore} = noise", "It's only a {k:rumour}."],
      ["novel", "{k:novel} = {w:romanzo} · {l:novella} = short story", "I'm reading a {k:novel}."]] },
  form: [
    "[attend] = frequentare, partecipare (NOT attendere = [wait for]).",
    "[assist] = aiutare (NOT assistere a = [watch / witness / attend]).",
    "[fabric] = tessuto (NOT fabbrica = [factory]).",
    "[comprehensive] = completo, esauriente (NOT comprensivo = [understanding]).",
    "[sympathetic] = comprensivo, partecipe (NOT simpatico = [nice / friendly]).",
    "[delusion] = illusione, convinzione falsa (NOT delusione = [disappointment]).",
    "[morbid] = morboso, macabro (NOT morbido = [soft]).",
    "[rumour] = diceria, voce (NOT rumore = [noise]).",
    "[stamp] = francobollo (NOT stampa = [press / print]).",
    "[novel] = romanzo (NOT novella = [short story])."
  ],
  table: [["English", "means", "Italian word → English"],
    ["attend", "frequentare", "attendere → wait for"],
    ["assist", "aiutare", "assistere a → watch, witness"],
    ["fabric", "tessuto", "fabbrica → factory"],
    ["comprehensive", "completo", "comprensivo → understanding"],
    ["sympathetic", "comprensivo", "simpatico → nice"],
    ["delusion", "illusione", "delusione → disappointment"],
    ["rumour", "diceria", "rumore → noise"],
    ["novel", "romanzo", "novella → short story"]],
  uses: [
    ["Attend and assist", "", [["I [attend] a liceo in Brescia.", "Frequento un liceo a Brescia."], ["The nurse [assisted] the doctor during the operation.", "L'infermiera ha aiutato il medico durante l'operazione."]]],
    ["Sympathetic and comprehensive", "", [["My teacher was very [sympathetic] when I was ill.", "Il mio insegnante è stato molto comprensivo quando ero malato."], ["This is a [comprehensive] guide to London.", "Questa è una guida completa di Londra."]]],
    ["Novel and rumour", "", [["‘1984’ is a famous [novel].", "‘1984’ è un romanzo famoso."], ["There's a [rumour] that the school will close.", "Gira voce che la scuola chiuderà."]]]
  ],
  mistakes: [
    ["Please attend a moment.", "Please wait a moment.", "Attendere = [wait]."],
    ["I assisted at a terrible accident.", "I witnessed a terrible accident.", "Assistere a (vedere) = [witness]."],
    ["My uncle works in a car fabric.", "My uncle works in a car factory.", "Fabbrica = [factory]."],
    ["My parents are very comprehensive.", "My parents are very understanding.", "Comprensivo = [understanding]."],
    ["The film was a big delusion.", "The film was a big disappointment.", "Delusione = [disappointment]."],
    ["This sofa is very morbid.", "This sofa is very soft.", "Morbido = [soft]."],
    ["There's too much rumour in this classroom.", "There's too much noise in this classroom.", "Rumore = [noise]."]
  ],
  contrasts: [
    ["Sympathetic or nice?", "", [["sympathetic", "She was [sympathetic] about my problem.", "È stata comprensiva per il mio problema.", "understanding"], ["nice", "She's really [nice].", "È davvero simpatica.", "pleasant, friendly"]]]
  ],
  task: ["Write five sentences that each use one false friend from this lesson correctly.",
    ["I attend a liceo in the centre of town.", "My grandfather worked in a textile factory for forty years.", "When I failed my driving test, my mum was very understanding.", "There's a rumour that our maths teacher is leaving.", "I'm reading a novel by Jane Austen for my English class."]] });

/* ============================== IDIOMS ============================== */
L({ id: "idioms-1", group: "idioms", belt: 4, title: "Everyday idioms", short: "Piece of cake, break the ice, under the weather",
  intro: "Idioms are expressions whose meaning is different from the meaning of the single words. These are among the most frequent in everyday conversation.",
  pattern: { key: {"k": "idiom", "w": "meaning"},
    rows: [
      ["easy", "{k:a piece of cake} = {w:very easy}", "The test was {k:a piece of cake}."],
      ["people", "{k:break the ice} = {w:start talking}", "A joke helps to {k:break the ice}."],
      ["health", "{k:under the weather} = {w:a bit ill}", "I'm feeling {k:under the weather}."],
      ["money", "{k:cost an arm and a leg} = {w:very expensive}", "That car {k:cost an arm and a leg}."],
      ["time", "{k:once in a blue moon} = {w:very rarely}", "We go out {k:once in a blue moon}."]] },
  form: [
    "[a piece of cake] = very easy · [it's not my cup of tea] = I don't like it much.",
    "[break the ice] = start a conversation in a new situation · [get on like a house on fire] = get on very well.",
    "[under the weather] = slightly ill · [as fit as a fiddle] = very healthy.",
    "[cost an arm and a leg] = be very expensive · [a rip-off] = too expensive for what it is.",
    "[once in a blue moon] = very rarely · [in the nick of time] = just in time.",
    "[hit the books] = study hard · [hit the sack] = go to bed · [call it a day] = stop working.",
    "[let the cat out of the bag] = tell a secret by mistake · [keep it under your hat] = keep it secret."
  ],
  table: [["Idiom", "Meaning", "Italian equivalent"],
    ["a piece of cake", "very easy", "un gioco da ragazzi"],
    ["break the ice", "start talking", "rompere il ghiaccio"],
    ["under the weather", "a bit ill", "giù di corda, un po' malato"],
    ["cost an arm and a leg", "very expensive", "costare un occhio della testa"],
    ["once in a blue moon", "very rarely", "una volta ogni morte di papa"],
    ["hit the books", "study hard", "mettersi sui libri"],
    ["call it a day", "stop working", "finire per oggi"],
    ["let the cat out of the bag", "reveal a secret", "lasciarsi sfuggire un segreto"],
    ["not my cup of tea", "not my taste", "non fa per me"],
    ["in the nick of time", "just in time", "appena in tempo"]],
  uses: [
    ["Easy and difficult", "", [["The test was [a piece of cake]!", "La verifica era facilissima!"], ["I've got exams next week, so I need to [hit the books].", "La settimana prossima ho gli esami, quindi devo mettermi sui libri."]]],
    ["People", "", [["Let's play a game to [break the ice].", "Facciamo un gioco per rompere il ghiaccio."], ["Tom and Ben [get on like a house on fire].", "Tom e Ben vanno d'accordissimo."]]],
    ["Money and time", "", [["That jacket [cost an arm and a leg].", "Quella giacca è costata un occhio della testa."], ["I go to the cinema [once in a blue moon].", "Vado al cinema una volta ogni morte di papa."]]]
  ],
  mistakes: [
    ["The exam was a piece of pie.", "The exam was a piece of cake.", "Fixed: [a piece of cake]."],
    ["It costed an eye of the head.", "It cost an arm and a leg.", "English: [an arm and a leg]."],
    ["I feel under the time today.", "I feel under the weather today.", "[under the weather]."],
    ["Let's break the glass with a game.", "Let's break the ice with a game.", "[break the ice]."],
    ["Football is not my cup of coffee.", "Football is not my cup of tea.", "[not my cup of tea]."]
  ],
  contrasts: [
    ["Same image or different?", "Some idioms are the same in Italian; many are not.", [["same", "[break the ice]", "rompere il ghiaccio", "translate directly"], ["different", "[cost an arm and a leg]", "costare un occhio della testa", "learn the English version"]]]
  ],
  task: ["Write a short message to a friend about your week, using at least five idioms from this lesson.",
    ["Hi Sara! This week has been crazy: I've had to hit the books every night.", "The maths test was a piece of cake, but the history one was hard.", "On Wednesday I felt a bit under the weather, so I stayed at home.", "On Saturday I went to a concert – it cost an arm and a leg, but it was worth it.", "Now I'm going to call it a day and hit the sack. Speak soon!"]] });

L({ id: "idioms-2", group: "idioms", belt: 5, title: "Idioms for opinions, work and feelings", short: "Sit on the fence, the last straw, over the moon",
  intro: "These idioms are common in the media, at work and in discussions, and they are useful at C1 level in speaking and writing.",
  pattern: { key: {"k": "idiom", "w": "meaning"},
    rows: [
      ["opinions", "{k:sit on the fence} = {w:not take sides}", "You can't {k:sit on the fence} forever."],
      ["problems", "{k:the last straw} = {w:the final problem}", "That was {k:the last straw}."],
      ["work", "{k:go the extra mile} = {w:make an extra effort}", "She always {k:goes the extra mile}."],
      ["feelings", "{k:over the moon} = {w:extremely happy}", "I was {k:over the moon}."],
      ["decisions", "{k:get cold feet} = {w:become too nervous}", "He {k:got cold feet} before the wedding."]] },
  form: [
    "Opinions: [sit on the fence] (non prendere posizione), [see eye to eye] (essere d'accordo), [the bottom line] (il punto fondamentale), [play devil's advocate].",
    "Problems: [the last straw] (la goccia che fa traboccare il vaso), [a blessing in disguise] (non tutto il male vien per nuocere), [the tip of the iceberg], [in hot water] (nei guai).",
    "Work and effort: [go the extra mile] (fare di più), [cut corners] (fare le cose in modo approssimativo), [learn the ropes] (imparare il mestiere), [burn the midnight oil] (lavorare fino a tardi).",
    "Feelings: [over the moon] (al settimo cielo), [down in the dumps] (giù di morale), [on cloud nine], [have butterflies in your stomach] (essere agitato).",
    "Decisions and chances: [a long shot] (un tentativo con poche speranze), [the ball is in your court] (tocca a te), [get cold feet] (tirarsi indietro per paura)."
  ],
  table: [["Idiom", "Meaning", "Italian"],
    ["sit on the fence", "not take sides", "non schierarsi"],
    ["see eye to eye", "agree", "andare d'accordo, concordare"],
    ["the last straw", "the final problem", "la goccia che fa traboccare il vaso"],
    ["a blessing in disguise", "something bad that turns out good", "non tutto il male vien per nuocere"],
    ["go the extra mile", "make extra effort", "fare più del dovuto"],
    ["cut corners", "do something badly to save time", "lavorare in modo approssimativo"],
    ["over the moon", "extremely happy", "al settimo cielo"],
    ["get cold feet", "become too nervous to do something", "tirarsi indietro"],
    ["the ball is in your court", "it's your decision", "la palla passa a te"],
    ["a long shot", "unlikely to succeed", "un tentativo disperato"]],
  uses: [
    ["Opinions", "", [["You can't [sit on the fence] forever: are you for or against?", "Non puoi restare neutrale per sempre: sei a favore o contro?"], ["My parents and I don't always [see eye to eye].", "Io e i miei genitori non siamo sempre d'accordo."]]],
    ["Problems", "", [["The rain was [the last straw]: we went home.", "La pioggia è stata la goccia che ha fatto traboccare il vaso: siamo tornati a casa."], ["Losing that job was [a blessing in disguise].", "Perdere quel lavoro è stata una fortuna inaspettata."]]],
    ["Feelings and decisions", "", [["She was [over the moon] when she got the scholarship.", "Era al settimo cielo quando ha ottenuto la borsa di studio."], ["He [got cold feet] the day before the wedding.", "Si è tirato indietro il giorno prima del matrimonio."]]]
  ],
  mistakes: [
    ["He's sitting on the wall about the decision.", "He's sitting on the fence about the decision.", "[sit on the fence]."],
    ["It was the last drop.", "It was the last straw.", "[the last straw]."],
    ["I was on the moon when I passed.", "I was over the moon when I passed.", "[over the moon]."],
    ["She got cold hands and cancelled.", "She got cold feet and cancelled.", "[get cold feet]."],
    ["We don't see eye in eye.", "We don't see eye to eye.", "[see eye to eye]."]
  ],
  contrasts: [
    ["Over the moon or down in the dumps?", "", [["happy", "I'm [over the moon].", "Sono al settimo cielo.", "very happy"], ["sad", "I'm [down in the dumps].", "Sono giù di morale.", "sad"]]]
  ],
  task: ["Write a short paragraph (five sentences) about a difficult decision, using at least four idioms from this lesson.",
    ["Last year I had to decide whether to study abroad for a term.", "My parents and I didn't see eye to eye at first: my dad was against it.", "A week before leaving I almost got cold feet.", "In the end I went, and I had to go the extra mile to keep up with the lessons.", "Now I'm over the moon that I did it – it was the best experience of my life."]] });
