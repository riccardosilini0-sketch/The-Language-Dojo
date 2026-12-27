/* Topic Vocabulary — practice for the topics of lessons-3.js (part 2). Same formats as practice-1.js. */

/* ---------- relationships ---------- */
P({ id: "rel-gap", lesson: "relationships", type: "gap", belt: 3, instr: "Complete with a word or phrase about relationships.", items: [
  ["They've been going ___ for six months.", [["out"]], "[go out with] = stare con."],
  ["He ___ on the beach with a ring. She said yes!", [["proposed"]], "[propose]."],
  ["They got ___ last year and the wedding is in May.", [["engaged"]], "[get engaged]."],
  ["We had a terrible row, but we made ___ the next day.", [["up"]], "[make up] = fare pace."],
  ["After ten years together, they decided to split ___.", [["up"]], "[split up] = separarsi."],
  ["I've lost ___ with most of my school friends.", [["touch", "contact"]], "[lose touch] = perdersi di vista."],
  ["It took her a year to get ___ him.", [["over"]], "[get over] someone."],
  ["We have a lot in ___: we both love jazz and cooking.", [["common"]], "[have a lot in common]."]
] });
P({ id: "rel-mc", lesson: "relationships", type: "mc", belt: 3, items: [
  ["She ___ an Australian last summer.", ["married", "married with", "married to"], 0, "[marry] someone."],
  ["The ___ was in a castle – 200 guests!", ["wedding", "marriage", "engagement"], 0, "Ceremony: [wedding]."],
  ["They've had a happy ___ for forty years.", ["marriage", "wedding", "married"], 0, "Relationship: [marriage]."],
  ["My parents ___ all the time about money.", ["argue", "discuss", "debate"], 0, "Litigare = [argue]."],
  ["I've ___ him since primary school.", ["known", "know", "knew"], 0, "Present perfect + since: [have known]."],
  ["He ___ her out for dinner.", ["asked", "invited at", "called"], 0, "[ask someone out]."],
  ["Can I ___ you? You won't tell anyone?", ["trust", "believe in to", "confide"], 0, "[trust] = fidarsi di."],
  ["They went on their ___ to the Maldives.", ["honeymoon", "honey moon trip", "wedding travel"], 0, "[honeymoon]."],
  ["My new neighbour is really ___.", ["nice", "sympathetic", "simpatic"], 0, "Simpatico = [nice]."]
] });
P({ id: "rel-correct", lesson: "relationships", type: "correct", belt: 4, items: [
  ["She is married with a doctor.", ["She is married to a doctor.", "She's married to a doctor."], "[married to]."],
  ["We are engaged since June.", ["We have been engaged since June.", "We've been engaged since June."], "Present perfect + [since]."],
  ["I discussed with my boyfriend last night.", ["I argued with my boyfriend last night.", "I had an argument with my boyfriend last night.", "I had a row with my boyfriend last night."], "Litigare = [argue]."],
  ["The marriage is next Saturday at 11.", ["The wedding is next Saturday at 11."], "Ceremony: [wedding]."],
  ["He left me with a message.", ["He broke up with me by text.", "He dumped me by text.", "He broke up with me by message."], "[break up with] someone [by text]."],
  ["We stay together from three years.", ["We have been together for three years.", "We've been together for three years."], "[have been together for]."]
] });
P({ id: "rel-halves", lesson: "relationships", type: "halves", belt: 3, instr: "Match the two halves.",
  left: ["It was love", "I've never been", "She let", "They moved", "We celebrated our tenth", "Don't be"],
  right: ["in together after a year.", "at first sight.", "jealous – he's just a friend!", "on a blind date.", "wedding anniversary in Paris.", "me down: she promised to come."],
  answers: ["b", "d", "f", "a", "e", "c"],
  why: ["[love at first sight].", "[blind date].", "[let someone down] = deludere.", "[move in together].", "[anniversary].", "[jealous] = geloso."] });

/* ---------- the senses ---------- */
P({ id: "sen-mc", lesson: "senses", type: "mc", belt: 3, items: [
  ["This soup tastes ___.", ["delicious", "deliciously", "of delicious"], 0, "Sense verb + [adjective]."],
  ["___ at that rainbow!", ["Look", "See", "Watch"], 0, "Pay attention to something still: [look at]."],
  ["Did you ___ the match last night?", ["watch", "look", "see at"], 0, "Something moving: [watch]."],
  ["Can you ___ me? The line is bad.", ["hear", "listen", "listen to"], 0, "The sound reaches you: [hear]."],
  ["I love ___ to podcasts in the car.", ["listening", "hearing", "hearing to"], 0, "[listen to]."],
  ["Your idea ___ great!", ["sounds", "listens", "hears"], 0, "From what I hear: [sounds]."],
  ["The kitchen ___ of fresh bread.", ["smells", "smells like of", "perfumes"], 0, "[smell of] + noun."],
  ["This cream ___ very soft on your skin.", ["feels", "touches", "senses"], 0, "[feel] + adjective."]
] });
P({ id: "sen-sort", lesson: "senses", type: "sort", belt: 3, instr: "Which sense do these words describe?", cats: ["sight", "hearing", "taste", "touch"], items: [
  ["bright", 0, "Sight."], ["glance", 0, "Sight."], ["stare", 0, "Sight."],
  ["whisper", 1, "Hearing."], ["loud", 1, "Hearing."], ["overhear", 1, "Hearing."],
  ["bitter", 2, "Taste."], ["bland", 2, "Taste."], ["sour", 2, "Taste."],
  ["rough", 3, "Touch."], ["sticky", 3, "Touch."], ["smooth", 3, "Touch."]
] });
P({ id: "sen-gap", lesson: "senses", type: "gap", belt: 3, instr: "Complete with a sense word.", items: [
  ["I can't see without my glasses: I'm short-___.", [["sighted"]], "[short-sighted] = miope."],
  ["Speak up! My grandad is a bit ___.", [["deaf"]], "[deaf] = sordo."],
  ["These chilli crisps are really ___: I need some water!", [["spicy", "hot"]], "[spicy]."],
  ["The soup is ___ – it needs more salt.", [["bland", "tasteless"]], "[bland] = insipido."],
  ["Why are you ___ at me like that? Have I got something on my face?", [["staring"]], "[stare] = fissare."],
  ["The dog ___ the bag, looking for food.", [["sniffed", "smelled", "smelt"]], "[sniff] = annusare."],
  ["The table is ___ – someone spilt juice on it.", [["sticky", "wet"]], "[sticky] = appiccicoso."],
  ["I ___ them talking about the party, so it's not a surprise any more.", [["overheard", "heard"]], "[overhear] = sentire per caso."]
] });
P({ id: "sen-translate", lesson: "senses", type: "translate", belt: 4, items: [
  T("Ha un profumo delizioso.", "", ["It smells delicious.", "That smells delicious.", "It smells great."], "[smell] + adjective."),
  T("Hai la voce stanca.", "", ["You sound tired."], "[sound] + adjective."),
  T("Sembra che stia per piovere.", "", ["It looks like rain.", "It looks like it's going to rain.", "It looks as if it's going to rain."], "[look like]."),
  T("Non ti sento.", "", ["I can't hear you.", "I cannot hear you."], "[can't hear]."),
  T("Questa coperta è morbida.", "", ["This blanket is soft.", "This blanket feels soft."], "[soft]."),
  T("Guarda questa foto!", "", ["Look at this photo!", "Look at this picture!"], "[look at].")
] });

