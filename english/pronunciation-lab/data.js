/* Pronunciation Lab — content.
   Every word and sentence here gets a recording (British English, Azure neural voice) from tools/audio:
   edit this file and the Audio workflow records what is new. IPA is Standard Southern British English.
   Belts: 1 White (A1) … 6 Black (C2). */
window.PronLab = {
  /* Tricky words: [word, IPA, tip] */
  tricky: [
    { id: "silent", title: "Silent letters", belt: 2, intro: "Letters that are written but not pronounced.", words: [
      ["knife", "/naɪf/", "The k is silent, as in know, knee and knock."],
      ["know", "/nəʊ/", "Silent k. Know and no sound the same."],
      ["write", "/raɪt/", "Silent w, as in wrong and wrist. Write and right sound the same."],
      ["wrong", "/rɒŋ/", "Silent w."],
      ["listen", "/ˈlɪsn/", "Silent t: LIS-sn."],
      ["castle", "/ˈkɑːsl/", "Silent t: CAR-sl."],
      ["Christmas", "/ˈkrɪsməs/", "Silent t, and ch sounds like k."],
      ["island", "/ˈaɪlənd/", "Silent s: EYE-land."],
      ["autumn", "/ˈɔːtəm/", "Silent n at the end."],
      ["climb", "/klaɪm/", "Silent b after m, as in comb and thumb."],
      ["debt", "/det/", "Silent b, as in doubt."],
      ["doubt", "/daʊt/", "Silent b."],
      ["receipt", "/rɪˈsiːt/", "Silent p: ri-SEET."],
      ["psychology", "/saɪˈkɒlədʒi/", "Silent p at the start: sy-KOL-o-jee."],
      ["half", "/hɑːf/", "Silent l, as in calf and walk."],
      ["salmon", "/ˈsæmən/", "Silent l: SAM-on."],
      ["honest", "/ˈɒnɪst/", "Silent h: we say an honest man."],
      ["hour", "/ˈaʊə/", "Silent h: an hour. Hour and our sound the same."],
      ["sword", "/sɔːd/", "Silent w."],
      ["answer", "/ˈɑːnsə/", "Silent w: AHN-sa."]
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
    { id: "n-ng", title: "/n/ or /ŋ/", hint: "thin – thing", belt: 4, tip: "/ŋ/ is made at the back of the mouth; there is no g sound after it at the end of a word.", pairs: [["thin", "thing"], ["ban", "bang"], ["sin", "sing"], ["ran", "rang"], ["win", "wing"], ["kin", "king"], ["ton", "tongue"], ["run", "rung"]] }
  ],

  /* Dictation: [text, [other accepted spellings]] */
  dictation: [
    { id: "everyday", title: "Everyday words", belt: 1, kind: "words", items: [["Monday"], ["Wednesday"], ["February"], ["beautiful"], ["friend"], ["because"], ["people"], ["eight"], ["daughter"], ["colour", ["color"]], ["bought"], ["answer"], ["Tuesday"], ["thirteen"], ["kitchen"]] },
    { id: "traps", title: "Spelling traps", belt: 3, kind: "words", items: [["necessary"], ["accommodation"], ["separate"], ["embarrassed"], ["definitely"], ["government"], ["environment"], ["receive"], ["believe"], ["occasionally"], ["rhythm"], ["address"], ["committee"], ["recommend"], ["foreign"]] },
    { id: "short", title: "Short sentences", belt: 2, kind: "sentences", items: [["Where do you live?"], ["I'm going to the cinema tonight."], ["Can I have a glass of water, please?"], ["She doesn't like coffee."], ["We were late for school."], ["What time does the train leave?"], ["My brother is taller than me."], ["They've just arrived at the airport."], ["How much are these shoes?"], ["I usually walk to work."]] },
    { id: "long", title: "Longer sentences", belt: 4, kind: "sentences", items: [["If I had more time, I would learn the piano."], ["The meeting has been postponed until next Thursday."], ["She asked me whether I had ever been to Scotland."], ["You should have told me you were coming."], ["Although it was raining, we decided to go for a walk."], ["The results will be published at the end of the month."], ["I'd rather stay at home than go out in this weather."], ["He's been working here since the company opened."], ["Could you tell me where the nearest chemist's is?"], ["By the time we arrived, the film had already started."]] }
  ],

  /* Sound-alikes.
     homophones: [sentence with ___, answer, the other word with the same sound] — the recording reads the whole sentence.
     confusables: [word, word] — hear one, choose which. */
  homophones: { id: "homophones", title: "Same sound, different spelling", belt: 2, items: [
    ["I can't ___ you: please speak louder.", "hear", "here"],
    ["Their house is over ___.", "there", "their"],
    ["Would you like a ___ of cake?", "piece", "peace"],
    ["We ___ the match three–one.", "won", "one"],
    ["I ___ the answer, but I forgot it.", "knew", "new"],
    ["Turn ___ at the traffic lights.", "right", "write"],
    ["The ___ of the box is twenty kilos.", "weight", "wait"],
    ["Can you ___ me at the station at six?", "meet", "meat"],
    ["We swam in the ___ every morning.", "sea", "see"],
    ["I've got ___ brothers and a sister.", "two", "too"],
    ["What should I ___ to the party?", "wear", "where"],
    ["The ___ is shining today.", "sun", "son"],
    ["There's a ___ in my sock.", "hole", "whole"],
    ["She ate the ___ pizza by herself.", "whole", "hole"],
    ["I've ___ this film three times.", "seen", "scene"],
    ["___ bag is this? Is it yours?", "whose", "who's"]
  ] },
  confusables: { id: "confusables", title: "Easy to confuse", belt: 3, items: [
    ["quite", "quiet"], ["lose", "loose"], ["desert", "dessert"], ["were", "where"], ["though", "through"], ["accept", "except"],
    ["advice", "advise"], ["cloth", "clothes"], ["angel", "angle"], ["county", "country"], ["later", "latter"], ["chicken", "kitchen"],
    ["dairy", "diary"], ["receipt", "recipe"], ["breath", "breathe"], ["costume", "custom"]
  ] },

  /* Word games.
     silent: [word, [positions of the silent letters, from 0]]
     syllables: [word, number of syllables in normal British speech] */
  silent: { id: "silent-game", title: "Find the silent letter", belt: 2, items: [
    ["knife", [0]], ["know", [0]], ["write", [0]], ["wrong", [0]], ["listen", [3]], ["castle", [3]], ["Christmas", [5]], ["island", [1]],
    ["autumn", [5]], ["climb", [4]], ["debt", [2]], ["doubt", [3]], ["receipt", [5]], ["psychology", [0]], ["half", [2]], ["salmon", [2]],
    ["honest", [0]], ["hour", [0]], ["sword", [1]], ["answer", [3]], ["Wednesday", [2]], ["comb", [3]], ["thumb", [4]], ["knee", [0]]
  ] },
  syllables: { id: "syllables-game", title: "How many syllables?", belt: 3, items: [
    ["comfortable", 3], ["vegetable", 3], ["chocolate", 2], ["Wednesday", 2], ["interesting", 3], ["different", 2], ["every", 2],
    ["temperature", 3], ["restaurant", 2], ["business", 2], ["medicine", 2], ["clothes", 1], ["months", 1], ["sixth", 1],
    ["recipe", 3], ["museum", 3], ["photographer", 4], ["advertisement", 4], ["economic", 4], ["Japanese", 3], ["area", 3], ["camera", 2],
    ["walked", 1], ["wanted", 2], ["watched", 1], ["decided", 3]
  ] },

  /* Record and compare */
  shadow: [
    { id: "sh-words", title: "Tricky words", belt: 2, items: ["comfortable", "vegetable", "Wednesday", "island", "thirteen", "thirty", "three", "clothes", "world", "squirrel", "temperature", "rural", "sixth", "months", "specifically"] },
    { id: "sh-phrases", title: "Everyday phrases", belt: 1, items: ["Nice to meet you.", "How are you doing?", "Could you say that again, please?", "What do you think?", "I'm not sure.", "Thank you very much.", "See you later.", "Excuse me, where's the station?", "It doesn't matter.", "I've got no idea."] },
    { id: "sh-twisters", title: "Tongue twisters", belt: 3, items: ["She sells seashells by the seashore.", "Red lorry, yellow lorry.", "Three free throws.", "Which witch is which?", "Fresh fried fish.", "Truly rural.", "Six thick thistle sticks.", "A proper copper coffee pot.", "Thin sticks, thick bricks.", "I thought a thought."] },
    { id: "sh-rhythm", title: "Stress and rhythm", belt: 4, items: ["I'd like to book a table for two.", "What are you going to do at the weekend?", "I haven't seen him for ages.", "Would you mind opening the window?", "It's the best film I've ever seen.", "I should have studied harder.", "Where did you go on holiday?", "There's a bus at ten past eight."] }
  ]
};
