/* Quantifiers and Articles — practice batteries (3): more exercise types for each topic.
   Every battery practises one topic only. The two former mixed texts are now single-topic:
   "Getting ready for the class party" → much, many, a lot of, a few, a little, too, enough;
   "Our school trip" → other, another, the other, others. Formats: see english/basics/data/practice-1.js. */

/* ---------- a / an or the? ---------- */
P({ id: "at-text", lesson: "a-the", type: "text", belt: 2, title: "A strange present", instr: "Read the whole text first, then complete each gap with a, an or the.",
  parts: [
    ["", "Last week my uncle sent me {1} parcel from Canada. Inside {2} parcel there was {3} old wooden box and {4} letter. {5} letter said: “Open {6} box at midnight.” I waited all evening. At twelve o'clock I opened it, and inside I found {7} tiny clock and {8} photo of my uncle as {9} child. {10} clock started to play {11} song that my grandmother used to sing. What {12} surprise!"]
  ],
  gaps: [
    [["a"], "First mention, one of many: [a] parcel."], [["the"], "Second mention, we know which one: [the] parcel."], [["an"], "First mention, vowel sound: [an] old box."],
    [["a"], "First mention: [a] letter."], [["The"], "Second mention: [The] letter."], [["the"], "We know which box: [the] box."],
    [["a"], "First mention: [a] tiny clock."], [["a"], "First mention: [a] photo."], [["a"], "A role or job: as [a] child."],
    [["The"], "Second mention: [The] clock."], [["a"], "One song, defined later by the relative clause but new to the reader: [a] song that…"],
    [["a"], "Exclamations with a singular countable noun: What [a] surprise!"]
  ] });
P({ id: "at-translate", lesson: "a-the", type: "translate", belt: 2, items: [
  T("Mia madre è infermiera.", "", ["My mother is a nurse.", "My mum is a nurse.", "My mom is a nurse."], "Jobs need [a / an]: [a] nurse."),
  T("Che bella giornata!", "", ["What a beautiful day!", "What a lovely day!", "What a nice day!"], "What [a] + adjective + singular noun."),
  T("Il sole è una stella.", "", ["The sun is a star."], "Only one: [the] sun; one of many: [a] star."),
  T("Prendo l'autobus due volte al giorno.", "", ["I take the bus twice a day.", "I get the bus twice a day."], "Frequency: twice [a] day."),
  T("Ho un'idea!", "", ["I've got an idea!", "I have an idea!", "I have got an idea!"], "Vowel sound: [an] idea."),
  T("Puoi chiudere la porta?", "", ["Can you close the door?", "Could you close the door?", "Can you shut the door?", "Could you shut the door?"], "Both speakers know which door: [the] door."),
  T("Ho comprato una giacca e una camicia. La giacca è blu.", "", ["I bought a jacket and a shirt. The jacket is blue.", "I've bought a jacket and a shirt. The jacket is blue."], "First mention [a], second mention [the]."),
  T("È un'ora di treno.", "", ["It's an hour by train.", "It is an hour by train.", "It's one hour by train."], "Silent h: [an] hour."),
  T("È il miglior ristorante della città.", "", ["It's the best restaurant in the city.", "It is the best restaurant in the city.", "It's the best restaurant in town.", "It is the best restaurant in town."], "Superlatives: [the] best; after a superlative, in the city (not of)."),
  T("Costa dieci euro al chilo.", "", ["It costs ten euros a kilo.", "It's ten euros a kilo.", "It is ten euros a kilo.", "They cost ten euros a kilo."], "Prices: ten euros [a] kilo.")
] });