/* ---------- celebrations ---------- */
P({ id: "cel-gap", lesson: "celebrations", type: "gap", belt: 2, instr: "Complete with a word about celebrations.", items: [
  ["We watched the ___ over the river at midnight.", [["fireworks"]], "[fireworks]."],
  ["Blow out the ___ and make a wish!", [["candles"]], "[candles] = candeline."],
  ["I still have to ___ her present.", [["wrap"]], "[wrap] = incartare."],
  ["Let's make a ___ to the bride and groom!", [["toast"]], "[make a toast]."],
  ["We're having a ___ party: Marta doesn't know anything!", [["surprise"]], "[surprise party]."],
  ["___ on your new job!", [["Congratulations"]], "[Congratulations on]."],
  ["How many ___ are coming to the wedding?", [["guests", "people"]], "[guests] = invitati."],
  ["They got me a ___ for a bookshop – I can choose what I want.", [["voucher", "gift card"]], "[voucher] = buono."]
] });
P({ id: "cel-mc", lesson: "celebrations", type: "mc", belt: 2, items: [
  ["___ Christmas!", ["Merry", "Good", "Nice"], 0, "[Merry Christmas]."],
  ["We ___ a party for Dad's fiftieth.", ["threw", "made", "did"], 0, "[throw a party]."],
  ["My grandparents celebrated their 50th wedding ___.", ["anniversary", "birthday", "wedding"], 0, "[anniversary]."],
  ["Easter Monday is a bank ___ in the UK.", ["holiday", "feast", "rest"], 0, "[bank holiday]."],
  ["We need ___ and balloons for the party.", ["decorations", "decors", "ornaments of"], 0, "[decorations]."],
  ["Congratulations ___ your engagement!", ["on", "for", "to"], 0, "[congratulations on]."],
  ["Everyone ___ up as superheroes for Carnival.", ["dressed", "wore", "put"], 0, "[dress up] = travestirsi."],
  ["We always get ___ as a family on Christmas Day.", ["together", "meet", "reunited"], 0, "[get together]."]
] });
P({ id: "cel-correct", lesson: "celebrations", type: "correct", belt: 3, items: [
  ["Good Christmas to everybody!", ["Merry Christmas to everybody!", "Happy Christmas to everybody!", "Merry Christmas everybody!"], "[Merry / Happy] Christmas."],
  ["We made a big party for my birthday.", ["We had a big party for my birthday.", "We threw a big party for my birthday."], "[have / throw] a party."],
  ["Congratulation for your exam!", ["Congratulations on your exam!", "Congratulations on passing your exam!"], "[Congratulations on]."],
  ["I received many gifts at my birthday.", ["I got a lot of presents for my birthday.", "I received a lot of presents for my birthday.", "I got many presents for my birthday."], "[for] my birthday."],
  ["Many auguri, Sara!", ["Happy birthday, Sara!", "Best wishes, Sara!"], "Auguri = [Happy birthday / Best wishes]."],
  ["They invited me at their wedding.", ["They invited me to their wedding."], "[invite to]."]
] });
P({ id: "cel-text", lesson: "celebrations", type: "text", belt: 3, title: "A party to remember", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A party to remember"],
    ["", "For my grandma's eightieth birthday, we decided to {1} a surprise party. My cousins sent the {2} to forty friends and relatives, and my sister and I put up the {3}: balloons, lights and a huge banner."],
    ["", "When Grandma opened the door, everyone shouted 'Happy birthday!' She cried with joy. Then she blew {4} the candles on her cake and made a {5}. My uncle made a {6} and we all raised our glasses: '{7}!' We gave her a photo album as a {8}, and she said it was the best day of her life."]
  ],
  gaps: [
    [["throw", "have", "organise", "organize", "hold", "plan"], "[throw a party]."],
    [["invitations", "invites"], "[invitations]."],
    [["decorations"], "[decorations]."],
    [["out"], "[blow out]."],
    [["wish"], "[make a wish]."],
    [["toast", "speech"], "[make a toast]."],
    [["Cheers"], "[Cheers!]"],
    [["present", "gift"], "[present / gift]."]
  ] });

