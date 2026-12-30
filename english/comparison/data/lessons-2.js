/* Adjectives and Adverbs — more lessons (December 2026): the section, first called Comparatives and Superlatives,
   now covers adjectives and adverbs in general. Same lesson format as lessons.js. */
/* ============================== -ED AND -ING ADJECTIVES ============================== */
L({ id: "ed-ing", group: "adjectives", belt: 2, title: "Bored or boring? Adjectives in -ed and -ing", short: "How you feel (-ed) and what causes the feeling (-ing)",
  intro: "Many adjectives of feeling have two forms. The [-ed] form describes [how a person feels]; the [-ing] form describes [the thing, situation or person that causes the feeling]. Italian often uses one word for both (annoiato / noioso is an exception), so this is a frequent mistake.",
  pattern: { key: {"w": "stem", "k": "ending", "l": "preposition"},
    rows: [
      ["how someone feels", "{w:stem}{k:-ed}", "I'm {w:bor}{k:ed}."],
      ["what causes the feeling", "{w:stem}{k:-ing}", "The film was {w:bor}{k:ing}."],
      ["-ed + preposition", "{w:stem}{k:-ed} {l:in · with · about · of}", "She's {w:interest}{k:ed} {l:in} art."]] },
  form: [
    "A person can be both: He's [bored] (he feels it) · He's [boring] (other people feel bored with him).",
    "After -ed adjectives we often find a preposition: interested [in], bored [with / of], excited [about], tired [of], frightened [of], surprised [at / by], disappointed [with / in].",
    "Some adjectives of feeling have no -ed / -ing pair: happy, sad, angry, afraid, nervous. Others have a different form: [scared] / [scary], [impressed] / [impressive]."
  ],
  table: [["Feeling (-ed)", "Cause (-ing)", "Italian"],
    ["bored", "boring", "annoiato / noioso"],
    ["interested", "interesting", "interessato / interessante"],
    ["tired", "tiring", "stanco / faticoso"],
    ["excited", "exciting", "emozionato / emozionante"],
    ["surprised", "surprising", "sorpreso / sorprendente"],
    ["confused", "confusing", "confuso / che confonde"],
    ["embarrassed", "embarrassing", "imbarazzato / imbarazzante"],
    ["disappointed", "disappointing", "deluso / deludente"],
    ["worried", "worrying", "preoccupato / preoccupante"],
    ["relaxed", "relaxing", "rilassato / rilassante"]],
  uses: [
    ["How people feel (-ed)", "The subject is the person who has the feeling.", [["I was really [excited] before the concert.", "Ero davvero emozionato prima del concerto."], ["Are you [interested] in history?", "Ti interessa la storia?"]]],
    ["What causes the feeling (-ing)", "The subject is the thing, the situation or the person that produces the feeling.", [["The match was really [exciting].", "La partita è stata davvero emozionante."], ["This exercise is [confusing].", "Questo esercizio crea confusione."]]],
    ["People described with -ing", "Careful: an -ing adjective about a person says what other people feel when they are with him or her.", [["Our new neighbour is very [interesting].", "Il nostro nuovo vicino è una persona molto interessante."], ["I'm sorry, I'm so [boring] today!", "Scusa, oggi sono proprio noioso!"]]]
  ],
  mistakes: [
    ["I'm boring. Let's go out.", "I'm bored. Let's go out.", "How you feel: [bored]. ‘I'm boring’ means that other people find you dull!"],
    ["The lesson was very interested.", "The lesson was very interesting.", "The lesson causes the interest: [interesting]."],
    ["I'm very interesting in music.", "I'm very interested in music.", "How you feel: [interested in]."],
    ["It was an embarrassed moment.", "It was an embarrassing moment.", "The moment causes the feeling: [embarrassing]."],
    ["She felt very disappointing with her mark.", "She felt very disappointed with her mark.", "How she felt: [disappointed with]."]
  ],
  contrasts: [
    ["Tired or tiring?", "The same verb gives two adjectives with opposite points of view.", [["-ed", "After the trip I was very [tired].", "Dopo il viaggio ero stanchissimo.", "the person who feels it"], ["-ing", "The trip was very [tiring].", "Il viaggio è stato molto faticoso.", "the thing that causes it"]]]
  ] });

