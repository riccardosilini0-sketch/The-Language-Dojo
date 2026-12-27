/* Word Formation — practice batteries (4): sorting and single-topic texts for each lesson.
   Formats: sort { cats, items: [word, index of the group, explanation] }; wftext { parts, gaps: [[accepted], STEM, word class, explanation] }. */

/* ---------- how word formation works ---------- */
P({ id: "how-sort", lesson: "how", type: "sort", belt: 3, instr: "What kind of word is each one: noun, adjective, verb or adverb? Look at the ending.", cats: ["noun", "adjective", "verb", "adverb"], items: [
  ["happiness", 0, "[-ness] makes nouns."], ["careful", 1, "[-ful] makes adjectives."], ["modernise", 2, "[-ise] makes verbs."], ["quickly", 3, "[-ly] after an adjective makes adverbs."],
  ["movement", 0, "[-ment] makes nouns."], ["dangerous", 1, "[-ous] makes adjectives."], ["widen", 2, "[-en] makes verbs."], ["carefully", 3, "[-ly]: adverb."],
  ["childhood", 0, "[-hood] makes nouns."], ["comfortable", 1, "[-able] makes adjectives."], ["simplify", 2, "[-ify] makes verbs."], ["happily", 3, "y → [-ily]: adverb."]
] });

/* ---------- suffixes that form nouns ---------- */
P({ id: "nouns-sort", lesson: "nouns", type: "sort", belt: 3, instr: "Which suffix forms the noun of each word?", cats: ["-ment", "-tion / -sion", "-ness", "-ity"], items: [
  ["enjoy", 0, "enjoy → [enjoyment]."], ["inform", 1, "inform → [information]."], ["kind", 2, "kind → [kindness]."], ["popular", 3, "popular → [popularity]."],
  ["develop", 0, "develop → [development]."], ["decide", 1, "decide → [decision]."], ["dark", 2, "dark → [darkness]."], ["possible", 3, "possible → [possibility]."],
  ["agree", 0, "agree → [agreement]."], ["describe", 1, "describe → [description]."], ["happy", 2, "happy → [happiness]."], ["active", 3, "active → [activity]."]
] });
P({ id: "nouns-text", lesson: "nouns", type: "wftext", belt: 3, title: "A new sports centre", instr: "Read the whole text first, then use the word in capitals to form a noun that fits each gap.",
  parts: [
    ["", "The {1} of the new sports centre has been a great success. Since it opened, the {2} of young people in sport has doubled. The {3} to build it was made after a long {4} between the council and local families."],
    ["", "Many parents had expressed their {5} about the lack of facilities, and now their {6} is obvious. The centre also offers free {7} for teenagers who want to become coaches, and there is a real sense of {8} in the town."]
  ],
  gaps: [
    [["opening"], "OPEN", "noun", "After the: open → [opening]."], [["participation"], "PARTICIPATE", "noun", "the + noun: [participation]."], [["decision"], "DECIDE", "noun", "decide → [decision]."],
    [["discussion"], "DISCUSS", "noun", "a long + noun: [discussion]."], [["disappointment"], "DISAPPOINT", "noun", "their + noun: [disappointment]."], [["happiness"], "HAPPY", "noun", "their + noun: y → [happiness]."],
    [["training"], "TRAIN", "noun", "Uncountable noun: [training]."], [["excitement"], "EXCITE", "noun", "a sense of + noun: [excitement]."]
  ] });

/* ---------- suffixes that form adjectives ---------- */
P({ id: "adj-sort", lesson: "adjectives", type: "sort", belt: 3, instr: "Which suffix forms the adjective of each word?", cats: ["-ful", "-less", "-ous", "-able / -ible", "-al"], items: [
  ["help", 0, "help → [helpful]."], ["hope", 1, "‘without hope’ → [hopeless]."], ["danger", 2, "danger → [dangerous]."], ["comfort", 3, "comfort → [comfortable]."], ["nation", 4, "nation → [national]."],
  ["beauty", 0, "beauty → [beautiful]."], ["care", 1, "‘without care’ → [careless]."], ["fame", 2, "fame → [famous]."], ["sense", 3, "sense → [sensible]."], ["music", 4, "music → [musical]."]
] });
P({ id: "adj-text", lesson: "adjectives", type: "wftext", belt: 3, title: "A weekend in the mountains", instr: "Read the whole text first, then use the word in capitals to form an adjective that fits each gap.",
  parts: [
    ["", "Last weekend we stayed in a {1} little hotel in the Alps. The rooms were very {2}, and the staff were friendly and {3}. On Saturday we climbed a {4} path to the top of the mountain: it was {5}, but the view was {6}."],
    ["", "In the evening we tried some {7} dishes in the village. We were a bit {8} at first, but they were delicious!"]
  ],
  gaps: [
    [["lovely"], "LOVE", "adjective", "love → [lovely]."], [["comfortable"], "COMFORT", "adjective", "[comfortable]."], [["helpful"], "HELP", "adjective", "[helpful]."],
    [["rocky"], "ROCK", "adjective", "rock → [rocky]."], [["dangerous"], "DANGER", "adjective", "[dangerous]."], [["wonderful"], "WONDER", "adjective", "[wonderful]."],
    [["traditional"], "TRADITION", "adjective", "[traditional]."], [["doubtful"], "DOUBT", "adjective", "[doubtful]."]
  ] });