/* ---------- clothes and fashion ---------- */
P({ id: "clo-mc", lesson: "clothes", type: "mc", belt: 2, items: [
  ["These jeans don't ___ me: they're too small.", ["fit", "suit", "match"], 0, "Size: [fit]."],
  ["That colour really ___ you.", ["suits", "fits", "matches"], 0, "Looks good on you: [suit]."],
  ["Your bag ___ your shoes perfectly.", ["matches", "suits", "fits"], 0, "Go together: [match]."],
  ["She's ___ a red dress tonight.", ["wearing", "dressing", "bringing"], 0, "[wear]."],
  ["Can I ___ these trainers, please?", ["try on", "prove", "test on"], 0, "[try on]."],
  ["___ your coat – it's cold.", ["Put on", "Wear on", "Dress"], 0, "Action: [put on]."],
  ["My jumper ___ in the washing machine.", ["shrank", "shrinked", "reduced"], 0, "shrink – [shrank] – shrunk."],
  ["I need a new ___ of trousers.", ["pair", "couple", "piece"], 0, "[a pair of] trousers."],
  ["I went shopping, but none of the jeans ___ me.", ["fitted", "suited", "matched"], 0, "The right size: [fit] (suit = look good on)."]
] });
P({ id: "clo-sort", lesson: "clothes", type: "sort", belt: 2, instr: "Pattern, material or part of a piece of clothing?", cats: ["pattern", "material", "part"], items: [
  ["striped", 0, "Pattern."], ["checked", 0, "Pattern."], ["flowery", 0, "Pattern."], ["polka-dot", 0, "Pattern."],
  ["silk", 1, "Material."], ["denim", 1, "Material."], ["leather", 1, "Material."], ["wool", 1, "Material."],
  ["sleeve", 2, "Part."], ["collar", 2, "Part."], ["hood", 2, "Part."], ["zip", 2, "Part."]
] });
P({ id: "clo-gap", lesson: "clothes", type: "gap", belt: 2, instr: "Complete with a word about clothes.", items: [
  ["I'm going to get ___ before dinner: I'm still in my gym clothes.", [["changed"]], "[get changed]."],
  ["Do ___ your coat – it's windy.", [["up"]], "[do up] = allacciare."],
  ["Please ___ up your clothes – don't leave them on the floor.", [["hang"]], "[hang up]."],
  ["It's a wedding, so we have to dress ___.", [["up"]], "[dress up]."],
  ["There's a ___ on your shirt – is it coffee?", [["stain"]], "[stain] = macchia."],
  ["I prefer ___ clothes: jeans and a T-shirt.", [["casual"]], "[casual]."],
  ["She only wears ___ clothes: Gucci, Prada…", [["designer"]], "[designer clothes]."],
  ["I can't do up my shirt: a ___ is missing.", [["button"]], "[button]."]
] });
P({ id: "clo-correct", lesson: "clothes", type: "correct", belt: 3, items: [
  ["I'm dressing a new jacket today.", ["I'm wearing a new jacket today.", "I am wearing a new jacket today."], "[wear]."],
  ["This shirt stays very well on you.", ["This shirt suits you very well.", "This shirt looks very good on you."], "[suit]."],
  ["Can I prove the black shoes?", ["Can I try on the black shoes?", "Can I try the black shoes on?"], "[try on]."],
  ["I bought a jeans.", ["I bought a pair of jeans.", "I bought some jeans."], "[a pair of] jeans."],
  ["Take off you the shoes, please.", ["Take off your shoes, please.", "Take your shoes off, please."], "[take off your shoes]."],
  ["These trousers are too large for me.", ["These trousers are too big for me.", "These trousers are too loose for me."], "Too large (taglia) = [too big]."]
] });

/* ---------- time, dates and numbers ---------- */
P({ id: "tn-mc", lesson: "time-numbers", type: "mc", belt: 1, items: [
  ["8.15 = It's ___ eight.", ["quarter past", "quarter to", "half past"], 0, "[quarter past]."],
  ["7.45 = It's ___ eight.", ["quarter to", "quarter past", "half to"], 0, "[quarter to]."],
  ["9.30 = It's ___ nine.", ["half past", "half to", "half"], 0, "[half past]."],
  ["Two weeks = a ___.", ["fortnight", "fourteen", "bi-week"], 0, "[fortnight]."],
  ["Ten years = a ___.", ["decade", "century", "decennial"], 0, "[decade]."],
  ["1,000,000,000 = a ___.", ["billion", "million", "milliard"], 0, "[billion] = miliardo."],
  ["Seven is an ___ number.", ["odd", "even", "unequal"], 0, "[odd] = dispari."],
  ["The train left exactly ___ time.", ["on", "in", "at"], 0, "[on time] = puntuale."]
] });
P({ id: "tn-gap", lesson: "time-numbers", type: "gap", belt: 1, instr: "Complete with a word about time and numbers.", items: [
  ["My birthday is ___ the 12th of June.", [["on"]], "[on] + date."],
  ["She was born in the nineteen-___ (1990s).", [["nineties"]], "[the nineties]."],
  ["We'll see you in two days' ___.", [["time"]], "[in two days' time]."],
  ["About a ___ of the students (33%) cycle to school.", [["third"]], "[a third]."],
  ["Prices went up by ten per ___.", [["cent"]], "[per cent]."],
  ["Two ___ people came to the festival (2,000).", [["thousand"]], "[thousand] (no -s)."],
  ["The ___ before yesterday was Monday.", [["day"]], "[the day before yesterday]."],
  ["Ten divided ___ two equals five.", [["by"]], "[divided by]."]
] });
P({ id: "tn-correct", lesson: "time-numbers", type: "correct", belt: 2, items: [
  ["It's eight and a quarter.", ["It's quarter past eight.", "It's a quarter past eight.", "It is quarter past eight."], "[quarter past]."],
  ["Three hundreds people.", ["Three hundred people."], "[hundred] (no -s)."],
  ["The concert is the 5 of May.", ["The concert is on the fifth of May.", "The concert is on May the fifth.", "The concert is on 5th May."], "[on] + ordinal."],
  ["It costs two comma five euros.", ["It costs two point five euros.", "It costs two euros fifty."], "Decimal: [point]."],
  ["We'll meet in the weekend.", ["We'll meet at the weekend.", "We'll meet on the weekend."], "[at the weekend] (BrE)."],
  ["I waited for half hour.", ["I waited for half an hour."], "[half an hour]."]
] });
P({ id: "tn-translate", lesson: "time-numbers", type: "translate", belt: 2, items: [
  T("Sono le sette meno un quarto.", "", ["It's quarter to seven.", "It's a quarter to seven.", "It is quarter to seven."], "[quarter to]."),
  T("Il film comincia alle otto e mezza.", "", ["The film starts at half past eight.", "The movie starts at half past eight.", "The film begins at half past eight."], "[half past]."),
  T("Torno tra due settimane.", "", ["I'll be back in two weeks.", "I'll be back in a fortnight.", "I'll come back in two weeks.", "I'll be back in two weeks' time."], "[in a fortnight / in two weeks]."),
  T("Sono nato nel 2008.", "", ["I was born in 2008."], "[was born in]."),
  T("Metà della classe è assente.", "", ["Half the class is absent.", "Half of the class is absent.", "Half the class are absent."], "[half]."),
  T("Siamo arrivati in tempo per la cena.", "", ["We arrived in time for dinner.", "We got there in time for dinner.", "We arrived in time for supper."], "[in time].")
] });

