/* Comparatives and Superlatives — configuration and lessons (A1–B1).
   Lesson format: see english/basics/data/lessons.js (form, table, uses, mistakes, contrasts, task).
   [words] in square brackets are highlighted; ~~text~~ marks a wrong form. Reference variety: British English.
   Order of the lessons: equality, superiority, inferiority, adverbs, verbs and nouns, superlative, then the fine points.
   Quantifiers (much, many, a few, too, enough, all, none) have their own section: english/quantifiers. */
window.GL = { lessons: [], batteries: [] };
GL.config = {
  intro: "How to compare people, things and actions in English, one structure at a time: equality (as … as), superiority (bigger, more expensive than), inferiority (less … than, not as … as), comparing adverbs, comparing with verbs and nouns, and the superlative. Each lesson starts with a summary table, then shows the uses with examples and Italian translations, the typical mistakes of Italian speakers, and practice of increasing difficulty.",
  lessonsLead: "Each lesson covers one type of comparison: a summary table, the rules step by step, the main uses with examples, common mistakes, comparisons and a short writing task.",
  groups: [["comparatives", "Comparatives"], ["superlatives", "Superlatives"], ["further", "Going further"]],
  levels: { 1: "Equality (as … as) and superiority (-er / more … than)", 2: "Inferiority (less, not as … as, fewer), adverbs, verbs and nouns, superlatives", 3: "Much / far + comparative, the more … the more, more and more, by far" },
  reviewTitle: "Mixed comparatives and superlatives",
  instr: {
    gap: "Complete the sentences with the correct form.",
    mc: "Choose the correct option to complete each sentence.",
    correct: "Each sentence contains a mistake. Write the correct sentence.",
    text: "Read the whole text first, then complete the gaps.",
    dialogue: "Read the whole dialogue first, then complete the gaps."
  }
};
const L = x => GL.lessons.push(x);

/* ============================== COMPARATIVES ============================== */
L({ id: "equality", group: "comparatives", belt: 1, title: "Comparative of equality", short: "As … as, the same as, similar to",
  intro: "We use the comparative of equality to say that two people or things are the same in some way. The basic structure is [as + adjective + as]; with adverbs, nouns and verbs the pattern changes a little.",
  form: [
    "Adjective: [as] + adjective + [as]: Anna is [as tall as] Marco.",
    "Adverb: [as] + adverb + [as]: She runs [as fast as] her brother.",
    "Uncountable noun: [as much] + noun + [as]: I've got [as much time as] you.",
    "Plural noun: [as many] + noun + [as]: She's got [as many friends as] me.",
    "Verb: verb + [as much as]: I study [as much as] my sister.",
    "Identical: [the same as], [the same] + noun + [as]: My phone is [the same as] yours. · He's [the same age as] me.",
    "Similar: [similar to] (simile a); [like] + noun or pronoun (come): Your bag is [similar to] mine. · She sings [like] a professional.",
    "After as, everyday English uses an object pronoun; formal English uses subject + verb: as tall as [me] · as tall as [I am]."
  ],
  table: [["With", "Structure", "Example"],
    ["adjective", "as + adjective + as", "Tom is as tall as his dad."],
    ["adverb", "as + adverb + as", "I run as fast as you."],
    ["uncountable noun", "as much + noun + as", "I drink as much water as you."],
    ["plural noun", "as many + noun + as", "She has as many books as me."],
    ["verb", "verb + as much as", "He eats as much as his brother."],
    ["identical", "the same (+ noun) as", "My shoes are the same as yours."],
    ["similar", "similar to · like", "Your idea is similar to mine."]],
  uses: [
    ["Equal qualities", "", [["My sister is [as tall as] me now.", "Mia sorella adesso è alta come me."], ["The second film is [as good as] the first.", "Il secondo film è bello come il primo."]]],
    ["Equal actions", "", [["I can swim [as fast as] my brother.", "So nuotare veloce come mio fratello."], ["She studies [as much as] her friends.", "Studia quanto le sue amiche."]]],
    ["Equal quantities", "", [["I've got [as many] video games [as] my cousin.", "Ho tanti videogiochi quanti mio cugino."], ["He drinks [as much] coffee [as] his dad.", "Beve tanto caffè quanto suo papà."]], 2],
    ["The same, similar, like", "", [["We're in [the same class as] Luca.", "Siamo nella stessa classe di Luca."], ["Your accent is [similar to] mine.", "Il tuo accento è simile al mio."], ["She swims [like] a fish.", "Nuota come un pesce."]]],
    ["Fixed expressions", "", [["Come [as soon as] you can.", "Vieni appena puoi."], ["Run [as fast as] you can!", "Corri più veloce che puoi!"]], 2]
  ],
  mistakes: [
    ["She's tall as her mother.", "She's as tall as her mother.", "Two [as]: as tall as."],
    ["He's as tall than me.", "He's as tall as me.", "As … [as], not than."],
    ["My phone is the same of yours.", "My phone is the same as yours.", "[the same as]."],
    ["Your jacket is similar of mine.", "Your jacket is similar to mine.", "[similar to]."],
    ["I've got as much friends as you.", "I've got as many friends as you.", "Plural noun: [as many]."],
    ["She sings as a professional.", "She sings like a professional.", "Comparing with a noun: [like]. (As a professional means that she is one.)"]
  ],
  contrasts: [
    ["As … as or the same … as?", "[as … as] goes with an adjective or an adverb; [the same … as] goes with a noun or alone.", [["adjective", "He's [as old as] me.", "È grande come me.", "as + adjective + as"], ["noun", "He's [the same age as] me.", "Ha la mia stessa età.", "the same + noun + as"]]],
    ["As much or as many?", "The noun decides, as with much and many.", [["uncountable", "[as much] money [as]", "tanti soldi quanti", "no plural"], ["plural", "[as many] coins [as]", "tante monete quante", "plural noun"]]]
  ],
  task: ["Think of a person who is like you in some ways. Write five sentences with as … as, as much / as many … as and the same … as.",
    ["My best friend Sara is as tall as me.", "She's the same age as me: we were born in the same month.", "She reads as many books as I do.", "She speaks English as well as me.", "Her taste in music is very similar to mine."]] });