/* ---------- the or no article? ---------- */
P({ id: "zero-sort", lesson: "zero", type: "sort", belt: 3, instr: "The or no article? Choose the correct form for each phrase.", cats: ["the", "no article"], items: [
  ["___ Alps", 0, "Mountain ranges: [the] Alps."], ["___ Mount Everest", 1, "Single mountains: [no article]."], ["___ United Kingdom", 0, "Countries with Kingdom, States, Republic: [the] United Kingdom."],
  ["___ Italy", 1, "Most countries: [no article]."], ["play ___ tennis", 1, "Sports: [no article]."], ["play ___ guitar", 0, "Musical instruments: play [the] guitar."],
  ["go to ___ bed", 1, "Fixed phrase: go to [bed]."], ["have ___ lunch", 1, "Meals: [no article]."], ["___ Thames", 0, "Rivers: [the] Thames."],
  ["___ Lake Garda", 1, "Lakes: [no article]."], ["at ___ night", 1, "Fixed phrase: at [night]."], ["in ___ morning", 0, "in [the] morning."],
  ["___ life is short", 1, "General ideas: [no article]."], ["___ life of Mozart", 0, "A specific life: [the] life of Mozart."], ["___ Pacific Ocean", 0, "Oceans and seas: [the] Pacific."],
  ["next ___ week", 1, "next / last + time: [no article]."]
] });
P({ id: "zero-translate", lesson: "zero", type: "translate", belt: 3, items: [
  T("I cani sono animali fedeli.", "in generale", ["Dogs are loyal animals.", "Dogs are faithful animals."], "General statements: [no article] with plural nouns."),
  T("Mi piace la musica classica.", "", ["I like classical music.", "I love classical music."], "Uncountable, in general: [no article]."),
  T("La musica di questo film è bellissima.", "", ["The music in this film is beautiful.", "The music of this film is beautiful.", "The music in this movie is beautiful.", "The music of this movie is beautiful.", "The music in this film is wonderful.", "The music of this film is wonderful."], "Specific music: [the] music."),
  T("Mio nonno è in ospedale.", "", ["My grandfather is in hospital.", "My grandad is in hospital.", "My grandpa is in hospital.", "My grandfather is in the hospital."], "As a patient: in [hospital] (British English)."),
  T("Vado a scuola in bici.", "", ["I go to school by bike.", "I cycle to school.", "I ride my bike to school.", "I go to school by bicycle."], "Fixed phrases: to [school], by [bike]."),
  T("Gioco a calcio il sabato.", "", ["I play football on Saturdays.", "I play football on Saturday.", "I play soccer on Saturdays."], "Sports: [no article]."),
  T("La vita è bella.", "", ["Life is beautiful.", "Life is good."], "General idea: [no article]."),
  T("Studio la storia e l'inglese.", "", ["I study history and English."], "School subjects and languages: [no article]."),
  T("Ci vediamo la settimana prossima.", "", ["See you next week.", "I'll see you next week."], "next week: [no article]."),
  T("Il Tevere attraversa Roma.", "", ["The Tiber flows through Rome.", "The Tiber runs through Rome.", "The Tiber goes through Rome.", "The Tiber crosses Rome."], "Rivers: [the] Tiber; cities: no article.")
] });