/* ---------- describing objects ---------- */
P({ id: "obj-gap", lesson: "objects", type: "gap", belt: 3, instr: "Complete with a word for describing objects.", items: [
  ["The table is made ___ glass.", [["of"]], "[made of]."],
  ["It's a small ___ box – a perfect square.", [["square"]], "[square]."],
  ["Be careful, that knife is very ___.", [["sharp"]], "[sharp] = tagliente."],
  ["This rucksack is ___, so your things stay dry in the rain.", [["waterproof"]], "[waterproof]."],
  ["How much does your suitcase ___?", [["weigh"]], "[weigh] (verb)."],
  ["It's a kind of brush – you use it ___ clean bottles.", [["to"]], "[use it to + verb]."],
  ["The road is too ___ for two cars.", [["narrow"]], "[narrow]."],
  ["I bought a ___ of honey at the market.", [["jar"]], "[a jar of]."]
] });
P({ id: "obj-mc", lesson: "objects", type: "mc", belt: 3, items: [
  ["Paper is made ___ wood.", ["from", "of", "by"], 0, "The material has changed: [made from]."],
  ["It's used for ___ letters.", ["opening", "open", "to open"], 0, "[used for + -ing]."],
  ["A football is ___.", ["round", "flat", "square"], 0, "[round]."],
  ["Toothpaste comes in a ___.", ["tube", "jar", "can"], 0, "[a tube of]."],
  ["The box is very ___ – I can't lift it.", ["heavy", "thick", "hard"], 0, "[heavy]."],
  ["My phone is brand ___ – I got it yesterday.", ["new", "fresh", "young"], 0, "[brand new]."],
  ["Glass is ___: it breaks easily.", ["fragile", "flexible", "fragrant"], 0, "[fragile]."],
  ["What's the ___ of the room? – Five metres by four.", ["size", "large", "big"], 0, "[size]."]
] });
P({ id: "obj-sort", lesson: "objects", type: "sort", belt: 3, instr: "Shape, material or container?", cats: ["shape", "material", "container"], items: [
  ["oval", 0, "Shape."], ["triangular", 0, "Shape."], ["rectangular", 0, "Shape."], ["pointed", 0, "Shape."],
  ["steel", 1, "Material."], ["cardboard", 1, "Material."], ["rubber", 1, "Material."], ["stone", 1, "Material."],
  ["carton", 2, "Container."], ["packet", 2, "Container."], ["basket", 2, "Container."], ["tin", 2, "Container."]
] });
P({ id: "obj-correct", lesson: "objects", type: "correct", belt: 4, items: [
  ["The chair is made in wood.", ["The chair is made of wood.", "The chair is wooden."], "[made of]."],
  ["It's used for cut paper.", ["It's used for cutting paper.", "It is used for cutting paper.", "It's used to cut paper."], "[used for + -ing]."],
  ["How much does the box weight?", ["How much does the box weigh?"], "Verb: [weigh]."],
  ["This street is very tight.", ["This street is very narrow."], "[narrow]."],
  ["I'd like a glass of jam.", ["I'd like a jar of jam.", "I would like a jar of jam."], "[jar]."],
  ["It's a sort of a big spoon.", ["It's a sort of big spoon.", "It's a kind of big spoon."], "[a sort of] + noun (no second article)."]
] });

/* ---------- signs and notices ---------- */
P({ id: "sign-mc", lesson: "signs", type: "mc", belt: 3, items: [
  ["OUT OF ORDER means…", ["the machine doesn't work.", "the shop is closed.", "you must wait in a queue."], 0, "[out of order] = guasto."],
  ["SOLD OUT means…", ["there are no tickets left.", "everything is half price.", "the shop is closing down."], 0, "[sold out] = esaurito."],
  ["STAFF ONLY means…", ["customers can't go in.", "the staff are on holiday.", "you need to ask for help."], 0, "[staff only]."],
  ["MIND THE GAP means…", ["be careful of the space between the train and the platform.", "don't stand near the doors.", "the train is late."], 0, "[mind] = fare attenzione a."],
  ["KEEP OFF THE GRASS means…", ["don't walk on the grass.", "don't cut the grass.", "the grass is wet."], 0, "[keep off]."],
  ["VACANCIES (on a hotel) means…", ["there are free rooms.", "the hotel is full.", "the hotel needs staff."], 0, "Hotel: [vacancies] = camere libere."],
  ["DO NOT EXCEED THE STATED DOSE means…", ["don't take more than the label says.", "take the medicine twice a day.", "ask your doctor first."], 0, "[exceed] = superare."],
  ["ADMISSION FREE means…", ["you don't pay to go in.", "you can leave when you want.", "you need a ticket."], 0, "[admission free]."]
] });
P({ id: "sign-halves", lesson: "signs", type: "halves", belt: 3, instr: "Complete each sign.",
  left: ["Mind your", "Keep out of reach", "Shake well", "Beware", "Please queue", "Handle with", "Closed for", "Fasten your"],
  right: ["of the dog.", "care.", "head.", "seat belt.", "of children.", "before use.", "refurbishment.", "here."],
  answers: ["c", "e", "f", "a", "h", "b", "g", "d"],
  why: ["[Mind your head].", "[Keep out of reach of children].", "[Shake well before use].", "[Beware of the dog].", "[Please queue here].", "[Handle with care].", "[Closed for refurbishment].", "[Fasten your seat belt]."] });
P({ id: "sign-gap", lesson: "signs", type: "gap", belt: 3, instr: "Complete the sign with one word.", items: [
  ["NO ___ (you can't leave your car here)", [["parking"]], "[No parking]."],
  ["DO NOT ___ (on a hotel door)", [["disturb"]], "[Do not disturb]."],
  ["CAUTION: ___ FLOOR", [["wet", "slippery"]], "[wet floor]."],
  ["LOST ___ (for things people have lost)", [["property"]], "[lost property]."],
  ["BUY ONE, GET ONE ___", [["free"]], "[buy one get one free]."],
  ["KEEP ___ (on food)", [["refrigerated", "cool"]], "[keep refrigerated]."],
  ["OPENING ___: 9 am – 5 pm", [["hours", "times"]], "[opening hours]."],
  ["PRIORITY ___ (for elderly people on a bus)", [["seat", "seats", "seating"]], "[priority seat]."]
] });
P({ id: "sign-correct", lesson: "signs", type: "correct", belt: 4, items: [
  ["Attention to the dog!", ["Beware of the dog!"], "[Beware of the dog]."],
  ["Mind to the step.", ["Mind the step."], "[Mind] + noun."],
  ["Prohibited to smoke.", ["No smoking.", "Smoking is prohibited.", "Smoking prohibited."], "[No smoking]."],
  ["The machine is out of service order.", ["The machine is out of order."], "[out of order]."],
  ["Free entrance for children.", ["Admission free for children.", "Free admission for children.", "Free entry for children."], "[Free admission / entry]."],
  ["It's prohibited to walk on the grass.", ["Keep off the grass.", "Walking on the grass is prohibited."], "[Keep off the grass]."]
] });