/* ---------- suffixes that form verbs ---------- */
P({ id: "verbs-sort", lesson: "verbs", type: "sort", belt: 4, instr: "Which suffix or prefix forms the verb of each word?", cats: ["-ise / -ize", "-en", "-ify", "en-"], items: [
  ["modern", 0, "modern → [modernise]."], ["wide", 1, "wide → [widen]."], ["simple", 2, "simple → [simplify]."], ["courage", 3, "courage → [encourage]."],
  ["real", 0, "real → [realise]."], ["short", 1, "short → [shorten]."], ["pure", 2, "pure → [purify]."], ["able", 3, "able → [enable]."],
  ["critic", 0, "critic → [criticise]."], ["strength", 1, "strength → [strengthen]."], ["class", 2, "class → [classify]."], ["large", 3, "large → [enlarge]."]
] });

/* ---------- adverbs with -ly ---------- */
P({ id: "adv-sort", lesson: "adverbs", type: "sort", belt: 3, instr: "How does each adjective form its adverb?", cats: ["+ -ly", "y → -ily", "-le → -ly", "-ic → -ically", "no change"], items: [
  ["quick", 0, "[quickly]."], ["happy", 1, "[happily]."], ["gentle", 2, "[gently]."], ["dramatic", 3, "[dramatically]."], ["fast", 4, "[fast]."],
  ["careful", 0, "[carefully]."], ["easy", 1, "[easily]."], ["terrible", 2, "[terribly]."], ["basic", 3, "[basically]."], ["hard", 4, "[hard] (hardly = quasi per niente)."]
] });

/* ---------- negative prefixes ---------- */
P({ id: "neg-sort", lesson: "negative", type: "sort", belt: 3, instr: "Which prefix forms the opposite of each word?", cats: ["un-", "in-", "im-", "il- / ir-", "dis-"], items: [
  ["happy", 0, "[unhappy]."], ["correct", 1, "[incorrect]."], ["possible", 2, "Before p: [impossible]."], ["legal", 3, "Before l: [illegal]."], ["agree", 4, "[disagree]."],
  ["usual", 0, "[unusual]."], ["visible", 1, "[invisible]."], ["patient", 2, "Before p: [impatient]."], ["regular", 3, "Before r: [irregular]."], ["honest", 4, "[dishonest]."],
  ["fair", 0, "[unfair]."], ["mature", 2, "Before m: [immature]."]
] });
P({ id: "neg-text", lesson: "negative", type: "wftext", belt: 4, title: "A terrible job interview", instr: "Read the whole text first, then use the word in capitals to form a word with a negative prefix.",
  parts: [
    ["", "My first job interview was a disaster. The manager was {1} and kept looking at his watch. Some of his questions were completely {2}, and when I gave an answer he {3} with everything I said."],
    ["", "It was {4} to relax. I was so nervous that I gave him some {5} information about my school results – a really {6} mistake! In the end, it was {7} that they didn't offer me the job."]
  ],
  gaps: [
    [["impatient"], "PATIENT", "adjective", "Before p: [impatient]."], [["irrelevant"], "RELEVANT", "adjective", "Before r: [irrelevant]."], [["disagreed"], "AGREE", "verb (past)", "[disagreed]."],
    [["impossible"], "POSSIBLE", "adjective", "[impossible]."], [["incorrect", "inaccurate"], "CORRECT", "adjective", "[incorrect]."], [["unfortunate", "unlucky"], "FORTUNATE", "adjective", "[unfortunate]."],
    [["unsurprising"], "SURPRISING", "adjective", "[unsurprising]: nobody was surprised."]
  ] });

/* ---------- prefixes of degree, time, repetition and position ---------- */
P({ id: "deg-sort", lesson: "degree", type: "sort", belt: 4, instr: "What does the prefix mean in each word?", cats: ["too much (over-)", "not enough (under-)", "again (re-)", "before (pre-)", "wrongly (mis-)"], items: [
  ["overcooked", 0, "[over-]: too much."], ["underpaid", 1, "[under-]: not enough."], ["rewrite", 2, "[re-]: again."], ["preview", 3, "[pre-]: before."], ["misunderstand", 4, "[mis-]: wrongly."],
  ["oversleep", 0, "[over-]: too much (too long)."], ["underestimate", 1, "[under-]: not enough."], ["rebuild", 2, "[re-]: again."], ["prehistoric", 3, "[pre-]: before."], ["mispronounce", 4, "[mis-]: wrongly."]
] });