/* ---------- countable and uncountable nouns ---------- */
P({ id: "cnt-translate", lesson: "countable", type: "translate", belt: 2, items: [
  T("Ho bisogno di un consiglio.", "", ["I need some advice.", "I need a piece of advice.", "I need advice."], "advice is uncountable: [some advice] / a piece of advice (not an advice)."),
  T("Le informazioni sono sul sito.", "", ["The information is on the website."], "information is uncountable: singular verb, [is]."),
  T("Abbiamo molti compiti oggi.", "", ["We've got a lot of homework today.", "We have a lot of homework today.", "We have got a lot of homework today.", "We've got lots of homework today.", "We have lots of homework today."], "homework is uncountable: [a lot of homework] (not homeworks)."),
  T("Vorrei un bicchiere d'acqua.", "", ["I'd like a glass of water.", "I would like a glass of water.", "Can I have a glass of water?"], "Container + of: [a glass of] water."),
  T("Quanti soldi hai?", "", ["How much money have you got?", "How much money do you have?"], "money is uncountable: [How much] money."),
  T("Ha trovato un nuovo lavoro.", "lei", ["She's found a new job.", "She has found a new job.", "She found a new job."], "Countable: [a job]; work is uncountable."),
  T("I miei capelli sono lunghi.", "", ["My hair is long."], "hair (on the head) is uncountable: [is]."),
  T("Mi passi due fette di pane?", "", ["Can you pass me two slices of bread?", "Could you pass me two slices of bread?", "Can you pass me two pieces of bread?", "Could you pass me two pieces of bread?"], "bread is uncountable: [two slices of] bread."),
  T("Ci sono delle notizie importanti.", "", ["There is some important news.", "There's some important news."], "news is uncountable: [There is some] news."),
  T("Non abbiamo mobili in cucina.", "", ["We haven't got any furniture in the kitchen.", "We don't have any furniture in the kitchen.", "We have no furniture in the kitchen.", "There isn't any furniture in the kitchen.", "There is no furniture in the kitchen."], "furniture is uncountable: [any furniture] (not furnitures).")
] });
P({ id: "cnt-text", lesson: "countable", type: "text", belt: 2, title: "Shopping for a picnic", instr: "Read the whole text first, then complete each gap with one word: a, an, some, any, much, many, piece, bottle, slice…",
  parts: [
    ["", "On Saturday we went shopping for a picnic. We bought two loaves of bread, {1} cheese and a {2} of orange juice. We didn't buy {3} meat because my sister is a vegetarian. How {4} apples did we get? Ten, I think, and {5} big watermelon."],
    ["", "At the checkout I realised I didn't have {6} money with me, so Dad paid. He gave me a small {7} of advice: “Always check your wallet before you leave home!” At the picnic everybody ate a {8} of my mum's chocolate cake. There wasn't {9} left at the end!"]
  ],
  gaps: [
    [["some"], "Uncountable, positive: [some] cheese."], [["bottle", "carton"], "Container: a [bottle] of juice."], [["any"], "Uncountable, negative: [any] meat."],
    [["many"], "Countable plural: How [many] apples?"], [["a"], "Countable singular: [a] watermelon."], [["any", "much"], "Uncountable, negative: [any] money."],
    [["piece"], "advice is uncountable: a [piece] of advice."], [["slice", "piece"], "Cake: a [slice] of cake."], [["any", "much"], "Negative: There wasn't [any] left."]
  ] });

/* ---------- much, many, a lot of, a few, a little, too, enough ---------- */
P({ id: "review-text", lesson: "quantifiers", type: "text", belt: 2, title: "Getting ready for the class party", instr: "Read the whole text first, then complete each gap with one word.",
  parts: [
    ["", "Our class party is on Friday, and there's still a lot {1} work to do. We haven't got {2} money – only forty euros – so we can't buy {3} food. We've asked everyone to bring {4} little something from home: a cake, some sandwiches or a drink."],
    ["", "How {5} people are coming? About thirty, but we've only got twenty chairs, so we haven't got {6} chairs for everybody. A {7} parents have offered to help, which is great."],
    ["", "The classroom is quite small. Maybe thirty people are {8} many for that room, but the gym is {9} cold in winter. We've got very {10} time left, so we need to decide today!"]
  ],
  gaps: [
    [["of"], "[a lot of] + noun."], [["much"], "Uncountable, negative: not [much] money."], [["much"], "Uncountable, negative: can't buy [much] food."],
    [["a"], "[a little] something: a small thing."], [["many"], "Countable: How [many] people?"], [["enough"], "Not the necessary number: haven't got [enough] chairs."],
    [["few"], "A small number, positive meaning: [a few] parents."], [["too"], "More than the right number: [too] many."], [["too"], "More than is good: [too] + adjective."],
    [["little"], "Almost no time, negative meaning: very [little] time."]
  ] });