/* ============================== TOO, ENOUGH, SO, SUCH ============================== */
L({ id: "too-enough", group: "adjectives", belt: 3, title: "Too, enough, so and such", short: "Too young to drive · old enough · so cold that · such a nice day",
  intro: "[too] and [enough] say whether something is more or less than necessary. [so] and [such] make an adjective stronger, and are often followed by [that] + a result. (For too much, too many and enough + noun, see the section Nouns, Articles and Quantifiers.)",
  form: [
    "[too] + adjective + [to] + infinitive: He's [too young to] drive. · [for] + person: The box is [too heavy for me] to carry.",
    "Adjective / adverb + [enough] = as much as necessary: She's [old enough] to vote. You didn't run [fast enough]. (enough goes [after] the adjective).",
    "[such] (+ [a / an]) + adjective + noun: It was [such a] cold day! They are [such nice] people. · [such] + uncountable / plural nouns has no article: [such] good weather, [such] long queues.",
    "Result: [so … that] / [such … that]: It was [so] late [that] the shops were closed. · It was [such] a good film [that] I saw it twice. (that can be left out in speech.)",
    "[so much / so many] + noun: There were [so many] people! I've got [so much] homework."
  ],
  pattern: { key: {"k": "too / enough / so / such", "w": "adjective or adverb", "l": "to / that"},
    rows: [
      ["more than necessary", "{k:too} {w:adjective} ({l:to} + verb)", "He's {k:too} {w:young} {l:to} drive."],
      ["as much as necessary", "{w:adjective} {k:enough} ({l:to} + verb)", "She's {w:old} {k:enough} {l:to} vote."],
      ["less than necessary", "{k:not} {w:adjective} {k:enough}", "The room {k:isn't} {w:big} {k:enough}."],
      ["stronger, without a noun", "{k:so} {w:adjective}", "You're {k:so} {w:kind}!"],
      ["stronger, with a noun", "{k:such a} {w:adjective} + noun", "It's {k:such a} {w:beautiful} place!"],
      ["a result", "{k:so · such} … {l:that}", "He was {k:so} {w:tired} {l:that} he fell asleep."]] },
  uses: [
    ["Too: a problem", "Too is negative: it means that something is not possible or not good. Very simply makes an adjective stronger.", [["This jacket is [too small]: I can't wear it.", "Questa giacca è troppo piccola: non riesco a metterla."], ["It's [too late to] call her now.", "È troppo tardi per chiamarla adesso."]]],
    ["Enough: the right amount", "", [["Are you [old enough to] watch this film?", "Sei abbastanza grande per guardare questo film?"], ["I didn't study [hard enough].", "Non ho studiato abbastanza."]]],
    ["So and such: emphasis", "", [["The sea was [so beautiful]!", "Il mare era così bello!"], ["We had [such a good time]!", "Ci siamo divertiti così tanto!"]]],
    ["So / such … that: cause and result", "", [["The film was [so] boring [that] I fell asleep.", "Il film era così noioso che mi sono addormentato."], ["It was [such] a difficult test [that] nobody finished it.", "Era una verifica così difficile che nessuno l'ha finita."]], 4]
  ],
  mistakes: [
    ["He isn't enough old to drive.", "He isn't old enough to drive.", "[enough] goes after the adjective."],
    ["It's too much hot today.", "It's too hot today.", "too + adjective, without much: [too hot]."],
    ["The tea is too hot for drink.", "The tea is too hot to drink.", "too + adjective + [to] + infinitive."],
    ["It was so a nice day.", "It was such a nice day.", "With a noun: [such a] nice day."],
    ["They are such kind.", "They are so kind.", "Without a noun: [so] kind."],
    ["I'm very tired to go out.", "I'm too tired to go out.", "A result that makes something impossible: [too … to]."]
  ],
  contrasts: [
    ["Very or too?", "Very only makes the adjective stronger; too says that it is a problem.", [["very", "It's [very] hot, but we can go out.", "Fa molto caldo, ma possiamo uscire.", "strong, not a problem"], ["too", "It's [too] hot to go out.", "Fa troppo caldo per uscire.", "a problem: we can't"]]],
    ["So or such?", "", [["so", "The book was [so] interesting.", "Il libro era così interessante.", "so + adjective"], ["such", "It was [such an] interesting book.", "Era un libro così interessante.", "such + a + adjective + noun"]]]
  ] });

