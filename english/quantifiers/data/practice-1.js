/* Articles and Quantifiers — practice batteries.
   Formats (see english/basics/data/practice-1.js): mc, gap, correct, rewrite, order, translate, halves, text, sort.
   Contractions and full forms are accepted automatically. */
const P = x => GL.batteries.push(x);
const T = (it, hint, acc, why) => [it, hint, acc, acc[0], why];

/* ---------- countable and uncountable ---------- */
P({ id: "cu-sort", lesson: "countable", type: "sort", belt: 1, instr: "Are these nouns countable or uncountable in English?", cats: ["countable", "uncountable"], items: [
  ["apple", 0, "an apple, two apples."], ["water", 1, "No plural: some water."], ["advice", 1, "Uncountable: some advice, a piece of advice."], ["chair", 0, "a chair, two chairs."],
  ["furniture", 1, "Uncountable: some furniture."], ["information", 1, "Uncountable: some information."], ["suggestion", 0, "a suggestion, two suggestions."], ["homework", 1, "Uncountable: some homework."],
  ["exercise", 0, "an exercise, two exercises."], ["money", 1, "Uncountable: some money."], ["coin", 0, "a coin, two coins."], ["bread", 1, "Uncountable: some bread, a loaf of bread."],
  ["job", 0, "a job, two jobs."], ["work", 1, "Uncountable (= lavoro): a lot of work."], ["luggage", 1, "Uncountable: some luggage."], ["suitcase", 0, "a suitcase, two suitcases."]
] });
P({ id: "cu-gap", lesson: "countable", type: "gap", belt: 1, instr: "Complete the sentences with a / an, some, any, how much or how many.", items: [
  ["Would you like ___ tea?", [["some"]], "An offer: [some]."],
  ["There isn't ___ milk in the fridge.", [["any"]], "Negative: [any]."],
  ["___ cousins have you got?", [["How many"]], "Countable plural: [How many]."],
  ["___ money have you got?", [["How much"]], "Uncountable: [How much]."],
  ["I need ___ new phone.", [["a"]], "Singular countable: [a]."],
  ["Have you got ___ questions?", [["any"]], "Question: [any]."],
  ["She's got ___ interesting job.", [["an"]], "Singular countable, vowel sound: [an]."],
  ["There's ___ cheese on the table.", [["some"]], "Affirmative, uncountable: [some]."],
  ["___ sugar do you want in your coffee?", [["How much"]], "Uncountable: [How much]."],
  ["Can I have ___ water, please?", [["some"]], "A request: [some]."],
  ["I haven't got ___ homework today.", [["any"]], "Negative: [any]."],
  ["___ people are coming to the party?", [["How many"]], "People is plural countable: [How many]."]
] });
P({ id: "cu-errors", lesson: "countable", type: "correct", belt: 2, items: [
  ["Can you give me an advice?", ["Can you give me some advice?", "Can you give me a piece of advice?"], "Advice is uncountable."],
  ["Can you give me some advices?", ["Can you give me some advice?", "Can you give me some advice, please?"], "Advice: uncountable, no plural."],
  ["We've got a lot of homeworks.", ["We've got a lot of homework.", "We have got a lot of homework."], "Homework: no plural."],
  ["How many money do you need?", ["How much money do you need?"], "Uncountable: [how much]."],
  ["I need a new furniture for my room.", ["I need some new furniture for my room.", "I need new furniture for my room.", "I need a new piece of furniture for my room."], "Furniture: no a."],
  ["There isn't some bread.", ["There isn't any bread.", "There's no bread.", "There is no bread."], "Negative: [any]."],
  ["My luggages are very heavy.", ["My luggage is very heavy."], "Luggage: no plural, singular verb."],
  ["I've got a lot of works this week.", ["I've got a lot of work this week."], "Work (lavoro): no plural."],
  ["Can I have a bread, please?", ["Can I have some bread, please?", "Can I have a piece of bread, please?", "Can I have a slice of bread, please?"], "Bread: some bread, a slice of bread."],
  ["How much eggs do we need?", ["How many eggs do we need?"], "Countable: [how many]."]
] });
P({ id: "cu-check", lesson: "countable", type: "mc", belt: 2, title: "Countable and uncountable nouns – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["Let me give you ___ advice.", ["some", "an", "a"], 0, "Advice is uncountable: [some]."],
  ["The news ___ very good today.", ["is", "are", "be"], 0, "News is singular."],
  ["___ time have we got?", ["How much", "How many", "How"], 0, "Uncountable: [How much]."],
  ["I'd like a ___ of water.", ["bottle", "piece", "slice"], 0, "[a bottle of] water."],
  ["There aren't ___ biscuits left.", ["any", "some", "a"], 0, "Negative: [any]."],
  ["Our ___ is in the car.", ["luggage", "luggages", "luggage are"], 0, "Uncountable: no -s."],
  ["She's looking for ___ job.", ["a new", "new", "some new"], 0, "Job is countable: [a]."],
  ["I've got two ___ of homework today.", ["pieces", "piece", "homeworks"], 0, "[pieces of] homework."],
  ["Would you like ___ cake?", ["some", "a few", "many"], 0, "An offer: [some]."],
  ["How ___ students are there?", ["many", "much", "lot"], 0, "Countable: [many]."]
] });

