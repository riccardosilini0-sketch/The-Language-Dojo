/* Adjectives and Adverbs — configuration and the comparison path (A1–B1).
   Lesson format: see english/basics/data/lessons.js (form, table, uses, mistakes, contrasts, task).
   [words] in square brackets are highlighted; ~~text~~ marks a wrong form. Reference variety: British English.
   Order (December 2026 rebuild): superiority, equality, inferiority, each with adjectives → adverbs → nouns and verbs;
   then the superlative in the same order; then the structures that go further. The other points about adjectives
   and adverbs (lessons-2.js) come after the path. Quantifiers have their own section: english/quantifiers. */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "Comparatives and superlatives step by step. First the comparative of superiority (taller than), then equality (as tall as) and inferiority (not as tall as, less expensive than), each one with adjectives, then adverbs, then nouns and verbs. How adverbs are formed comes just before the comparative of adverbs. The superlative follows the same order, and the last two lessons show how to measure a difference and describe a change. Then come other key points about adjectives, a path through the adverbs (adjective or adverb, place and time, frequency and word order, degree, comment and focus) and a review that puts everything together.",
  lessonsLead: "Follow the lessons in order: each one adds a single step to the one before.",
  lessonMap: false,
  groups: [
    ["superiority", "Comparative of superiority: more … than"],
    ["equality", "Comparative of equality: as … as"],
    ["inferiority", "Comparative of inferiority: not as … as, less … than"],
    ["superlative", "The superlative"],
    ["further", "Going further"],
    ["adjectives", "Other points about adjectives"],
    ["adverbs", "Adverbs"]
  ],
  levels: {
    1: "Superiority and equality with adjectives; forming adverbs",
    2: "Superiority and equality with adverbs, nouns and verbs; inferiority with adjectives, nouns and verbs; the superlative of adjectives; -ed and -ing adjectives; adjective or adverb, adverbs of place and time, adverbs of frequency",
    3: "Inferiority and the superlative with adverbs, nouns and verbs; how big a difference is; more and more, the more … the more; too, enough, so and such; like or as; adverbs of degree, comment and focus; the mixed review",
    4: "Key word transformations with too and enough"
  },
  reviewTitle: "Mixed adjectives and adverbs",
  instr: {
    gap: "Complete the sentences with the correct form.",
    mc: "Choose the correct option to complete each sentence.",
    correct: "Each sentence contains a mistake. Write the correct sentence.",
    order: "Put the words in the correct order to make a sentence.",
    translate: "Translate the sentences into English.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

/* ============================== 1. SUPERIORITY ============================== */
L({ id: "more-adj", group: "superiority", belt: 1, title: "Superiority with adjectives", short: "taller than, more expensive than, better than",
  intro: "To say that one person or thing has more of a quality than another, English puts the adjective in the comparative form and introduces the second term with [than]. Short adjectives add [-er]; longer adjectives take [more] in front.",
  pattern: { key: {"w": "adjective", "k": "-er / more", "l": "than"},
    rows: [
      ["one syllable", "{w:adjective}{k:-er} {l:than}", "My brother is {w:tall}{k:er} {l:than} my dad."],
      ["ending in -e", "{w:adjective}{k:-r} {l:than}", "Your room is {w:nice}{k:r} {l:than} mine."],
      ["one vowel + one consonant", "{w:adjective}{k:double consonant + -er} {l:than}", "Today is {w:hot}{k:ter} {l:than} yesterday."],
      ["two syllables in -y", "{w:adjective}{k:y → -ier} {l:than}", "This exercise is {w:eas}{k:ier} {l:than} the last one."],
      ["two or more syllables", "{k:more} {w:adjective} {l:than}", "Trains are {k:more} {w:comfortable} {l:than} buses."],
      ["irregular", "{k:better · worse · further} {l:than}", "Your English is {k:better} {l:than} mine."]] },
  form: [
    "‘Più … di / che’ is always [than], never ~~of~~: Milan is [bigger than] Brescia.",
    "Short means one syllable (tall, cheap) or two syllables ending in -y (easy, funny). Every other adjective takes more: [more modern], [more boring], [more interesting].",
    "Adjectives in -ed take more, even when they are short: [more tired], [more bored], [more crowded]. Fun is special too: [more fun].",
    "A few two-syllable adjectives accept both forms: quiet, simple, clever, narrow, polite (quieter or more quiet). With polite, more polite is more common.",
    "A comparative is already complete: never ~~more better~~ or ~~more taller~~.",
    "After than, everyday English uses an object pronoun: She's taller [than me]. More formally: taller [than I am]."
  ],
  uses: [
    ["Two people or things", "", [["My brother is [taller than] my dad.", "Mio fratello è più alto di mio papà."], ["Trains are [more comfortable than] buses.", "I treni sono più comodi degli autobus."], ["This exercise is [easier than] the last one.", "Questo esercizio è più facile del precedente."]]],
    ["Better, worse, further", "", [["Your English is [better than] mine.", "Il tuo inglese è migliore del mio."], ["The weather is [worse] today [than] yesterday.", "Oggi il tempo è peggio di ieri."], ["The station was [further] than I thought.", "La stazione era più lontana di quanto pensassi."]]],
    ["Than + pronoun", "In everyday English the object pronoun follows than; in formal English, subject + verb.", [["She's two years [older than me].", "Ha due anni più di me."], ["She's two years [older than I am].", "Ha due anni più di me."]], 2]
  ],
  mistakes: [
    ["My sister is more tall than me.", "My sister is taller than me.", "Short adjective: [-er], not more."],
    ["This book is more better.", "This book is better.", "Better is already a comparative: no more."],
    ["Milan is bigger of Brescia.", "Milan is bigger than Brescia.", "‘Più … di’ = [than], not of."],
    ["The weather is badder today.", "The weather is worse today.", "bad → [worse]."],
    ["This film is interestinger.", "This film is more interesting.", "Long adjective: [more] + adjective."],
    ["My bag is biger than yours.", "My bag is bigger than yours.", "One vowel + one consonant: double it: [bigger]."]
  ],
  task: ["Compare yourself with a person in your family in five sentences. Use at least three different comparatives.",
    ["My sister Giulia is older than me: she's seventeen.", "She's taller than me, but I'm faster at running.", "She's more patient than me, especially with our little brother.", "I'm better at maths, but she's better at languages.", "Her room is tidier than mine!"]] });

L({ id: "adv-form", group: "superiority", belt: 1, title: "Forming adverbs: slowly, happily, well", short: "Adjective + -ly, the spelling changes, and the adverbs without -ly",
  intro: "Adverbs of manner say how something happens. Most of them are an adjective + [-ly]: slow → [slowly]. A few change their spelling, and a few have no -ly at all.",
  pattern: { key: {"w": "adjective", "k": "ending of the adverb"},
    rows: [
      ["most adjectives", "{w:adjective}{k:-ly}", "She speaks {w:slow}{k:ly}."],
      ["consonant + y", "{w:adjective}{k:y → -ily}", "The children played {w:happ}{k:ily}."],
      ["ending in -le", "{w:adjective}{k:-le → -ly}", "Hold the baby {w:gent}{k:ly}."],
      ["ending in -ic", "{w:adjective}{k:-ically}", "Prices rose {w:dramat}{k:ically}."],
      ["irregular", "{w:good} → {k:well}", "She sings {k:well}."],
      ["no change", "{k:fast · hard · late · early}", "He works {k:hard}."]] },
  form: [
    "An adverb of manner goes after the verb, or after the verb and its object: She speaks [slowly]. · He closed the door [quietly].",
    "Careful + -ly has two l: care[fully]. The same happens with every adjective in -ful: beauti[fully], hope[fully].",
    "Some words in -ly are adjectives, not adverbs: friendly, lovely, lonely, silly, ugly. They have no adverb, so we say [in a friendly way]: She smiled at me [in a friendly way]."
  ],
  uses: [
    ["How someone does something", "", [["Please drive [carefully].", "Per favore, guida con prudenza."], ["The children were playing [happily] in the garden.", "I bambini giocavano felici in giardino."]]],
    ["Good → well", "", [["She's a [good] singer: she sings [well].", "È una brava cantante: canta bene."]]],
    ["The same form as the adjective", "", [["It's a [fast] train: it goes very [fast].", "È un treno veloce: va molto veloce."], ["He's a [hard] worker: he works [hard].", "È un gran lavoratore: lavora sodo."]]]
  ],
  mistakes: [
    ["He speaks very slow.", "He speaks very slowly.", "Verb + adverb: [slowly]."],
    ["She sings very good.", "She sings very well.", "good → [well]."],
    ["I did the test easyly.", "I did the test easily.", "y → [-ily]: easily."],
    ["He drives fastly.", "He drives fast.", "Fast is already an adverb: [fast]."],
    ["She smiled friendly.", "She smiled in a friendly way.", "Friendly is an adjective: [in a friendly way]."]
  ],
  task: ["Think of five people you know. Write a sentence about how each of them does something, with an adverb of manner.",
    ["My dad drives carefully.", "My sister speaks English fluently.", "My grandma cooks really well.", "My best friend always walks fast.", "My little brother plays the piano terribly!"]] });

L({ id: "more-adv", group: "superiority", belt: 2, title: "Superiority with adverbs", short: "faster, more carefully, better than",
  intro: "Adverbs say how, when or how often we do something. They form the comparative like adjectives: adverbs that have the same form as the adjective take [-er], adverbs in [-ly] take [more], and a few are irregular.",
  pattern: { key: {"w": "adverb", "k": "-er / more", "l": "than"},
    rows: [
      ["same form as the adjective", "{w:adverb}{k:-er} {l:than}", "She runs {w:fast}{k:er} {l:than} me."],
      ["early", "{w:adverb}{k:y → -ier} {l:than}", "We left {w:earl}{k:ier} {l:than} usual."],
      ["-ly adverbs and often", "{k:more} {w:adverb} {l:than}", "He speaks {k:more} {w:slowly} {l:than} his brother."],
      ["irregular", "{k:better · worse · further} {l:than}", "She sings {k:better} {l:than} me."]] },
  form: [
    "The adjective describes a noun (a [careful] driver); the adverb describes a verb (she drives [more carefully]).",
    "The comparative adverb goes after the verb, or after the object if there is one: She speaks English [better than] me.",
    "The adverb of hard is hard: work [harder], never ~~more hardly~~ (hardly means ‘quasi per niente’)."
  ],
  uses: [
    ["How we do things", "", [["Can you speak [more slowly], please?", "Puoi parlare più lentamente, per favore?"], ["She works [harder than] anybody else in the office.", "Lavora più sodo di chiunque altro in ufficio."]]],
    ["Well and badly", "", [["My sister cooks [better than] my mum.", "Mia sorella cucina meglio di mia mamma."], ["I sing [worse than] my brother.", "Canto peggio di mio fratello."]]],
    ["When and how often", "", [["Can we meet [earlier] tomorrow?", "Possiamo vederci prima domani?"], ["I should call my grandparents [more often].", "Dovrei chiamare i nonni più spesso."]]]
  ],
  mistakes: [
    ["She runs more fast than me.", "She runs faster than me.", "Same form as the adjective: [faster]."],
    ["Can you speak more slow?", "Can you speak more slowly?", "Adverb: [more slowly]."],
    ["He plays tennis more well than me.", "He plays tennis better than me.", "well → [better]."],
    ["I arrived more early than you.", "I arrived earlier than you.", "early → [earlier]."],
    ["She drives more careful than her husband.", "She drives more carefully than her husband.", "How she drives: adverb [carefully]."],
    ["He works more hardly than me.", "He works harder than me.", "hard → [harder]; hardly means ‘quasi per niente’."]
  ],
  contrasts: [
    ["Better: adjective or adverb?", "Better is the comparative of both good and well.", [["adjective", "Her English is [better] than mine.", "Il suo inglese è migliore del mio.", "good → better"], ["adverb", "She speaks English [better] than me.", "Parla inglese meglio di me.", "well → better"]]]
  ],
  task: ["Compare how you and a friend do things (study, run, cook, wake up, speak English). Write five sentences with comparative adverbs.",
    ["My friend Luca runs faster than me.", "I study more carefully than him.", "He gets up earlier than me, because he lives far from school.", "I cook better than him – he can't cook at all!", "He goes to the gym more often than I do."]] });

L({ id: "more-nv", group: "superiority", belt: 2, title: "Superiority with nouns and verbs", short: "more time, more books, I sleep more than you",
  intro: "We can also compare quantities (how much of something there is) and actions (how much we do something). Here [more] works on its own, with no adjective: [more] + noun, or verb + [more].",
  pattern: { key: {"k": "more", "w": "noun or verb", "x": "object", "l": "than"},
    rows: [
      ["uncountable noun", "{k:more} {w:noun} {l:than}", "I have {k:more} {w:homework} {l:than} my brother."],
      ["plural noun", "{k:more} {w:noun} {l:than}", "She reads {k:more} {w:books} {l:than} me."],
      ["verb", "{w:verb} {k:more} {l:than}", "He {w:talks} {k:more} {l:than} his friends."],
      ["verb + object", "{w:verb} {x:object} {k:more} {l:than}", "I {w:like} {x:pizza} {k:more} {l:than} pasta."]] },
  form: [
    "With nouns, more is the same for uncountable and plural nouns: [more time], [more friends].",
    "With verbs, more never goes before the verb: ~~I more like it~~ → I like it [more]."
  ],
  uses: [
    ["Nouns", "", [["We have [more homework than] last year.", "Abbiamo più compiti dell'anno scorso."], ["There are [more tourists] in summer.", "D'estate ci sono più turisti."]]],
    ["Verbs", "", [["I [read more] than I did last year.", "Leggo più dell'anno scorso."], ["He [talks more than] his sister.", "Parla più di sua sorella."]]],
    ["Preferences", "", [["I like dogs [more than] cats.", "Mi piacciono più i cani dei gatti."], ["Which one do you like [more], the red one or the blue one?", "Quale ti piace di più, quella rossa o quella blu?"]]]
  ],
  mistakes: [
    ["I more like football than tennis.", "I like football more than tennis.", "[more] goes after the verb and the object."],
    ["He studies more of me.", "He studies more than me.", "‘Più di’ = [more than]."],
    ["She has more money of me.", "She has more money than me.", "[than]."],
    ["She more reads than her brother.", "She reads more than her brother.", "[more] goes after the verb."]
  ],
  contrasts: [
    ["More + adjective or more + noun?", "With a long adjective, more makes the comparative; with a noun, it means a larger quantity.", [["adjective", "This book is [more interesting].", "Questo libro è più interessante.", "quality"], ["noun", "This book has [more pages].", "Questo libro ha più pagine.", "quantity"]]]
  ],
  task: ["Compare your week with the week of a friend or a person in your family. Write five sentences with more + noun and verb + more.",
    ["My brother plays more video games than me.", "I have more homework than him, because I'm at secondary school.", "He sleeps more than me at the weekend.", "I read more books than him.", "He eats more than anyone in the family!"]] });

/* ============================== 2. EQUALITY ============================== */
L({ id: "as-adj", group: "equality", belt: 1, title: "Equality with adjectives", short: "as tall as, as good as",
  intro: "To say that two people or things are equal in some way, put the adjective between [as] and [as]. The adjective stays in its base form: no -er and no more.",
  pattern: { key: {"k": "as … as", "w": "adjective", "x": "subject + verb"},
    rows: [
      ["short adjective", "{k:as} {w:adjective} {k:as}", "Anna is {k:as} {w:tall} {k:as} Marco."],
      ["long adjective", "{k:as} {w:adjective} {k:as}", "This book is {k:as} {w:interesting} {k:as} the film."],
      ["good, bad", "{k:as} {w:good · bad} {k:as}", "The second film is {k:as} {w:good} {k:as} the first."],
      ["+ subject and verb", "{k:as} {w:adjective} {k:as} {x:subject + verb}", "It's {k:as} {w:expensive} {k:as} {x:it looks}."]] },
  form: [
    "The adjective stays in the base form: ~~as taller as~~, ~~as more expensive as~~.",
    "After the second as, everyday English uses an object pronoun: as tall [as me]. More formally: as tall [as I am].",
    "The negative, not as … as, means ‘less’: it is the comparative of inferiority, later in the path."
  ],
  uses: [
    ["Equal qualities", "", [["My sister is [as tall as] me now.", "Adesso mia sorella è alta come me."], ["Is your bag [as heavy as] mine?", "La tua borsa è pesante come la mia?"], ["This book is [as interesting as] the film.", "Questo libro è interessante come il film."]]],
    ["Fixed comparisons", "English has many fixed similes with as … as, like the Italian ‘bianco come la neve’.", [["Her hands were [as cold as ice].", "Aveva le mani fredde come il ghiaccio."], ["This bag is [as light as a feather].", "Questa borsa è leggera come una piuma."]], 2]
  ],
  mistakes: [
    ["She's tall as her mother.", "She's as tall as her mother.", "Two [as]: as tall as."],
    ["He's as tall than his father.", "He's as tall as his father.", "As … [as], not than."],
    ["This test is as easier as the last one.", "This test is as easy as the last one.", "Base adjective between the two as: [as easy as]."]
  ],
  task: ["Think of a person who is like you in some ways. Write five sentences with as + adjective + as.",
    ["My best friend Sara is as tall as me.", "She's as old as me: we were born in the same month.", "Her hair is as long as mine.", "She's as good at maths as I am.", "Her dog is as lazy as my cat!"]] });

L({ id: "as-adv", group: "equality", belt: 2, title: "Equality with adverbs", short: "as fast as, as well as, as soon as possible",
  intro: "Adverbs follow the same pattern as adjectives: [as] + adverb + [as]. The adverb keeps its usual form: fast, well, carefully.",
  pattern: { key: {"k": "as … as", "w": "adverb", "x": "possible / you can"},
    rows: [
      ["same form as the adjective", "{k:as} {w:adverb} {k:as}", "She runs {k:as} {w:fast} {k:as} her brother."],
      ["-ly adverb", "{k:as} {w:adverb} {k:as}", "He drives {k:as} {w:carefully} {k:as} his dad."],
      ["well", "{k:as} {w:well} {k:as}", "She speaks French {k:as} {w:well} {k:as} her teacher."],
      ["fixed phrases", "{k:as} {w:adverb} {k:as} {x:possible · you can}", "Come {k:as} {w:soon} {k:as} {x:possible}."]] },
  form: [
    "How someone does something takes well, not good: She speaks French [as well as] her teacher.",
    "Very common: [as soon as possible], [as quickly as you can], [as often as possible]."
  ],
  uses: [
    ["How we do things", "", [["She runs [as fast as] her brother.", "Corre veloce come suo fratello."], ["He swims [as well as] a professional.", "Nuota bene come un professionista."]]],
    ["As … as possible, as … as you can", "", [["Come [as soon as] you can.", "Vieni appena puoi."], ["Please answer [as quickly as possible].", "Per favore, rispondi il più rapidamente possibile."]]]
  ],
  mistakes: [
    ["She speaks French as good as her teacher.", "She speaks French as well as her teacher.", "How she speaks: adverb [well]."],
    ["Come as soon than you can.", "Come as soon as you can.", "As soon [as]."],
    ["She works as careful as her colleague.", "She works as carefully as her colleague.", "Adverb: [carefully]."]
  ],
  contrasts: [
    ["As good as or as well as?", "Good describes a noun; well describes a verb.", [["adjective", "Her French is [as good as] yours.", "Il suo francese è buono come il tuo.", "her French = noun"], ["adverb", "She speaks French [as well as] you.", "Parla francese bene come te.", "speaks = verb"]]]
  ],
  task: ["Think of things you do as well as someone you know. Write five sentences with as + adverb + as.",
    ["I can swim as fast as my brother.", "My friend Elena speaks English as well as our teacher.", "I get up as early as my dad.", "I try to visit my grandparents as often as possible.", "My cousin plays the guitar as well as a professional."]] });

L({ id: "as-nv", group: "equality", belt: 2, title: "Equality with nouns and verbs", short: "as much time as, as many friends as, I sleep as much as you",
  intro: "With nouns, the word between the two as depends on the noun: [as much] with uncountable nouns, [as many] with plural nouns. With a verb, use verb + [as much as].",
  pattern: { key: {"k": "as much / as many … as", "w": "noun or verb"},
    rows: [
      ["uncountable noun", "{k:as much} {w:noun} {k:as}", "I drink {k:as much} {w:water} {k:as} you."],
      ["plural noun", "{k:as many} {w:noun} {k:as}", "She has {k:as many} {w:books} {k:as} me."],
      ["verb", "{w:verb} {k:as much as}", "He {w:eats} {k:as much as} his brother."]] },
  form: [
    "Much or many is the same choice as in How much? and How many?: [as much money], [as many coins].",
    "With a verb, as much as goes after the verb and its object: I love pizza [as much as] you do."
  ],
  uses: [
    ["Equal quantities", "", [["I've got [as many] video games [as] my cousin.", "Ho tanti videogiochi quanti mio cugino."], ["He drinks [as much] coffee [as] his dad.", "Beve tanto caffè quanto suo papà."]]],
    ["Equal actions", "", [["She studies [as much as] her friends.", "Studia quanto le sue amiche."], ["My dad cooks [as much as] my mum.", "Mio papà cucina quanto mia mamma."]]]
  ],
  mistakes: [
    ["I've got as much friends as you.", "I've got as many friends as you.", "Plural noun: [as many]."],
    ["He drinks as many coffee as me.", "He drinks as much coffee as me.", "Uncountable noun: [as much]."],
    ["She studies as much than me.", "She studies as much as me.", "As much [as]."]
  ],
  contrasts: [
    ["As much or as many?", "The noun decides, as with much and many.", [["uncountable", "[as much] money [as]", "tanti soldi quanti", "no plural"], ["plural", "[as many] coins [as]", "tante monete quante", "plural noun"]]]
  ],
  task: ["Compare yourself with a friend: what do you have, and what do you do, as much as each other? Write five sentences with as much and as many.",
    ["I have as many cousins as my friend Marco.", "He has as much homework as me.", "I read as many books as he does.", "We sleep as much as each other.", "He plays video games as much as I do."]] });

L({ id: "same-like", group: "equality", belt: 2, title: "The same as, similar to, different from, like", short: "Identical, similar or different",
  intro: "To say that two things are identical, similar or different, English uses fixed expressions, each with its own preposition. They are followed by a noun or a pronoun.",
  pattern: { key: {"k": "fixed expression", "l": "preposition", "w": "noun or pronoun"},
    rows: [
      ["identical", "{k:the same} {l:as} {w:noun}", "My phone is {k:the same} {l:as} {w:yours}."],
      ["identical, with a noun", "{k:the same} {w:noun} {l:as}", "He's {k:the same} {w:age} {l:as} me."],
      ["similar", "{k:similar} {l:to} {w:noun}", "Your idea is {k:similar} {l:to} {w:mine}."],
      ["different", "{k:different} {l:from} {w:noun}", "English is {k:different} {l:from} {w:Italian}."],
      ["‘come’", "{l:like} {w:noun}", "She swims {l:like} {w:a fish}."],
      ["similar in appearance", "{k:look} {l:like} {w:noun}", "You {k:look} {l:like} {w:your dad}."]] },
  form: [
    "The same always takes [the]: ~~same as~~ → [the same as].",
    "Like + noun means ‘come’: She sings [like] a professional. As + noun gives a role or a job: She works [as] a singer. The last part of the section has a lesson on like and as.",
    "Different from is the safest choice; British English also uses different to. Never ~~different of~~."
  ],
  uses: [
    ["Identical", "", [["We're in [the same class as] Luca.", "Siamo nella stessa classe di Luca."], ["My bag is [the same as] yours.", "La mia borsa è uguale alla tua."]]],
    ["Similar and different", "", [["Your accent is [similar to] mine.", "Il tuo accento è simile al mio."], ["The film is very [different from] the book.", "Il film è molto diverso dal libro."]]],
    ["Like", "", [["She swims [like] a fish.", "Nuota come un pesce."], ["You [look like] your mother.", "Assomigli a tua madre."]]]
  ],
  mistakes: [
    ["My phone is the same of yours.", "My phone is the same as yours.", "[the same as]."],
    ["Your jacket is similar of mine.", "Your jacket is similar to mine.", "[similar to]."],
    ["English is different of Italian.", "English is different from Italian.", "[different from]."],
    ["She sings as a professional.", "She sings like a professional.", "Comparing with a noun: [like]. (As a professional means that she is one.)"]
  ],
  contrasts: [
    ["As … as or the same … as?", "[as … as] goes with an adjective or an adverb; [the same … as] goes with a noun or alone.", [["adjective", "He's [as old as] me.", "È grande come me.", "as + adjective + as"], ["noun", "He's [the same age as] me.", "Ha la mia stessa età.", "the same + noun + as"]]]
  ],
  task: ["Compare two people, places or things you know well. Write five sentences with the same as, similar to, different from and like.",
    ["My brother and I go to the same school.", "My bike is the same as my cousin's.", "My town is very different from Milan.", "My taste in music is similar to my mum's.", "My little sister eats like a bird."]] });

/* ============================== 3. INFERIORITY ============================== */
L({ id: "less-adj", group: "inferiority", belt: 2, title: "Inferiority with adjectives", short: "not as tall as, less expensive than, smaller than",
  intro: "To say that the first term has less of a quality, English has three options. The most common is [not as + adjective + as]; with long adjectives you can also use [less + adjective + than]; very often the most natural choice is the opposite comparative ([smaller] instead of ‘less big’).",
  pattern: { key: {"k": "not as / less / -er", "w": "adjective", "l": "as / than"},
    rows: [
      ["every adjective", "{k:not as} {w:adjective} {l:as}", "The bus {k:isn't as} {w:fast} {l:as} the train."],
      ["long adjective", "{k:less} {w:adjective} {l:than}", "This hotel is {k:less} {w:expensive} {l:than} that one."],
      ["short adjective", "{w:opposite adjective}{k:-er} {l:than}", "My room is {w:small}{k:er} {l:than} yours."]] },
  form: [
    "With short adjectives, avoid less: not ~~less big~~ or ~~less tall~~, but [not as big as] or [smaller].",
    "Less + the base form, never a comparative: ~~less cheaper~~ → [less expensive] or [cheaper].",
    "‘Meno … di’ is [than] after less, [as] after not as: [less expensive than], [not as fast as].",
    "Not so … as also exists, but not as … as is far more common."
  ],
  uses: [
    ["Not as … as", "", [["The film isn't [as good as] the book.", "Il film non è bello come il libro."], ["Today isn't [as cold as] yesterday.", "Oggi non fa freddo come ieri."]]],
    ["Less … than", "", [["Walking is [less dangerous than] cycling in town.", "In città camminare è meno pericoloso che andare in bici."], ["This chair is [less comfortable than] that one.", "Questa sedia è meno comoda di quella."]]],
    ["The opposite comparative", "", [["My room is [smaller than] yours.", "La mia camera è più piccola della tua."], ["The bus is [slower than] the train.", "L'autobus è più lento del treno."]]]
  ],
  mistakes: [
    ["This phone is less cheaper than that one.", "This phone is less expensive than that one.", "[less] + the base adjective, never a comparative."],
    ["Today is less cold of yesterday.", "Today isn't as cold as yesterday.", "Short adjective: [not as cold as]."],
    ["The bus isn't as fast than the train.", "The bus isn't as fast as the train.", "Not as … [as]."],
    ["My brother is less tall than me.", "My brother isn't as tall as me.", "Short adjective: [not as tall as], or [shorter than]."]
  ],
  contrasts: [
    ["Not as … as or less … than?", "Both mean ‘meno … di’, but not as … as is more natural and works with every adjective.", [["everyday", "Rome isn't [as big as] London.", "Roma è meno grande di Londra.", "any adjective"], ["more formal", "Rome is [less expensive than] London.", "Roma è meno cara di Londra.", "long adjectives"]]]
  ],
  task: ["Compare yourself now with yourself five years ago. Write five sentences with not as … as, less … than and an opposite comparative.",
    ["I'm not as shy as I was five years ago.", "My room isn't as untidy as it was!", "School is less stressful than it was in the first year.", "I'm less impatient than before.", "My hair is shorter than it was."]] });

L({ id: "less-adv", group: "inferiority", belt: 3, title: "Inferiority with adverbs", short: "not as fast as, less often than, more slowly",
  intro: "Adverbs have the same three options: [not as + adverb + as] with every adverb, [less + adverb + than] with -ly adverbs and often, or the opposite adverb ([more slowly] instead of ‘less fast’).",
  pattern: { key: {"k": "not as / less / more", "w": "adverb", "x": "verb", "l": "as / than"},
    rows: [
      ["every adverb", "{k:not} {x:verb} {k:as} {w:adverb} {l:as}", "I {k:don't} {x:swim} {k:as} {w:well} {l:as} you."],
      ["-ly adverbs, often", "{x:verb} {k:less} {w:adverb} {l:than}", "We {x:meet} {k:less} {w:often} {l:than} before."],
      ["short adverbs", "{x:verb} {k:more} {w:opposite adverb} {l:than}", "He {x:runs} {k:more} {w:slowly} {l:than} me."]] },
  form: [
    "With not as … as the verb is negative: I [don't] swim [as well as] you. · She [can't] run [as fast as] me.",
    "Avoid less with short adverbs and with well: not ~~less fast~~ or ~~less well~~, but [not as fast as], [more slowly], [worse].",
    "Fewer never goes with an adverb: ~~fewer often~~ → [less often]."
  ],
  uses: [
    ["Not as … as", "", [["I can't swim [as well as] you.", "Non so nuotare bene come te."], ["He doesn't drive [as carefully as] his wife.", "Non guida con la stessa prudenza di sua moglie."]]],
    ["Less + adverb", "", [["We see each other [less often] now.", "Adesso ci vediamo meno spesso."], ["He answered [less politely] than usual.", "Ha risposto in modo meno gentile del solito."]]],
    ["The opposite adverb", "", [["My grandad walks [more slowly] now.", "Adesso mio nonno cammina più lentamente."], ["I sing [worse than] my sister.", "Canto peggio di mia sorella."]]]
  ],
  mistakes: [
    ["I don't swim as good as you.", "I don't swim as well as you.", "Adverb: [as well as]."],
    ["We meet fewer often now.", "We meet less often now.", "Adverb: [less often]; fewer goes with plural nouns."],
    ["She doesn't run as fast than me.", "She doesn't run as fast as me.", "Not as fast [as]."],
    ["He speaks less clear than his teacher.", "He speaks less clearly than his teacher.", "Adverb: [less clearly]."]
  ],
  task: ["Think of things you do less well, less often or less quickly than someone you know. Write five sentences.",
    ["I don't swim as well as my brother.", "I don't get up as early as my dad.", "I go to the cinema less often than my friends.", "I type more slowly than my sister.", "I cook worse than my mum – much worse!"]] });

L({ id: "less-nv", group: "inferiority", belt: 2, title: "Inferiority with nouns and verbs", short: "less time, fewer books, I sleep less than you",
  intro: "With nouns, the word depends on the noun: [less] with uncountable nouns, [fewer] with plural nouns. With verbs, use verb + [less than], or a negative verb + [as much as].",
  pattern: { key: {"k": "less / fewer / not … as much", "w": "noun or verb", "l": "than / as"},
    rows: [
      ["uncountable noun", "{k:less} {w:noun} {l:than}", "I have {k:less} {w:free time} {l:than} you."],
      ["plural noun", "{k:fewer} {w:noun} {l:than}", "We have {k:fewer} {w:tests} {l:than} last year."],
      ["noun, negative verb", "{k:not} … {k:as much · as many} {w:noun} {l:as}", "I {k:don't} have {k:as many} {w:books} {l:as} you."],
      ["verb", "{w:verb} {k:less} {l:than}", "He {w:works} {k:less} {l:than} his brother."],
      ["negative verb", "{k:not} {w:verb} {k:as much} {l:as}", "He {k:doesn't} {w:work} {k:as much} {l:as} his brother."]] },
  form: [
    "In everyday speech many people say less with plural nouns (less people), but [fewer] is the correct form in writing and in exams.",
    "Less goes after the verb: ~~I less study~~ → I study [less]."
  ],
  uses: [
    ["Less and fewer", "", [["I've got [less homework] today.", "Oggi ho meno compiti."], ["There are [fewer cars] in the centre now.", "Adesso in centro ci sono meno macchine."]]],
    ["Verbs", "", [["I spend [less than] my sister on clothes.", "Spendo meno di mia sorella in vestiti."], ["He doesn't go out [as much as] before.", "Non esce quanto prima."]]]
  ],
  mistakes: [
    ["There were less people than last year.", "There were fewer people than last year.", "Plural noun: [fewer]."],
    ["I have fewer time than you.", "I have less time than you.", "Uncountable noun: [less]."],
    ["I less study than my brother.", "I study less than my brother.", "[less] goes after the verb."],
    ["I don't earn as much than you.", "I don't earn as much as you.", "Not … as much [as]."]
  ],
  contrasts: [
    ["Less or fewer?", "[less] + uncountable noun; [fewer] + plural countable noun.", [["uncountable", "[less] money, [less] time", "meno soldi, meno tempo", "no plural"], ["plural", "[fewer] coins, [fewer] hours", "meno monete, meno ore", "plural noun"]]]
  ],
  task: ["Compare your life now with your life five years ago. Write five sentences with less, fewer and not … as much / as many.",
    ["I have less free time now, because I have more homework.", "I play fewer video games than before.", "I watch less TV than I used to.", "I don't sleep as much as I did.", "I don't have as many toys as before – I gave them to my cousin!"]] });

/* ============================== 4. SUPERLATIVE ============================== */
L({ id: "most-adj", group: "superlative", belt: 2, title: "The superlative with adjectives", short: "the tallest, the most expensive, the least, one of the best",
  intro: "The superlative compares one person or thing with all the others in a group. It follows the rules of the comparative: short adjectives take [the … -est], long adjectives take [the most]. For the lowest degree, use [the least].",
  pattern: { key: {"k": "the -est / the most / the least", "w": "adjective", "l": "in / of"},
    rows: [
      ["one syllable", "{k:the} {w:adjective}{k:-est} {l:in · of}", "Everest is {k:the} {w:high}{k:est} mountain {l:in} the world."],
      ["ending in -e", "{k:the} {w:adjective}{k:-st}", "It's {k:the} {w:nice}{k:st} café {l:in} town."],
      ["one vowel + one consonant", "{k:the} {w:adjective}{k:double consonant + -est}", "It's {k:the} {w:big}{k:gest} city {l:in} Italy."],
      ["two syllables in -y", "{k:the} {w:adjective}{k:y → -iest}", "She's {k:the} {w:happ}{k:iest} person {l:in} our family."],
      ["two or more syllables", "{k:the most} {w:adjective}", "It's {k:the most} {w:expensive} phone {l:in} the shop."],
      ["irregular", "{k:the best · the worst · the furthest}", "Monday is {k:the worst} day {l:of} the week."],
      ["the lowest degree", "{k:the least} {w:adjective}", "It's {k:the least} {w:expensive} hotel {l:in} the area."]] },
  form: [
    "Superlatives normally take [the]: ~~He's tallest boy~~ → He's [the tallest] boy. After a possessive there is no the: [my best] friend, [its longest] river.",
    "The same exceptions as the comparative: [the most tired], [the most crowded], [the most fun]; quiet, simple, clever and narrow accept both forms (the quietest or the most quiet).",
    "The lowest degree: [the least] + adjective: [the least expensive] hotel, [the least difficult] subject. As with less, it goes mainly with long adjectives.",
    "After the superlative: [in] + a place or a group (in the world, in my class); [of] + a period or a number (of the year, of all, of the three).",
    "[one of the] + superlative + plural noun: one of [the best players].",
    "With ever and the present perfect: [the best] film [I've ever seen]."
  ],
  uses: [
    ["One in a group", "", [["Everest is [the highest] mountain [in] the world.", "L'Everest è la montagna più alta del mondo."], ["Marta is [the most organised] student [in] our class.", "Marta è la studentessa più organizzata della classe."]]],
    ["The best and the worst", "", [["This is [the best] pizza in town!", "È la pizza più buona della città!"], ["Monday is [the worst] day [of] the week.", "Il lunedì è il giorno peggiore della settimana."]]],
    ["The least", "", [["This is [the least expensive] hotel in the area.", "È l'albergo meno caro della zona."], ["Physics is [the least difficult] subject for me.", "Per me la fisica è la materia meno difficile."]]],
    ["One of the …", "", [["Rome is [one of the oldest cities] in Europe.", "Roma è una delle città più antiche d'Europa."]], 3],
    ["With ever", "", [["It's [the funniest] film [I've ever seen].", "È il film più divertente che abbia mai visto."]], 3]
  ],
  mistakes: [
    ["It's the most big city in Italy.", "It's the biggest city in Italy.", "One syllable: [the biggest]."],
    ["She's the best student of the class.", "She's the best student in the class.", "A place or a group: [in]."],
    ["This is the more expensive phone in the shop.", "This is the most expensive phone in the shop.", "Superlative: [the most]."],
    ["He's tallest boy in my class.", "He's the tallest boy in my class.", "Superlatives take [the]."],
    ["It's the baddest day of my life!", "It's the worst day of my life!", "bad → [the worst]."],
    ["She's one of the best player in the team.", "She's one of the best players in the team.", "[one of the] + plural noun."],
    ["It's the less expensive hotel in town.", "It's the least expensive hotel in town.", "Superlative of less: [the least]."]
  ],
  contrasts: [
    ["Comparative or superlative?", "Two things → comparative; one in a group of three or more → superlative.", [["two", "Anna is [taller than] Luca.", "Anna è più alta di Luca.", "than"], ["a group", "Anna is [the tallest in] the class.", "Anna è la più alta della classe.", "the … in / of"]]]
  ],
  task: ["Write five sentences about your town, your school or your country with superlatives.",
    ["The oldest building in my town is the castle.", "The most popular place for teenagers is the main square.", "The best ice cream is at the café near the station.", "July is the hottest month of the year.", "Our gym is the least modern room in the school."]] });

L({ id: "most-adv", group: "superlative", belt: 3, title: "The superlative with adverbs", short: "the fastest, the most carefully, the best",
  intro: "Adverbs have superlatives too, to compare one person's action with everybody else's. The rules are the ones you already know: [the -est] for adverbs like fast and hard, [the most] for -ly adverbs, and the irregular forms [the best], [the worst], [the furthest].",
  pattern: { key: {"k": "the -est / the most", "w": "adverb", "x": "verb"},
    rows: [
      ["same form as the adjective", "{x:verb} {k:the} {w:adverb}{k:-est}", "Who {x:runs} {k:the} {w:fast}{k:est}?"],
      ["-ly adverb", "{x:verb} {k:the most} {w:adverb}", "She {x:drives} {k:the most} {w:carefully}."],
      ["irregular", "{x:verb} {k:the best · the worst · the furthest}", "Who {x:sings} {k:the best}?"]] },
  form: [
    "The superlative adverb goes after the verb, or after the object: Who runs [the fastest]? · Who speaks English [the best]?",
    "After a verb, informal English often leaves out the: Who runs [fastest]?",
    "[of all] often follows: She sang [the best of all]."
  ],
  uses: [
    ["Who does it best?", "", [["Who runs [the fastest] in your class?", "Chi corre più veloce nella tua classe?"], ["Of all my friends, Marta speaks English [the best].", "Fra tutti i miei amici, Marta è quella che parla meglio l'inglese."]]],
    ["When and how", "", [["Who got up [the earliest] this morning?", "Chi si è alzato prima stamattina?"], ["She drives [the most carefully] of all my friends.", "Fra tutti i miei amici è lei quella che guida con più prudenza."]]]
  ],
  mistakes: [
    ["Who runs the most fast in your family?", "Who runs the fastest in your family?", "Short adverb: [the fastest]."],
    ["She speaks English the most well.", "She speaks English the best.", "well → [the best]."],
    ["He drives the most careful of my friends.", "He drives the most carefully of my friends.", "Adverb: [the most carefully]."]
  ],
  task: ["Think of your family or your class. Who does things the fastest, the best, the most carefully? Write five sentences.",
    ["My dad gets up the earliest in my family.", "My sister runs the fastest.", "My mum drives the most carefully.", "My grandma cooks the best – her lasagne is amazing!", "I sing the worst!"]] });

L({ id: "most-nv", group: "superlative", belt: 3, title: "The superlative with nouns and verbs", short: "the most money, the fewest mistakes, I like it the most",
  intro: "To say who has the largest or the smallest amount of something, or who does something the most, use [the most], [the least] and [the fewest] directly, with a noun or after a verb.",
  pattern: { key: {"k": "the most / the least / the fewest", "w": "noun or verb"},
    rows: [
      ["uncountable noun", "{k:the most · the least} {w:noun}", "Who has {k:the most} {w:money}?"],
      ["plural noun", "{k:the most · the fewest} {w:noun}", "Marco made {k:the fewest} {w:mistakes}."],
      ["verb", "{w:verb} {k:the most · the least}", "Who {w:sleeps} {k:the most}?"]] },
  form: [
    "As with less and fewer: [the least] + uncountable noun, [the fewest] + plural noun.",
    "With a verb, the most goes after the verb and its object: I like this song [the most]. With like, [best] is also very common: Which season do you like [best]?"
  ],
  uses: [
    ["Nouns", "", [["Which team scored [the most goals]?", "Quale squadra ha segnato più gol?"], ["Marco made [the fewest mistakes] in the test.", "Marco ha fatto meno errori di tutti nella verifica."]]],
    ["Verbs", "", [["Who sleeps [the most] in your family?", "Chi dorme di più nella tua famiglia?"], ["Which season do you like [the most]?", "Quale stagione ti piace di più?"]]]
  ],
  mistakes: [
    ["Who has the more money in your family?", "Who has the most money in your family?", "Superlative: [the most]."],
    ["She made the less mistakes.", "She made the fewest mistakes.", "Plural noun: [the fewest]."],
    ["I like the most this song.", "I like this song the most.", "Verb + object + [the most]."]
  ],
  task: ["Think of your family or your class. Who has the most, the least or the fewest of something? Who does something the most? Write five sentences.",
    ["My brother has the most video games in the family.", "My dad drinks the most coffee.", "I have the fewest cousins in my class.", "My sister sleeps the most.", "My mum watches TV the least."]] });

/* ============================== 5. GOING FURTHER ============================== */
L({ id: "how-much", group: "further", belt: 3, title: "How big is the difference?", short: "much bigger, a bit cheaper, even better, twice as big, by far the best",
  intro: "The basic structures say that there is a difference; these words say how big it is. They go in front of a comparative, of as … as or of a superlative.",
  pattern: { key: {"k": "how big the difference is", "w": "comparative, as … as, superlative"},
    rows: [
      ["a big difference", "{k:much · far · a lot} {w:comparative}", "It's {k:much} {w:colder} today."],
      ["a small difference", "{k:a bit · a little · slightly} {w:comparative}", "It's {k:a bit} {w:warmer} today."],
      ["even more", "{k:even} {w:comparative}", "The second test was {k:even} {w:harder}."],
      ["equal, almost equal", "{k:just · nearly · almost} {w:as … as}", "He's {k:nearly} {w:as tall as} his dad."],
      ["far from equal", "{k:not nearly · nowhere near} {w:as … as}", "The film is {k:nowhere near} {w:as good as} the book."],
      ["multiplied", "{k:twice · three times} {w:as … as}", "Their house is {k:twice} {w:as big as} ours."],
      ["clearly the first", "{k:by far} {w:superlative}", "She's {k:by far} {w:the best} player."],
      ["a position", "{k:the second · the third …} {w:superlative}", "Turin is {k:the fourth} {w:biggest} city in Italy."]] },
  form: [
    "Never very + comparative: ~~very bigger~~ → [much bigger].",
    "With more + noun: [much more] + uncountable noun, [many more] + plural noun: much more money, many more people.",
    "Multiplied: twice [as big as], not ~~twice bigger than~~."
  ],
  uses: [
    ["A big or a small difference", "", [["Your flat is [much bigger] than mine.", "Il tuo appartamento è molto più grande del mio."], ["Can you speak [a bit more slowly]?", "Puoi parlare un po' più lentamente?"]]],
    ["Even", "", [["The book was good, but the film was [even better].", "Il libro era bello, ma il film era ancora meglio."]]],
    ["Equal, almost equal, far from equal", "", [["You're [just as clever as] your sister.", "Sei intelligente esattamente quanto tua sorella."], ["The film isn't [nearly as good as] the book.", "Il film non è neanche lontanamente bello come il libro."]]],
    ["Twice as, by far, the second", "", [["Their house is [twice as big as] ours.", "La loro casa è grande il doppio della nostra."], ["It's [by far the best] pizza in town.", "È di gran lunga la pizza migliore della città."], ["Milan is [the second biggest] city in Italy.", "Milano è la seconda città più grande d'Italia."]]]
  ],
  mistakes: [
    ["It's very more expensive.", "It's much more expensive.", "Before a comparative: [much], not very."],
    ["This test is a lot of easier.", "This test is a lot easier.", "[a lot] + comparative, without of."],
    ["Their garden is twice bigger than ours.", "Their garden is twice as big as ours.", "Multiplied: [twice as big as]."],
    ["She's by far the better student in the class.", "She's by far the best student in the class.", "[by far] + superlative."]
  ],
  contrasts: [
    ["Very or much?", "Very goes with a normal adjective; [much] goes with a comparative.", [["very", "It's [very] cold.", "Fa molto freddo.", "adjective"], ["much", "It's [much] colder than yesterday.", "Fa molto più freddo di ieri.", "comparative"]]]
  ],
  task: ["Compare two places you know well (two towns, two schools, two shops) in five sentences. Say how big each difference is.",
    ["Milan is much bigger than Brescia.", "It's far more expensive, and the rents are even higher in the centre.", "The public transport in Milan is a bit better.", "Brescia isn't nearly as busy as Milan.", "Milan is the second biggest city in Italy."]] });

L({ id: "change", group: "further", belt: 3, title: "More and more, the more … the better", short: "colder and colder, the more you read, the more you learn",
  intro: "Two structures describe change. A comparative repeated with [and] says that something keeps changing; [the + comparative …, the + comparative …] says that two things change together.",
  pattern: { key: {"k": "repetition or link", "w": "comparative"},
    rows: [
      ["short adjective", "{w:comparative} {k:and} {w:comparative}", "It's getting {w:colder} {k:and} {w:colder}."],
      ["long adjective", "{k:more and more} {w:adjective}", "Phones are {k:more and more} {w:expensive}."],
      ["noun or verb", "{k:more and more · less and less · fewer and fewer}", "{k:More and more} people work from home."],
      ["two changes together", "{k:the} {w:comparative} …, {k:the} {w:comparative} …", "{k:The} {w:more} you practise, {k:the} {w:better} you get."],
      ["the short form", "{k:the} {w:comparative}, {k:the} {w:better}", "{k:The} {w:sooner}, {k:the} {w:better}."]] },
  form: [
    "With a long adjective, repeat only more: ~~more expensive and more expensive~~ → [more and more expensive].",
    "Both halves need the: ~~More you study, more you learn~~ → [The more] you study, [the more] you learn.",
    "The verbs get and become are very common with these structures: It's [getting] darker and darker."
  ],
  uses: [
    ["Something keeps changing", "", [["The days are getting [longer and longer].", "Le giornate si allungano sempre di più."], ["English is [more and more] important.", "L'inglese è sempre più importante."], ["I see him [less and less].", "Lo vedo sempre meno."]]],
    ["Two things change together", "", [["[The more] I sleep, [the more tired] I feel!", "Più dormo, più mi sento stanco!"], ["[The sooner] we leave, [the better].", "Prima partiamo, meglio è."]]]
  ],
  mistakes: [
    ["It's getting more and more cold.", "It's getting colder and colder.", "Short adjective: [colder and colder]."],
    ["More you study, more you learn.", "The more you study, the more you learn.", "[The more …, the more …]."],
    ["The sooner, the best.", "The sooner, the better.", "Two comparatives: [the better]."]
  ],
  task: ["Write five sentences about changes in your town, your school or your life. Use comparative and comparative, more and more and the more …, the more ….",
    ["My town is getting busier and busier.", "Houses are more and more expensive.", "Fewer and fewer people use cash.", "The more I read in English, the more I understand.", "The older I get, the more I like my little brother!"]] });