/* ---------- everyday problems ---------- */
P({ id: "prob-mc", lesson: "problems", type: "mc", belt: 3, items: [
  ["Our car ___ on the motorway.", ["broke down", "broke up", "broke out"], 0, "[break down]."],
  ["We've ___ coffee. Can you buy some?", ["run out of", "finished of", "run off"], 0, "[run out of]."],
  ["I ___ the bus, so I was late.", ["missed", "lost", "left"], 0, "[miss] the bus."],
  ["I can't find my keys – I think I've ___ them.", ["lost", "missed", "dropped out"], 0, "[lose] keys."],
  ["I ___ my glasses on the train.", ["left", "forgot", "lost of"], 0, "+ a place: [leave]."],
  ["He ___ over the cat and fell.", ["tripped", "slipped", "dropped"], 0, "[trip over]."],
  ["The tap is ___ – there's water everywhere.", ["leaking", "losing", "dropping"], 0, "[leak]."],
  ["I ___ myself out and had to call my mum.", ["locked", "closed", "shut off"], 0, "[lock yourself out]."]
] });
P({ id: "prob-gap", lesson: "problems", type: "gap", belt: 3, instr: "Complete with a word about everyday problems.", items: [
  ["I ___ coffee all over my homework.", [["spilt", "spilled"]], "[spill]."],
  ["Oh no! I ___ my phone and the screen cracked.", [["dropped"]], "[drop]."],
  ["My laptop keeps ___ – I'll lose all my work!", [["crashing", "freezing"]], "[crash]."],
  ["There was a power ___ and all the lights went out.", [["cut", "failure"]], "[power cut]."],
  ["I've got a ___ tyre – can you help me change it?", [["flat"]], "[flat tyre]."],
  ["I was on ___ for forty minutes before someone answered.", [["hold"]], "[on hold]."],
  ["Can you ___ my bike? The chain is broken.", [["fix", "repair", "mend"]], "[fix / repair]."],
  ["The lift got ___ between two floors.", [["stuck"]], "[get stuck]."]
] });
P({ id: "prob-correct", lesson: "problems", type: "correct", belt: 4, items: [
  ["I lost the train this morning.", ["I missed the train this morning."], "[miss] the train."],
  ["My phone fell to me in the street.", ["I dropped my phone in the street."], "[I dropped it]."],
  ["We finished the bread: there isn't more.", ["We've run out of bread.", "We have run out of bread.", "We ran out of bread."], "[run out of]."],
  ["My car is broken in the street.", ["My car broke down in the street.", "My car has broken down in the street."], "[break down]."],
  ["I forgot my bag at school.", ["I left my bag at school."], "+ a place: [leave]."],
  ["I'll repair the problem tomorrow.", ["I'll sort out the problem tomorrow.", "I'll sort the problem out tomorrow.", "I'll solve the problem tomorrow."], "[sort out] / [solve] a problem."]
] });
P({ id: "prob-text", lesson: "problems", type: "text", belt: 4, title: "One of those days", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "One of those days"],
    ["", "Yesterday was one of those days. First my alarm didn't go {1}, so I overslept. In the kitchen I {2} the milk all over the floor, and then I realised we had run {3} of coffee. I left the house in a hurry and {4} the bus by about ten seconds."],
    ["", "At work, my computer {5} twice and I lost an hour's work. On the way home it started raining, I {6} on the wet pavement and fell. When I got home, I couldn't find my keys: I had {7} them in the office! Luckily my neighbour has a spare set, so in the end I didn't have to call someone {8} to open the door."]
  ],
  gaps: [
    [["off"], "An alarm [goes off]."],
    [["spilt", "spilled"], "[spill]."],
    [["out"], "[run out of]."],
    [["missed"], "[miss] the bus."],
    [["crashed", "froze"], "[crash]."],
    [["slipped"], "[slip] = scivolare."],
    [["left"], "+ a place: [leave]."],
    [["out"], "[call someone out] = chiamare un tecnico."]
  ] });

/* ---------- computers, phones and the internet ---------- */
P({ id: "comp-mc", lesson: "computers", type: "mc", belt: 3, items: [
  ["I need to ___ my phone. Have you got a charger?", ["charge", "load", "fill"], 0, "[charge]."],
  ["Please ___ the document before you close it.", ["save", "keep", "store up"], 0, "[save]."],
  ["I'll ___ the photos to the email.", ["attach", "annex", "join"], 0, "[attach]."],
  ["Can you ___ me that message?", ["forward", "advance", "send on to"], 0, "[forward]."],
  ["___ the computer and wait a minute.", ["Restart", "Reopen", "Return"], 0, "[restart]."],
  ["I ___ a new app last night.", ["downloaded", "uploaded", "unloaded"], 0, "From the internet: [download]."],
  ["She ___ a video of the concert to YouTube.", ["uploaded", "downloaded", "upped"], 0, "To the internet: [upload]."],
  ["I've got two ___ calls from my mum.", ["missed", "lost", "left"], 0, "[missed call]."],
  ["My laptop ___ and I lost my essay.", ["crashed", "fell", "broke up"], 0, "Bloccarsi (computer) = [crash]."]
] });
P({ id: "comp-gap", lesson: "computers", type: "gap", belt: 3, instr: "Complete with a word about computers and phones.", items: [
  ["Type your username and ___ to log in.", [["password"]], "[password]."],
  ["I can't print – the ___ has run out of ink.", [["printer"]], "[printer]."],
  ["Put the files on a memory ___ and bring it to school.", [["stick"]], "[memory stick]."],
  ["There's no ___ here – I can't make a call.", [["signal", "reception"]], "[signal]."],
  ["Always ___ up your files.", [["back"]], "[back up]."],
  ["My phone was on ___ mode, so I didn't hear it.", [["silent"]], "[silent mode]."],
  ["Delete those emails – they're ___.", [["spam", "junk"]], "[spam]."],
  ["Click ___ the link to open the page.", [["on"]], "[click on]."]
] });
P({ id: "comp-correct", lesson: "computers", type: "correct", belt: 4, items: [
  ["I must load my phone.", ["I must charge my phone.", "I need to charge my phone.", "I have to charge my phone."], "[charge]."],
  ["Open the computer, please.", ["Switch on the computer, please.", "Turn on the computer, please.", "Switch the computer on, please."], "[switch on / turn on]."],
  ["I sent the file annexed to the email.", ["I sent the file attached to the email.", "I sent the file as an attachment."], "[attached / attachment]."],
  ["I'm navigating on internet.", ["I'm browsing the internet.", "I'm surfing the internet.", "I'm on the internet."], "[browse / surf] [the] internet."],
  ["I lost a call from you.", ["I had a missed call from you.", "I missed a call from you."], "[missed call]."],
  ["My computer is blocked.", ["My computer has frozen.", "My computer has crashed.", "My computer froze.", "My computer crashed."], "[freeze / crash]."]
] });
P({ id: "comp-translate", lesson: "computers", type: "translate", belt: 4, items: [
  T("Ho dimenticato la password.", "", ["I've forgotten my password.", "I forgot my password.", "I have forgotten my password."], "[forget]."),
  T("Riavvia il computer.", "", ["Restart the computer.", "Restart your computer.", "Reboot the computer."], "[restart]."),
  T("Il mio account è stato hackerato.", "", ["My account has been hacked.", "My account was hacked."], "[hacked]."),
  T("Puoi inoltrarmi l'email?", "", ["Can you forward me the email?", "Could you forward me the email?", "Can you forward the email to me?", "Could you forward the email to me?"], "[forward]."),
  T("La connessione è lentissima.", "", ["The connection is really slow.", "The connection is very slow.", "The connection is so slow."], "[slow connection]."),
  T("Allego il file.", "", ["I'm attaching the file.", "I'll attach the file.", "I attach the file.", "Please find the file attached."], "[attach].")
] });