/* ---------- quantifiers ---------- */
P({ id: "qf-mc", lesson: "quantifiers", type: "mc", belt: 2, items: [
  ["There aren't ___ people at the beach today.", ["many", "much", "a little"], 0, "Countable plural, negative: [many]."],
  ["I haven't got ___ time.", ["much", "many", "a few"], 0, "Uncountable: [much]."],
  ["She's got ___ friends in London.", ["a lot of", "much", "a little"], 0, "Affirmative: [a lot of]."],
  ["Can I ask you ___ questions?", ["a few", "a little", "much"], 0, "Countable plural: [a few]."],
  ["Add ___ salt and stir.", ["a little", "a few", "many"], 0, "Uncountable: [a little]."],
  ["There are ___ cars in the city centre. It's impossible to park.", ["too many", "too much", "enough"], 0, "Countable plural, more than right: [too many]."],
  ["I'm not ___ to drive. I'm only sixteen.", ["old enough", "enough old", "too old"], 0, "Adjective + [enough]."],
  ["We haven't got ___ chairs for everyone.", ["enough", "too many", "a little"], 0, "[enough] + noun."],
  ["This coffee is ___ hot. I can't drink it.", ["too", "too much", "enough"], 0, "[too] + adjective."],
  ["You eat ___ sugar. It's bad for your teeth.", ["too much", "too many", "a few"], 0, "Uncountable, more than right: [too much]."]
] });
P({ id: "qf-gap", lesson: "quantifiers", type: "gap", belt: 2, instr: "Complete the sentences with much, many, a few, a little, too or enough.", items: [
  ["How ___ brothers have you got?", [["many"]], "Countable: [many]."],
  ["There isn't ___ milk left. Can you buy some?", [["much", "enough"]], "Uncountable, negative: [much]."],
  ["I've got ___ friends in Rome, so I'm not alone there.", [["a few", "many"]], "Countable plural, positive: [a few]."],
  ["Could I have ___ more coffee, please?", [["a little"]], "Uncountable, small amount: [a little]."],
  ["It's ___ cold to go to the beach.", [["too"]], "More than acceptable: [too] + adjective."],
  ["Is the room big ___ for twenty people?", [["enough"]], "Adjective + [enough]."],
  ["How ___ does this cost?", [["much"]], "Price: [How much]."],
  ["I've got ___ homework: I can't come out tonight.", [["too much"]], "Uncountable, more than right: [too much]."],
  ["There are ___ people here. Let's go somewhere quieter.", [["too many"]], "Countable plural, more than right: [too many]."],
  ["We haven't got ___ time to visit the museum.", [["enough", "much"]], "[enough] + noun."]
] });
P({ id: "qf-errors", lesson: "quantifiers", type: "correct", belt: 2, items: [
  ["There are much people here.", ["There are a lot of people here.", "There are many people here.", "There are lots of people here."], "Countable: [a lot of] / many."],
  ["I haven't got many time.", ["I haven't got much time."], "Uncountable: [much]."],
  ["I've got a little friends here.", ["I've got a few friends here."], "Countable plural: [a few]."],
  ["It's enough big for us.", ["It's big enough for us.", "It is big enough for us."], "Adjective + [enough]."],
  ["There's too much cars in this street.", ["There are too many cars in this street."], "Countable plural: [too many]."],
  ["This jacket is too much expensive.", ["This jacket is too expensive."], "Too + adjective."],
  ["We haven't got chairs enough.", ["We haven't got enough chairs."], "[enough] + noun."],
  ["Could I have a few water?", ["Could I have a little water?", "Could I have some water?"], "Uncountable: [a little]."],
  ["How many does it cost?", ["How much does it cost?"], "Price: [How much]."],
  ["There are too many traffic today.", ["There's too much traffic today.", "There is too much traffic today."], "Traffic is uncountable: [too much]."]
] });
P({ id: "qf-check", lesson: "quantifiers", type: "mc", belt: 3, title: "Quantifiers – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["___ people know about this beach – it's a secret!", ["Few", "A few", "Little"], 0, "Not many (negative): [Few]."],
  ["Don't worry: I speak ___ German, so I can ask for directions at the station.", ["a little", "little", "a few"], 0, "Small but positive (it is enough to help): [a little]. Little without a means \"almost none\"."],
  ["There's ___ hope now. The game is almost over.", ["little", "a little", "few"], 0, "Not much (negative): [little]."],
  ["I've got ___ good friends, and that's all I need.", ["a few", "few", "a little"], 0, "Some (positive): [a few]."],
  ["Is your coffee sweet ___?", ["enough", "very", "much"], 0, "Adjective + [enough]."],
  ["She's ___ young to watch that film.", ["too", "too much", "enough"], 0, "[too] + adjective."],
  ["We've got ___ of time. Don't worry.", ["lots", "much", "many"], 0, "[lots of] time."],
  ["How ___ languages do you speak?", ["many", "much", "lot"], 0, "Countable: [many]."],
  ["It's ___ expensive, but I can afford it.", ["very", "too", "enough"], 0, "Strong, but possible: [very]."],
  ["There isn't ___ room in the car for five people.", ["enough", "too much", "a few"], 0, "[enough] + noun."]
] });