L({ id: "comparatives", group: "comparatives", belt: 1, title: "Comparative of superiority", short: "More … than: bigger, more expensive, better",
  intro: "We use the comparative of superiority to say that the first person or thing has more of a quality than the second. Short adjectives take [-er]; longer adjectives take [more]. The second term of comparison is introduced by [than].",
  form: [
    "One-syllable adjectives: + [-er]: old → old[er], tall → tall[er], cheap → cheap[er].",
    "Ending in -e: + [-r]: nice → nic[er], large → larg[er].",
    "One vowel + one consonant: double the consonant: big → bi[gger], hot → ho[tter], thin → thi[nner].",
    "Two syllables ending in -y: y → [-ier]: happy → happ[ier], easy → eas[ier], funny → funn[ier].",
    "Other adjectives with two or more syllables: [more] + adjective: [more] expensive, [more] interesting, [more] famous.",
    "Irregular: good → [better], bad → [worse], far → [further / farther].",
    "[than] introduces the second term: Rome is [bigger than] Florence. After than, an object pronoun is normal in speaking: She's taller [than me]."
  ],
  table: [["Adjective", "Rule", "Comparative"],
    ["cheap, tall", "+ -er", "cheaper, taller"],
    ["nice, safe", "+ -r", "nicer, safer"],
    ["big, hot", "double consonant + -er", "bigger, hotter"],
    ["easy, busy", "y → -ier", "easier, busier"],
    ["modern, expensive", "more + adjective", "more modern, more expensive"],
    ["good, bad, far", "irregular", "better, worse, further"]],
  uses: [
    ["Comparing two things", "", [["My brother is [taller than] my dad.", "Mio fratello è più alto di mio papà."], ["Trains are [more comfortable than] buses.", "I treni sono più comodi degli autobus."], ["This exercise is [easier than] the last one.", "Questo esercizio è più facile del precedente."]]],
    ["Better and worse", "", [["Your English is [better than] mine.", "Il tuo inglese è migliore del mio."], ["The weather is [worse] today [than] yesterday.", "Oggi il tempo è peggio di ieri."]]],
    ["Than + pronoun", "In everyday English we use the object pronoun after than; in formal English, subject + verb.", [["She's two years [older than me].", "Ha due anni più di me."], ["She's older [than I am]. (more formal)", "È più grande di me."]], 2]
  ],
  mistakes: [
    ["My sister is more tall than me.", "My sister is taller than me.", "Short adjectives: [-er], not more."],
    ["This book is more better.", "This book is better.", "Better is already a comparative: no more."],
    ["Milan is bigger of Brescia.", "Milan is bigger than Brescia.", "‘Più … di’ = [than], not of."],
    ["It's more cheap here.", "It's cheaper here.", "One syllable: [cheaper]."],
    ["The weather is badder today.", "The weather is worse today.", "bad → [worse]."],
    ["This film is interestinger.", "This film is more interesting.", "Long adjectives: [more] + adjective."],
    ["My bag is biger than yours.", "My bag is bigger than yours.", "One vowel + one consonant: double it: [bigger]."]
  ],
  contrasts: [
    ["-er or more?", "The number of syllables decides.", [["Short", "[cheaper], [faster], [bigger]", "più economico, più veloce, più grande", "One syllable (and two syllables in -y): -er."], ["Long", "[more modern], [more expensive]", "più moderno, più costoso", "Two or more syllables: more."]]]
  ],
  task: ["Compare yourself with a person in your family in five sentences. Use at least three different comparatives.",
    ["My sister Giulia is older than me: she's seventeen.", "She's taller than me, but I'm faster at running.", "She's more patient than me, especially with our little brother.", "I'm better at maths, but she's better at languages.", "Her room is tidier than mine – much tidier!"]] });