P({ id: "qf-translate", lesson: "quantifiers", type: "translate", belt: 2, items: [
  T("Non ho molto tempo.", "", ["I haven't got much time.", "I don't have much time.", "I have not got much time."], "Uncountable, negative: not [much] time."),
  T("Ci sono troppe macchine in centro.", "", ["There are too many cars in the centre.", "There are too many cars in the city centre.", "There are too many cars in the town centre.", "There are too many cars downtown."], "Countable: [too many]."),
  T("Ho qualche amico a Londra.", "", ["I've got a few friends in London.", "I have a few friends in London.", "I have got a few friends in London."], "A small number, positive: [a few]."),
  T("Metti un po' di zucchero.", "", ["Put in a little sugar.", "Add a little sugar.", "Put a little sugar in.", "Add some sugar.", "Put in some sugar."], "Uncountable, a small amount: [a little]."),
  T("Non è abbastanza grande.", "la stanza", ["It isn't big enough.", "It's not big enough.", "It is not big enough."], "Adjective + [enough]."),
  T("Non abbiamo abbastanza sedie.", "", ["We haven't got enough chairs.", "We don't have enough chairs.", "There aren't enough chairs."], "[enough] + noun."),
  T("Bevi troppo caffè.", "", ["You drink too much coffee."], "Uncountable: [too much]."),
  T("Pochissime persone lo sanno.", "", ["Very few people know.", "Very few people know it.", "Very few people know that.", "Very few people know this."], "Almost nobody, negative meaning: [very few]."),
  T("Fa troppo caldo per uscire.", "", ["It's too hot to go out.", "It is too hot to go out."], "[too] + adjective + to-infinitive."),
  T("Quanta acqua bevi al giorno?", "", ["How much water do you drink a day?", "How much water do you drink every day?", "How much water do you drink each day?", "How much water do you drink per day?"], "Uncountable: [How much] water.")
] });
P({ id: "qf-order", lesson: "quantifiers", type: "order", belt: 2, items: [
  ["much / haven't / I / got / money", ["I haven't got much money."], "Negative + [much] + uncountable noun."],
  ["many / how / brothers / you / have / got", ["How many brothers have you got?"], "[How many] + plural noun."],
  ["enough / you / are / old / to / drive", ["Are you old enough to drive?", "You are old enough to drive."], "Adjective + [enough] + to-infinitive."],
  ["too / this / coffee / is / hot / drink / to", ["This coffee is too hot to drink."], "[too] + adjective + to-infinitive."],
  ["a / few / I / questions / have / got", ["I have got a few questions.", "Have I got a few questions?"], "[a few] + plural noun."],
  ["little / a / milk / there's / fridge / the / in", ["There's a little milk in the fridge."], "[a little] + uncountable noun."],
  ["many / there / too / are / people / here", ["There are too many people here."], "[too many] + plural noun."],
  ["time / enough / we / don't / have", ["We don't have enough time."], "[enough] + noun."],
  ["of / lot / a / she / reads / books", ["She reads a lot of books."], "[a lot of] in positive sentences."],
  ["very / people / few / came", ["Very few people came."], "[very few]: almost nobody."]
] });

/* ---------- somebody, anything, nowhere, everyone ---------- */
P({ id: "cmp-dialogue", lesson: "compounds", type: "text", belt: 2, title: "Where are my keys?", instr: "Read the whole dialogue first, then complete each gap with a word with some-, any-, no- or every-.",
  parts: [
    ["Dan", "Mum, have you seen my keys? I can't find them {1}!"],
    ["Mum", "Have you looked {2}? In your room, in the kitchen, in your bag?"],
    ["Dan", "Yes, I've looked {3}. They've disappeared!"],
    ["Mum", "Well, they must be {4}. Keys don't just vanish. Did you lend them to {5}?"],
    ["Dan", "No, I didn't give them to {6}. Nobody's been here today."],
    ["Mum", "Is there {7} in your jacket pocket?"],
    ["Dan", "Let me look… there's {8} here. Wait – what's this? My keys!"],
    ["Mum", "{9} loses things sometimes. Now hurry, or you'll be late!"]
  ],
  gaps: [
    [["anywhere"], "Negative sentence: can't find them [anywhere]."], [["everywhere"], "All the places: Have you looked [everywhere]?"],
    [["everywhere"], "All the places: I've looked [everywhere]."], [["somewhere"], "An unknown place: they must be [somewhere]."],
    [["anybody", "anyone", "somebody", "someone"], "Question: [anybody] (somebody if you expect yes)."], [["anybody", "anyone"], "Negative with didn't: [anybody]."],
    [["anything"], "Question: Is there [anything]?"], [["nothing"], "Positive verb with a negative meaning: there's [nothing]."],
    [["Everybody", "Everyone"], "All people, singular verb: [Everybody] loses."]
  ] });