/* ---------- all, both, either, neither, none ---------- */
P({ id: "an-mc", lesson: "all-none", type: "mc", belt: 3, items: [
  ["___ my parents are doctors.", ["Both", "All", "Every"], 0, "Two people: [Both]."],
  ["___ student has a locker.", ["Every", "All", "Both"], 0, "Singular noun: [Every]."],
  ["___ of my two brothers can swim.", ["Neither", "None", "No"], 0, "Two, not one: [Neither]."],
  ["___ of my friends like opera.", ["None", "Neither", "No"], 0, "Three or more, not one: [None]."],
  ["You can take ___ bus: they both go to the centre.", ["either", "neither", "all"], 0, "One or the other: [either]."],
  ["___ the shops are closed on Sunday.", ["All", "Every", "Each"], 0, "Plural: [All] the shops."],
  ["There's ___ milk left. Let's buy some.", ["no", "none", "any"], 0, "No + noun."],
  ["___ Anna and Marta are coming.", ["Both", "Either", "All"], 0, "[Both … and]."],
  ["We can go ___ today or tomorrow.", ["either", "neither", "both"], 0, "[either … or]."],
  ["___ Tom nor Ben was at school today.", ["Neither", "Either", "Both"], 0, "[neither … nor]."]
] });
P({ id: "an-errors", lesson: "all-none", type: "correct", belt: 3, items: [
  ["Every students have a book.", ["Every student has a book."], "Every + singular."],
  ["Both of them doesn't like fish.", ["Neither of them likes fish.", "Neither of them like fish."], "‘Nessuno dei due’ = [neither]."],
  ["All the two films are good.", ["Both films are good.", "Both the films are good.", "Both of the films are good."], "Two: [both]."],
  ["None of my two sisters is here.", ["Neither of my two sisters is here.", "Neither of my sisters is here."], "Two: [neither]."],
  ["I haven't got no money.", ["I haven't got any money.", "I've got no money.", "I have got no money."], "One negative only."],
  ["The all students are here.", ["All the students are here.", "All of the students are here."], "[All the]."],
  ["Each of the students have a laptop.", ["Each of the students has a laptop."], "Each of + plural noun + singular verb."],
  ["Neither my brother or my sister speaks French.", ["Neither my brother nor my sister speaks French."], "[neither … nor]."],
  ["Both my parents is teachers.", ["Both my parents are teachers."], "Both + plural verb."],
  ["None people came to the meeting.", ["No people came to the meeting.", "Nobody came to the meeting.", "No one came to the meeting."], "[no] + noun, or nobody."]
] });
P({ id: "an-check", lesson: "all-none", type: "mc", belt: 3, title: "All, both, neither, none – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["I've got two cousins. ___ of them live in Rome.", ["Both", "All", "Every"], 0, "Two: [Both]."],
  ["I asked three people, but ___ of them knew the answer.", ["none", "neither", "no"], 0, "Three: [none]."],
  ["___ day I walk to school.", ["Every", "All", "Both"], 0, "Singular: [Every] day."],
  ["Which T-shirt? – I don't mind. ___ is fine.", ["Either", "Neither", "Both"], 0, "One or the other: [Either]."],
  ["Each of my parents ___ a car.", ["has", "have", "are"], 0, "Each of + plural noun + singular verb: [has]."],
  ["___ of us are ready.", ["All", "Every", "Each"], 0, "[All of us]."],
  ["There were ___ tickets left, so we didn't go.", ["no", "none", "any"], 0, "No + noun."],
  ["___ my sister nor my brother likes football.", ["Neither", "Either", "Both"], 0, "[Neither … nor]."],
  ["We've got two cars, but ___ of them works!", ["neither", "none", "both"], 0, "Two: [neither]."],
  ["Each student ___ a different task.", ["has", "have", "are"], 0, "Each + singular verb."]
] });


