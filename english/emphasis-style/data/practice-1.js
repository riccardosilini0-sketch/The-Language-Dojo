/* Emphasis and Style — practice batteries (1): inversion, cleft sentences, emphasis.
   Formats: see english/basics/data/practice-1.js.
   transform: [first sentence, KEY WORD or "", beginning, end, [accepted answers], explanation] */
const P = x => GL.batteries.push(x);
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- negative inversion ---------- */
P({ id: "ni-mc", lesson: "negative-inversion", type: "mc", belt: 5, items: [
  ["Never ___ such a beautiful sunset.", ["have I seen", "I have seen", "I saw"], 0, "Inversion: [have I seen]."],
  ["Rarely ___ late for work.", ["is she", "she is", "she was"], 0, "be: [is she]."],
  ["No sooner had we sat down ___ the lights went out.", ["than", "when", "that"], 0, "[No sooner … than]."],
  ["Hardly had I opened the door ___ the dog ran out.", ["when", "than", "that"], 0, "[Hardly … when]."],
  ["Not only ___ late, but he also forgot the tickets.", ["did he arrive", "he arrived", "arrived he"], 0, "[Not only did he arrive]."],
  ["Little ___ that we were planning a party for her.", ["did she know", "she knew", "knew she"], 0, "[Little did she know]."],
  ["Under no circumstances ___ the emergency exit.", ["should you block", "you should block", "block you"], 0, "[should you block]."],
  ["Not until the next morning ___ what had happened.", ["did we discover", "we discovered", "had discovered we"], 0, "[Not until …] + inversion."],
  ["Seldom ___ a student work so hard.", ["have I met", "I have met", "met I"], 0, "[Seldom have I met]."],
  ["At no time ___ in any danger.", ["were the passengers", "the passengers were", "the passengers have"], 0, "be: [were the passengers]."]
] });
P({ id: "ni-transform", lesson: "negative-inversion", type: "transform", belt: 5, items: [
  ["I have never eaten such delicious pasta.", "NEVER", "", "such delicious pasta.", ["Never have I eaten"], "[Never have I eaten]."],
  ["As soon as I got home, it started to rain.", "SOONER", "No", "home than it started to rain.", ["sooner had I got", "sooner had I gotten"], "[No sooner had I got] … than."],
  ["She not only sings, she also writes her own songs.", "ONLY", "Not", ", she also writes her own songs.", ["only does she sing"], "[Not only does she sing]."],
  ["We had no idea what was about to happen.", "LITTLE", "", "what was about to happen.", ["Little did we know", "Little did we realise", "Little did we realize"], "[Little did we know]."],
  ["You must not open this box in any circumstances.", "NO", "Under", "this box.", ["no circumstances must you open", "no circumstances should you open"], "[Under no circumstances must you open]."],
  ["He rarely shows his feelings.", "RARELY", "", "his feelings.", ["Rarely does he show"], "[Rarely does he show]."],
  ["I didn't realise I'd left my phone on the bus until I got home.", "UNTIL", "Not", "realise I'd left my phone on the bus.", ["until I got home did I"], "[Not until I got home did I] realise."],
  ["The match had only just started when it began to snow.", "HARDLY", "", "when it began to snow.", ["Hardly had the match started"], "[Hardly had the match started]."]
] });
P({ id: "ni-errors", lesson: "negative-inversion", type: "correct", belt: 5, items: [
  ["Never I have been so embarrassed.", ["Never have I been so embarrassed."], "[Never have I]."],
  ["Seldom we go to the theatre.", ["Seldom do we go to the theatre."], "Add do: [Seldom do we go]."],
  ["No sooner had he left when she called.", ["No sooner had he left than she called."], "[No sooner … than]."],
  ["Not only she is clever, but she is also kind.", ["Not only is she clever, but she is also kind.", "Not only is she clever, but she's also kind."], "[Not only is she]."],
  ["Little they knew about the danger.", ["Little did they know about the danger."], "[Little did they know]."],
  ["On no account you must tell her.", ["On no account must you tell her."], "[must you tell]."]
] });