L({ id: "inferiority", group: "comparatives", belt: 2, title: "Comparative of inferiority", short: "Less … than, not as … as, fewer",
  intro: "To say that the first term has a quality to a lower degree, English has two structures: [not as + adjective + as] and [less + adjective + than]. In everyday English [not as … as] is much more common, and it is the only natural choice with short adjectives.",
  form: [
    "Every adjective: [not as] + adjective + [as]: The bus [isn't as fast as] the train.",
    "Long adjectives: [less] + adjective + [than]: This hotel is [less expensive than] that one.",
    "Short adjectives: not ~~less big~~ but [not as big as] or the opposite comparative: [smaller than].",
    "Uncountable nouns: [less] + noun + [than]: I've got [less time than] you.",
    "Plural nouns: [fewer] + noun + [than]: There are [fewer students than] last year.",
    "Verbs: verb + [less than] or [not] + verb + [as much as]: I read [less than] my sister. · I don't read [as much as] my sister.",
    "Never [less] + a comparative: ~~less cheaper~~ → [less expensive] or [cheaper]."
  ],
  table: [["With", "Structure", "Example"],
    ["every adjective", "not as + adjective + as", "The bus isn't as fast as the train."],
    ["long adjective", "less + adjective + than", "This chair is less comfortable than that one."],
    ["short adjective", "opposite comparative", "My room is smaller than yours."],
    ["uncountable noun", "less + noun + than", "I have less free time than you."],
    ["plural noun", "fewer + noun + than", "We have fewer tests than last year."],
    ["verb", "verb + less than", "He works less than his brother."]],
  uses: [
    ["Less with adjectives", "", [["The film isn't [as good as] the book.", "Il film è meno bello del libro."], ["Walking is [less dangerous than] cycling in town.", "In città camminare è meno pericoloso che andare in bici."]]],
    ["Less and fewer with nouns", "", [["I've got [less homework] today.", "Oggi ho meno compiti."], ["There are [fewer cars] in the centre now.", "Adesso in centro ci sono meno macchine."]]],
    ["Less with verbs", "", [["I spend [less than] my sister on clothes.", "Spendo meno di mia sorella in vestiti."], ["He doesn't go out [as much as] before.", "Non esce quanto prima."]]],
    ["Not as … as with adverbs", "", [["I can't swim [as well as] you.", "Non so nuotare bene come te."], ["He doesn't drive [as carefully as] his wife.", "Non guida con la stessa prudenza di sua moglie."]], 3]
  ],
  mistakes: [
    ["This phone is less cheaper than that one.", "This phone is less expensive than that one.", "[less] + the base adjective, never a comparative."],
    ["Today is less cold of yesterday.", "Today isn't as cold as yesterday.", "Short adjective: [not as cold as]; ‘di’ = than / as."],
    ["There were less people than last year.", "There were fewer people than last year.", "Plural noun: [fewer] (less is common in speech, but fewer is correct in writing)."],
    ["I have fewer time than you.", "I have less time than you.", "Uncountable noun: [less]."],
    ["The bus isn't as fast than the train.", "The bus isn't as fast as the train.", "Not as … [as]."],
    ["I less study than my brother.", "I study less than my brother.", "[less] goes after the verb."]
  ],
  contrasts: [
    ["Not as … as or less … than?", "Both mean ‘meno … di’, but not as … as is more natural and works with every adjective.", [["everyday", "Rome isn't [as big as] London.", "Roma è meno grande di Londra.", "any adjective"], ["more formal", "Rome is [less expensive than] London.", "Roma è meno cara di Londra.", "long adjectives"]]],
    ["Less or fewer?", "[less] + uncountable noun; [fewer] + plural countable noun.", [["uncountable", "[less] money, [less] time", "meno soldi, meno tempo", "no plural"], ["plural", "[fewer] coins, [fewer] hours", "meno monete, meno ore", "plural noun"]]]
  ],
  task: ["Compare your life now with your life five years ago. Write five sentences with not as … as, less and fewer.",
    ["I'm not as shy as I was five years ago.", "I have less free time now, because I have more homework.", "I play fewer video games than before.", "My room isn't as untidy as it was!", "I watch less TV than I used to."]] });