/* ---------- somebody, anything, nowhere, everyone ---------- */
P({ id: "cp-gap", lesson: "compounds", type: "gap", belt: 2, instr: "Complete the sentences with somebody, anybody, nobody, everybody, something, anything, nothing, everything, somewhere, anywhere, nowhere or everywhere.", items: [
  ["There's ___ at the door. Can you open it?", [["somebody", "someone"]], "Positive sentence, a person: [somebody]."],
  ["Is there ___ in the fridge? I'm hungry.", [["anything"]], "Question, a thing: [anything]."],
  ["I'm bored. There's ___ to do here.", [["nothing"]], "Positive verb + [nothing]."],
  ["I can't find my glasses. I've looked ___!", [["everywhere"]], "All places: [everywhere]."],
  ["Did you go ___ last weekend?", [["anywhere"]], "Question, a place: [anywhere]."],
  ["___ knows the answer. It's a very hard question.", [["Nobody", "No one"]], "Nobody + positive verb: [Nobody knows]."],
  ["Would you like ___ to drink?", [["something"]], "Offer: [something]."],
  ["___ in my class likes the new teacher. She's great.", [["Everybody", "Everyone"]], "All the people: [Everybody] + singular verb."],
  ["I didn't see ___ in the park. It was empty.", [["anybody", "anyone"]], "Negative verb: [anybody]."],
  ["Let's go ___ quiet for dinner.", [["somewhere"]], "[somewhere] + adjective."],
  ["Thanks for ___! You've been very kind.", [["everything"]], "All things: [everything]."],
  ["There's ___ to park in the centre on Saturdays.", [["nowhere"]], "No place: [nowhere]."]
] });
P({ id: "cp-mc", lesson: "compounds", type: "mc", belt: 2, items: [
  ["I didn't say ___.", ["anything", "nothing", "something"], 0, "Negative verb: [anything]."],
  ["Everybody ___ here.", ["is", "are", "be"], 0, "Singular verb."],
  ["Has ___ seen my phone?", ["anybody", "nobody", "everybody"], 0, "Question: [anybody]."],
  ["___ called you while you were out.", ["Somebody", "Anybody", "Nobody"], 0, "Positive sentence: [Somebody]."],
  ["I want to live ___ warm.", ["somewhere", "anywhere", "nowhere"], 0, "[somewhere] + adjective."],
  ["Can I have ___ to eat, please?", ["something", "anything", "nothing"], 0, "Request: [something]."],
  ["There's ___ in the box. It's empty.", ["nothing", "anything", "something"], 0, "Positive verb + [nothing]."],
  ["You can sit ___ you like.", ["anywhere", "nowhere", "somewhere"], 0, "It doesn't matter where: [anywhere]."],
  ["Is there anybody ___ who wants pizza?", ["else", "other", "more"], 0, "[anybody else]."],
  ["I've got ___ new to tell you!", ["something", "anything", "nothing"], 0, "[something new]."]
] });
P({ id: "cp-errors", lesson: "compounds", type: "correct", belt: 3, items: [
  ["I didn't see nobody.", ["I didn't see anybody.", "I didn't see anyone.", "I saw nobody.", "I saw no one."], "One negative only."],
  ["Everybody are happy.", ["Everybody is happy.", "Everyone is happy."], "Singular verb."],
  ["Nobody don't know the answer.", ["Nobody knows the answer.", "No one knows the answer."], "Nobody + positive singular verb."],
  ["I want to go in a quiet somewhere.", ["I want to go somewhere quiet."], "[somewhere quiet]."],
  ["There isn't nothing in the fridge.", ["There isn't anything in the fridge.", "There's nothing in the fridge.", "There is nothing in the fridge."], "One negative only."],
  ["Did you buy nothing at the market?", ["Did you buy anything at the market?"], "Question: [anything]."],
  ["I looked in every where.", ["I looked everywhere."], "One word: [everywhere]."],
  ["Is there other anybody?", ["Is there anybody else?", "Is there anyone else?"], "[anybody else]."]
] });
P({ id: "cp-translate", lesson: "compounds", type: "translate", belt: 3, items: [
  T("Non conosco nessuno qui.", "", ["I don't know anybody here.", "I don't know anyone here.", "I know nobody here."], "[not … anybody]."),
  T("Qualcuno ha lasciato la porta aperta.", "", ["Somebody left the door open.", "Someone left the door open.", "Somebody has left the door open.", "Someone has left the door open."], "[Somebody]."),
  T("Vuoi qualcosa da bere?", "", ["Would you like something to drink?", "Do you want something to drink?"], "Offer: [something]."),
  T("Non c'è niente da fare.", "", ["There's nothing to do.", "There isn't anything to do.", "There is nothing to do."], "[nothing] / [not … anything]."),
  T("Tutti sono stanchi.", "", ["Everybody is tired.", "Everyone is tired.", "Everybody's tired.", "Everyone's tired."], "Singular verb."),
  T("Ho cercato dappertutto.", "", ["I looked everywhere.", "I've looked everywhere.", "I searched everywhere.", "I've searched everywhere."], "[everywhere]."),
  T("Andiamo da qualche parte stasera?", "", ["Shall we go somewhere tonight?", "Are we going somewhere tonight?", "Shall we go somewhere this evening?"], "Suggestion: [somewhere]."),
  T("Nessuno mi ha chiamato.", "", ["Nobody called me.", "No one called me.", "Nobody has called me.", "No one has called me."], "[Nobody] + positive verb.")
] });