/* ---------- inversion after only, so, such, place ---------- */
P({ id: "oi-mc", lesson: "other-inversion", type: "mc", belt: 6, items: [
  ["Only then ___ how serious the situation was.", ["did I realise", "I realised", "realised I"], 0, "[Only then did I realise]."],
  ["Only when the film ended ___ that it was midnight.", ["did we notice", "we noticed", "noticed we"], 0, "Inversion in the second clause."],
  ["So loud ___ that the neighbours complained.", ["was the music", "the music was", "the music"], 0, "[So + adjective + be + subject]."],
  ["Such ___ that nobody could hear the speaker.", ["was the noise", "the noise was", "noise was"], 0, "[Such was the noise]."],
  ["Here ___!", ["comes the bus", "the bus comes", "is coming the bus"], 0, "Noun subject: [Here comes the bus]."],
  ["Here ___!", ["it comes", "comes it", "does it come"], 0, "Pronoun subject: [Here it comes], no inversion."],
  ["On the top of the hill ___ an ancient castle.", ["stood", "did stand", "was standing it"], 0, "Place + main verb + subject: [stood an ancient castle]."],
  ["Only by working hard ___ succeed.", ["will you", "you will", "you can"], 0, "[Only by … will you]."],
  ["So quickly ___ that we couldn't follow him.", ["did he speak", "he spoke", "spoke he"], 0, "[So + adverb + did he speak]."],
  ["Only after the guests had left ___ relax.", ["could she", "she could", "she can"], 0, "[could she relax]."]
] });
P({ id: "oi-transform", lesson: "other-inversion", type: "transform", belt: 6, items: [
  ["I understood what he meant only later.", "LATER", "Only", "what he meant.", ["later did I understand"], "[Only later did I understand]."],
  ["The storm was so strong that the bridge collapsed.", "SO", "", "that the bridge collapsed.", ["So strong was the storm"], "[So strong was the storm]."],
  ["Her disappointment was so great that she cried.", "SUCH", "", "that she cried.", ["Such was her disappointment"], "[Such was her disappointment]."],
  ["You can enter the building only if you have a pass.", "ONLY", "", "you have a pass can you enter the building.", ["Only if"], "[Only if] … can you."],
  ["We realised the truth only when we read the letter.", "WHEN", "Only", "realise the truth.", ["when we read the letter did we"], "[Only when we read the letter did we] realise."],
  ["The children ran out of the classroom.", "OUT", "", "the children.", ["Out of the classroom ran", "Out ran"], "Movement + main verb: [Out of the classroom ran] the children."]
] });

/* ---------- cleft sentences ---------- */
P({ id: "cl-mc", lesson: "cleft", type: "mc", belt: 5, items: [
  ["It was my brother ___ found the money.", ["who", "which", "what"], 0, "A person: [who] (or that)."],
  ["___ I need is a long holiday.", ["What", "That", "Which"], 0, "[What I need is]."],
  ["All ___ was a glass of water.", ["I wanted", "what I wanted", "that I wanted it"], 0, "[All I wanted]."],
  ["What he did ___ to call the police.", ["was", "did", "is it"], 0, "[What he did was (to)] + verb."],
  ["It ___ in 2010 that they moved to Canada.", ["was", "is", "has been"], 0, "Past event: [It was]."],
  ["The reason ___ I'm calling is to apologise.", ["why", "what", "which"], 0, "[The reason (why)]."],
  ["___ surprised me most was her calm.", ["What", "It", "That"], 0, "[What surprised me]."],
  ["It's not the money ___ matters, it's the principle.", ["that", "what", "who"], 0, "[that] matters."],
  ["The place ___ we first met is now a supermarket.", ["where", "what", "which"], 0, "[The place where]."],
  ["That's exactly ___ I wanted to say.", ["what", "that", "which"], 0, "Reversed cleft: [That's what]."]
] });
P({ id: "cl-transform", lesson: "cleft", type: "transform", belt: 5, items: [
  ["Luca broke the vase, not Sara.", "IT", "", "broke the vase, not Sara.", ["It was Luca who", "It was Luca that"], "[It was Luca who] broke."],
  ["I love the silence of the mountains.", "WHAT", "", "the silence of the mountains.", ["What I love is", "What I love about the mountains is"], "[What I love is]."],
  ["She simply apologised.", "ALL", "", "apologise.", ["All she did was", "All she did was to"], "[All she did was] (to) apologise."],
  ["He resigned, which shocked everyone.", "WHAT", "", "that he resigned.", ["What shocked everyone was"], "[What shocked everyone was]."],
  ["You should talk to your teacher.", "DO", "What", "talk to your teacher.", ["you should do is", "you should do is to"], "[What you should do is] (to) talk."],
  ["I'm late because of the traffic.", "REASON", "The", "the traffic.", ["reason I'm late is", "reason why I'm late is", "reason I am late is"], "[The reason I'm late is]."],
  ["We met in Venice.", "IT", "", "we met.", ["It was in Venice that", "It was in Venice where"], "[It was in Venice that]."],
  ["I only need five minutes.", "ALL", "", "five minutes.", ["All I need is"], "[All I need is]."]
] });
P({ id: "cl-errors", lesson: "cleft", type: "correct", belt: 5, items: [
  ["It was Marta which told me.", ["It was Marta who told me.", "It was Marta that told me."], "A person: [who]."],
  ["What I want it is a new laptop.", ["What I want is a new laptop."], "No extra it."],
  ["All what I said was the truth.", ["All I said was the truth.", "All that I said was the truth."], "[All I said]."],
  ["What she did was she left.", ["What she did was leave.", "What she did was to leave."], "[What she did was (to) leave]."],
  ["The thing what annoys me is his attitude.", ["The thing that annoys me is his attitude."], "[The thing that]."],
  ["It was yesterday when I saw him, not today.", ["It was yesterday that I saw him, not today."], "it-cleft with a time: [that] is the usual word."]
] });

