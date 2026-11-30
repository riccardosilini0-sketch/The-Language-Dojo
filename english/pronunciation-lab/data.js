/* Pronunciation Lab — content.
   Every word and sentence here gets a recording (British English, Azure neural voice) from tools/audio:
   edit this file and the Audio workflow records what is new. IPA is Standard Southern British English.
   Belts: 1 White (A1) … 6 Black (C2). */
window.PronLab = {
  /* Tricky words: [word, IPA, tip] */
  tricky: [
    { id: "first", title: "Everyday words", belt: 1, intro: "Very common words that are not pronounced the way they are written.", words: [
      ["one", "/wʌn/", "WUN: it sounds like won."],
      ["two", "/tuː/", "The w is silent: two, too and to sound the same."],
      ["eight", "/eɪt/", "The gh is silent: it sounds like ate."],
      ["said", "/sed/", "SED, not SAID."],
      ["says", "/sez/", "SEZ, not SAYS."],
      ["does", "/dʌz/", "DUZ."],
      ["friend", "/frend/", "FREND: the i is silent."],
      ["people", "/ˈpiːpl/", "PEE-pl: the o is silent."],
      ["water", "/ˈwɔːtə/", "WAW-ta: no r sound in British English."],
      ["juice", "/dʒuːs/", "JOOS: the i is silent."],
      ["give", "/ɡɪv/", "Short i, as in live (the verb) and have."],
      ["love", "/lʌv/", "The o sounds like the u in cup."]
    ] },
    { id: "silent", title: "Silent letters (1)", belt: 2, intro: "Letters that are written but not pronounced: the most common ones.", words: [
      ["knife", "/naɪf/", "The k is silent, as in know, knee and knock."],
      ["know", "/nəʊ/", "Silent k. Know and no sound the same."],
      ["write", "/raɪt/", "Silent w, as in wrong and wrist. Write and right sound the same."],
      ["wrong", "/rɒŋ/", "Silent w."],
      ["listen", "/ˈlɪsn/", "Silent t: LIS-sn."],
      ["castle", "/ˈkɑːsl/", "Silent t: CAR-sl."],
      ["Christmas", "/ˈkrɪsməs/", "Silent t, and ch sounds like k."],
      ["island", "/ˈaɪlənd/", "Silent s: EYE-land."],
      ["half", "/hɑːf/", "Silent l, as in calf and walk."],
      ["honest", "/ˈɒnɪst/", "Silent h: we say an honest man."],
      ["hour", "/ˈaʊə/", "Silent h: an hour. Hour and our sound the same."],
      ["answer", "/ˈɑːnsə/", "Silent w: AHN-sa."]
    ] },
    { id: "silent-2", title: "Silent letters (2)", belt: 3, intro: "Less frequent words with a silent letter.", words: [
      ["autumn", "/ˈɔːtəm/", "Silent n at the end."],
      ["climb", "/klaɪm/", "Silent b after m, as in comb and thumb."],
      ["debt", "/det/", "Silent b, as in doubt."],
      ["doubt", "/daʊt/", "Silent b."],
      ["receipt", "/rɪˈsiːt/", "Silent p: ri-SEET."],
      ["psychology", "/saɪˈkɒlədʒi/", "Silent p at the start: sy-KOL-o-jee."],
      ["salmon", "/ˈsæmən/", "Silent l: SAM-on."],
      ["sword", "/sɔːd/", "Silent w."]
    ] },
    { id: "syllables", title: "Fewer syllables than you think", belt: 3, intro: "In these words a vowel disappears in normal speech.", words: [
      ["comfortable", "/ˈkʌmftəbl/", "Three syllables: KUMF-ta-bl, not com-for-TA-ble."],
      ["vegetable", "/ˈvedʒtəbl/", "Three syllables: VEJ-ta-bl."],
      ["chocolate", "/ˈtʃɒklət/", "Two syllables: CHOK-let."],
      ["Wednesday", "/ˈwenzdeɪ/", "Two syllables: WENZ-day. The first d is silent."],
      ["interesting", "/ˈɪntrəstɪŋ/", "Three syllables: IN-tres-ting."],
      ["different", "/ˈdɪfrənt/", "Two syllables: DIF-rent."],
      ["every", "/ˈevri/", "Two syllables: EV-ree."],
      ["temperature", "/ˈtemprətʃə/", "Three syllables: TEM-pra-cha."],
      ["restaurant", "/ˈrestrɒnt/", "Two syllables: RES-tront."],
      ["business", "/ˈbɪznəs/", "Two syllables: BIZ-ness. The i after s is silent."],
      ["medicine", "/ˈmedsn/", "Two syllables in British English: MED-sn."],
      ["favourite", "/ˈfeɪvrɪt/", "Two syllables: FAY-vrit."],
      ["camera", "/ˈkæmrə/", "Two syllables: KAM-ra."],
      ["family", "/ˈfæmli/", "Often two syllables: FAM-lee."]
    ] },
    { id: "stress", title: "Stress traps", belt: 4, intro: "Words that Italian speakers often stress on the wrong syllable.", words: [
      ["hotel", "/həʊˈtel/", "Stress on the second syllable: ho-TEL."],
      ["photograph", "/ˈfəʊtəɡrɑːf/", "PHO-to-graph: stress on the first syllable."],
      ["photographer", "/fəˈtɒɡrəfə/", "pho-TOG-ra-pher: the stress moves to the second syllable."],
      ["photographic", "/ˌfəʊtəˈɡræfɪk/", "pho-to-GRAPH-ic: with -ic the stress goes before the suffix."],
      ["develop", "/dɪˈveləp/", "de-VEL-op."],
      ["event", "/ɪˈvent/", "e-VENT."],
      ["success", "/səkˈses/", "suc-CESS."],
      ["career", "/kəˈrɪə/", "ca-REER: stress on the second syllable."],
      ["committee", "/kəˈmɪti/", "com-MIT-tee."],
      ["advertisement", "/ədˈvɜːtɪsmənt/", "ad-VER-tis-ment in British English."],
      ["economy", "/ɪˈkɒnəmi/", "e-CON-o-my."],
      ["economic", "/ˌiːkəˈnɒmɪk/", "e-co-NOM-ic: the stress moves before -ic."],
      ["Japanese", "/ˌdʒæpəˈniːz/", "Ja-pa-NESE: stress on the last syllable."],
      ["mistake", "/mɪˈsteɪk/", "mis-TAKE."]
    ] },
    { id: "international", title: "Words that sound different from Italian", belt: 2, intro: "Words you know from Italian, but pronounced the English way.", words: [
      ["idea", "/aɪˈdɪə/", "eye-DEER: it starts with the sound of I."],
      ["museum", "/mjuˈziːəm/", "myoo-ZEE-um."],
      ["Europe", "/ˈjʊərəp/", "YOOR-up: it starts with a y sound."],
      ["radio", "/ˈreɪdiəʊ/", "RAY-dee-oh."],
      ["video", "/ˈvɪdiəʊ/", "VID-ee-oh."],
      ["area", "/ˈeəriə/", "AIR-ee-a."],
      ["media", "/ˈmiːdiə/", "MEE-dee-a."],
      ["chaos", "/ˈkeɪɒs/", "KAY-oss."],
      ["recipe", "/ˈresəpi/", "RES-i-pee: three syllables."],
      ["Italy", "/ˈɪtəli/", "IT-a-lee: stress on the first syllable."],
      ["Italian", "/ɪˈtæliən/", "i-TAL-yan: stress on the second syllable."],
      ["piano", "/piˈænəʊ/", "pee-AN-oh."],
      ["opera", "/ˈɒprə/", "OP-ra."],
      ["pizza", "/ˈpiːtsə/", "PEET-sa: the first vowel is long."]
    ] },
    { id: "spelling", title: "Unexpected spellings", belt: 4, intro: "Words that are not pronounced the way they are written.", words: [
      ["women", "/ˈwɪmɪn/", "WIM-in: the o sounds like i."],
      ["busy", "/ˈbɪzi/", "BIZ-ee: the u sounds like i."],
      ["colonel", "/ˈkɜːnl/", "Sounds exactly like kernel."],
      ["choir", "/ˈkwaɪə/", "KWY-a."],
      ["queue", "/kjuː/", "Like the letter Q."],
      ["suite", "/swiːt/", "Like sweet."],
      ["though", "/ðəʊ/", "Rhymes with go."],
      ["through", "/θruː/", "Rhymes with too."],
      ["thought", "/θɔːt/", "Rhymes with short."],
      ["tough", "/tʌf/", "Rhymes with stuff."],
      ["cough", "/kɒf/", "Rhymes with off."],
      ["clothes", "/kləʊðz/", "One syllable."],
      ["months", "/mʌnθs/", "One syllable: the th is short."],
      ["sixth", "/sɪksθ/", "One syllable with four consonants at the end."]
    ] }
  ],

  /* Minimal pairs: two words that differ in one sound */
  pairs: [
    { id: "i-ii", title: "/ɪ/ or /iː/", hint: "ship – sheep", belt: 1, tip: "/iː/ is long and tense (smile a little); /ɪ/ is short and relaxed.", pairs: [["sit", "seat"], ["fill", "feel"], ["hit", "heat"], ["chip", "cheap"], ["bin", "bean"], ["fit", "feet"], ["slip", "sleep"], ["ship", "sheep"], ["it", "eat"], ["still", "steal"]] },
    { id: "ae-u", title: "/æ/ or /ʌ/", hint: "cat – cut", belt: 2, tip: "/æ/ is open, with the mouth wide; /ʌ/ is short and central, like a quick a in Italian.", pairs: [["cat", "cut"], ["hat", "hut"], ["bag", "bug"], ["cap", "cup"], ["ran", "run"], ["match", "much"], ["fan", "fun"], ["lack", "luck"], ["ankle", "uncle"], ["bat", "but"]] },
    { id: "ae-e", title: "/æ/ or /e/", hint: "bad – bed", belt: 2, tip: "/æ/ is more open than /e/: drop your jaw.", pairs: [["bad", "bed"], ["man", "men"], ["sat", "set"], ["pan", "pen"], ["had", "head"], ["sad", "said"], ["bag", "beg"], ["flash", "flesh"], ["land", "lend"], ["track", "trek"]] },
    { id: "o-ou", title: "/ɒ/ or /əʊ/", hint: "not – note", belt: 2, tip: "/əʊ/ is a diphthong: it moves from a central vowel towards /ʊ/.", pairs: [["not", "note"], ["got", "goat"], ["cost", "coast"], ["rod", "road"], ["want", "won't"], ["cot", "coat"], ["hop", "hope"], ["lost", "loaf"]] },
    { id: "er-or", title: "/ɜː/, /ɔː/ or /ɑː/", hint: "work – walk", belt: 3, tip: "/ɜː/ (bird) is central with relaxed lips; /ɔː/ (walk) is rounded; /ɑː/ (heart) is open and back.", pairs: [["work", "walk"], ["bird", "board"], ["shirt", "short"], ["firm", "form"], ["word", "ward"], ["burn", "born"], ["hurt", "heart"], ["curl", "call"]] },
    { id: "th", title: "/θ/, /t/ or /s/", hint: "thin – tin – sin", belt: 2, tip: "For /θ/ put the tip of your tongue between your teeth and blow.", pairs: [["thin", "tin"], ["three", "tree"], ["thank", "tank"], ["both", "boat"], ["think", "sink"], ["thick", "sick"], ["mouth", "mouse"], ["faith", "face"], ["path", "pass"], ["thought", "taught"]] },
    { id: "dh", title: "/ð/ or /d/", hint: "they – day", belt: 3, tip: "/ð/ is like /θ/ but with voice: your throat vibrates.", pairs: [["they", "day"], ["those", "doze"], ["then", "den"], ["there", "dare"], ["though", "dough"], ["breathe", "breed"], ["worthy", "wordy"], ["lather", "ladder"]] },
    { id: "h", title: "/h/ or no /h/", hint: "hair – air", belt: 2, tip: "English /h/ is a soft breath before the vowel; don't drop it, and don't add it where there isn't one.", pairs: [["hair", "air"], ["heat", "eat"], ["hate", "eight"], ["hill", "ill"], ["hold", "old"], ["hand", "and"], ["high", "eye"], ["heart", "art"], ["hear", "ear"], ["hit", "it"]] },
    { id: "v-b-w", title: "/v/, /b/ or /w/", hint: "vest – best – west", belt: 3, tip: "/v/: top teeth on the bottom lip. /b/: both lips together. /w/: rounded lips, no teeth.", pairs: [["very", "berry"], ["vote", "boat"], ["vest", "best"], ["van", "ban"], ["vest", "west"], ["vine", "wine"], ["verse", "worse"], ["curve", "curb"]] },
    { id: "sh-ch", title: "/ʃ/ or /tʃ/", hint: "ship – chip", belt: 3, tip: "/tʃ/ starts with a stop (t), /ʃ/ is a continuous hiss.", pairs: [["ship", "chip"], ["share", "chair"], ["shoes", "choose"], ["wash", "watch"], ["cash", "catch"], ["sheep", "cheap"], ["shop", "chop"], ["wish", "witch"]] },
    { id: "final", title: "Final consonants", hint: "rice – rise", belt: 4, tip: "Pronounce the last consonant clearly: it can change the word, and a voiced final consonant makes the vowel before it longer.", pairs: [["rice", "rise"], ["peace", "peas"], ["cap", "cab"], ["bet", "bed"], ["bag", "back"], ["price", "prize"], ["send", "sent"], ["hard", "heart"], ["half", "have"], ["leaf", "leave"]] },
    { id: "n-ng", title: "/n/ or /ŋ/", hint: "thin – thing", belt: 4, tip: "/ŋ/ is made at the back of the mouth; there is no g sound after it at the end of a word.", pairs: [["thin", "thing"], ["ban", "bang"], ["sin", "sing"], ["ran", "rang"], ["win", "wing"], ["kin", "king"], ["ton", "tongue"], ["run", "rung"]] },
    { id: "ch-j", title: "/tʃ/ or /dʒ/", hint: "cheap – jeep", belt: 4, tip: "Same position of the tongue; /dʒ/ is voiced (your throat vibrates), /tʃ/ is a puff of air without voice.", pairs: [["cheap", "jeep"], ["chin", "gin"], ["choke", "joke"], ["rich", "ridge"], ["batch", "badge"], ["etch", "edge"], ["cheer", "jeer"], ["chain", "Jane"]] },
    { id: "ng-nk", title: "/ŋ/ or /ŋk/", hint: "sing – sink", belt: 5, tip: "Both end with /ŋ/ at the back of the mouth; in /ŋk/ the tongue closes completely and releases a short /k/.", pairs: [["sing", "sink"], ["thing", "think"], ["wing", "wink"], ["rang", "rank"], ["bang", "bank"], ["sung", "sunk"], ["ping", "pink"], ["hung", "hunk"]] },
    { id: "ia-ea", title: "/ɪə/ or /eə/", hint: "beer – bear", belt: 5, tip: "/ɪə/ starts from a short i and glides to a weak vowel; /eə/ starts lower, from e. In modern British English /eə/ is often a long /ɛː/.", pairs: [["beer", "bear"], ["here", "hair"], ["fear", "fair"], ["ear", "air"], ["cheer", "chair"], ["steer", "stair"], ["peer", "pair"], ["dear", "dare"]] }
  ],

  /* Dictation: [text, [other accepted spellings]] */
  dictation: [
    { id: "first-words", title: "First words", belt: 1, kind: "words", items: [["family"], ["brother"], ["sister"], ["school"], ["house"], ["green"], ["seven"], ["Friday"], ["teacher"], ["apple"], ["yellow"], ["twelve"]] },
    { id: "first-sentences", title: "First sentences", belt: 1, kind: "sentences", items: [["My name is Anna."], ["I'm fifteen years old."], ["What's your name?", ["What is your name?"]], ["I live in Italy."], ["This is my brother."], ["It's very hot today.", ["It is very hot today."]], ["I like pizza."], ["Where are you from?"], ["See you tomorrow!"], ["How old are you?"]] },
    { id: "everyday", title: "Everyday words", belt: 2, kind: "words", items: [["Monday"], ["Wednesday"], ["February"], ["beautiful"], ["friend"], ["because"], ["people"], ["eight"], ["daughter"], ["colour", ["color"]], ["bought"], ["answer"], ["Tuesday"], ["thirteen"], ["kitchen"]] },
    { id: "traps", title: "Spelling traps", belt: 3, kind: "words", items: [["necessary"], ["accommodation"], ["separate"], ["embarrassed"], ["definitely"], ["government"], ["environment"], ["receive"], ["believe"], ["occasionally"], ["rhythm"], ["address"], ["committee"], ["recommend"], ["foreign"]] },
    { id: "short", title: "Short sentences", belt: 2, kind: "sentences", items: [["Where do you live?"], ["I'm going to the cinema tonight."], ["Can I have a glass of water, please?"], ["She doesn't like coffee."], ["We were late for school."], ["What time does the train leave?"], ["My brother is taller than me."], ["They've just arrived at the airport."], ["How much are these shoes?"], ["I usually walk to work."]] },
    { id: "long", title: "Longer sentences", belt: 4, kind: "sentences", items: [["If I had more time, I would learn the piano."], ["The meeting has been postponed until next Thursday."], ["She asked me whether I had ever been to Scotland."], ["You should have told me you were coming."], ["Although it was raining, we decided to go for a walk."], ["The results will be published at the end of the month."], ["I'd rather stay at home than go out in this weather."], ["He's been working here since the company opened."], ["Could you tell me where the nearest chemist's is?"], ["By the time we arrived, the film had already started."]] },
    { id: "traps-2", title: "Spelling traps (2)", belt: 4, kind: "words", items: [["neighbour", ["neighbor"]], ["guarantee"], ["tomorrow"], ["beginning"], ["disappear"], ["recommend"], ["address"], ["argument"], ["independent"], ["immediately"], ["successful"], ["committee"]] },
    { id: "advanced", title: "Natural speech", belt: 5, kind: "sentences", items: [["I wouldn't have known if you hadn't told me.", ["I would not have known if you had not told me."]], ["The results are likely to be published next month."], ["Hardly anyone noticed that the lights had gone out."], ["She's been working there for longer than I have.", ["She has been working there for longer than I have."]], ["You'd better leave now, or you'll miss the last train.", ["You had better leave now, or you will miss the last train."]], ["It's not worth worrying about something you can't change.", ["It is not worth worrying about something you cannot change."]], ["The government has announced a series of measures to reduce pollution."], ["Had we known about the delay, we would have taken another flight."], ["Whatever happens, I'll be there for you.", ["Whatever happens, I will be there for you."]], ["Most of the people I've met here are incredibly friendly.", ["Most of the people I have met here are incredibly friendly."]]] },
    { id: "advanced-words", title: "Difficult spellings", belt: 5, kind: "words", items: [["conscientious"], ["acquaintance"], ["rhythm"], ["privilege"], ["questionnaire"], ["maintenance"], ["pronunciation"], ["occurrence"], ["bureaucracy"], ["entrepreneur"], ["miscellaneous"], ["exaggerate"]] },
  ],

  /* Sound-alikes.
     homophones: [sentence with ___, answer, the other word with the same sound] — the recording reads the whole sentence.
     confusables: [word, word] — hear one, choose which. */
  homophones: [
    { id: "homophones", title: "Same sound, different spelling (1)", belt: 1, items: [
      ["I can't ___ you: please speak louder.", "hear", "here"],
      ["Their house is over ___.", "there", "their"],
      ["I've got ___ brothers and a sister.", "two", "too"],
      ["We swam in the ___ every morning.", "sea", "see"],
      ["The ___ is shining today.", "sun", "son"],
      ["Turn ___ at the traffic lights.", "right", "write"],
      ["Can you ___ me at the station at six?", "meet", "meat"],
      ["I've got a ___ bike for my birthday.", "new", "knew"],
      ["I'm going to ___ a letter to my grandma.", "write", "right"],
      ["She has ___ cats and a dog.", "two", "too"]
    ] },
    { id: "homophones-2", title: "Same sound, different spelling (2)", belt: 2, items: [
      ["Would you like a ___ of cake?", "piece", "peace"],
      ["We ___ the match three–one.", "won", "one"],
      ["I ___ the answer, but I forgot it.", "knew", "new"],
      ["The ___ of the box is twenty kilos.", "weight", "wait"],
      ["What should I ___ to the party?", "wear", "where"],
      ["There's a ___ in my sock.", "hole", "whole"],
      ["She ate the ___ pizza by herself.", "whole", "hole"],
      ["I've ___ this film three times.", "seen", "scene"],
      ["___ bag is this? Is it yours?", "whose", "who's"],
      ["Please ___ here until I come back.", "wait", "weight"]
    ] },
    { id: "homophones-3", title: "Same sound, different spelling (3)", belt: 3, items: [
      ["Read the poem ___, so that everyone can hear.", "aloud", "allowed"],
      ["I don't know ___ to go or not.", "whether", "weather"],
      ["Press the ___ to stop the car.", "brake", "break"],
      ["Mix the eggs with the ___ and the sugar.", "flour", "flower"],
      ["Someone tried to ___ my bike last night.", "steal", "steel"],
      ["The teacher wrote the answer on the ___.", "board", "bored"],
      ["She ___ the ball over the wall.", "threw", "through"],
      ["The bus ___ is two euros.", "fare", "fair"],
      ["The ___ landed half an hour late.", "plane", "plain"],
      ["I have a bowl of ___ for breakfast.", "cereal", "serial"]
    ] }
  ],
  confusables: [
    { id: "confusables", title: "Easy to confuse (1)", belt: 2, items: [
      ["quite", "quiet"], ["were", "where"], ["chicken", "kitchen"], ["thirteen", "thirty"], ["fourteen", "forty"], ["fifteen", "fifty"],
      ["live", "leave"], ["full", "fool"], ["cloth", "clothes"], ["though", "through"]
    ] },
    { id: "confusables-2", title: "Easy to confuse (2)", belt: 3, items: [
      ["lose", "loose"], ["desert", "dessert"], ["accept", "except"], ["advice", "advise"], ["receipt", "recipe"], ["breath", "breathe"],
      ["dairy", "diary"], ["costume", "custom"], ["angel", "angle"]
    ] },
    { id: "confusables-3", title: "Easy to confuse (3)", belt: 4, items: [
      ["later", "latter"], ["county", "country"], ["moral", "morale"], ["device", "devise"], ["conscious", "conscience"],
      ["personal", "personnel"], ["access", "excess"], ["adapt", "adopt"]
    ] }
  ],

  /* Word games.
     silent: [word, [positions of the silent letters, from 0]]
     syllables: [word, number of syllables in normal British speech] */
  silent: [
    { id: "silent-game", title: "Find the silent letter (1)", belt: 2, items: [
      ["knife", [0]], ["know", [0]], ["write", [0]], ["wrong", [0]], ["listen", [3]], ["castle", [3]], ["half", [2]], ["hour", [0]],
      ["answer", [3]], ["knee", [0]], ["honest", [0]], ["Christmas", [5]]
    ] },
    { id: "silent-game-2", title: "Find the silent letter (2)", belt: 3, items: [
      ["island", [1]], ["autumn", [5]], ["climb", [4]], ["debt", [2]], ["doubt", [3]], ["receipt", [5]], ["psychology", [0]], ["salmon", [2]],
      ["sword", [1]], ["Wednesday", [2]], ["comb", [3]], ["thumb", [4]],
    ] },
    { id: "silent-game-3", title: "Find the silent letter (3)", belt: 4, items: [
      ["foreign", [5]], ["muscle", [3]], ["scissors", [1]], ["subtle", [2]], ["plumber", [4]], ["tomb", [3]], ["yacht", [2, 3]], ["calm", [2]],
      ["column", [5]], ["ghost", [1]], ["rhythm", [1]], ["guitar", [1]]
    ] },
    { id: "silent-game-4", title: "Find the silent letter (4)", belt: 5, items: [
      ["mortgage", [3]], ["pneumonia", [0]], ["heir", [0]], ["palm", [2]], ["condemn", [6]], ["indict", [4]], ["aisle", [2]], ["debris", [5]],
      ["sovereign", [7]], ["campaign", [6]]
    ] }
  ],
  syllables: [
    { id: "syllables-game", title: "How many syllables? (1)", belt: 2, items: [
      ["walked", 1], ["wanted", 2], ["watched", 1], ["decided", 3], ["played", 1], ["started", 2], ["liked", 1], ["needed", 2],
      ["clothes", 1], ["museum", 3], ["area", 3], ["months", 1]
    ] },
    { id: "syllables-game-2", title: "How many syllables? (2)", belt: 3, items: [
      ["comfortable", 3], ["vegetable", 3], ["chocolate", 2], ["Wednesday", 2], ["interesting", 3], ["different", 2], ["every", 2],
      ["temperature", 3], ["restaurant", 2], ["business", 2], ["medicine", 2], ["camera", 2], ["recipe", 3], ["sixth", 1]
    ] },
    { id: "syllables-game-3", title: "How many syllables? (3)", belt: 4, items: [
      ["photographer", 4], ["advertisement", 4], ["economic", 4], ["laboratory", 4], ["literature", 3], ["miserable", 3],
      ["generally", 3], ["evening", 2], ["several", 2], ["favourite", 2], ["Japanese", 3]
    ] }
  ],

  /* Record and compare */
  shadow: [
    { id: "sh-words", title: "Tricky words", belt: 2, items: ["comfortable", "vegetable", "Wednesday", "island", "thirteen", "thirty", "three", "clothes", "world", "squirrel", "temperature", "rural", "sixth", "months", "specifically"] },
    { id: "sh-phrases", title: "Everyday phrases", belt: 1, items: ["Nice to meet you.", "How are you doing?", "Could you say that again, please?", "What do you think?", "I'm not sure.", "Thank you very much.", "See you later.", "Excuse me, where's the station?", "It doesn't matter.", "I've got no idea."] },
    { id: "sh-twisters", title: "Tongue twisters", belt: 3, items: ["She sells seashells by the seashore.", "Red lorry, yellow lorry.", "Three free throws.", "Which witch is which?", "Fresh fried fish.", "Truly rural.", "Six thick thistle sticks.", "A proper copper coffee pot.", "Thin sticks, thick bricks.", "I thought a thought."] },
    { id: "sh-rhythm", title: "Stress and rhythm", belt: 4, items: ["I'd like to book a table for two.", "What are you going to do at the weekend?", "I haven't seen him for ages.", "Would you mind opening the window?", "It's the best film I've ever seen.", "I should have studied harder.", "Where did you go on holiday?", "There's a bus at ten past eight."] },
    { id: "sh-connected", title: "Connected speech", belt: 5, items: ["What are you up to this weekend?", "I'd have come if I'd known.", "You should've seen his face!", "Not at all, it's my pleasure.", "I'm afraid I can't make it tonight.", "Could you turn it down a bit?", "Let me know as soon as you hear anything.", "It's not as easy as it looks."] }
  ]
};