/* ---------- articles: a / an or the ---------- */
P({ id: "at-gap", lesson: "a-the", type: "gap", belt: 2, instr: "Complete the sentences with a, an or the.", items: [
  ["I bought ___ new jacket yesterday. ___ jacket is blue.", [["a"], ["The"]], "First mention [a]; second mention [the]."],
  ["My aunt is ___ engineer.", [["an"]], "Job: [an] (vowel sound)."],
  ["Can you open ___ window, please? It's hot.", [["the"]], "A specific window: [the]."],
  ["He's ___ tallest boy in our class.", [["the"]], "Superlative: [the]."],
  ["I go to the gym three times ___ week.", [["a"]], "Per: [a]."],
  ["What ___ amazing view!", [["an"]], "Exclamation, singular: [What an]."],
  ["___ sun rises in the east.", [["The"]], "Only one: [The] sun."],
  ["He was ___ first person to arrive.", [["the"]], "Ordinal: [the] first."],
  ["It's ___ honest answer.", [["an"]], "Silent h: [an] honest."],
  ["There's ___ university in my town. ___ university is very old.", [["a"], ["The"]], "[a] university (/juː/); then [The]."]
] });
P({ id: "at-mc", lesson: "a-the", type: "mc", belt: 2, items: [
  ["What ___ weather! It's raining again.", ["awful", "an awful", "a awful"], 0, "Uncountable: [What] + adjective + noun."],
  ["My dad is ___ police officer.", ["a", "the", "—"], 0, "Job: [a]."],
  ["Petrol costs €1.90 ___ litre.", ["a", "the", "for"], 0, "Per: [a]."],
  ["We should help ___ poor.", ["the", "a", "—"], 0, "Group of people: [the] poor."],
  ["Who invented ___ internet?", ["the", "an", "—"], 0, "Only one: [the] internet."],
  ["What ___ nice people!", ["—", "a", "the"], 0, "Plural: [What] nice people."],
  ["That's ___ only problem.", ["the", "an", "a"], 0, "[the only]."],
  ["I saw ___ accident on my way to school.", ["an", "the", "a"], 0, "First mention, vowel: [an]."]
] });
P({ id: "at-errors", lesson: "a-the", type: "correct", belt: 3, items: [
  ["My mother is nurse.", ["My mother is a nurse.", "My mum is a nurse."], "Job: [a]."],
  ["What beautiful house!", ["What a beautiful house!"], "[What a]."],
  ["What a terrible news!", ["What terrible news!"], "Uncountable: no a."],
  ["I go swimming twice in the week.", ["I go swimming twice a week."], "[a] week."],
  ["He's tallest boy in the school.", ["He's the tallest boy in the school.", "He is the tallest boy in the school."], "[the] tallest."],
  ["Look at a moon! It's full tonight.", ["Look at the moon! It's full tonight."], "Only one: [the] moon."]
] });