L({ id: "adverbs", group: "comparatives", belt: 2, title: "Comparing adverbs", short: "Faster, more carefully, better, as well as",
  intro: "Adverbs say how we do something. We compare them like adjectives: adverbs with the same form as the adjective take [-er]; adverbs in [-ly] take [more]. Then we use [than], [as … as] or [not as … as] as usual.",
  form: [
    "Adverbs with the same form as the adjective: + [-er]: fast → [faster], hard → [harder], late → [later], early → [earlier], soon → [sooner].",
    "Adverbs in -ly: [more] + adverb: carefully → [more carefully], quickly → [more quickly], slowly → [more slowly].",
    "Irregular: well → [better], badly → [worse], far → [further], a lot → [more], a little → [less].",
    "Equality and inferiority: [as well as], [not as quickly as], [less often than].",
    "Superlative: [the fastest], [the most carefully], [the best]: Who runs [the fastest] in your class?",
    "Adjective or adverb? The adjective describes a noun (a [careful] driver); the adverb describes a verb (she drives [carefully])."
  ],
  table: [["Adverb", "Comparative", "Superlative"],
    ["fast", "faster", "the fastest"], ["hard", "harder", "the hardest"], ["early", "earlier", "the earliest"],
    ["carefully", "more carefully", "the most carefully"], ["often", "more often", "the most often"],
    ["well", "better", "the best"], ["badly", "worse", "the worst"]],
  uses: [
    ["How we do things", "", [["Can you speak [more slowly], please?", "Puoi parlare più lentamente, per favore?"], ["She works [harder than] anybody else.", "Lavora più di chiunque altro."]]],
    ["Well and badly", "", [["I sing [worse than] my brother.", "Canto peggio di mio fratello."], ["Who speaks English [the best] in your family?", "Chi parla meglio l'inglese nella tua famiglia?"]]],
    ["When and how often", "", [["Can we meet [earlier] tomorrow?", "Possiamo vederci prima domani?"], ["We see each other [less often] now.", "Adesso ci vediamo meno spesso."]]],
    ["Equal and less", "", [["I can't swim [as well as] you.", "Non so nuotare bene come te."], ["Nobody answered [as quickly as] Marta.", "Nessuno ha risposto rapidamente come Marta."]], 3]
  ],
  mistakes: [
    ["Can you speak more slow?", "Can you speak more slowly?", "Adverb: [more slowly]."],
    ["She runs more fast than me.", "She runs faster than me.", "Same form as the adjective: [faster]."],
    ["He plays tennis more well than me.", "He plays tennis better than me.", "well → [better]."],
    ["I arrived more early than you.", "I arrived earlier than you.", "early → [earlier]."],
    ["She drives more careful than her husband.", "She drives more carefully than her husband.", "How she drives: adverb [carefully]."],
    ["He works more hardly than me.", "He works harder than me.", "The adverb of hard is [hard]; hardly means ‘quasi per niente’."]
  ],
  contrasts: [
    ["Better: adjective or adverb?", "Better is the comparative of both good and well.", [["adjective", "Her English is [better] than mine.", "Il suo inglese è migliore del mio.", "good → better"], ["adverb", "She speaks English [better] than me.", "Parla inglese meglio di me.", "well → better"]]]
  ],
  task: ["Compare how you and a friend do things (study, run, cook, wake up, speak English). Write five sentences with comparative adverbs.",
    ["My friend Luca runs faster than me.", "I study more carefully than him.", "He wakes up earlier than me, because he lives far from school.", "I cook better than him – he can't cook at all!", "He speaks English as well as I do."]] });

