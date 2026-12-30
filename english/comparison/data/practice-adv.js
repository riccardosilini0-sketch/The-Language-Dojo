/* Adjectives and Adverbs — practice for the adverbs (lessons-3.js) and the mixed review of the whole section.
   Formats: see english/basics/data/practice-1.js. P and T are defined in practice-1.js. */

/* ---------- Forming adverbs ---------- */
P({ id: "adf-mc", lesson: "adv-form", type: "mc", belt: 1, items: [
  ["He's a ___ driver.", ["careful", "carefully", "care"], 0, "Before a noun (driver): adjective, [careful]."],
  ["He drives ___.", ["carefully", "careful", "carefuly"], 0, "After a verb: adverb, [carefully]."],
  ["She speaks French very ___.", ["well", "good", "goodly"], 0, "good → [well]."],
  ["My dad is a ___ cook.", ["good", "well", "goodly"], 0, "Before a noun (cook): adjective, [good]."],
  ["This train goes very ___.", ["fast", "fastly", "fastily"], 0, "Fast is also the adverb: [fast]."],
  ["Read the instructions ___.", ["carefully", "careful", "carefuly"], 0, "After a verb: [carefully] (two l)."],
  ["The children are playing ___ in the garden.", ["happily", "happy", "happyly"], 0, "y → [-ily]: happily."],
  ["She smiled ___ at the baby.", ["sweetly", "sweet", "sweetily"], 0, "After a verb: adverb, [sweetly]."],
  ["It was a ___ day: everything went wrong.", ["terrible", "terribly", "terriblely"], 0, "Before a noun (day): adjective, [terrible]."],
  ["We played ___ and lost 4–0.", ["terribly", "terrible", "terriblely"], 0, "After a verb: adverb; -le → [-ly]: terribly."]
] });
P({ id: "adf-form", lesson: "adv-form", title: "Adverbs on their own", type: "gap", belt: 1, instr: "Write the adverb of each adjective.", items: [
  ["slow → ___", [["slowly"]], "+ [-ly]."], ["quiet → ___", [["quietly"]], "+ [-ly]."], ["careful → ___", [["carefully"]], "+ [-ly]: two l."],
  ["bad → ___", [["badly"]], "+ [-ly]."], ["easy → ___", [["easily"]], "y → [-ily]."], ["happy → ___", [["happily"]], "y → [-ily]."],
  ["good → ___", [["well"]], "Irregular: [well]."], ["fast → ___", [["fast"]], "The same form: [fast]."], ["loud → ___", [["loudly"]], "+ [-ly]."],
  ["beautiful → ___", [["beautifully"]], "+ [-ly]: two l."], ["angry → ___", [["angrily"]], "y → [-ily]."], ["nice → ___", [["nicely"]], "+ [-ly]."],
  ["hard → ___", [["hard"]], "The same form: [hard] (hardly means ‘quasi per niente’)."], ["safe → ___", [["safely"]], "+ [-ly]."],
  ["polite → ___", [["politely"]], "+ [-ly]."], ["sad → ___", [["sadly"]], "+ [-ly]."]
] });
P({ id: "adf-sort", lesson: "adv-form", type: "sort", belt: 2, instr: "How do these adjectives form the adverb?", cats: ["+ -ly", "y → -ily", "-le → -ly", "-ic → -ically", "irregular or the same form"], items: [
  ["quick", 0, "quick → quickly."], ["lucky", 1, "lucky → luckily."], ["gentle", 2, "gentle → gently."], ["basic", 3, "basic → basically."],
  ["good", 4, "good → well."], ["polite", 0, "polite → politely."], ["noisy", 1, "noisy → noisily."], ["terrible", 2, "terrible → terribly."],
  ["dramatic", 3, "dramatic → dramatically."], ["fast", 4, "fast → fast."], ["careful", 0, "careful → carefully."], ["easy", 1, "easy → easily."],
  ["possible", 2, "possible → possibly."], ["automatic", 3, "automatic → automatically."], ["late", 4, "late → late."]
] });
P({ id: "adf-gap", lesson: "adv-form", title: "Adverbs in sentences", type: "gap", belt: 2, instr: "Complete the sentences with the adverb of the adjective in brackets.", items: [
  ["Please speak ___ (clear): the line is bad.", [["clearly"]], "+ [-ly]."],
  ["She plays the violin ___ (beautiful).", [["beautifully"]], "+ [-ly]: two l."],
  ["He passed the exam ___ (easy).", [["easily"]], "y → [-ily]."],
  ["Our team played very ___ (good) yesterday.", [["well"]], "good → [well]."],
  ["Don't drive so ___ (fast)!", [["fast"]], "The same form: [fast]."],
  ["The baby is sleeping ___ (peaceful).", [["peacefully"]], "+ [-ly]: two l."],
  ["We waited ___ (patient) for an hour.", [["patiently"]], "+ [-ly]."],
  ["The old man walked ___ (slow) across the road.", [["slowly"]], "+ [-ly]."],
  ["She shut the door ___ (angry).", [["angrily"]], "y → [-ily]."],
  ["He picked up the kitten ___ (gentle).", [["gently"]], "-le → [-ly]."],
  ["The film ended very ___ (sudden).", [["suddenly"]], "+ [-ly]."],
  ["You must work ___ (hard) to pass.", [["hard"]], "The same form: [hard]."],
  ["They arrived ___ (late) because of the traffic.", [["late"]], "The same form: [late] (lately means ‘ultimamente’)."],
  ["She explained the rules ___ (simple), so that everybody understood.", [["simply"]], "-le → [-ly]."]
] });
P({ id: "adf-errors", lesson: "adv-form", type: "correct", belt: 2, items: [
  ["She sings very good.", ["She sings very well."], "good → [well]."],
  ["He drives very careful.", ["He drives very carefully."], "After a verb: [carefully]."],
  ["Speak slow, please.", ["Speak slowly, please.", "Please speak slowly."], "After a verb: [slowly]."],
  ["I can do it easyly.", ["I can do it easily."], "y → [-ily]."],
  ["He runs very fastly.", ["He runs very fast."], "Fast is already an adverb."],
  ["She smiled friendly at me.", ["She smiled at me in a friendly way.", "She smiled in a friendly way at me."], "Friendly is an adjective: [in a friendly way]."],
  ["They worked hardly all day.", ["They worked hard all day."], "Hard = sodo; hardly = quasi per niente."],
  ["The music was terrible loud.", ["The music was terribly loud."], "Before an adjective: adverb, [terribly]."]
] });
P({ id: "adf-translate", lesson: "adv-form", type: "translate", belt: 2, items: [
  T("Parla lentamente, per favore.", "", ["Speak slowly, please.", "Please speak slowly.", "Talk slowly, please.", "Please talk slowly."], "[slowly]."),
  T("Lei canta benissimo.", "", ["She sings very well.", "She sings really well.", "She sings beautifully.", "She sings extremely well."], "good → [well]."),
  T("Guida con prudenza!", "", ["Drive carefully!", "Drive safely!"], "[carefully]."),
  T("Ha risposto gentilmente.", "lui", ["He answered kindly.", "He answered politely.", "He replied kindly.", "He replied politely."], "[kindly] / [politely]."),
  T("I bambini giocavano felici.", "", ["The children were playing happily.", "The children played happily.", "The kids were playing happily."], "[happily]."),
  T("Lavora sodo tutti i giorni.", "lei", ["She works hard every day."], "[hard].")
] });

