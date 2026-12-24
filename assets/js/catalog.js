/* =====================================================================
   Language Dojo — content catalog
   The single place to add languages and resources. The homepage, the
   menus, the footer and every language page are built from this file.

   languages: only languages with at least one resource are listed.
   resources: grouped on each language page by training area (skill).
   status: "available" (only available items are shown on the site)
   url:    path from the site root
   ===================================================================== */
window.DOJO_CATALOG = {
  // status "hidden": kept in the repository but not shown on the site and not published (see .github/workflows/pages.yml)
  languages: [
    { id: "english", name: "English", native: "English", code: "EN", status: "available", url: "english/index.html" },
    { id: "japanese", name: "Japanese", native: "日本語", code: "日本", status: "hidden", url: "japanese/index.html" }
  ],

  // training areas: shown inside each language space when that language has resources for them
  skills: [
    { id: "verbs", name: "Verbs", icon: "verbs" },
    { id: "grammar", name: "Grammar", icon: "grammar" },
    { id: "vocabulary", name: "Vocabulary", icon: "vocabulary" },
    { id: "pronunciation", name: "Pronunciation", icon: "pronunciation" },
    { id: "listening", name: "Listening", icon: "listening" },
    { id: "reading", name: "Reading", icon: "reading" },
    { id: "writing", name: "Writing", icon: "writing" },
    { id: "speaking", name: "Speaking", icon: "speaking" }
  ],

  // areas: how each language page groups its resources. Inside an area the resources are shown
  // in the order of this file and numbered as the steps of a suggested path; level is shown on the card.
  areas: [
    { id: "grammar", name: "Grammar", icon: "grammar", intro: "From the foundations to complex sentences: start with the topic you need to practise." },
    { id: "lexis", name: "Verbs and vocabulary", icon: "verbs", intro: "The words and combinations that grammar alone doesn't give you." },
    { id: "pronunciation", name: "Pronunciation", icon: "pronunciation", intro: "The sounds, stress and rhythm of English." },
    { id: "communication", name: "Dialogues", icon: "speaking", intro: "Real conversations to listen to, the expressions people actually use, and role plays to get ready to speak in class." },
    { id: "skills", name: "Skills", icon: "reading", intro: "Reading, use of English, writing, listening and speaking tasks on real topics." },
    { id: "writing-system", name: "Writing system", icon: "writing", intro: "The scripts of the language, one character at a time." },
  ],

  // art, accent: used by earlier versions of the cards. The colour of a resource is now the colour of its area
  // (--a-grammar, --a-lexis… in assets/css/dojo.css)
  // topic: the subject, shown under the title in the Languages menu and on the homepage
  // (the order here is the order on the site; inside each area it is the suggested path)
  resources: [
    { id: "english-basics", lang: "english", area: "grammar", level: "A1–B1", skill: "grammar", status: "available",
      title: "Basics", topic: "Grammar", accent: "#8c4a2f", art: ["I am", "my / mine", "in · on · at"],
      url: "english/basics/index.html",
      items: ["Pronouns and the verb be", "Articles, plurals, this and that", "Possessives and 's", "Have got, can, prepositions", "Towards B1"] },
    { id: "verb-tenses", lang: "english", area: "grammar", level: "A1–C2", skill: "grammar", status: "available",
      title: "Verb Tenses", topic: "Grammar", accent: "#2f5d50", art: ["was", "has been", "will"],
      url: "english/verb-tenses/index.html",
      items: ["Tenses", "Contrasts", "Mixed Tenses", "Future in the past, state verbs", "Belt tests"] },
    { id: "questions", lang: "english", area: "grammar", level: "A1–B2", skill: "grammar", status: "available",
      title: "Questions and Question Tags", topic: "Grammar", accent: "#2d6a8f", art: ["Do you…?", "Who called?", "isn't it?"],
      url: "english/questions/index.html",
      items: ["Yes / no and wh- questions", "Subject and object questions", "Question tags, So do I", "Indirect questions"] },
    { id: "quantifiers", lang: "english", area: "grammar", level: "A1–B2", skill: "grammar", status: "available",
      title: "Nouns, Articles and Quantifiers", topic: "Grammar", accent: "#3d6e70", art: ["a / the", "much", "a few"],
      url: "english/quantifiers/index.html",
      items: ["A / an, the or no article", "Countable and uncountable nouns", "Much, many, a few, a little", "Somebody, anything, all, none", "Other and another", "Compound and group nouns"] },
    { id: "comparison", lang: "english", area: "grammar", level: "A1–B2", skill: "grammar", status: "available",
      title: "Adjectives and Adverbs", topic: "Grammar", accent: "#6a4c93", art: ["bigger", "the best", "so boring"],
      url: "english/comparison/index.html",
      items: ["Comparatives: as … as, bigger, less", "The superlative", "Bored or boring?", "Too, enough, so, such", "Like or as?", "Adverbs and word order"] },
    { id: "modal-verbs", lang: "english", area: "grammar", level: "A1–C1", skill: "grammar", status: "available",
      title: "Modal Verbs", topic: "Grammar", accent: "#6b4f1d", art: ["can", "must", "should have"],
      url: "english/modal-verbs/index.html",
      items: ["Can, could, may, might", "Must, have to, need", "Should, will, shall", "Modal verbs in the past"] },
    { id: "verb-patterns", lang: "english", area: "grammar", level: "A2–B2", skill: "grammar", status: "available",
      title: "Verb Patterns", topic: "Grammar", accent: "#2a7a6b", art: ["doing", "to do", "let me"],
      url: "english/verb-patterns/index.html",
      items: ["Verb + -ing or to-infinitive", "Verb + object + infinitive", "Remember, stop, try, forget", "Prepositions + -ing, used to", "See someone do / doing", "It's no use, it's worth + -ing"] },
    { id: "passive-voice", lang: "english", area: "grammar", level: "A2–C1", skill: "grammar", status: "available",
      title: "The Passive Voice", topic: "Grammar", accent: "#2c4f7c", art: ["is made", "was built", "be done"],
      url: "english/passive-voice/index.html",
      items: ["Active and passive", "Every tense", "Modals and infinitives", "Have something done, reporting verbs"] },
    { id: "conditionals", lang: "english", area: "grammar", level: "A2–C1", skill: "grammar", status: "available",
      title: "Conditionals and Wishes", topic: "Grammar", accent: "#a23e48", art: ["if it rains", "if I were", "I wish"],
      url: "english/conditionals/index.html",
      items: ["Zero and first conditional", "Second conditional", "Third and mixed conditionals", "Unless, I wish, formal conditionals", "It's time, would rather, as if"] },
    { id: "relative-clauses", lang: "english", area: "grammar", level: "A2–C1", skill: "grammar", status: "available",
      title: "Relative Clauses", topic: "Grammar", accent: "#8a6d1f", art: ["who", "which", "where"],
      url: "english/relative-clauses/index.html",
      items: ["Who, which, that", "Whose, where, when", "Defining and non-defining", "Participle clauses, all of which"] },
    { id: "reported-speech", lang: "english", area: "grammar", level: "B1–C1", skill: "grammar", status: "available",
      title: "Reported Speech", topic: "Grammar", accent: "#37474f", art: ["she said", "he asked", "they told me"],
      url: "english/reported-speech/index.html",
      items: ["Say and tell", "Tense changes", "Reported questions", "Orders, requests and reporting verbs"] },
    { id: "linking-words", lang: "english", area: "grammar", level: "A2–C1", skill: "grammar", status: "available",
      title: "Linking Words", topic: "Grammar", accent: "#5c5470", art: ["although", "however", "so that"],
      url: "english/linking-words/index.html",
      items: ["And, but, so, because", "Although, however, despite", "Because of, so that, therefore", "Linkers for essays", "Whatever, no matter how"] },
    { id: "emphasis-style", lang: "english", area: "grammar", level: "C1–C2", skill: "grammar", status: "available",
      title: "Emphasis and Style", topic: "Grammar", accent: "#3f4a7a", art: ["Never have I", "What I need is", "Having done"],
      url: "english/emphasis-style/index.html",
      items: ["Inversion: Never have I…", "Cleft sentences", "Emphatic do and intensifiers", "Participle clauses", "Ellipsis and substitution", "Subjunctive and formal style"] },
    { id: "irregular-verbs", lang: "english", area: "lexis", level: "A1–C2", skill: "verbs", status: "available",
      title: "Irregular Verbs", topic: "Verbs", accent: "#2b3a55", art: ["go", "went", "gone"],
      url: "english/irregular-verbs/index.html",
      items: ["Verb list with audio", "Flashcards", "Practice"] },
    { id: "phrasal-verbs", lang: "english", area: "lexis", level: "A1–C2", skill: "verbs", status: "available",
      title: "Phrasal Verbs", topic: "Verbs", accent: "#5b5fa8", art: ["give up", "look after", "put off"],
      url: "english/phrasal-verbs/index.html",
      items: ["183 phrasal verbs in six belts", "Separable or not", "Flashcards", "Practice"] },
    { id: "dependent-prepositions", lang: "english", area: "lexis", level: "A1–B1", skill: "grammar", status: "available",
      title: "Dependent Prepositions", topic: "Grammar", accent: "#7a3b5c", art: ["depend on", "good at", "reason for"],
      url: "english/dependent-prepositions/index.html",
      items: ["Verbs + prepositions", "Adjectives + prepositions", "Nouns + prepositions", "Practice tests"] },
    { id: "vocabulary", lang: "english", area: "lexis", level: "A1–B2", skill: "vocabulary", status: "available",
      title: "Topic Vocabulary", topic: "Vocabulary", accent: "#2f7a6b", art: ["cousin", "platform", "pollution"],
      url: "english/vocabulary/index.html",
      items: ["Family, house, food", "School, shopping, routine", "Travel, health, work, feelings", "Environment, technology, media"] },
    { id: "collocations", lang: "english", area: "lexis", level: "B1–C1", skill: "vocabulary", status: "available",
      title: "Collocations and Idioms", topic: "Vocabulary", accent: "#b04a3a", art: ["make", "do", "heavy rain"],
      url: "english/collocations/index.html",
      items: ["Make or do; have, take, get, go", "Heavy rain, pay attention", "False friends", "Everyday idioms"] },
    { id: "word-formation", lang: "english", area: "lexis", level: "B1–C2", skill: "vocabulary", status: "available",
      title: "Word Formation", topic: "Vocabulary", accent: "#4b6a2e", art: ["un-", "-ness", "-ly"],
      url: "english/word-formation/index.html",
      items: ["Prefixes and suffixes", "Nouns, adjectives, verbs, adverbs", "Practice by lesson", "Cambridge Part 3, B1–C2"] },
    { id: "phonetics", lang: "english", area: "pronunciation", level: "All levels", skill: "pronunciation", status: "available",
      title: "Sounds of English", topic: "Phonetics and phonology", accent: "#4a3f6b", art: ["/iː/", "/θ/", "/ə/"],
      url: "english/phonetics/index.html",
      items: ["Vowels", "Diphthongs", "Consonants", "Word Stress", "Revision"] },
    { id: "pronunciation-lab", lang: "english", area: "pronunciation", level: "All levels", skill: "pronunciation", status: "available",
      title: "Pronunciation Lab", topic: "Pronunciation", accent: "#9a3f6b", art: ["ship", "sheep", "/iː/"],
      url: "english/pronunciation-lab/index.html",
      items: ["Tricky words to tap and hear", "Minimal pairs and dictation", "Silent letters and syllables", "Record and compare your voice"] },
    { id: "real-life", lang: "english", area: "communication", level: "A2–B2", skill: "speaking", status: "available",
      title: "Real-Life English", topic: "Dialogues and role plays", accent: "#a4492a", art: ["Hi there!", "I'm afraid…", "Deal."],
      url: "english/real-life/index.html",
      items: ["Recorded dialogues, A2 to B2", "Useful expressions by function", "Phrasal verbs and idioms", "Role plays for class"],
      parts: [
        { hash: "a2", title: "A2 dialogues", level: "A2", text: "Everyday, predictable situations: meeting people, getting around, shopping, making plans. Short, natural turns and the fixed phrases that make them work." },
        { hash: "b1", title: "B1 dialogues", level: "B1", text: "Keep a conversation going, explain a problem, give and justify opinions, deal with the unexpected." },
        { hash: "b2", title: "B2 dialogues", level: "B2", text: "Less predictable situations: negotiate, argue a case, mediate and react spontaneously, with the right tone." },
        { hash: "roleplays", title: "Role plays", text: "Every role play of the path, for speaking in pairs or small groups." }
      ] },
    { id: "skills", lang: "english", area: "skills", level: "A2–C1", skill: "reading", status: "available",
      title: "Skill Development", topic: "Reading, use of English, writing, listening and speaking", accent: "#1f5f73", art: ["read", "write", "listen"],
      url: "english/skills/index.html",
      items: ["Reading", "Use of English", "Writing", "Listening", "Speaking"],
      // parts: a large resource shown as its own sections in the menu, on the homepage and on the language page
      // (hash = the address of the section inside the resource; level = its own level, when it is not the whole range)
      parts: [
        { hash: "exams", title: "Cambridge Exams", text: "A2 Key, B1 Preliminary, B2 First and C1 Advanced, part by part: the same task types as in the real exams." },
        { hash: "reading", title: "Reading", text: "Understand the main ideas, details, opinions and the structure of texts." },
        { hash: "use", title: "Use of English", text: "Grammar and vocabulary in context: collocations, word formation and transformations." },
        { hash: "writing", title: "Writing", text: "Exam-style writing tasks with self-assessment checklists and annotated model answers." },
        { hash: "listening", title: "Listening", text: "Recordings in the format of the Cambridge exams: listen twice, answer, then read the transcript." },
        { hash: "speaking", title: "Speaking", level: "B2", text: "Interview, long turn with photographs, collaborative task and discussion, with timers and sample answers." },
        { hash: "video", title: "Video Comprehension", text: "Short educational videos, each with three tasks: true or false, multiple choice and sentence completion." }
      ] },
    { id: "japanese-dojo", lang: "japanese", area: "writing-system", skill: "writing", status: "hidden",
      title: "Writing System", topic: "Hiragana, katakana and kanji", accent: "#8c2f39", art: ["あ", "ア", "字"], artJa: true,
      url: "japanese/writing-system/index.html",
      items: ["Hiragana", "Katakana", "First 50 kanji"] }
  ]
};