P({ id: "cmp-order", lesson: "compounds", type: "order", belt: 2, items: [
  ["anything / you / did / buy", ["Did you buy anything?"], "Question: [anything]."],
  ["nobody / phone / answered / the", ["Nobody answered the phone."], "[Nobody] + positive verb."],
  ["somewhere / let's / go / quiet", ["Let's go somewhere quiet."], "Adjective after the compound: [somewhere quiet]."],
  ["everybody / is / here", ["Everybody is here.", "Is everybody here?"], "[Everybody] + singular verb."],
  ["didn't / I / anybody / see", ["I didn't see anybody."], "Negative: didn't … [anybody]."],
  ["new / something / want / I / to / try", ["I want to try something new."], "[something new]."],
  ["nowhere / there / to / is / sit", ["There is nowhere to sit.", "Is there nowhere to sit?"], "[nowhere] + to-infinitive."],
  ["else / anyone / coming / is", ["Is anyone else coming?"], "[anyone else]."],
  ["nothing / there's / on / TV", ["There's nothing on TV."], "[nothing] with a positive verb."],
  ["knows / everyone / him", ["Everyone knows him."], "[Everyone] + singular verb: knows."]
] });

/* ---------- all, both, either, neither, none, every ---------- */
P({ id: "all-gap", lesson: "all-none", type: "gap", belt: 3, instr: "Complete the sentences with all, both, either, neither, none, every or each.", items: [
  ["I've got two sisters. ___ of them live in Milan.", [["Both"]], "Two people, positive: [Both] of them."],
  ["I asked three friends, but ___ of them could come.", [["none"]], "Zero of three or more: [none] of them."],
  ["You can take ___ bus: the 12 or the 14. They both go to the station.", [["either"]], "One of two, it doesn't matter which: [either]."],
  ["___ of my parents speaks English – they only speak Italian.", [["Neither"]], "Zero of two: [Neither] (+ singular verb)."],
  ["___ student in the class got a certificate.", [["Every", "Each"]], "Singular noun: [Every] student."],
  ["___ the shops were closed on Christmas Day.", [["All"]], "Three or more: [All] the shops."],
  ["We stayed at home ___ day because it was raining.", [["all"]], "The whole day: [all] day."],
  ["The teacher gave a book to ___ of us.", [["each"]], "Individually: [each] of us (every needs a noun)."],
  ["I like ___ of these jackets – I can't choose between them!", [["both"]], "Two things, positive: [both] of these."],
  ["___ of the films was any good, so we left early.", [["Neither", "None"]], "Zero: [Neither] of the two (None of three or more)."]
] });
P({ id: "all-translate", lesson: "all-none", type: "translate", belt: 3, items: [
  T("Entrambi i miei fratelli giocano a calcio.", "", ["Both my brothers play football.", "Both of my brothers play football."], "Two people: [Both] (of) my brothers."),
  T("Nessuno dei due ha risposto.", "", ["Neither of them answered.", "Neither of them replied.", "Neither answered.", "Neither replied."], "Zero of two: [Neither] of them."),
  T("Nessuno dei miei amici è venuto.", "", ["None of my friends came."], "Zero of three or more: [None] of my friends."),
  T("Tutti gli studenti hanno superato l'esame.", "", ["All the students passed the exam.", "All of the students passed the exam.", "Every student passed the exam."], "[All (of) the] students / every student."),
  T("Puoi sederti su una delle due sedie.", "", ["You can sit on either chair.", "You can sit on either of the chairs.", "You can sit on either of the two chairs."], "One of two, it doesn't matter which: [either] chair."),
  T("Ogni stanza ha un balcone.", "", ["Every room has a balcony.", "Each room has a balcony."], "[Every / Each] + singular noun + singular verb."),
  T("Non mi piace nessuno dei due.", "", ["I don't like either of them.", "I like neither of them.", "I don't like either."], "Negative verb + [either]; or positive verb + neither."),
  T("Abbiamo mangiato tutta la torta.", "", ["We ate all the cake.", "We ate the whole cake.", "We've eaten all the cake.", "We have eaten all the cake.", "We've eaten the whole cake."], "[all the] cake / the whole cake."),
  T("Né Marco né Luca sono qui.", "", ["Neither Marco nor Luca is here.", "Neither Marco nor Luca are here."], "[Neither … nor]."),
  T("Ci siamo divertiti tutti.", "", ["We all had fun.", "We all had a good time.", "All of us had fun.", "We all enjoyed ourselves.", "All of us had a good time."], "[We all] / All of us.")
] });
P({ id: "all-dialogue", lesson: "all-none", type: "text", belt: 3, title: "Choosing a phone", instr: "Read the whole dialogue first, then complete each gap with all, both, either, neither, none, every or each.",
  parts: [
    ["Assistant", "Hello. Can I help you?"],
    ["Sam", "Yes, I'm choosing between these two phones. Are {1} of them waterproof?"],
    ["Assistant", "Yes, {2} of them are. And {3} of them has a great camera."],
    ["Sam", "Which one has the bigger battery?"],
    ["Assistant", "{4} of them – they're the same. Honestly, you can't go wrong with {5} of them."],
    ["Sam", "What about those three phones over there?"],
    ["Assistant", "{6} of those are old models. {7} of them have got 5G, I'm afraid."],
    ["Sam", "OK. And do {8} the phones come with a charger?"],
    ["Assistant", "No – {9} phone in the shop comes without one now. It's the same everywhere."]
  ],
  gaps: [
    [["both"], "Two phones, a yes / no question: Are [both] of them …?"], [["both"], "Two, positive: [both] of them are."],
    [["each"], "Individually, singular verb: [each] of them has."], [["Neither"], "Zero of two: [Neither] of them."],
    [["either"], "One of two, it doesn't matter which: with [either] of them."], [["All"], "Three or more: [All] of those."],
    [["None"], "Zero of three or more: [None] of them."], [["all"], "Three or more: all the phones."],
    [["every", "each"], "Singular noun: [every] phone."]
  ] });