/* ---------- Adjective or adverb? ---------- */
P({ id: "adm-mc", lesson: "adv-manner", type: "mc", belt: 2, items: [
  ["You look ___. Did you sleep badly?", ["tired", "tiredly"], 0, "Look = sembrare: adjective, [tired]."],
  ["This soup tastes ___.", ["delicious", "deliciously"], 0, "Taste + adjective: [delicious]."],
  ["She looked ___ at the photo.", ["carefully", "careful"], 0, "Look = guardare (an action): adverb, [carefully]."],
  ["The music sounds ___.", ["beautiful", "beautifully"], 0, "Sound + adjective: [beautiful]."],
  ["She sang the song ___.", ["beautifully", "beautiful"], 0, "Sing is an action: adverb, [beautifully]."],
  ["He became ___ when he heard the news.", ["angry", "angrily"], 0, "Become + adjective: [angry]."],
  ["These flowers smell ___.", ["nice", "nicely"], 0, "Smell + adjective: [nice]."],
  ["He answered the question ___.", ["correctly", "correct"], 0, "Answer is an action: adverb, [correctly]."],
  ["It's getting ___ outside.", ["dark", "darkly"], 0, "Get + adjective: [dark]."],
  ["She seemed ___ about the result.", ["happy", "happily"], 0, "Seem + adjective: [happy]."],
  ["Your plan sounds ___ to me.", ["good", "well"], 0, "Sound + adjective: [good]."],
  ["The prices are ___ high this year.", ["incredibly", "incredible"], 0, "Before an adjective: adverb, [incredibly]."]
] });
P({ id: "adm-pairs", lesson: "adv-manner", title: "Hard or hardly? Late or lately?", type: "mc", belt: 3, instr: "Choose the correct word. Careful: the two words have different meanings.", items: [
  ["I can ___ see anything without my glasses.", ["hardly", "hard"], 0, "[hardly] = quasi per niente."],
  ["You'll pass if you work ___.", ["hard", "hardly"], 0, "[hard] = sodo."],
  ["Have you seen any good films ___?", ["lately", "late"], 0, "[lately] = ultimamente."],
  ["The bus arrived ___ again this morning.", ["late", "lately"], 0, "[late] = in ritardo, tardi."],
  ["I ___ missed the train: I got there just in time.", ["nearly", "near"], 0, "[nearly] = quasi."],
  ["Do you live ___ the school?", ["near", "nearly"], 0, "[near] = vicino."],
  ["This restaurant is ___ recommended.", ["highly", "high"], 0, "[highly] = molto (highly recommended)."],
  ["The plane flew ___ above the clouds.", ["high", "highly"], 0, "[high] = in alto."],
  ["There's ___ any milk left – can you buy some?", ["hardly", "hard"], 0, "[hardly any] = quasi niente."],
  ["We stayed up ___ to watch the match.", ["late", "lately"], 0, "[late] = fino a tardi."]
] });
P({ id: "adm-gap", lesson: "adv-manner", type: "gap", belt: 2, instr: "Complete the sentences with the word in brackets or its adverb.", items: [
  ["You look ___ (happy) today. Good news?", [["happy"]], "Look = sembrare: adjective."],
  ["She smiled ___ (happy) at the photo.", [["happily"]], "Smile is an action: adverb."],
  ["This milk smells ___ (bad). Throw it away.", [["bad"]], "Smell + adjective."],
  ["We played ___ (bad) and lost.", [["badly"]], "Play is an action: adverb."],
  ["Your idea sounds ___ (interesting).", [["interesting"]], "Sound + adjective."],
  ["The teacher explained it ___ (clear).", [["clearly"]], "Explain is an action: adverb."],
  ["The kids got ___ (bored) after an hour.", [["bored"]], "Get + adjective."],
  ["He ran ___ (quick) to the bus stop.", [["quickly"]], "Run is an action: adverb."],
  ["This cake tastes ___ (amazing)!", [["amazing"]], "Taste + adjective."],
  ["She spoke ___ (quiet), so as not to wake the baby.", [["quietly"]], "Speak is an action: adverb."]
] });
P({ id: "adm-errors", lesson: "adv-manner", type: "correct", belt: 2, items: [
  ["You look beautifully tonight.", ["You look beautiful tonight."], "Look = sembrare: adjective."],
  ["This pizza tastes greatly.", ["This pizza tastes great."], "Taste + adjective."],
  ["He works very hardly.", ["He works very hard."], "Hard = sodo."],
  ["I've been very busy late.", ["I've been very busy lately.", "I have been very busy lately."], "Lately = ultimamente."],
  ["He drove dangerous.", ["He drove dangerously."], "Drive is an action: adverb."],
  ["The music sounds wonderfully.", ["The music sounds wonderful."], "Sound + adjective."],
  ["It's incredible hot today.", ["It's incredibly hot today.", "It is incredibly hot today."], "Before an adjective: adverb."]
] });
P({ id: "adm-translate", lesson: "adv-manner", type: "translate", belt: 2, items: [
  T("Sembri stanco.", "", ["You look tired.", "You seem tired."], "Look / seem + adjective."),
  T("Questa torta ha un profumo buonissimo.", "", ["This cake smells really good.", "This cake smells delicious.", "This cake smells wonderful.", "This cake smells great.", "This cake smells very good.", "This cake smells amazing."], "Smell + adjective."),
  T("Ultimamente non dormo bene.", "", ["I haven't been sleeping well lately.", "I haven't slept well lately.", "Lately I haven't been sleeping well.", "Lately I haven't slept well."], "[lately]."),
  T("Non ho quasi dormito.", "", ["I hardly slept.", "I hardly slept at all."], "[hardly]."),
  T("Ha guardato attentamente la foto.", "lei", ["She looked carefully at the photo.", "She looked at the photo carefully.", "She looked carefully at the picture.", "She looked at the picture carefully."], "Look = guardare: adverb."),
  T("L'idea sembra buona.", "", ["The idea sounds good.", "The idea seems good.", "It sounds like a good idea.", "It seems like a good idea."], "Sound / seem + adjective.")
] });