/* ---------- holidays and hotels ---------- */
P({ id: "hol-gap", lesson: "holidays", type: "gap", belt: 3, instr: "Complete with a word about holidays.", items: [
  ["We stayed in an all-___ hotel: food and drinks were included.", [["inclusive"]], "[all-inclusive]."],
  ["Breakfast and dinner are included: it's ___ board.", [["half"]], "[half board]."],
  ["Sorry, we're fully ___ this weekend.", [["booked"]], "[fully booked]."],
  ["We went on a guided ___ of the castle.", [["tour"]], "[guided tour]."],
  ["Put on some sun ___ or you'll get burnt.", [["cream", "screen"]], "[sun cream]."],
  ["I spent the whole afternoon ___ on the beach.", [["sunbathing"]], "[sunbathe]."],
  ["We have to check ___ by 11 am.", [["out"]], "[check out]."],
  ["I always feel ___ after a week away – I miss my family.", [["homesick"]], "[homesick]."]
] });
P({ id: "hol-mc", lesson: "holidays", type: "mc", belt: 3, items: [
  ["We ___ two weeks in Crete.", ["spent", "passed", "made"], 0, "Time: [spend]."],
  ["We ___ hundreds of photos.", ["took", "did", "made"], 0, "[take] photos."],
  ["I fell asleep in the sun and got ___.", ["sunburnt", "suntanned", "sunbathed"], 0, "[sunburnt]."],
  ["The flat has a kitchen, so it's ___.", ["self-catering", "self-service", "self-cooking"], 0, "[self-catering]."],
  ["The Colosseum is Rome's most famous ___.", ["landmark", "landscape", "landing"], 0, "[landmark]."],
  ["Twenty euros for a coffee? What a ___!", ["rip-off", "take-off", "rip-up"], 0, "[rip-off] = fregatura."],
  ["After the long flight I had terrible ___.", ["jet lag", "jet late", "time lag"], 0, "[jet lag]."],
  ["Don't forget to buy travel ___.", ["insurance", "assurance", "security"], 0, "[travel insurance]."]
] });
P({ id: "hol-correct", lesson: "holidays", type: "correct", belt: 3, items: [
  ["We passed a fantastic week in Sicily.", ["We spent a fantastic week in Sicily."], "[spend] time."],
  ["I made a lot of photos.", ["I took a lot of photos."], "[take] photos."],
  ["I took the sun for three hours.", ["I sunbathed for three hours."], "[sunbathe]."],
  ["The hotel was complete.", ["The hotel was fully booked.", "The hotel was full."], "[fully booked]."],
  ["We made a guided visit of the museum.", ["We went on a guided tour of the museum.", "We took a guided tour of the museum.", "We did a guided tour of the museum."], "[go on] a [guided tour]."],
  ["I'm going in holiday in August.", ["I'm going on holiday in August.", "I am going on holiday in August."], "[on holiday]."]
] });
P({ id: "hol-text", lesson: "holidays", type: "text", belt: 4, title: "Not quite what we booked", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "Not quite what we booked"],
    ["", "We {1} a package holiday to a seaside {2} in Spain. The brochure promised a double room with a sea {3}, but when we checked {4}, the receptionist gave us a room above the kitchen."],
    ["", "It was hot and {5}, and we could hear the cooks all night. We decided to {6} to the manager, who apologised and moved us to a lovely room on the top floor. After that, we spent our days {7} by the pool and our evenings exploring the old {8}. In the end, it was a great holiday."]
  ],
  gaps: [
    [["booked"], "[book]."],
    [["resort", "town", "village"], "[seaside resort]."],
    [["view"], "[sea view]."],
    [["in"], "[check in]."],
    [["noisy"], "[noisy room]."],
    [["complain", "talk", "speak"], "[complain to the manager]."],
    [["sunbathing", "relaxing", "swimming"], "[sunbathe]."],
    [["town"], "[the old town] = il centro storico."]
  ] });