L({ id: "verbs-nouns", group: "comparatives", belt: 2, title: "Comparatives with verbs and nouns", short: "I study more than you, more time, fewer books",
  intro: "We don't compare only qualities: we also compare how much we do something (verbs) and how much of something there is (nouns). Here we use [more], [less], [fewer] and [as much / as many] directly, without an adjective.",
  form: [
    "Verb + [more than] / [less than]: I study [more than] my brother.",
    "Verb + [as much as]: She doesn't eat [as much as] me.",
    "[more] + noun + [than]: He has [more money than] me. · There are [more students] this year.",
    "[less] + uncountable noun · [fewer] + plural noun: [less sugar], [fewer mistakes].",
    "[as much] + uncountable noun + [as] · [as many] + plural noun + [as]: I don't have [as much time as] you.",
    "Word order: [more] goes after the verb, and after the object if there is one: I like pizza [more than] pasta."
  ],
  table: [["", "More", "Less", "Equal"],
    ["verb", "I sleep more than you.", "I sleep less than you.", "I sleep as much as you."],
    ["uncountable noun", "more time than", "less time than", "as much time as"],
    ["plural noun", "more books than", "fewer books than", "as many books as"]],
  uses: [
    ["Verbs", "", [["I [read more than] I did last year.", "Leggo più dell'anno scorso."], ["My dad [works less] now.", "Adesso mio papà lavora meno."], ["She [talks as much as] her mum!", "Parla quanto sua mamma!"]]],
    ["Nouns", "", [["We have [more homework than] last year.", "Abbiamo più compiti dell'anno scorso."], ["I made [fewer mistakes] in this test.", "In questa verifica ho fatto meno errori."], ["There isn't [as much traffic as] in Milan.", "Non c'è tanto traffico quanto a Milano."]]],
    ["Preferences", "", [["I like dogs [more than] cats.", "Mi piacciono più i cani dei gatti."], ["Which one do you prefer? – I like the blue one [more].", "Quale preferisci? – Mi piace di più quello blu."]]]
  ],
  mistakes: [
    ["I more like football than tennis.", "I like football more than tennis.", "[more] goes after the verb and the object."],
    ["He studies more of me.", "He studies more than me.", "‘più di’ = [more than]."],
    ["I have more money of you.", "I have more money than you.", "[than]."],
    ["She has as much friends as me.", "She has as many friends as me.", "Plural noun: [as many]."],
    ["We had less problems this time.", "We had fewer problems this time.", "Plural noun: [fewer]."],
    ["I like much more this song.", "I like this song much more.", "Verb + object + [much more]."]
  ],
  contrasts: [
    ["More + adjective or more + noun?", "With a long adjective, more makes the comparative; with a noun, it means ‘more of it’.", [["adjective", "This book is [more interesting].", "Questo libro è più interessante.", "quality"], ["noun", "This book has [more pages].", "Questo libro ha più pagine.", "quantity"]]]
  ],
  task: ["Compare your week with the week of a friend or a person in your family. Write five sentences with more, less, fewer, as much and as many.",
    ["I sleep less than my brother on weekdays.", "He plays more video games than me.", "I have fewer free afternoons than him, because I play volleyball.", "I don't watch as much TV as he does.", "We both read a lot, but I read more books than him."]] });

/* ============================== SUPERLATIVES ============================== */
L({ id: "superlatives", group: "superlatives", belt: 2, title: "The superlative", short: "The biggest, the most expensive, the least, one of the best",
  intro: "We use superlatives to compare one person or thing with all the others in a group. Superlatives normally take [the].",
  form: [
    "One-syllable adjectives: [the] + [-est]: the old[est], the tall[est], the cheap[est].",
    "The same spelling rules as comparatives: the nic[est], the bi[ggest], the happ[iest].",
    "Longer adjectives: [the most] + adjective: [the most] expensive, [the most] beautiful.",
    "Irregular: good → [the best], bad → [the worst], far → [the furthest].",
    "The lowest degree: [the least] + adjective (il meno …): the [least] expensive, the [least] difficult.",
    "[one of the] + superlative + plural noun: She's [one of the best players] in the team.",
    "After a superlative: [in] + a place or a group (in the world, in my class); [of] + a period or a number (of the year, of all).",
    "With the present perfect and ever: It's [the best] film [I've ever seen]."
  ],
  table: [["Adjective", "Comparative", "Superlative"],
    ["cheap", "cheaper", "the cheapest"], ["big", "bigger", "the biggest"], ["happy", "happier", "the happiest"],
    ["expensive", "more expensive", "the most expensive"], ["good", "better", "the best"], ["bad", "worse", "the worst"], ["far", "further", "the furthest"], ["(lowest degree)", "less expensive", "the least expensive"]],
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
    ["Comparative or superlative?", "Two things → comparative; one in a group of three or more → superlative.", [["Two", "Anna is [taller than] Luca.", "Anna è più alta di Luca.", "than"], ["A group", "Anna is [the tallest in] the class.", "Anna è la più alta della classe.", "the … in / of"]]]
  ],
  task: ["Write five sentences about your town, your school or your country with superlatives.",
    ["The oldest building in my town is the castle.", "The most popular place for teenagers is the main square.", "The best ice cream is at Gelateria Roma.", "The hottest month of the year is July.", "Our school's gym is the biggest in the area."]] });