/* ---------- Adverbs of place and time ---------- */
P({ id: "adt-mc", lesson: "adv-time-place", type: "mc", belt: 2, items: [
  ["I'm tired. I'm going ___.", ["home", "to home", "at home"], 0, "No preposition: [go home]."],
  ["My aunt lives ___.", ["abroad", "in abroad", "to abroad"], 0, "No preposition: [abroad]."],
  ["We met three years ___.", ["ago", "since", "last"], 0, "Period + [ago]."],
  ["I haven't finished ___.", ["yet", "already", "still"], 0, "Negative, at the end: [yet]."],
  ["Your bedroom is ___, on the first floor.", ["upstairs", "to upstairs", "at upstairs"], 0, "No preposition: [upstairs]."],
  ["I'll call you ___ – I'm busy now.", ["later", "lately", "latest"], 0, "[later] = più tardi."],
  ["I've looked ___ for my keys, but I can't find them.", ["everywhere", "anywhere", "somewhere"], 0, "[everywhere] = dappertutto."],
  ["It's raining. Let's stay ___.", ["inside", "in inside", "to inside"], 0, "No preposition: [inside]."],
  ["Have you seen Marco ___?", ["lately", "late", "latest"], 0, "[lately] = ultimamente."]
] });
P({ id: "adt-gap", lesson: "adv-time-place", type: "gap", belt: 2, instr: "Complete each sentence with one word: ago, yet, home, abroad, later, upstairs, recently or soon. Use each word once.", items: [
  ["I moved to Brescia two years ___.", [["ago"]], "Period + [ago]."],
  ["Has the film started ___?", [["yet"]], "Question, at the end: [yet]."],
  ["It's late. Let's go ___.", [["home"]], "[go home], no preposition."],
  ["She'd like to study ___ next year, maybe in Ireland.", [["abroad"]], "[abroad] = all'estero."],
  ["I'm busy now; let's talk ___ this evening.", [["later"]], "[later this evening]."],
  ["The bathroom is ___, next to my bedroom.", [["upstairs"]], "[upstairs] = al piano di sopra."],
  ["Have you read any good books ___?", [["recently"]], "Present perfect + [recently]."],
  ["Hurry up! The bus leaves very ___.", [["soon"]], "[soon] = presto, tra poco."]
] });
P({ id: "adt-order", lesson: "adv-time-place", type: "order", belt: 2, items: [
  ["ago / I / him / met / years / two", ["I met him two years ago."], "Period + [ago]."],
  ["yet / haven't / I / finished", ["I haven't finished yet."], "[yet] at the end."],
  ["home / let's / go", ["Let's go home."], "[go home]."],
  ["to / Spain / last / summer / we / went", ["We went to Spain last summer.", "Last summer we went to Spain."], "Place before time."],
  ["abroad / lives / my / brother", ["My brother lives abroad."], "[abroad]."],
  ["at / the / station / at / six / I'll / meet / you", ["I'll meet you at the station at six.", "At six I'll meet you at the station."], "Place before time."]
] });
P({ id: "adt-errors", lesson: "adv-time-place", type: "correct", belt: 2, items: [
  ["I'm going to home.", ["I'm going home.", "I am going home."], "No preposition: [go home]."],
  ["I saw him ago two weeks.", ["I saw him two weeks ago."], "[two weeks ago]."],
  ["My cousin works in abroad.", ["My cousin works abroad."], "No preposition: [abroad]."],
  ["I yet haven't finished.", ["I haven't finished yet.", "I have not finished yet."], "[yet] at the end."],
  ["We went last year to Greece.", ["We went to Greece last year.", "Last year we went to Greece."], "Place before time."],
  ["She lives at upstairs.", ["She lives upstairs."], "No preposition: [upstairs]."]
] });
P({ id: "adt-translate", lesson: "adv-time-place", type: "translate", belt: 2, items: [
  T("Ci siamo conosciuti tre anni fa.", "", ["We met three years ago."], "[three years ago]."),
  T("Non ho ancora finito.", "", ["I haven't finished yet.", "I have not finished yet."], "[yet]."),
  T("Vado a casa.", "", ["I'm going home.", "I am going home.", "I go home."], "[go home]."),
  T("Mia sorella vive all'estero.", "", ["My sister lives abroad."], "[abroad]."),
  T("Ci vediamo dopo.", "", ["See you later.", "I'll see you later."], "[later]."),
  T("È già arrivato il treno?", "", ["Has the train arrived yet?", "Has the train already arrived?", "Is the train here yet?"], "Question: [yet].")
] });