/* ---------- articles: the or no article ---------- */
P({ id: "zr-gap", lesson: "zero", type: "gap", belt: 3, instr: "Complete with the or – (no article). Write a dash (-) where no article is needed.", items: [
  ["___ life is too short to be sad.", [["-", "–", "—"]], "In general: no article."],
  ["___ life of Mozart was short.", [["The"]], "Specific: [The] life of…"],
  ["My little brother loves ___ ice cream.", [["-", "–", "—"]], "In general: no article."],
  ["___ chocolate you bought was delicious.", [["The"]], "Specific: [The]."],
  ["She plays ___ violin in an orchestra.", [["the"]], "Instrument: [the]."],
  ["We play ___ basketball on Thursdays.", [["-", "–", "—"]], "Sport: no article."],
  ["My grandma is in ___ hospital with a broken leg.", [["-", "–", "—", "the"]], "As a patient: no article."],
  ["Have you ever been to ___ United Kingdom?", [["the"]], "[the] United Kingdom."],
  ["We went skiing in ___ Alps.", [["the"]], "Mountain range: [the]."],
  ["Rome is the capital of ___ Italy.", [["-", "–", "—"]], "Country: no article."],
  ["I usually go to ___ bed at eleven.", [["-", "–", "—"]], "Fixed expression: go to bed."],
  ["What time do you have ___ dinner?", [["-", "–", "—"]], "Meal: no article."]
] });
P({ id: "zr-mc", lesson: "zero", type: "mc", belt: 3, items: [
  ["___ are loyal animals.", ["Dogs", "The dogs", "A dogs"], 0, "In general: [Dogs]."],
  ["She speaks ___ very well.", ["Japanese", "the Japanese", "a Japanese"], 0, "Language: no article."],
  ["I go to school ___.", ["by bus", "by the bus", "with the bus"], 0, "[by bus]."],
  ["___ Thames flows through Oxford and London.", ["The", "—", "A"], 0, "River: [The]."],
  ["We spent a week at ___ Lake Garda.", ["—", "the", "a"], 0, "Lake + name: no article."],
  ["___ people in this town are very friendly.", ["The", "—", "A"], 0, "Specific: [The] people in this town."],
  ["I'm really good at ___ maths.", ["—", "the", "a"], 0, "School subject: no article."],
  ["They live in ___ Netherlands.", ["the", "—", "a"], 0, "[the] Netherlands."],
  ["He's in ___ prison for robbery.", ["—", "the", "a"], 0, "As a prisoner: no article."],
  ["See you ___ next week!", ["—", "the", "on the"], 0, "next week: no article."]
] });
P({ id: "zr-errors", lesson: "zero", type: "correct", belt: 3, items: [
  ["The nature is wonderful here.", ["Nature is wonderful here."], "Nature in general: no article."],
  ["I don't like the football.", ["I don't like football."], "Sport: no article."],
  ["We had the breakfast at eight.", ["We had breakfast at eight."], "Meal: no article."],
  ["My brother goes to the university in Milan.", ["My brother goes to university in Milan.", "My brother is at university in Milan."], "Institution: no article."],
  ["I'd like to visit United States.", ["I'd like to visit the United States.", "I would like to visit the United States."], "[the] United States."],
  ["She plays guitar and the volleyball.", ["She plays the guitar and volleyball.", "She plays guitar and volleyball."], "Instrument [the]; sport no article."],
  ["The children need love.", ["Children need love."], "In general: no article."],
  ["I'll see you the next Monday.", ["I'll see you next Monday."], "No article with next + day."]
] });
P({ id: "zr-text", lesson: "zero", type: "text", belt: 3, title: "A year in Edinburgh", instr: "Read the whole text first. Write the, a or an in each gap, or a dash (-) if no article is needed.",
  parts: [
    ["#", "A year in Edinburgh"],
    ["", "Last year my sister spent {1} year in Edinburgh, the capital of {2} Scotland. She went to {3} university there and studied {4} English literature. She lived in {5} small flat near {6} castle."],
    ["", "She says {7} people in Edinburgh are very friendly, but {8} weather is terrible: it rains almost every day! She went to {9} work by {10} bike, so she was always wet."],
    ["", "At weekends she travelled around {11} Highlands and even swam in {12} North Sea. What {13} experience!"]
  ],
  gaps: [
    [["a"], "[a] year."], [["-", "–", "—"], "Country: no article."], [["-", "–", "—", "the"], "Institution: go to university."], [["-", "–", "—"], "Subject: no article."],
    [["a"], "First mention: [a]."], [["the"], "Only one: [the] castle."], [["the"], "Specific: [the] people in Edinburgh."], [["the"], "Specific: [the] weather there."],
    [["-", "–", "—"], "go to work."], [["-", "–", "—"], "by bike."], [["the"], "Mountain region: [the] Highlands."], [["the"], "Sea: [the] North Sea."], [["an"], "[What an] experience!"]
  ] });