/* ============================== GOING FURTHER ============================== */
L({ id: "modifiers", group: "further", belt: 3, title: "Much bigger, the more … the better", short: "How big the difference is, and comparatives that change together",
  intro: "Once you know the basic structures, you can say how big a difference is ([much bigger], [a bit cheaper]), describe a change ([colder and colder]) and link two comparisons ([the more …, the more …]).",
  form: [
    "A big difference: [much / far / a lot] + comparative: [much bigger], [far more interesting], [a lot better].",
    "A small difference: [a bit / a little / slightly] + comparative: [a bit cheaper], [slightly more expensive].",
    "‘Ancora più’: [even] + comparative: It's [even colder] today.",
    "A change: comparative [and] comparative: It's getting [colder and colder]. · Phones are [more and more] expensive.",
    "Two things that change together: [the] + comparative …, [the] + comparative: [The more] you practise, [the better] you get. · [The sooner, the better].",
    "Superlatives: [by far] the best (di gran lunga), [the second] biggest.",
    "Never [very] + comparative: ~~very bigger~~ → [much bigger]."
  ],
  table: [["Meaning", "Form", "Example"],
    ["much more", "much / far / a lot + comparative", "It's much colder today."],
    ["a little more", "a bit / a little / slightly + comparative", "It's a bit warmer today."],
    ["even more", "even + comparative", "Your idea is even better."],
    ["a change", "comparative and comparative", "It's getting hotter and hotter."],
    ["linked", "the + comparative, the + comparative", "The more I read, the more I learn."],
    ["a big gap", "by far + superlative", "She's by far the best player."]],
  uses: [
    ["How big the difference is", "", [["Your flat is [much bigger] than mine.", "Il tuo appartamento è molto più grande del mio."], ["Can you speak [a bit more slowly]?", "Puoi parlare un po' più lentamente?"]]],
    ["Even", "", [["The second test was [even harder].", "La seconda verifica era ancora più difficile."]]],
    ["A change", "", [["The days are getting [longer and longer].", "Le giornate si allungano sempre di più."], ["English is [more and more] important.", "L'inglese è sempre più importante."]]],
    ["The more …, the more …", "", [["[The more] I sleep, [the more tired] I feel!", "Più dormo, più mi sento stanco!"], ["[The sooner] we leave, [the better].", "Prima partiamo, meglio è."]]],
    ["By far", "", [["It's [by far the best] pizza in town.", "È di gran lunga la pizza migliore della città."]], 4]
  ],
  mistakes: [
    ["It's very more expensive.", "It's much more expensive.", "Before a comparative: [much], not very."],
    ["It's getting more and more cold.", "It's getting colder and colder.", "Short adjective: [colder and colder]."],
    ["More you study, more you learn.", "The more you study, the more you learn.", "[The more …, the more …]."],
    ["The sooner, the best.", "The sooner, the better.", "Two comparatives: [the better]."],
    ["She's by far the better student in the class.", "She's by far the best student in the class.", "[by far] + superlative."]
  ],
  contrasts: [
    ["Very or much?", "Very goes with a normal adjective; [much] goes with a comparative.", [["very", "It's [very] cold.", "Fa molto freddo.", "adjective"], ["much", "It's [much] colder than yesterday.", "Fa molto più freddo di ieri.", "comparative"]]]
  ],
  task: ["Compare two places you know well (two towns, two schools, two shops) in five sentences. Use much / a bit + comparative, even, and the more …, the more ….",
    ["Brescia is much quieter than Milan.", "Milan is far more expensive, and the rents are even higher in the centre.", "The public transport in Milan is a bit better.", "Milan is getting busier and busier.", "The more I visit Milan, the more I like it!"]] });