/* ---------- Adverbs of degree ---------- */
P({ id: "add-mc", lesson: "adv-degree", type: "mc", belt: 3, items: [
  ["It's ___ freezing outside!", ["absolutely", "very", "a bit"], 0, "Extreme adjective: [absolutely]."],
  ["The test was ___ difficult: nobody finished it.", ["extremely", "absolutely", "slightly"], 0, "Normal adjective, strong: [extremely]."],
  ["I'm ___ tired. I think I'll go to bed early.", ["a bit", "absolutely", "a lot"], 0, "[a bit] + adjective."],
  ["The view from the top was ___ amazing.", ["absolutely", "very", "fairly"], 0, "Extreme adjective: [absolutely]."],
  ["It was ___ a long journey.", ["quite", "very", "too"], 0, "[quite a] + adjective + noun."],
  ["I like this song ___.", ["very much", "very", "absolutely"], 0, "With a verb: [very much]."],
  ["The film was ___ good, but not brilliant.", ["quite", "absolutely", "completely"], 0, "Medium strength: [quite]."],
  ["Their new house is ___ enormous.", ["absolutely", "very", "slightly"], 0, "Extreme adjective: [absolutely]."],
  ["She speaks English ___ well.", ["really", "absolutely", "a lot"], 0, "Before an adverb: [really]."],
  ["These jeans are ___ too small for me.", ["slightly", "very", "absolutely"], 0, "[slightly too] = un po' troppo."]
] });
P({ id: "add-gap", lesson: "adv-degree", title: "Very or absolutely?", type: "gap", belt: 3, instr: "Complete each sentence with very or absolutely.", items: [
  ["I'm ___ hungry.", [["very"]], "Normal adjective: [very]."], ["I'm ___ starving!", [["absolutely"]], "Extreme adjective: [absolutely]."],
  ["It's ___ cold today.", [["very"]], "Normal adjective: [very]."], ["It's ___ freezing!", [["absolutely"]], "Extreme adjective: [absolutely]."],
  ["The film was ___ good.", [["very"]], "Normal adjective: [very]."], ["The film was ___ brilliant!", [["absolutely"]], "Extreme adjective: [absolutely]."],
  ["After the race I was ___ tired.", [["very"]], "Normal adjective: [very]."], ["After the marathon I was ___ exhausted.", [["absolutely"]], "Extreme adjective: [absolutely]."],
  ["Their house is ___ big.", [["very"]], "Normal adjective: [very]."], ["Their house is ___ enormous.", [["absolutely"]], "Extreme adjective: [absolutely]."],
  ["She was ___ angry.", [["very"]], "Normal adjective: [very]."], ["He was ___ furious.", [["absolutely"]], "Extreme adjective: [absolutely]."]
] });
P({ id: "add-order", lesson: "adv-degree", type: "order", belt: 3, items: [
  ["quite / it / a / was / long / walk", ["It was quite a long walk.", "Was it quite a long walk?"], "[quite a] + adjective + noun."],
  ["absolutely / is / freezing / it / outside", ["It is absolutely freezing outside.", "Is it absolutely freezing outside?"], "[absolutely freezing]."],
  ["really / she / fast / speaks", ["She speaks really fast."], "[really] + adverb."],
  ["a / bit / tired / I'm / today", ["I'm a bit tired today.", "Today I'm a bit tired."], "[a bit tired]."],
  ["very / much / I / like / it", ["I like it very much."], "Verb + object + [very much]."]
] });
P({ id: "add-errors", lesson: "adv-degree", type: "correct", belt: 3, items: [
  ["It's very boiling in here.", ["It's absolutely boiling in here.", "It's really boiling in here.", "It is absolutely boiling in here."], "Extreme adjective: [absolutely] or [really]."],
  ["I'm very much hungry.", ["I'm very hungry.", "I am very hungry."], "Before an adjective: [very]."],
  ["It was a quite good film.", ["It was quite a good film."], "[quite a] + adjective + noun."],
  ["This pizza is too delicious!", ["This pizza is absolutely delicious!", "This pizza is really delicious!"], "Too means a problem: [absolutely] or [really]."],
  ["The film was absolutely interesting.", ["The film was very interesting.", "The film was really interesting.", "The film was extremely interesting."], "Normal adjective: [very]."],
  ["He speaks absolutely fast.", ["He speaks really fast.", "He speaks very fast.", "He speaks extremely fast."], "Before an adverb: [really] or [very]."]
] });
P({ id: "add-translate", lesson: "adv-degree", type: "translate", belt: 3, items: [
  T("Fuori si gela!", "", ["It's absolutely freezing outside!", "It's freezing outside!", "It's really freezing outside!", "It is freezing outside!"], "[absolutely freezing]."),
  T("Sono un po' stanco.", "", ["I'm a bit tired.", "I'm a little tired.", "I am a bit tired.", "I am a little tired."], "[a bit tired]."),
  T("Il concerto è stato assolutamente fantastico.", "", ["The concert was absolutely fantastic.", "The concert was absolutely brilliant.", "The concert was absolutely amazing.", "The concert was absolutely wonderful."], "[absolutely] + extreme adjective."),
  T("È stata una passeggiata piuttosto lunga.", "", ["It was quite a long walk.", "It was a fairly long walk.", "It was a rather long walk.", "It was rather a long walk."], "[quite a long walk]."),
  T("Mi piace molto questa canzone.", "", ["I like this song very much.", "I really like this song.", "I like this song a lot."], "[very much].")
] });