/* ---------- review ---------- */
P({ id: "review-text", lesson: "review", type: "text", belt: 2, title: "Getting ready for the class party", instr: "Read the whole text first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "Getting ready for the class party"],
    ["", "Our class party is on Friday, and there's still a lot {1} work to do. We haven't got {2} money – only forty euros – so we can't buy {3} food. Everyone has to bring {4} from home: a cake, some sandwiches or a drink."],
    ["", "How {5} people are coming? About thirty, so we need {6} chairs: we've only got twenty! {7} student has a job. Marta and Luca are doing the music – {8} of them have got great speakers."],
    ["", "The classroom is quite small. Maybe thirty people are {9} many for that room, but there isn't {10} space in the gym either. {11} of us want a boring party, so we're going to try. Is there {12} else we need? I hope not!"]
  ],
  gaps: [
    [["of"], "[a lot of] work."],
    [["much"], "Uncountable, negative: [much] money."],
    [["much", "any"], "Uncountable, negative: [much] food."],
    [["something"], "Positive sentence: [something]."],
    [["many"], "Countable: [How many]."],
    [["more"], "[more] chairs."],
    [["Every", "Each"], "Singular noun: [Every] student."],
    [["both"], "Two people: [both] of them."],
    [["too"], "More than the right amount: [too] many."],
    [["enough", "much", "any"], "[enough] space."],
    [["None"], "Zero people: [None] of us."],
    [["anything"], "Question: [anything] else."]
  ] });