/* ---------- other ways to add emphasis ---------- */
P({ id: "em-gap", lesson: "emphasis", type: "gap", belt: 5, instr: "Complete each sentence with one word that adds emphasis.", items: [
  ["I know you think I forgot, but I ___ send the email!", [["did"]], "Emphatic past: [did] send."],
  ["You ___ look nice today!", [["do"]], "Emphatic present: [do] look."],
  ["Where on ___ did you find that hat?", [["earth"]], "[on earth]."],
  ["That's the ___ thing I was going to say!", [["very"]], "[the very] = exactly."],
  ["There's no doubt ___ that he's guilty.", [["whatsoever", "whatever"]], "Emphatic negative: [whatsoever] after the noun."],
  ["I'm not tired ___ all.", [["at"]], "[at all]."],
  ["The Queen ___ opened the new hospital.", [["herself"]], "Reflexive for emphasis: [herself]."],
  ["Tired ___ he was, he finished the race.", [["as", "though"]], "Adjective + [as] + clause = although."],
  ["She ___ speak Russian: I've heard her.", [["does"]], "Contradicting: [does] speak."],
  ["___ ever did you say that?", [["Why"]], "Surprised question: [Why ever]."]
] });
P({ id: "em-transform", lesson: "emphasis", type: "transform", belt: 5, items: [
  ["Although I like him, I don't trust him.", "MUCH", "", "him, I don't trust him.", ["Much as I like"], "[Much as I like] him."],
  ["Although it seems strange, it's true.", "AS", "Strange", ", it's true.", ["as it seems", "as it may seem"], "[Strange as it seems]."],
  ["I really enjoyed the concert.", "DID", "I", "the concert.", ["did enjoy"], "Emphatic [did enjoy]."],
  ["I have absolutely no idea.", "WHATSOEVER", "I have", ".", ["no idea whatsoever"], "[no idea whatsoever]."],
  ["Nobody helped me with this cake.", "MYSELF", "I made", ".", ["this cake myself", "it myself"], "Reflexive: [this cake myself]."],
  ["What are you doing? I'm really surprised!", "EARTH", "What", "?", ["on earth are you doing"], "[What on earth are you doing]?"]
] });

/* ---------- check yourself ---------- */
P({ id: "fs-check1", lesson: "review", type: "mc", belt: 5, title: "Inversion and emphasis – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["Not once ___ thank me for my help.", ["did she", "she did", "she"], 0, "[Not once did she]."],
  ["___ had the plane landed when the passengers stood up.", ["Hardly", "No sooner", "Only"], 0, "[Hardly … when]."],
  ["It's the details ___ make the difference.", ["that", "what", "which it"], 0, "it-cleft: [that]."],
  ["What I'd like ___ a cup of tea.", ["is", "it is", "are"], 0, "[What I'd like is]."],
  ["So tired ___ that I fell asleep on the bus.", ["was I", "I was", "I am"], 0, "[So tired was I]."],
  ["I ___ tell you! You weren't listening.", ["did", "do", "was"], 0, "Emphatic past: [did tell]."],
  ["Only by asking ___ the truth.", ["will you find out", "you will find out", "you find out"], 0, "[Only by … will you]."],
  ["In the corner of the room ___.", ["sat an old woman", "an old woman did sit", "did sit an old woman"], 0, "Place + main verb + noun subject."]
] });