/* ---------- Comment and focus adverbs ---------- */
P({ id: "adc-mc", lesson: "adv-comment", type: "mc", belt: 3, items: [
  ["___, nobody was hurt in the accident.", ["Luckily", "Unfortunately", "Sadly"], 0, "Good news: [Luckily]."],
  ["She'll ___ be late: there's a lot of traffic.", ["probably", "probable", "possible"], 0, "Adverb in the middle: [probably]."],
  ["I play the piano, and I ___ play the guitar.", ["also", "too", "as well"], 0, "In the middle: [also]."],
  ["I play the piano, and I play the guitar ___.", ["too", "also", "even"], 0, "At the end: [too]."],
  ["He works every day, ___ on Sundays.", ["even", "too", "as well"], 0, "Surprise: [even] = perfino."],
  ["___, I'm not French – I'm Belgian.", ["Actually", "Currently", "Now"], 0, "[Actually] = in realtà."],
  ["I ___ have two euros: I can't buy a sandwich.", ["only", "even", "also"], 0, "[only] = solo."],
  ["___ it'll be sunny tomorrow – we want to go to the beach.", ["Hopefully", "Luckily", "Actually"], 0, "[Hopefully] = speriamo che."],
  ["He ___ won't come – he's ill.", ["probably", "probable", "sure"], 0, "Negative: [probably] before won't."],
  ["She's ___ the best player in the team: nobody scores more goals.", ["definitely", "definite", "certain"], 0, "Adverb: [definitely]."]
] });
P({ id: "adc-gap", lesson: "adv-comment", title: "Also, too or even?", type: "gap", belt: 3, instr: "Complete each sentence with also, too or even.", items: [
  ["I speak English, and I ___ speak a little German.", [["also"]], "In the middle: [also]."],
  ["I speak English and a little German ___.", [["too"]], "At the end: [too]."],
  ["Everybody came to the party – ___ my grandparents!", [["even"]], "Surprise: [even]."],
  ["My sister loves rock music, and I love it ___.", [["too"]], "At the end: [too]."],
  ["Marco is coming, and Giulia is ___ coming.", [["also"]], "After be / the auxiliary: [also]."],
  ["It's so cold that ___ the sea is frozen!", [["even"]], "Surprise: [even]."]
] });
P({ id: "adc-order", lesson: "adv-comment", type: "order", belt: 3, items: [
  ["probably / she'll / late / be", ["She'll probably be late."], "[probably] in the middle."],
  ["unfortunately / closed / the / was / shop", ["Unfortunately the shop was closed.", "The shop was unfortunately closed."], "Opinion adverb at the beginning."],
  ["also / I / play / the / guitar", ["I also play the guitar."], "[also] before the main verb."],
  ["even / my / grandma / has / a / smartphone", ["Even my grandma has a smartphone."], "[even] before the word it points to."],
  ["too / I / jazz / like", ["I like jazz too."], "[too] at the end."]
] });
P({ id: "adc-errors", lesson: "adv-comment", type: "correct", belt: 3, items: [
  ["Actually I'm living in Milan, but next year I'm moving to Rome.", ["At the moment I'm living in Milan, but next year I'm moving to Rome.", "Currently I'm living in Milan, but next year I'm moving to Rome.", "At the moment, I'm living in Milan, but next year I'm moving to Rome.", "Currently, I'm living in Milan, but next year I'm moving to Rome."], "‘Attualmente’ = [at the moment] / currently."],
  ["She will come probably.", ["She will probably come.", "She'll probably come."], "[probably] in the middle."],
  ["I play also tennis.", ["I also play tennis.", "I play tennis too."], "[also] before the main verb."],
  ["I also like pizza too.", ["I like pizza too.", "I also like pizza."], "[also] or [too], not both."],
  ["She doesn't probably know.", ["She probably doesn't know."], "Negative: [probably] before the auxiliary."]
] });
P({ id: "adc-translate", lesson: "adv-comment", type: "translate", belt: 3, items: [
  T("Per fortuna, nessuno si è fatto male.", "", ["Luckily, nobody was hurt.", "Fortunately, nobody was hurt.", "Luckily, no one was hurt.", "Fortunately, no one was hurt.", "Luckily nobody was hurt.", "Fortunately nobody was hurt."], "[Luckily] / [Fortunately]."),
  T("In realtà non sono stanco.", "", ["Actually, I'm not tired.", "Actually I'm not tired.", "I'm not actually tired.", "Actually, I am not tired."], "[Actually]."),
  T("Probabilmente domani pioverà.", "", ["It will probably rain tomorrow.", "It'll probably rain tomorrow.", "Tomorrow it will probably rain.", "It's probably going to rain tomorrow."], "[probably]."),
  T("Anch'io suono la chitarra.", "", ["I play the guitar too.", "I also play the guitar.", "I play the guitar as well."], "[too] / [also]."),
  T("Perfino mio nonno usa WhatsApp.", "", ["Even my grandfather uses WhatsApp.", "Even my grandad uses WhatsApp.", "Even my grandpa uses WhatsApp."], "[Even].")
] });