P({ id: "review-test", lesson: "review", type: "mc", belt: 3, test: true, title: "Quantifiers – Final test",
  instr: "20 questions, 5 points each: 100 points in all. The pass mark is 60 / 100 (6 / 10); the mark is the score divided by ten, rounded to the nearest half.", items: [
  ["Can you give me ___ advice?", ["some", "an", "many"], 0, "Advice is uncountable."],
  ["___ money do you need?", ["How much", "How many", "How lot"], 0, "Uncountable: [How much]."],
  ["There aren't ___ students in the library.", ["many", "much", "a little"], 0, "Countable: [many]."],
  ["I've got ___ questions for you.", ["a few", "a little", "much"], 0, "Countable plural: [a few]."],
  ["There's ___ noise. I can't sleep.", ["too much", "too many", "enough"], 0, "Uncountable: [too much]."],
  ["He isn't tall ___ to play basketball.", ["enough", "too", "much"], 0, "Adjective + [enough]."],
  ["___ my parents speak English.", ["Both", "All", "Every"], 0, "Two: [Both]."],
  ["___ of my friends were at the party. I was alone.", ["None", "Neither", "No"], 0, "Three or more: [None]."],
  ["___ room in the hotel has a balcony.", ["Every", "All", "Both"], 0, "Singular: [Every]."],
  ["This T-shirt is ___ big for me. I need a smaller size.", ["too", "enough", "very much"], 0, "[too] + adjective."],
  ["I'd like ___ information about the course.", ["some", "an", "a few"], 0, "Information is uncountable: [some]."],
  ["How ___ times have you been to London?", ["many", "much", "lot"], 0, "Countable: [How many]."],
  ["We've got ___ milk. Let's buy some.", ["very little", "very few", "a few"], 0, "Uncountable, not much: [very little]."],
  ["There's ___ at the door.", ["somebody", "anybody", "nobody"], 0, "Positive sentence: [somebody]."],
  ["I didn't buy ___ at the market.", ["anything", "nothing", "something"], 0, "Negative verb: [anything]."],
  ["Everybody ___ ready.", ["is", "are", "be"], 0, "Singular verb."],
  ["___ of the two answers is correct. Both are wrong.", ["Neither", "None", "Either"], 0, "Two, zero: [Neither]."],
  ["You can use ___ door: both lead to the garden.", ["either", "neither", "all"], 0, "One of two, it doesn't matter which: [either]."],
  ["I've got ___ friends in Milan, so I often go there.", ["a few", "a little", "few"], 0, "Some (positive): [a few]."],
  ["She's old ___ to drive.", ["enough", "too", "much"], 0, "Adjective + [enough]."]
] });