/* ============================== LIKE OR AS ============================== */
L({ id: "like-as", group: "adjectives", belt: 3, title: "Like or as?", short: "Like a teacher (similar) · as a teacher (the job) · as I said",
  intro: "[like] and [as] both translate ‘come’, but they are used in different ways. Like compares two things that are [similar]; as says what someone or something [really is], or introduces a clause.",
  form: [
    "[as] + noun = in the role of, with the function of: He works [as a waiter]. I used the box [as a table].",
    "[as] + subject + verb = in the way that: Do [as I say]. [As you know], the exam is on Monday. (In informal speech ‘like’ is also used here.)",
    "[as … as] in comparisons: [as tall as] his father (see Comparative of equality). [the same as]: My phone is [the same as] yours.",
    "[as if / as though] + clause: She looks [as if] she's tired. (For as if with the past tense, see Conditionals and Wishes.)"
  ],
  pattern: { key: {"k": "like / as", "w": "what follows"},
    rows: [
      ["similar to", "{k:like} {w:noun}", "He swims {k:like} {w:a fish}."],
      ["in the role of", "{k:as} {w:noun}", "She works {k:as} {w:a nurse}."],
      ["in the way that", "{k:as} {w:subject + verb}", "Do it {k:as} {w:I showed you}."],
      ["similar in appearance or sound", "{k:look like · sound like} {w:noun}", "It {k:looks like} {w:a castle}."],
      ["for example", "{k:such as · like} {w:noun}", "big cities {k:such as} {w:Rome}"],
      ["identical", "{k:the same as} {w:noun}", "Her bag is {k:the same as} {w:mine}."]] },
  uses: [
    ["Like: similar", "", [["He runs [like] the wind.", "Corre come il vento."], ["What's that noise? It sounds [like] a cat.", "Che cos'è quel rumore? Sembra un gatto."]]],
    ["As: the real role", "", [["She worked [as] a guide in Florence for two years.", "Ha lavorato come guida a Firenze per due anni."], ["[As] your teacher, I must tell you the truth.", "In quanto tuo insegnante, devo dirti la verità."]]],
    ["As + clause", "", [["[As] I told you, the shop is closed on Sundays.", "Come ti ho detto, il negozio è chiuso la domenica."], ["Leave everything [as] it is.", "Lascia tutto com'è."]]],
    ["Examples: such as, like", "", [["I play sports [such as] tennis and volleyball.", "Pratico sport come il tennis e la pallavolo."]]]
  ],
  mistakes: [
    ["He works like a doctor in a big hospital.", "He works as a doctor in a big hospital.", "His real job: [as] a doctor. ‘Like a doctor’ would mean that he is not a doctor but works in a similar way."],
    ["She looks as her sister.", "She looks like her sister.", "Similar appearance: [look like]."],
    ["Like I said, we start at nine.", "As I said, we start at nine.", "Before a clause, careful English uses [as]. Like is common only in informal speech."],
    ["My bike is the same like yours.", "My bike is the same as yours.", "[the same as]."],
    ["It sounds a good idea like.", "It sounds like a good idea.", "[sound like] + noun."]
  ],
  contrasts: [
    ["Like or as?", "The same noun, two different meanings.", [["like", "He speaks [like] a teacher.", "Parla come un insegnante.", "he isn't one, but he sounds like one"], ["as", "He speaks [as] a teacher.", "Parla in quanto insegnante.", "he is a teacher, and speaks in that role"]]]
  ] });