/* ---------- Mixed review of the whole section ---------- */
P({ id: "mix-mc", lesson: "review", title: "Mixed adjectives and adverbs", type: "mc", belt: 3, items: [
  ["This is ___ film I've ever seen.", ["the funniest", "the most funny", "funnier"], 0, "Superlative: [the funniest]."],
  ["She speaks English ___ than her brother.", ["more fluently", "more fluent", "fluentlier"], 0, "Comparative adverb: [more fluently]."],
  ["My bag isn't as heavy ___ yours.", ["as", "than", "like"], 0, "Not as … [as]."],
  ["You look ___. Are you OK?", ["worried", "worriedly", "worrying"], 0, "Look + adjective; how you feel: [worried]."],
  ["It's ___ freezing today!", ["absolutely", "very", "much"], 0, "Extreme adjective: [absolutely]."],
  ["There were ___ people at the concert than last year.", ["fewer", "less", "least"], 0, "Plural noun: [fewer]."],
  ["The test was ___ easier than I expected.", ["much", "very", "more"], 0, "[much] + comparative."],
  ["We met two years ___.", ["ago", "since", "last"], 0, "Period + [ago]."],
  ["The more you practise, ___ you play.", ["the better", "better", "the best"], 0, "[The more …, the better …]."],
  ["He works ___ – he never stops!", ["hard", "hardly", "hardest"], 0, "[hard] = sodo."],
  ["My new phone is the same ___ yours.", ["as", "like", "than"], 0, "[the same as]."],
  ["She drives ___ of all my friends.", ["the most carefully", "the most careful", "more carefully"], 0, "Superlative adverb: [the most carefully]."],
  ["It was ___ a good idea!", ["such", "so", "very"], 0, "[such a] + adjective + noun."],
  ["I'm not old ___ to drive.", ["enough", "too", "so"], 0, "Adjective + [enough] + to."],
  ["I ___ go to the cinema on Saturdays.", ["usually", "usual", "usualy"], 0, "Adverb of frequency: [usually]."]
] });
P({ id: "mix-errors", lesson: "review", title: "Mixed adjectives and adverbs", type: "correct", belt: 3, items: [
  ["This is the most cheap hotel in town.", ["This is the cheapest hotel in town."], "One syllable: [the cheapest]."],
  ["He plays the guitar very good.", ["He plays the guitar very well."], "good → [well]."],
  ["I'm not as tall than my brother.", ["I'm not as tall as my brother.", "I am not as tall as my brother."], "Not as … [as]."],
  ["The exercises are getting more and more easy.", ["The exercises are getting easier and easier."], "[easier and easier]."],
  ["There are less shops in the centre now.", ["There are fewer shops in the centre now."], "Plural noun: [fewer]."],
  ["You look nervously.", ["You look nervous."], "Look + adjective."],
  ["She drinks always tea in the morning.", ["She always drinks tea in the morning."], "[always] before the main verb."],
  ["It was very freezing last night.", ["It was absolutely freezing last night.", "It was really freezing last night."], "Extreme adjective: [absolutely]."],
  ["This film is boring than the book.", ["This film is more boring than the book."], "[more boring than]."],
  ["He's the best player of the team.", ["He's the best player in the team.", "He is the best player in the team."], "A group: [in]."],
  ["I'm going to home now.", ["I'm going home now.", "I am going home now."], "[go home]."],
  ["It was such boring film.", ["It was such a boring film."], "[such a] + adjective + noun."]
] });
P({ id: "mix-rewrite", lesson: "review", title: "Mixed adjectives and adverbs", type: "rewrite", belt: 3, instr: "Rewrite each sentence so that it means the same. Use the word in capitals.", items: [
  ["Nobody in the class is taller than Marco. (TALLEST)", ["Marco is the tallest in the class.", "Marco is the tallest person in the class.", "Marco is the tallest student in the class.", "Marco is the tallest boy in the class."], "[the tallest in]."],
  ["My car is cheaper than yours. (EXPENSIVE)", ["My car is less expensive than yours.", "Your car is more expensive than mine."], "[less expensive] / [more expensive]."],
  ["She is a careful driver. (CAREFULLY)", ["She drives carefully."], "Adjective + noun → verb + adverb."],
  ["He's a good swimmer. (WELL)", ["He swims well.", "He can swim well."], "good swimmer → [swims well]."],
  ["I've never seen such a good film. (BEST)", ["It's the best film I've ever seen.", "This is the best film I've ever seen.", "It is the best film I have ever seen.", "This is the best film I have ever seen.", "That's the best film I've ever seen."], "[the best … I've ever seen]."],
  ["Tom and Sam are the same height. (AS)", ["Tom is as tall as Sam.", "Sam is as tall as Tom."], "[as tall as]."],
  ["The bus is slower than the train. (FAST)", ["The bus isn't as fast as the train.", "The bus is not as fast as the train."], "[not as fast as]."],
  ["When you practise more, you get better. (THE)", ["The more you practise, the better you get.", "The more you practice, the better you get."], "[The more …, the better …]."]
] });
P({ id: "mix-translate", lesson: "review", title: "Mixed adjectives and adverbs", type: "translate", belt: 3, items: [
  T("È la città più bella che abbia mai visitato.", "", ["It's the most beautiful city I've ever visited.", "It is the most beautiful city I have ever visited.", "It's the most beautiful city I have ever visited.", "This is the most beautiful city I've ever visited."], "[the most beautiful … I've ever visited]."),
  T("Mio fratello guida più velocemente di mio padre.", "", ["My brother drives faster than my father.", "My brother drives faster than my dad.", "My brother drives more quickly than my dad.", "My brother drives more quickly than my father."], "[faster than]."),
  T("Questo esercizio non è difficile come sembra.", "", ["This exercise isn't as difficult as it looks.", "This exercise is not as difficult as it looks.", "This exercise isn't as difficult as it seems.", "This exercise isn't as hard as it looks.", "This exercise isn't as hard as it seems."], "[not as difficult as]."),
  T("Sembri molto stanco.", "", ["You look very tired.", "You look really tired.", "You seem very tired.", "You seem really tired."], "Look + adjective."),
  T("Di solito arrivo in anticipo.", "", ["I usually arrive early.", "I'm usually early.", "I usually get there early.", "I am usually early."], "[usually] + verb; [early]."),
  T("Più studio, meno capisco!", "", ["The more I study, the less I understand!"], "[The more …, the less …]."),
  T("Ci sono meno macchine di dieci anni fa.", "", ["There are fewer cars than ten years ago.", "There are fewer cars than there were ten years ago."], "[fewer] + plural noun; [ago]."),
  T("Lei è di gran lunga la studentessa migliore della classe.", "", ["She's by far the best student in the class.", "She is by far the best student in the class.", "She's by far the best student in her class.", "She is by far the best student in her class."], "[by far the best … in].")
] });
P({ id: "mix-text", lesson: "review", type: "text", belt: 3, title: "A weekend in London",
  instr: "Read the whole text first, then complete each gap with the correct form of the word in brackets, or with one word where there is no word in brackets.",
  parts: [["#", "A weekend in London"],
    ["", "Last weekend I visited London with my cousin Sara. It was {1} (cold) than in Brescia, but the city was {2} (beautiful) than I had imagined. We stayed in a small hotel near Hyde Park: it wasn't as comfortable {3} the hotels in the guidebook, but it was {4} (cheap) place we could find."],
    ["", "On Saturday we walked {5} (slow) along the river and visited the British Museum, {6} (big) museum I've ever seen. Sara reads maps much {7} (good) than me, so she chose the way. In the evening we were {8} (absolute) exhausted."],
    ["", "On Sunday it rained {9} (heavy), so we went to a musical. The tickets were {10} (expensive) than in Italy, but the show was fantastic. London is {11} (exciting) city I know, and the {12} (much) I see it, the more I love it."]],
  gaps: [[["colder"], "One syllable: [colder]."], [["more beautiful"], "Long adjective: [more beautiful]."], [["as"], "Not as … [as]."], [["the cheapest"], "Superlative: [the cheapest]."],
    [["slowly"], "After a verb: adverb, [slowly]."], [["the biggest", "the largest"], "Superlative: [the biggest]."], [["better"], "well → [better]."], [["absolutely"], "Extreme adjective: [absolutely]."],
    [["heavily"], "After a verb: adverb, [heavily]."], [["more expensive"], "Long adjective: [more expensive]."], [["the most exciting"], "Superlative: [the most exciting]."], [["more"], "[The more …, the more …]."]] });