/* ---------- other, another, the other, others ---------- */
P({ id: "np-text", lesson: "other", type: "text", belt: 3, title: "Our school trip", instr: "Read the whole text first, then complete each gap with other, another, the other, others or the others.",
  parts: [
    ["", "Last month our class went on a trip to London. On the first day some students wanted to visit the museums; {1} preferred to go shopping, so the teachers split us into two groups. One group went to the British Museum and {2} group went to Oxford Street."],
    ["", "On the second day we saw {3} museum, the Science Museum. I stayed with my friend Sara, but {4} went to the café. In the afternoon it started to rain and my umbrella broke, so I had to buy {5} one. In the evening I phoned my parents, and they asked me what {6} things we had done. We're all hoping to go on {7} trip next year!"]
  ],
  gaps: [
    [["others"], "Some students … [others]: other people, as a pronoun."], [["the other"], "The second of two groups: [the other] group."],
    [["another"], "One more: [another] museum."], [["the others"], "The rest of a known group, as a pronoun: [the others]."],
    [["another"], "A different one, singular: [another] one."], [["other"], "Plural noun: [other] things (no s on other)."],
    [["another"], "One more: [another] trip."]
  ] });
P({ id: "oth-translate", lesson: "other", type: "translate", belt: 3, items: [
  T("Posso avere un altro biscotto?", "", ["Can I have another biscuit?", "Could I have another biscuit?", "Can I have another cookie?", "Could I have another cookie?"], "One more, singular: [another]."),
  T("Dov'è l'altra scarpa?", "", ["Where's the other shoe?", "Where is the other shoe?"], "The second of two: [the other]."),
  T("Gli altri sono già partiti.", "", ["The others have already left.", "The others have left already.", "The others already left."], "The rest of a known group, as a pronoun: [The others]."),
  T("Alcuni amano il caldo, altri lo odiano.", "", ["Some people love the heat, others hate it.", "Some love the heat, others hate it.", "Some people love hot weather, others hate it.", "Some love hot weather, others hate it."], "Some … [others]: as a pronoun, with s."),
  T("Ho altre due domande.", "", ["I've got another two questions.", "I have another two questions.", "I've got two other questions.", "I have two other questions.", "I've got two more questions.", "I have two more questions."], "[another] + number + plural, or two other / two more."),
  T("Ci vediamo un altro giorno.", "", ["See you another day.", "Let's meet another day.", "We'll meet another day.", "I'll see you another day."], "A different one: [another] day."),
  T("Ci sono altri modi per farlo.", "", ["There are other ways to do it.", "There are other ways of doing it."], "Plural noun: [other] ways (other has no plural with a noun)."),
  T("Si aiutano a vicenda.", "", ["They help each other.", "They help one another."], "[each other]."),
  T("Restiamo altri tre giorni.", "", ["We're staying another three days.", "We are staying another three days.", "We're staying for another three days.", "We are staying for another three days.", "We're staying three more days."], "[another three days]."),
  T("Una delle mie sorelle è medico, l'altra è insegnante.", "", ["One of my sisters is a doctor, the other is a teacher.", "One of my sisters is a doctor and the other is a teacher.", "One of my sisters is a doctor, the other one is a teacher."], "Two people: one … [the other].")
] });

