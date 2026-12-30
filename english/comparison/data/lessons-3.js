/* Adjectives and Adverbs — the adverbs (December 2026): forming adverbs, adjective or adverb, place and time,
   frequency and word order (moved here from lessons-2.js), degree, comment and focus. Same lesson format as lessons.js. */

L({ id: "adv-form", group: "adverbs", belt: 1, title: "Forming adverbs: slowly, happily, well", short: "Adjective + -ly, the spelling changes, and the adverbs without -ly",
  intro: "Adverbs of manner say how something happens. Most of them are an adjective + [-ly]: slow → [slowly]. A few change their spelling, and a few have no -ly at all.",
  table: [["Adjective", "Rule", "Adverb"],
    ["slow, quick, careful", "+ -ly", "slowly, quickly, carefully"],
    ["happy, easy, angry", "consonant + y → -ily", "happily, easily, angrily"],
    ["gentle, terrible, simple", "-le → -ly", "gently, terribly, simply"],
    ["basic, dramatic", "-ic → -ically", "basically, dramatically"],
    ["full, true", "special spelling", "fully, truly"],
    ["good", "irregular", "well"],
    ["fast, hard, late, early", "the same as the adjective", "fast, hard, late, early"]],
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

L({ id: "adv-manner", group: "adverbs", belt: 2, title: "Adjective or adverb?", short: "She looks happy · she smiled happily · hard or hardly?",
  intro: "An adjective describes a person or a thing; an adverb describes an action. After a few verbs, though, English uses an adjective, because they describe the subject and not the action.",
  table: [["After …", "Use", "Example"],
    ["a noun", "adjective", "She's a careful driver."],
    ["an action verb", "adverb", "She drives carefully."],
    ["be, become, get", "adjective", "He got angry."],
    ["look, seem, appear", "adjective", "You look tired."],
    ["sound, feel, taste, smell", "adjective", "This soup tastes delicious."]],
  form: [
    "Look can take both: You [look happy] (sembri felice: adjective) · She [looked carefully] at the photo (ha guardato con attenzione: adverb).",
    "Adverbs also go before adjectives, to make them stronger: [incredibly] fast, [surprisingly] cheap, [terribly] sorry.",
    "Some pairs have different meanings: [hard] (sodo) / [hardly] (quasi per niente); [late] (tardi) / [lately] (ultimamente); [near] (vicino) / [nearly] (quasi); [high] (in alto) / [highly] (molto: highly recommended)."
  ],
  uses: [
    ["Describing the subject", "", [["You [look tired]. Are you OK?", "Sembri stanco. Tutto bene?"], ["This cake [smells wonderful]!", "Questa torta ha un profumo meraviglioso!"]]],
    ["Describing the action", "", [["He [looked] at me [angrily].", "Mi ha guardato con rabbia."], ["She [answered] all the questions [correctly].", "Ha risposto correttamente a tutte le domande."]]],
    ["Hard and hardly, late and lately", "", [["I work [hard], but I [hardly] earn anything.", "Lavoro sodo, ma non guadagno quasi niente."], ["I've been very busy [lately].", "Ultimamente sono stato molto impegnato."]]]
  ],
  mistakes: [
    ["You look tiredly.", "You look tired.", "Look = sembrare: adjective, [tired]."],
    ["The soup tastes deliciously.", "The soup tastes delicious.", "Taste + adjective: [delicious]."],
    ["He works hardly.", "He works hard.", "Hard = sodo; hardly = quasi per niente."],
    ["She arrived lately.", "She arrived late.", "Late = tardi; lately = ultimamente."],
    ["It's incredible hot today.", "It's incredibly hot today.", "Before an adjective: adverb, [incredibly]."]
  ],
  contrasts: [
    ["Look + adjective or look + adverb?", "Look means ‘sembrare’ with an adjective and ‘guardare’ with an adverb.", [["adjective", "She [looks sad].", "Sembra triste.", "look = seem"], ["adverb", "She [looked sadly] at the rain.", "Guardava tristemente la pioggia.", "look = use your eyes"]]]
  ],
  task: ["Describe a meal, a concert or a party you remember. Write five sentences with look, sound, smell or taste + adjective, and with action verbs + adverb.",
    ["The food looked amazing and tasted even better.", "The band played brilliantly.", "The singer's voice sounded beautiful.", "Everybody danced happily until midnight.", "I got home late, but I hardly felt tired!"]] });

L({ id: "adv-time-place", group: "adverbs", belt: 2, title: "Adverbs of place and time", short: "here, abroad, home, ago, yet, later, recently",
  intro: "Adverbs of place say where something happens; adverbs of time say when. They usually go at the end of the sentence, with place before time.",
  table: [["Type", "Adverbs", "Example"],
    ["place", "here, there, everywhere, somewhere", "I've looked everywhere for my keys."],
    ["place, with no preposition", "home, abroad, upstairs, downstairs, inside, outside", "I'm going home."],
    ["time: when", "now, today, tomorrow, soon, later, then", "I'll call you later."],
    ["time: in the past", "ago, recently, lately, before", "I saw him two days ago."],
    ["time: up to now", "yet, still, already", "Have you finished yet?"]],
  form: [
    "No preposition before home, abroad, upstairs and downstairs: go [home] (never ~~to home~~), live [abroad], go [upstairs]. But: stay [at home].",
    "Ago comes after the period of time: [two years ago]. Never ~~ago two years~~.",
    "Yet goes at the end of questions and negatives: Have you finished [yet]? · I haven't finished [yet]. Still and already go in the middle of the sentence: see the lesson on frequency and word order.",
    "Place before time: I'll meet you [at the station at six]. Time can also go at the beginning: [Tomorrow] I'll stay at home.",
    "Recently and lately often go with the present perfect: I haven't seen her [lately]."
  ],
  uses: [
    ["Where", "", [["Let's sit [outside] – it's a lovely day.", "Sediamoci fuori, è una bella giornata."], ["My cousin lives [abroad].", "Mio cugino vive all'estero."]]],
    ["When", "", [["I'll do it [later].", "Lo faccio dopo."], ["We moved here three years [ago].", "Ci siamo trasferiti qui tre anni fa."]]],
    ["Yet", "", [["Has the film started [yet]?", "Il film è già iniziato?"], ["I haven't decided [yet].", "Non ho ancora deciso."]]]
  ],
  mistakes: [
    ["I'm going to home.", "I'm going home.", "No preposition: [go home]."],
    ["I saw her ago two days.", "I saw her two days ago.", "[two days ago]."],
    ["My brother works in abroad.", "My brother works abroad.", "No preposition: [abroad]."],
    ["I yet haven't finished.", "I haven't finished yet.", "[yet] goes at the end."],
    ["We went last summer to Spain.", "We went to Spain last summer.", "Place before time: [to Spain last summer]."]
  ],
  task: ["Write five sentences about where you went and what you did recently. Use at least three adverbs of place and three of time.",
    ["I went abroad for the first time two years ago.", "Last week I stayed at home because I was ill.", "I haven't been to the cinema lately.", "My best friend lives upstairs, so we see each other every day.", "I haven't finished my English homework yet!"]] });
L({ id: "adverb-position", group: "adverbs", belt: 2, title: "Adverbs of frequency and word order", short: "I always get up early · She's never late · manner, place, time",
  intro: "English word order is stricter than Italian. The basic order is [subject + verb + object], and an adverb never goes between the verb and its object. Adverbs of frequency (always, usually, often, sometimes, never) and short adverbs like [still], [already], [just] and [also] go [in the middle] of the sentence.",
  form: [
    "Adverbs of frequency, from 100% to 0%: [always] → [usually] → [often] → [sometimes] → [occasionally] → [rarely / seldom] → [never].",
    "[Before] the main verb: I [always get up] at seven. She [never eats] meat. They [often go] to the cinema.",
    "[After] the verb be: He['s always] late. We [are usually] at home on Sundays.",
    "[After] the first auxiliary or modal: I [have never been] to Paris. You [can always call] me. She [doesn't often] cook.",
    "[sometimes, usually, often] can also go at the beginning or at the end: [Sometimes] I walk to school.",
    "Expressions of frequency ([every day], [once a week], [twice a year]) go at the [end]: I go swimming [twice a week].",
    "[still, already, just, also] follow the same rule as the adverbs of frequency: I've [already] finished. She [still lives] with her parents. I [also play] the piano.",
    "Never between the verb and the object: I like [very much] football → I like football [very much]. She speaks English [well].",
    "At the end of the sentence the order is usually [manner → place → time]: She sang [beautifully at the concert last night]."
  ],
  table: [["Position", "Rule", "Example"],
    ["before the main verb", "always, usually, often, never…", "I usually have lunch at one."],
    ["after be", "be + adverb", "She is always happy."],
    ["after the first auxiliary", "auxiliary + adverb + verb", "I have never seen it."],
    ["at the end", "every day, twice a week…", "We play tennis every Saturday."],
    ["at the end", "manner → place → time", "He worked hard at school yesterday."]],
  uses: [
    ["How often", "", [["I [hardly ever] watch TV.", "Non guardo quasi mai la TV."], ["We [often] go to the mountains in winter.", "Andiamo spesso in montagna d'inverno."]]],
    ["With be and the auxiliaries", "", [["My brother [is never] on time.", "Mio fratello non è mai puntuale."], ["Have you [ever] tried sushi?", "Hai mai provato il sushi?"]]],
    ["Still, already, just, also", "", [["I've [just] seen Marco.", "Ho appena visto Marco."], ["She [also] speaks Chinese.", "Parla anche cinese."]]],
    ["Manner, place, time", "", [["The children played [happily in the garden all afternoon].", "I bambini hanno giocato allegramente in giardino tutto il pomeriggio."]], 3]
  ],
  mistakes: [
    ["I go always to school by bus.", "I always go to school by bus.", "Adverbs of frequency go [before the main verb]."],
    ["She always is tired.", "She is always tired.", "With be, the adverb goes [after]: is always."],
    ["I like very much pizza.", "I like pizza very much.", "Never between the verb and the object: [like pizza very much]."],
    ["I have been never to London.", "I have never been to London.", "After the first auxiliary: [have never been]."],
    ["We every Sunday go to my grandma's.", "We go to my grandma's every Sunday.", "Expressions of frequency go at the [end]."],
    ["He speaks very well English.", "He speaks English very well.", "Verb + object, then the adverb: [speaks English very well]."]
  ],
  contrasts: [
    ["Italian or English order?", "In Italian the adverb can follow the verb; in English an adverb of frequency comes before it.", [["Italian", "Vado sempre a piedi.", "", "verb + sempre"], ["English", "I [always walk].", "", "always + verb"]]]
  ] });

L({ id: "adv-degree", group: "adverbs", belt: 3, title: "Adverbs of degree: very, quite, absolutely", short: "very cold · absolutely freezing · quite a long walk · a bit tired",
  intro: "Adverbs of degree say how strong a quality is. They go before an adjective or another adverb: very cold, quite quickly. Which one you can use depends on the adjective.",
  table: [["Strength", "Adverbs", "Example"],
    ["strong", "extremely, incredibly, really, very", "It was extremely cold."],
    ["medium", "quite, fairly, pretty (informal)", "The test was quite easy."],
    ["weak", "a bit, a little, slightly", "I'm a bit tired."],
    ["total, with extreme adjectives", "absolutely, completely, totally", "The film was absolutely brilliant."]],
  form: [
    "Normal adjectives (cold, good, tired, big) go with very, extremely, quite. Extreme adjectives already mean ‘very’ (freezing, brilliant, exhausted, enormous, starving, furious): with them use [absolutely] or [really], never ~~very freezing~~.",
    "Really goes with both kinds: [really cold], [really freezing].",
    "A bit and a little usually go with negative ideas: [a bit tired], [a little expensive]. With a positive adjective, use quite: [quite nice].",
    "Quite + a / an + adjective + noun: [quite a long walk]. Very goes after a: [a very long walk].",
    "Very much and a lot go with verbs, not adjectives: I like it [very much]. Never ~~very much tired~~.",
    "Too is not a stronger very: it means ‘more than necessary’. It's [very] hot (molto caldo) · It's [too] hot to go out (troppo caldo). The lesson on too and enough has more."
  ],
  uses: [
    ["Normal adjectives", "", [["It's [very cold] today.", "Oggi fa molto freddo."], ["The test was [quite easy].", "La verifica era abbastanza facile."]]],
    ["Extreme adjectives", "", [["It's [absolutely freezing] outside!", "Fuori si gela!"], ["The concert was [absolutely brilliant].", "Il concerto è stato assolutamente fantastico."]]],
    ["A bit, slightly", "", [["I'm [a bit tired] today.", "Oggi sono un po' stanco."], ["These shoes are [slightly] too big.", "Queste scarpe sono leggermente troppo grandi."]]],
    ["With adverbs", "", [["She speaks [really quickly].", "Parla molto velocemente."], ["He drives [quite slowly].", "Guida piuttosto piano."]]]
  ],
  mistakes: [
    ["It's very freezing.", "It's absolutely freezing.", "Extreme adjective: [absolutely], not very."],
    ["The film was absolutely good.", "The film was very good.", "Normal adjective: [very], not absolutely."],
    ["I'm very much tired.", "I'm very tired.", "Before an adjective: [very], not very much."],
    ["It was a quite long walk.", "It was quite a long walk.", "[quite a] + adjective + noun."],
    ["This coffee is too good!", "This coffee is really good!", "Too means a problem; to praise something use [really] or [very]."]
  ],
  contrasts: [
    ["Very or absolutely?", "The adjective decides.", [["normal adjective", "It's [very cold].", "Fa molto freddo.", "very, extremely, quite"], ["extreme adjective", "It's [absolutely freezing].", "Si gela.", "absolutely, completely, really"]]]
  ],
  task: ["Describe a journey, a trip or a holiday you remember in five sentences. Use very, quite, a bit and absolutely.",
    ["The journey was quite long: six hours by train.", "The weather was absolutely freezing.", "The hotel was a bit old, but very clean.", "The food was absolutely delicious.", "At the end of the week I was very tired, but very happy."]] });

L({ id: "adv-comment", group: "adverbs", belt: 3, title: "Luckily, probably, even: comment and focus adverbs", short: "Luckily, nobody was hurt · she'll probably come · even my grandma · actually",
  intro: "Some adverbs don't say how, where or when. They give the speaker's opinion of the whole sentence ([luckily], [unfortunately]), say how sure the speaker is ([probably], [definitely]), or point to the word that matters most ([only], [even], [also]).",
  table: [["Type", "Adverbs", "Example"],
    ["opinion", "luckily, unfortunately, hopefully, surprisingly", "Luckily, nobody was hurt."],
    ["certainty", "probably, definitely, certainly · maybe, perhaps", "She'll probably be late."],
    ["focus", "only, even, also", "Even my grandma has a smartphone."],
    ["adding, at the end", "too, as well", "I like jazz too."]],
  form: [
    "Opinion adverbs usually go at the beginning, followed by a comma: [Unfortunately], the shop was closed.",
    "Probably and definitely go in the middle of the sentence, like adverbs of frequency: She'll [probably] come. · He's [definitely] right. In the negative they go before the auxiliary: She [probably won't] come.",
    "Maybe and perhaps go at the beginning: [Maybe] it'll rain.",
    "Also goes in the middle; too and as well go at the end: I [also] play the guitar. · I play the guitar [too]. Never both in the same sentence.",
    "Actually means ‘in realtà’, not ‘attualmente’ (= at the moment, currently): [Actually], I'm not Spanish – I'm Italian."
  ],
  uses: [
    ["Opinion", "", [["[Luckily], the rain stopped before the match.", "Per fortuna, ha smesso di piovere prima della partita."], ["[Hopefully], we'll get there in time.", "Speriamo di arrivare in tempo."]]],
    ["How sure", "", [["It'll [probably] rain tomorrow.", "Domani probabilmente pioverà."], ["This is [definitely] the best pizza in town.", "Questa è sicuramente la pizza migliore della città."]]],
    ["Focus", "", [["He works every day, [even] on Sundays.", "Lavora tutti i giorni, perfino la domenica."], ["I [only] have two euros.", "Ho solo due euro."]]]
  ],
  mistakes: [
    ["Actually I live in Milan, but next year I'm moving to Rome.", "At the moment I live in Milan, but next year I'm moving to Rome.", "‘Attualmente’ = [at the moment] / currently; actually = in realtà."],
    ["She will come probably.", "She will probably come.", "In the middle: [will probably come]."],
    ["She doesn't probably know.", "She probably doesn't know.", "In the negative: [probably] before the auxiliary."],
    ["I play also tennis.", "I also play tennis.", "[also] goes before the main verb."],
    ["I also like pizza too.", "I like pizza too.", "[also] or [too], not both."]
  ],
  task: ["Write five sentences about your plans for next weekend. Use probably, definitely, maybe, hopefully and even.",
    ["I'll probably go to the cinema on Saturday.", "I'll definitely see my grandparents on Sunday.", "Maybe I'll go for a bike ride.", "Hopefully the weather will be good.", "I'll even do my homework on Friday evening!"]] });