/* ---------- university ---------- */
P({ id: "uni-gap", lesson: "university", type: "gap", belt: 4, instr: "Complete with a word about university.", items: [
  ["Tuition ___ in the UK can be over £9,000 a year.", [["fees"]], "[tuition fees]."],
  ["She got a ___ that pays for all her studies.", [["scholarship", "grant"]], "[scholarship]."],
  ["I've got a ___ on modern history at ten.", [["lecture"]], "[lecture]."],
  ["The ___ for the essay is next Friday.", [["deadline"]], "[deadline]."],
  ["My ___ is helping me with my dissertation.", [["supervisor"]], "[supervisor] = relatore."],
  ["He failed the exam, so he has to ___ it in September.", [["resit", "retake"]], "[resit]."],
  ["She ___ from Oxford in 2019.", [["graduated"]], "[graduate from]."],
  ["Copying from the internet is ___, and it's taken very seriously.", [["plagiarism", "cheating"]], "[plagiarism]."]
] });
P({ id: "uni-mc", lesson: "university", type: "mc", belt: 4, items: [
  ["She has a ___ in chemistry.", ["degree", "graduate", "laurea"], 0, "[a degree in]."],
  ["First-year students are called ___.", ["freshers", "freshmen of", "newbies"], 0, "[freshers] (BrE)."],
  ["Many students live in a hall of ___.", ["residence", "residents", "rest"], 0, "[hall of residence]."],
  ["After his bachelor's, he did a ___.", ["master's", "masters'", "mastery"], 0, "[master's degree]."],
  ["She's doing a six-month ___ at a bank.", ["internship", "internal", "interview"], 0, "[internship]."],
  ["I'm taking a ___ year before university to travel.", ["gap", "break", "free"], 0, "[gap year]."],
  ["Each course is worth ten ___.", ["credits", "points of", "marks"], 0, "[credits]."],
  ["He's applying ___ three universities.", ["to", "for", "at"], 0, "[apply to] a university."]
] });
P({ id: "uni-correct", lesson: "university", type: "correct", belt: 4, items: [
  ["I'm graduated in economics.", ["I have a degree in economics.", "I graduated in economics.", "I've got a degree in economics."], "[have a degree in] / [graduated in]."],
  ["The university taxes are very high.", ["The tuition fees are very high.", "University fees are very high."], "[tuition fees]."],
  ["I'm writing my tesi on Leopardi.", ["I'm writing my dissertation on Leopardi.", "I'm writing my thesis on Leopardi."], "[dissertation / thesis]."],
  ["The professor made a conference on climate.", ["The professor gave a lecture on climate.", "The lecturer gave a lecture on climate."], "[give a lecture]."],
  ["I must repeat the maths exam.", ["I have to resit the maths exam.", "I must resit the maths exam.", "I have to retake the maths exam."], "[resit]."],
  ["She's doing a stage at a law firm.", ["She's doing an internship at a law firm.", "She is doing an internship at a law firm."], "Stage = [internship]."]
] });
P({ id: "uni-translate", lesson: "university", type: "translate", belt: 4, items: [
  T("Mi sono laureato l'anno scorso.", "", ["I graduated last year."], "[graduate]."),
  T("Ha ottenuto una borsa di studio.", "", ["She got a scholarship.", "He got a scholarship.", "She won a scholarship.", "He won a scholarship.", "She was awarded a scholarship."], "[scholarship]."),
  T("Abito in uno studentato.", "", ["I live in a hall of residence.", "I live in halls of residence.", "I live in student halls.", "I live in halls."], "[hall of residence]."),
  T("Ho lezione alle nove.", "", ["I've got a lecture at nine.", "I have a lecture at nine."], "[lecture]."),
  T("Devo consegnare la tesina entro venerdì.", "", ["I have to hand in my essay by Friday.", "I must hand in my essay by Friday.", "I have to submit my essay by Friday.", "I need to hand in my essay by Friday."], "[hand in] / [by] Friday."),
  T("Le tasse universitarie sono troppo alte.", "", ["Tuition fees are too high.", "The tuition fees are too high.", "University fees are too high."], "[tuition fees].")
] });

/* ---------- business ---------- */
P({ id: "bus-gap", lesson: "business", type: "gap", belt: 4, instr: "Complete with a word about business.", items: [
  ["She ___ up her own company when she was 24.", [["set"]], "[set up]."],
  ["The company ___ a profit of €2 million last year.", [["made"]], "[make a profit]."],
  ["We're going to ___ the new product in March.", [["launch"]], "[launch]."],
  ["A Chinese company has taken ___ the firm.", [["over"]], "[take over]."],
  ["The bank has ___ in every major city.", [["branches", "offices"]], "[branches]."],
  ["Many shops went out of ___ during the crisis.", [["business"]], "[go out of business]."],
  ["Prices are rising: ___ is now 6%.", [["inflation"]], "[inflation]."],
  ["Our main ___ has just lowered its prices.", [["competitor", "rival"]], "[competitor]."]
] });
P({ id: "bus-mc", lesson: "business", type: "mc", belt: 4, items: [
  ["The country is in ___: the economy has shrunk for two years.", ["recession", "recess", "reduction"], 0, "[recession]."],
  ["Last year the company had a ___ of €3 million.", ["turnover", "turnaround", "overturn"], 0, "[turnover] = fatturato."],
  ["She owns 5% of the company's ___.", ["shares", "actions", "parts"], 0, "Azioni = [shares]."],
  ["We need to ___ a better price with our suppliers.", ["negotiate", "bargain of", "discuss for"], 0, "[negotiate]."],
  ["The two companies are going to ___.", ["merge", "marry", "melt"], 0, "[merge] = fondersi."],
  ["___ growth has slowed down this year.", ["Economic", "Economical", "Economy"], 0, "[economic] = dell'economia."],
  ["Italy ___ a lot of wine to the USA.", ["exports", "imports", "deports"], 0, "Sell abroad: [export]."],
  ["The CEO is responsible to the ___.", ["shareholders", "shareowners", "stockers"], 0, "[shareholders]."]
] });
P({ id: "bus-halves", lesson: "business", type: "halves", belt: 4, instr: "Match the two halves.",
  left: ["After three years of losses,", "They invested", "The new phone", "Unemployment", "We broke even", "She runs a small"],
  right: ["in a new factory in Poland.", "has fallen to 7%.", "in our first year: no profit, no loss.", "the company went bankrupt.", "business selling handmade jewellery.", "was launched in forty countries."],
  answers: ["d", "a", "f", "b", "c", "e"],
  why: ["[go bankrupt].", "[invest in].", "[launch].", "[unemployment].", "[break even].", "[run a business]."] });
P({ id: "bus-correct", lesson: "business", type: "correct", belt: 4, items: [
  ["The company did a big loss.", ["The company made a big loss.", "The company made a big loss last year."], "[make] a loss."],
  ["He works for a society that makes software.", ["He works for a company that makes software."], "[company]."],
  ["The economical situation is improving.", ["The economic situation is improving."], "[economic]."],
  ["She has an own business.", ["She has her own business.", "She's got her own business."], "[her own]."],
  ["Prices are raising fast.", ["Prices are rising fast."], "[rise]."],
  ["They want to buy the actions of the bank.", ["They want to buy the bank's shares.", "They want to buy shares in the bank."], "[shares]."]
] });