/* ---------- compound nouns, group nouns, the + adjective ---------- */
P({ id: "nf-sort", lesson: "noun-forms", type: "sort", belt: 3, instr: "Singular or plural verb? Choose the verb that goes with each subject.", cats: ["is", "are"], items: [
  ["The news ___ on at eight.", 0, "news is uncountable: [is]."], ["The police ___ looking for him.", 1, "police is always plural: [are]."],
  ["Maths ___ my favourite subject.", 0, "School subjects in -s are singular: [is]."], ["My jeans ___ too long.", 1, "Things in pairs are plural: [are]."],
  ["The rich ___ getting richer.", 1, "the + adjective = people: plural, [are]."], ["The United States ___ a big country.", 0, "A country's name: singular, [is]."],
  ["People ___ very friendly here.", 1, "people is plural: [are]."], ["A pair of scissors ___ on the table.", 0, "a pair of: singular, [is]."],
  ["Athletics ___ popular in Kenya.", 0, "Sports in -s are singular: [is]."], ["The elderly ___ often lonely.", 1, "the + adjective = people: plural, [are]."],
  ["Your glasses ___ on your head!", 1, "Things in pairs: [are]."], ["The bus stop ___ near my house.", 0, "Compound noun: the second noun decides, singular: [is]."]
] });
P({ id: "nf-translate", lesson: "noun-forms", type: "translate", belt: 3, items: [
  T("C'è una fermata dell'autobus qui vicino?", "", ["Is there a bus stop near here?", "Is there a bus stop nearby?"], "Noun + noun: a [bus stop]."),
  T("È una passeggiata di dieci minuti.", "", ["It's a ten-minute walk.", "It is a ten-minute walk."], "Number + noun before a noun: singular, [ten-minute]."),
  T("Ha un figlio di cinque anni.", "lei", ["She's got a five-year-old son.", "She has a five-year-old son.", "She has got a five-year-old son.", "She's got a son who is five.", "She has a son who is five."], "[five-year-old]: no s on year."),
  T("Dove sono le mie scarpe da corsa?", "", ["Where are my running shoes?"], "Noun + noun: [running shoes]."),
  T("La polizia è arrivata subito.", "", ["The police arrived immediately.", "The police came immediately.", "The police arrived at once.", "The police arrived straight away.", "The police came straight away."], "[The police] + plural verb."),
  T("I giovani usano molto i social.", "", ["The young use social media a lot.", "Young people use social media a lot.", "The young use social networks a lot.", "Young people use social networks a lot."], "[the young] = young people (plural)."),
  T("Mi serve un paio di forbici.", "", ["I need a pair of scissors."], "[a pair of] scissors."),
  T("Questa è la camera da letto di mia sorella.", "", ["This is my sister's bedroom."], "Compound noun [bedroom]; owner + 's."),
  T("Le notizie non sono buone.", "", ["The news isn't good.", "The news is not good.", "The news is bad."], "news is uncountable: [isn't]."),
  T("I francesi bevono molto vino.", "", ["The French drink a lot of wine.", "French people drink a lot of wine."], "Nationalities in -ch, -sh: [the French] (plural).")
] });