/* ---------- politics and society ---------- */
P({ id: "pol-gap", lesson: "politics", type: "gap", belt: 4, instr: "Complete with a word about politics.", items: [
  ["The general ___ will be held in May.", [["election"]], "[election]."],
  ["Who are you going to ___ for?", [["vote"]], "[vote for]."],
  ["Parliament ___ a new law on online safety.", [["passed"]], "[pass a law]."],
  ["The minister ___ after the scandal.", [["resigned"]], "[resign]."],
  ["The government wants to ___ single-use plastic.", [["ban"]], "[ban]."],
  ["A recent ___ shows the two parties are very close.", [["poll", "survey"]], "[poll]."],
  ["Thousands of people joined the ___ against the war.", [["demonstration", "protest", "march"]], "[demonstration]."],
  ["Freedom of ___ is a basic human right.", [["speech", "expression"]], "[freedom of speech]."]
] });
P({ id: "pol-mc", lesson: "politics", type: "mc", belt: 4, items: [
  ["I'm not interested in ___.", ["politics", "the politics", "policy"], 0, "[politics] (no article)."],
  ["The government's tax ___ is very unpopular.", ["policy", "politics", "politic"], 0, "[policy]."],
  ["No party won a majority, so they formed a ___.", ["coalition", "collection", "collaboration"], 0, "[coalition]."],
  ["The ___ is the leader of the city council.", ["mayor", "major", "minister"], 0, "[mayor] = sindaco."],
  ["The parties that are not in government are the ___.", ["opposition", "opponents", "minority of"], 0, "[the opposition]."],
  ["She ___ for women's rights all her life.", ["campaigned", "fought for to", "made campaign"], 0, "[campaign for]."],
  ["It's ___ to drive without insurance.", ["illegal", "unlegal", "illegitime"], 0, "[illegal]."],
  ["Every ___ over 18 has the right to vote.", ["citizen", "civilian", "city person"], 0, "[citizen]."]
] });
P({ id: "pol-correct", lesson: "politics", type: "correct", belt: 4, items: [
  ["The politic of this government is wrong.", ["The policy of this government is wrong.", "This government's policy is wrong."], "[policy]."],
  ["I don't like the politics.", ["I don't like politics.", "I do not like politics."], "No article: [politics]."],
  ["They approved a law against smoking.", ["They passed a law against smoking."], "[pass a law]."],
  ["There was a big manifestation in Rome.", ["There was a big demonstration in Rome.", "There was a big protest in Rome."], "[demonstration]."],
  ["The president gave his dimissions.", ["The president resigned.", "The president handed in his resignation."], "[resign]."],
  ["Who did you vote?", ["Who did you vote for?"], "[vote for]."]
] });
P({ id: "pol-translate", lesson: "politics", type: "translate", belt: 4, items: [
  T("Le elezioni sono a giugno.", "", ["The election is in June.", "The elections are in June."], "[election]."),
  T("Il governo vuole vietare le auto in centro.", "", ["The government wants to ban cars in the centre.", "The government wants to ban cars from the city centre.", "The government wants to ban cars in the city centre."], "[ban]."),
  T("Non mi interessa la politica.", "", ["I'm not interested in politics.", "I am not interested in politics."], "[politics]."),
  T("Il sindaco si è dimesso.", "", ["The mayor resigned.", "The mayor has resigned."], "[mayor], [resign]."),
  T("Ha votato per il partito verde.", "", ["She voted for the Green Party.", "He voted for the Green Party.", "She voted for the green party.", "He voted for the green party."], "[vote for]."),
  T("Migliaia di persone hanno partecipato alla manifestazione.", "", ["Thousands of people took part in the demonstration.", "Thousands of people joined the demonstration.", "Thousands of people took part in the protest.", "Thousands of people went to the demonstration."], "[demonstration].")
] });

/* ---------- global problems ---------- */
P({ id: "glob-gap", lesson: "global", type: "gap", belt: 4, instr: "Complete with a word about global problems.", items: [
  ["The ___ destroyed buildings across the whole region.", [["earthquake"]], "[earthquake]."],
  ["Millions of ___ have fled the war.", [["refugees"]], "[refugees]."],
  ["There's a ___ of clean water in the camp.", [["shortage", "lack"]], "[shortage of]."],
  ["The two sides have agreed a ___.", [["ceasefire", "truce"]], "[ceasefire]."],
  ["Thousands of people were ___ before the hurricane arrived.", [["evacuated"]], "[evacuate]."],
  ["Our school ___ €1,500 for the victims.", [["raised", "collected"]], "[raise money]."],
  ["The government declared a state of ___.", [["emergency"]], "[state of emergency]."],
  ["The ___ spread quickly through the city.", [["virus", "disease", "epidemic", "outbreak", "fire"]], "[spread]."]
] });
P({ id: "glob-mc", lesson: "global", type: "mc", belt: 4, items: [
  ["The flood caused a lot of ___.", ["damage", "damages", "damaging"], 0, "Uncountable: [damage]."],
  ["Many people ___ the country after the war started.", ["fled", "flew", "flowed"], 0, "flee – [fled]."],
  ["Rescue workers found three ___ under the building.", ["survivors", "survivals", "survives"], 0, "[survivors]."],
  ["There were heavy ___ on both sides.", ["casualties", "casualities", "victimes"], 0, "[casualties]."],
  ["A long ___ has destroyed the crops.", ["drought", "draught", "dry"], 0, "[drought] = siccità."],
  ["We must ___ poverty at its roots.", ["tackle", "attach", "touch"], 0, "[tackle] = affrontare."],
  ["She ___ blood every six months.", ["donates", "gifts", "presents"], 0, "[donate]."],
  ["The ___ of the virus started in a small town.", ["outbreak", "breakout", "breakdown"], 0, "[outbreak] = focolaio."]
] });
P({ id: "glob-correct", lesson: "global", type: "correct", belt: 4, items: [
  ["The storm made a lot of damages.", ["The storm caused a lot of damage.", "The storm did a lot of damage."], "[cause / do] [damage]."],
  ["There is a lack of foods in the region.", ["There is a shortage of food in the region.", "There is a lack of food in the region."], "[food] (uncountable)."],
  ["Many families escaped the war.", ["Many families fled the war.", "Many families fled from the war."], "[flee] a war."],
  ["We collected money for a charity association.", ["We raised money for a charity."], "[raise money for a charity]."],
  ["The refugees need help urgently: they are without house.", ["The refugees need help urgently: they are homeless."], "[homeless]."],
  ["There was a terrible terremoto last year.", ["There was a terrible earthquake last year."], "[earthquake]."]
] });
P({ id: "glob-sort", lesson: "global", type: "sort", belt: 4, instr: "Natural disaster, conflict or help?", cats: ["natural disaster", "conflict", "help"], items: [
  ["wildfire", 0, "Natural disaster."], ["landslide", 0, "Natural disaster."], ["tsunami", 0, "Natural disaster."], ["drought", 0, "Natural disaster."],
  ["civil war", 1, "Conflict."], ["troops", 1, "Conflict."], ["terrorism", 1, "Conflict."], ["ceasefire", 1, "Conflict."],
  ["aid", 2, "Help."], ["donation", 2, "Help."], ["rescue workers", 2, "Help."], ["volunteer", 2, "Help."]
] });
