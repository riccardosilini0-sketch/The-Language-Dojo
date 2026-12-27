/* English Basics — practice batteries (8): more exercise types for each topic.
   Every battery practises one topic only. The items of the former mixed review batteries are now in the
   battery of their own topic (error correction) or rewritten as single-topic texts (A new friend → question
   words; A walk in the mountains → prepositions of movement).
   Formats: see practice-1.js. */

/* ---------- subject pronouns ---------- */
P({ id: "pron-translate", lesson: "pronouns", type: "translate", belt: 1, items: [
  T("È mio fratello.", "", ["He's my brother.", "He is my brother."], "Italian can leave out the subject, English can't: [He]'s my brother."),
  T("Sono di Milano.", "", ["I'm from Milan.", "I am from Milan."], "[I]'m from Milan: the subject is always there."),
  T("È tardi.", "", ["It's late.", "It is late."], "Time and weather: [It]'s late."),
  T("Siamo in classe.", "", ["We're in class.", "We are in class.", "We're in the classroom.", "We are in the classroom."], "[We] are …"),
  T("Sono simpatici.", "i tuoi cugini", ["They're nice.", "They are nice.", "They're friendly.", "They are friendly."], "Your cousins → [They]."),
  T("Piove.", "", ["It's raining.", "It is raining."], "Weather verbs need a subject: [It]'s raining."),
  T("È una bella città.", "Londra", ["It's a beautiful city.", "It is a beautiful city.", "It's a nice city.", "It is a nice city.", "It's a lovely city.", "It is a lovely city."], "A city → [It]."),
  T("Sei pronta?", "a Sara", ["Are you ready?"], "The person you speak to: [you]."),
  T("È la mia insegnante di inglese.", "", ["She's my English teacher.", "She is my English teacher."], "A woman → [She]."),
  T("Sono le otto.", "", ["It's eight o'clock.", "It is eight o'clock.", "It's eight.", "It is eight."], "The time: [It]'s eight o'clock.")
] });
P({ id: "pron-dialogue", lesson: "pronouns", type: "text", belt: 1, title: "At the bus stop", instr: "Read the whole dialogue first, then complete the gaps with a subject pronoun.",
  parts: [
    ["#", "At the bus stop"],
    ["Ben", "Hi, Emma! Is that your sister?"],
    ["Emma", "Yes, {1}'s Lily. {2}'s eight."],
    ["Ben", "And who's the boy with her?"],
    ["Emma", "That's Tom, her best friend. {3} are in the same class."],
    ["Ben", "Where's your bus? Is {4} late?"],
    ["Emma", "Yes, {5}'s always late! What about you? Are {6} on the same bus?"],
    ["Ben", "No, my mum and {7} are on the number 12. {8}'re going to the dentist."],
    ["Emma", "Oh no! Good luck!"]
  ],
  gaps: [
    [["She"], "Lily is a girl: [She]'s Lily."], [["She"], "Still Lily: [She]'s eight."], [["They"], "Lily and Tom → [They]."],
    [["it"], "The bus → [it]."], [["it"], "The bus again → [it]."], [["you"], "Emma speaks to Ben: [you]."],
    [["I"], "My mum and [I]: the subject form after and."], [["We"], "My mum and I → [We]'re going."]
  ] });

/* ---------- articles ---------- */
P({ id: "art-sort", lesson: "articles", type: "sort", belt: 2, instr: "A or an? The sound at the beginning of the word decides, not the letter.", cats: ["a", "an"], items: [
  ["university", 0, "/juː/, a consonant sound: [a] university."], ["hour", 1, "The h is silent: [an] hour."],
  ["umbrella", 1, "Vowel sound: [an] umbrella."], ["European city", 0, "/j/ sound: [a] European city."],
  ["honest man", 1, "Silent h: [an] honest man."], ["horse", 0, "The h is pronounced: [a] horse."],
  ["egg", 1, "Vowel sound: [an] egg."], ["one-way ticket", 0, "/w/ sound: [a] one-way ticket."],
  ["MP3 player", 1, "M is read /em/, a vowel sound: [an] MP3 player."], ["uniform", 0, "/juː/: [a] uniform."],
  ["orange", 1, "Vowel sound: [an] orange."], ["house", 0, "[a] house."]
] });
P({ id: "art-text", lesson: "articles", type: "text", belt: 1, title: "My street", instr: "Read the whole text first, then complete it with a, an or the.",
  parts: [
    ["#", "My street"],
    ["", "I live in {1} small street near {2} centre of town. In my street there's {3} bakery, {4} old church and {5} park. {6} bakery is great: {7} bread is always hot in {8} morning. My friend Sam lives in {9} flat above {10} bakery, so he wakes up with {11} smell of fresh bread every day!"]
  ],
  gaps: [
    [["a"], "First time, one of many: [a] small street."], [["the"], "There is only one: [the] centre of town."], [["a"], "First time: [a] bakery."],
    [["an"], "Vowel sound: [an] old church."], [["a"], "First time: [a] park."], [["The"], "Second time, we know which one: [The] bakery."],
    [["the"], "The bread of that bakery: [the] bread."], [["the"], "Parts of the day: in [the] morning."], [["a"], "One of many flats: [a] flat."],
    [["the"], "We know which bakery: [the] bakery."], [["the"], "A specific smell, the one of fresh bread: [the] smell."]
  ] });

/* ---------- plurals ---------- */
P({ id: "pl-translate", lesson: "plurals", type: "translate", belt: 1, items: [
  T("Ho due gatti.", "", ["I've got two cats.", "I have got two cats.", "I have two cats."], "cat → [cats]."),
  T("Le mie scarpe sono nuove.", "", ["My shoes are new."], "shoe → [shoes], with a plural verb: are."),
  T("Ci sono tre bambini nel parco.", "", ["There are three children in the park.", "There are three kids in the park."], "Irregular: child → [children]."),
  T("I miei denti sono bianchi.", "", ["My teeth are white."], "Irregular: tooth → [teeth]."),
  T("Queste persone sono gentili.", "", ["These people are kind.", "These people are nice.", "These people are friendly."], "[people] is already plural."),
  T("Mi fanno male i piedi.", "", ["My feet hurt.", "My feet are sore."], "Irregular: foot → [feet]."),
  T("Abbiamo due pesci.", "nell'acquario", ["We've got two fish.", "We have got two fish.", "We have two fish."], "fish → [fish]: the same word in the plural."),
  T("I coltelli sono nel cassetto.", "", ["The knives are in the drawer."], "f → v: knife → [knives]."),
  T("Ci sono due topi in cucina.", "", ["There are two mice in the kitchen."], "Irregular: mouse → [mice]."),
  T("Le scatole sono vuote.", "", ["The boxes are empty."], "-x → -es: box → [boxes].")
] });
P({ id: "pl-text", lesson: "plurals", type: "text", belt: 1, title: "A day at the farm", instr: "Read the whole text first, then complete it with the plural of the nouns in brackets.",
  parts: [
    ["#", "A day at the farm"],
    ["", "Every spring our class visits a farm. Twenty-five {1} (child) and three {2} (teacher) go on the bus. At the farm there are cows, {3} (sheep) and two {4} (goose). The farmer has got four {5} (dog) and a lot of {6} (cat): they catch the {7} (mouse) in the barn."],
    ["", "We eat our {8} (sandwich) under some big {9} (tree), and in the afternoon we carry {10} (box) of eggs to the house. In the evening our {11} (foot) are tired, but we are very happy!"]
  ],
  gaps: [
    [["children"], "Irregular: [children]."], [["teachers"], "+ -s: [teachers]."], [["sheep"], "Same in the plural: [sheep]."],
    [["geese"], "Irregular: goose → [geese]."], [["dogs"], "[dogs]."], [["cats"], "[cats]."], [["mice"], "Irregular: [mice]."],
    [["sandwiches"], "-ch → -es: [sandwiches]."], [["trees"], "[trees]."], [["boxes"], "-x → -es: [boxes]."], [["feet"], "Irregular: [feet]."]
  ] });

/* ---------- this, that, these, those ---------- */
P({ id: "dem-dialogue", lesson: "demonstratives", type: "text", belt: 1, title: "At the market", instr: "Read the whole dialogue first, then complete the gaps with this, that, these or those.",
  parts: [
    ["#", "At the market"],
    ["Customer", "Hello! How much are {1} apples, here in front of me?"],
    ["Seller", "They're two pounds a kilo. And {2} bananas over there, at the end of the stall, are on offer."],
    ["Customer", "What's {3} over there, next to the bananas?"],
    ["Seller", "It's a mango. Here, try {4} piece in my hand – it's really sweet."],
    ["Customer", "Mmm, {5} is delicious! I'll take two mangoes and a kilo of {6} apples here."],
    ["Seller", "Here you are. Is {7} everything?"],
    ["Customer", "Yes, thanks. Oh, are {8} eggs on the table over there from your farm?"],
    ["Seller", "Yes, they are. And {9} cheese here is from my farm, too."]
  ],
  gaps: [
    [["these"], "Near, plural: [these] apples."], [["those"], "Far, plural: [those] bananas over there."], [["that"], "Far, singular: [that] over there."],
    [["this"], "Near, singular: [this] piece in my hand."], [["this", "that"], "The piece she is eating: [this] is delicious (that is also possible)."],
    [["these"], "Near, plural: [these] apples here."], [["that"], "Fixed phrase: Is [that] everything?"], [["those"], "Far, plural: [those] eggs over there."],
    [["this"], "Near, singular: [this] cheese here."]
  ] });
P({ id: "dem-translate", lesson: "demonstratives", type: "translate", belt: 1, items: [
  T("Questo zaino è pesante.", "", ["This backpack is heavy.", "This rucksack is heavy.", "This bag is heavy.", "This schoolbag is heavy."], "Near, singular: [this]."),
  T("Quei ragazzi sono i miei cugini.", "laggiù", ["Those boys are my cousins.", "Those guys are my cousins.", "Those kids are my cousins."], "Far, plural: [those]."),
  T("Queste scarpe sono troppo piccole.", "", ["These shoes are too small."], "Near, plural: [these]."),
  T("Chi è quella ragazza?", "", ["Who is that girl?", "Who's that girl?"], "Far, singular: [that]."),
  T("Questi sono i miei genitori.", "", ["These are my parents."], "Introducing people near you: [These are] …"),
  T("Quello è il mio autobus!", "", ["That's my bus!", "That is my bus!"], "Far: [That]'s my bus."),
  T("Ti piacciono questi biscotti?", "", ["Do you like these biscuits?", "Do you like these cookies?"], "[these] + plural noun."),
  T("Quella è la mia scuola.", "", ["That's my school.", "That is my school."], "Far: [That]'s my school."),
  T("Questa è la mia amica Giulia.", "", ["This is my friend Giulia."], "Introducing one person: [This is] …"),
  T("Quegli alberi sono molto vecchi.", "", ["Those trees are very old."], "Far, plural: [those].")
] });

/* ---------- there is, there are ---------- */
P({ id: "ti-errors", lesson: "there-is", type: "correct", belt: 1, items: [
  ["There is three bedrooms in my flat.", ["There are three bedrooms in my flat."], "Plural: [there are]."],
  ["There are a supermarket near my house.", ["There is a supermarket near my house.", "There's a supermarket near my house."], "Singular: [there is]."],
  ["Is a cinema in your town?", ["Is there a cinema in your town?"], "Question: [Is there] …?"],
  ["There aren't some eggs in the fridge.", ["There aren't any eggs in the fridge."], "Negative: [any]."],
  ["There's any milk?", ["Is there any milk?"], "Question: [Is there any] …?"],
  ["Are there a bank in this street?", ["Is there a bank in this street?"], "Singular: [Is there] a bank?"],
  ["There are a lot of traffic today.", ["There is a lot of traffic today.", "There's a lot of traffic today."], "Traffic is uncountable: [there is]."],
  ["It is a new student in our class.", ["There is a new student in our class.", "There's a new student in our class."], "To say that something exists: [there is], not it is."],
  ["Is there a park near here? – Yes, it is.", ["Is there a park near here? – Yes, there is."], "Short answer: Yes, [there is]."],
  ["There's two cafés in the square.", ["There are two cafés in the square."], "Plural: [there are]. (There's + plural is heard in speech, but it isn't correct written English.)"]
] });
P({ id: "ti-order", lesson: "there-is", type: "order", belt: 1, items: [
  ["is / a / there / garden / behind / the / house", ["There is a garden behind the house.", "There's a garden behind the house."], "[There is] + a + noun + place."],
  ["any / are / there / shops / near / here", ["Are there any shops near here?"], "Question: [Are there any] …?"],
  ["isn't / there / milk / any / in / the / fridge", ["There isn't any milk in the fridge."], "Negative: [There isn't any] …"],
  ["students / are / how / many / there / in / your / class", ["How many students are there in your class?"], "[How many] + noun + [are there] …?"],
  ["a / is / there / bus stop / opposite / the / school", ["Is there a bus stop opposite the school?", "There is a bus stop opposite the school."], "Question: [Is there] …? or statement: There is …"],
  ["chairs / there / enough / aren't / for / everybody", ["There aren't enough chairs for everybody."], "[There aren't] enough + noun."],
  ["lot / a / of / there / people / are / at / the / beach", ["There are a lot of people at the beach."], "[There are] a lot of + plural noun."],
  ["there / a / problem / is", ["Is there a problem?", "There is a problem."], "[Is there] a problem?"],
  ["two / there / in / are / bathrooms / our / flat", ["There are two bathrooms in our flat.", "In our flat there are two bathrooms."], "[There are] two …"],
  ["any / there / questions / are", ["Are there any questions?"], "Question: [Are there any] …?"]
] });
P({ id: "ti-translate", lesson: "there-is", type: "translate", belt: 1, items: [
  T("C'è un gatto sul tetto.", "", ["There is a cat on the roof.", "There's a cat on the roof."], "[There is] + singular."),
  T("Ci sono molti libri sullo scaffale.", "", ["There are a lot of books on the shelf.", "There are lots of books on the shelf.", "There are many books on the shelf."], "[There are] + plural."),
  T("C'è una farmacia qui vicino?", "", ["Is there a chemist's near here?", "Is there a pharmacy near here?", "Is there a chemist near here?", "Is there a chemist's nearby?", "Is there a pharmacy nearby?"], "Question: [Is there] …?"),
  T("Non c'è latte.", "", ["There isn't any milk.", "There is no milk.", "There's no milk.", "There is not any milk."], "[There isn't any] / there's no + uncountable noun."),
  T("Quante persone ci sono?", "", ["How many people are there?"], "[How many] + plural noun + [are there]?"),
  T("Ci sono dei ragazzi in giardino.", "", ["There are some boys in the garden.", "There are some kids in the garden.", "There are some children in the garden."], "Affirmative plural: [some]."),
  T("Non ci sono negozi nel mio paese.", "", ["There aren't any shops in my village.", "There are no shops in my village.", "There aren't any shops in my town.", "There are no shops in my town."], "Negative: [There aren't any] / there are no."),
  T("C'è troppo rumore.", "", ["There is too much noise.", "There's too much noise."], "Noise is uncountable: [There is] too much noise."),
  T("Ci sono due finestre in camera mia.", "", ["There are two windows in my bedroom.", "There are two windows in my room."], "[There are] two …"),
  T("C'è un problema?", "", ["Is there a problem?"], "[Is there] a problem?")
] });

/* ---------- object pronouns ---------- */
P({ id: "obj-translate", lesson: "object-pronouns", type: "translate", belt: 1, items: [
  T("Lo vedo ogni giorno.", "Marco", ["I see him every day."], "Marco → [him], after the verb."),
  T("Puoi aiutarmi?", "", ["Can you help me?"], "After the verb: help [me]."),
  T("Chiamala stasera.", "", ["Call her tonight.", "Phone her tonight.", "Ring her tonight."], "[her], after the verb."),
  T("Mi piacciono molto.", "i tuoi orecchini", ["I like them a lot.", "I really like them.", "I like them very much."], "In English the thing you like is the object: I like [them]."),
  T("Ci aspetta alla stazione.", "nostro padre", ["He waits for us at the station.", "He's waiting for us at the station.", "He is waiting for us at the station."], "wait for + [us]."),
  T("Dallo a me, per favore.", "il libro", ["Give it to me, please.", "Please give it to me."], "[it] (the book) and [me]."),
  T("Ascoltalo!", "il professore", ["Listen to him!"], "listen [to] + him."),
  T("Non la conosco.", "quella ragazza", ["I don't know her.", "I do not know her."], "[her]."),
  T("Vieni con noi?", "", ["Are you coming with us?", "Do you want to come with us?", "Will you come with us?"], "After a preposition: with [us]."),
  T("Questo regalo è per te.", "", ["This present is for you.", "This gift is for you."], "After a preposition: for [you].")
] });
P({ id: "obj-order", lesson: "object-pronouns", type: "order", belt: 1, items: [
  ["me / give / the / please / ball", ["Please give me the ball.", "Give me the ball, please."], "give [me] + the thing."],
  ["him / I / every / day / see", ["I see him every day."], "Subject + verb + [him]."],
  ["with / us / come / to / the / cinema", ["Come with us to the cinema.", "Come to the cinema with us."], "After with: [us]."],
  ["them / don't / I / know", ["I don't know them."], "[them] after the verb."],
  ["her / call / tonight", ["Call her tonight."], "Imperative + [her]."],
  ["it / can / see / you", ["Can you see it?", "You can see it."], "[it] after the verb."],
  ["for / is / this / you", ["This is for you.", "Is this for you?"], "After for: [you]."],
  ["us / tell / the / truth", ["Tell us the truth."], "tell [us] + the thing."],
  ["to / listen / me", ["Listen to me."], "listen to [me]."],
  ["about / him / talk / they / always", ["They always talk about him."], "After about: [him]."]
] });

/* ---------- possessive adjectives and pronouns ---------- */
P({ id: "pos-rewrite", lesson: "possessives", type: "rewrite", belt: 1, instr: "Rewrite each sentence with a possessive pronoun.", items: [
  ["This is my bag.", ["This bag is mine."], "my bag → [mine].", "This bag is"],
  ["That's your phone.", ["That phone is yours."], "your phone → [yours].", "That phone is"],
  ["These are her shoes.", ["These shoes are hers."], "her shoes → [hers].", "These shoes are"],
  ["This is our house.", ["This house is ours."], "our house → [ours].", "This house is"],
  ["Those are their bikes.", ["Those bikes are theirs."], "their bikes → [theirs].", "Those bikes are"],
  ["Is this his jacket?", ["Is this jacket his?"], "his jacket → [his] (the same word).", "Is this jacket"],
  ["It's my idea, not your idea.", ["It's my idea, not yours."], "Don't repeat the noun: not [yours].", "It's my idea, not"],
  ["Whose coat is this? Is it your coat?", ["Whose coat is this? Is it yours?"], "your coat → [yours].", "Whose coat is this? Is it"],
  ["Their garden is big, but our garden is small.", ["Their garden is big, but ours is small."], "our garden → [ours].", "Their garden is big, but"],
  ["My sister's room is tidy, but my room is a mess.", ["My sister's room is tidy, but mine is a mess."], "my room → [mine].", "My sister's room is tidy, but"]
] });
P({ id: "pos-dialogue", lesson: "possessives", type: "text", belt: 1, title: "At the lost property office", instr: "Read the whole dialogue first, then complete the gaps with a possessive adjective (my, your…) or a possessive pronoun (mine, yours…).",
  parts: [
    ["#", "At the lost property office"],
    ["Officer", "Good morning. Can I help you?"],
    ["Giulia", "Yes, I can't find {1} umbrella. I think I left it on the train."],
    ["Officer", "What colour is {2} umbrella?"],
    ["Giulia", "It's red. Oh, look – that red one is {3}!"],
    ["Officer", "Are you sure? There's a name on it: Anna Ferri. Is that {4} name?"],
    ["Giulia", "No, sorry, it isn't {5}. My name's Giulia. And my brother lost {6} gloves too."],
    ["Officer", "Are these black gloves {7}?"],
    ["Giulia", "Yes, they're {8}! Thank you. Our dad says we lose all {9} things!"]
  ],
  gaps: [
    [["my"], "Before a noun: [my] umbrella."], [["your"], "Before a noun: [your] umbrella."], [["mine"], "Without a noun: that one is [mine]."],
    [["your"], "Before a noun: [your] name."], [["mine"], "Without a noun: it isn't [mine]."], [["his"], "My brother → [his] gloves."],
    [["his"], "Without a noun, for a man: [his]."], [["his"], "They're [his] (the gloves of her brother)."], [["our"], "My brother and I → [our] things."]
  ] });

/* ---------- the possessive 's ---------- */
P({ id: "sax-order", lesson: "saxon", type: "order", belt: 2, items: [
  ["is / car / Paul's / this", ["This is Paul's car.", "Is this Paul's car?"], "Owner + ['s] + thing."],
  ["my / bedroom / sister's / big / is", ["My sister's bedroom is big.", "Is my sister's bedroom big?"], "[my sister's] bedroom."],
  ["the / room / is / where / teachers'", ["Where is the teachers' room?"], "Plural in -s: [teachers']."],
  ["birthday / is / Mum's / tomorrow", ["Mum's birthday is tomorrow.", "Is Mum's birthday tomorrow?"], "[Mum's] birthday."],
  ["friend's / I'm / house / at / my", ["I'm at my friend's house."], "at [my friend's] house."],
  ["the / toys / children's / everywhere / are", ["The children's toys are everywhere."], "Irregular plural: [children's]."],
  ["my / cousins' / in / dog / the / garden / is", ["My cousins' dog is in the garden.", "The dog is in my cousins' garden."], "Plural in -s: [cousins']."],
  ["is / name / what / brother's / your", ["What is your brother's name?"], "[your brother's] name."],
  ["men's / is / the / where / toilet", ["Where is the men's toilet?"], "Irregular plural: [men's]."],
  ["girls' / school / near / is / my / house / the", ["The girls' school is near my house.", "My house is near the girls' school."], "Plural in -s: [girls']."]
] });
P({ id: "sax-translate", lesson: "saxon", type: "translate", belt: 2, items: [
  T("La macchina di mio padre è nuova.", "", ["My father's car is new.", "My dad's car is new."], "The owner comes first: [my father's] car."),
  T("Il compleanno di Giulia è sabato.", "", ["Giulia's birthday is on Saturday.", "Giulia's birthday is Saturday."], "[Giulia's] birthday."),
  T("Questa è la camera dei miei genitori.", "", ["This is my parents' room.", "This is my parents' bedroom."], "Plural in -s: [parents']."),
  T("Dov'è lo zaino di Tom?", "", ["Where is Tom's backpack?", "Where's Tom's backpack?", "Where is Tom's bag?", "Where's Tom's bag?", "Where is Tom's rucksack?", "Where's Tom's rucksack?", "Where is Tom's schoolbag?", "Where's Tom's schoolbag?"], "[Tom's] backpack."),
  T("I giocattoli dei bambini sono sul pavimento.", "", ["The children's toys are on the floor."], "Irregular plural: [children's]."),
  T("La sorella di Marco è simpatica.", "", ["Marco's sister is nice.", "Marco's sister is friendly."], "[Marco's] sister."),
  T("Il nome del mio cane è Rex.", "", ["My dog's name is Rex."], "Animals too: [my dog's] name."),
  T("Le biciclette delle ragazze sono qui.", "", ["The girls' bikes are here.", "The girls' bicycles are here."], "Plural in -s: [girls']."),
  T("È il telefono di James.", "", ["It's James's phone.", "It is James's phone.", "It's James' phone.", "It is James' phone."], "Names ending in -s: [James's] (or James')."),
  T("La casa dei miei nonni è in montagna.", "", ["My grandparents' house is in the mountains."], "Plural in -s: [grandparents'].")
] });

/* ---------- have got ---------- */
P({ id: "hg-translate", lesson: "have-got", type: "translate", belt: 1, items: [
  T("Ho due sorelle.", "", ["I've got two sisters.", "I have got two sisters.", "I have two sisters."], "[I've got] …"),
  T("Hai una penna?", "", ["Have you got a pen?", "Do you have a pen?"], "Question: [Have you got] …?"),
  T("Mio fratello ha i capelli ricci.", "", ["My brother has got curly hair.", "My brother's got curly hair.", "My brother has curly hair."], "Appearance: [has got] curly hair (hair is uncountable, no the)."),
  T("Non abbiamo un giardino.", "", ["We haven't got a garden.", "We have not got a garden.", "We don't have a garden."], "Negative: [haven't got]."),
  T("Ha gli occhi azzurri.", "Sara", ["She's got blue eyes.", "She has got blue eyes.", "She has blue eyes."], "[She's got] blue eyes, without the."),
  T("Hanno un cane?", "", ["Have they got a dog?", "Do they have a dog?"], "[Have they got] …?"),
  T("Ho mal di testa.", "", ["I've got a headache.", "I have got a headache.", "I have a headache."], "Illnesses: [I've got] a headache."),
  T("Non ho tempo.", "", ["I haven't got time.", "I haven't got any time.", "I don't have time.", "I don't have any time.", "I have not got time.", "I have not got any time."], "Negative: [I haven't got] (any) time."),
  T("La nostra scuola ha una palestra grande.", "", ["Our school has got a big gym.", "Our school's got a big gym.", "Our school has a big gym."], "[has got]."),
  T("Hai fratelli?", "", ["Have you got any brothers or sisters?", "Do you have any brothers or sisters?", "Have you got any siblings?", "Do you have any siblings?", "Have you got any brothers?", "Do you have any brothers?"], "[Have you got any] brothers or sisters?")
] });
P({ id: "hg-dialogue", lesson: "have-got", type: "text", belt: 1, title: "A new phone", instr: "Read the whole dialogue first, then complete the gaps with have, has, haven't, hasn't or got.",
  parts: [
    ["#", "A new phone"],
    ["Ella", "Wow, {1} you got a new phone?"],
    ["Sam", "Yes, I {2}! It's a birthday present."],
    ["Ella", "Cool! {3} it got a good camera?"],
    ["Sam", "Yes, it {4}. It's {5} three cameras on the back!"],
    ["Ella", "My phone {6} got a good camera. My photos are terrible."],
    ["Sam", "{7} your parents got new phones?"],
    ["Ella", "No, they {8}. They've {9} very old phones, but they don't care."]
  ],
  gaps: [
    [["have"], "Question: [have] you got …?"], [["have"], "Short answer: Yes, I [have]."], [["Has"], "It → [Has] it got …?"],
    [["has"], "Short answer: Yes, it [has]."], [["got"], "It's = it has: It's [got]."], [["hasn't"], "Negative, it: [hasn't] got."],
    [["Have"], "Plural: [Have] your parents got …?"], [["haven't"], "Short answer: No, they [haven't]."], [["got"], "They've = they have: They've [got]."]
  ] });

/* ---------- can ---------- */
P({ id: "can-errors", lesson: "can", type: "correct", belt: 1, items: [
  ["She cans speak German.", ["She can speak German."], "No -s with [can]."],
  ["I can to swim.", ["I can swim."], "[can] + base form, without to."],
  ["Do you can play the piano?", ["Can you play the piano?"], "Question: [Can you] …? – no do."],
  ["He can't drives.", ["He can't drive.", "He cannot drive."], "[can't] + base form."],
  ["Can you speak English? – Yes, I can speak.", ["Can you speak English? – Yes, I can."], "Short answer: Yes, I [can]."],
  ["My sister cans't come.", ["My sister can't come.", "My sister cannot come."], "Negative: [can't] or cannot."],
  ["I don't can find my keys.", ["I can't find my keys.", "I cannot find my keys."], "Negative: [can't], not don't can."],
  ["Can I to open the window?", ["Can I open the window?"], "Permission: [Can I] + base form."],
  ["We can goes to the park later.", ["We can go to the park later."], "[can] + base form."],
  ["Can she swims?", ["Can she swim?"], "[Can she] + base form."]
] });
P({ id: "can-dialogue", lesson: "can", type: "text", belt: 1, title: "The school talent show", instr: "Read the whole dialogue first, then complete the gaps with can or can't.",
  parts: [
    ["#", "The school talent show"],
    ["Mr Hill", "So, Jake, what {1} you do?"],
    ["Jake", "I {2} juggle with five balls!"],
    ["Mr Hill", "Great! And {3} your sister do anything?"],
    ["Jake", "She {4} sing very well, but she {5} play an instrument."],
    ["Mr Hill", "{6} she sing in the show?"],
    ["Jake", "Yes, she {7}. But she's very shy."],
    ["Mr Hill", "OK. Oh, {8} I ask you a favour? {9} you help me with the chairs after school?"],
    ["Jake", "Sorry, I {10} today – I've got football. But I {11} help tomorrow."]
  ],
  gaps: [
    [["can"], "Question: what [can] you do?"], [["can"], "Ability: I [can] juggle."], [["can"], "Question: [can] your sister do anything?"],
    [["can"], "Ability: she [can] sing."], [["can't", "cannot"], "but … : she [can't] play an instrument."], [["Can"], "Question: [Can] she sing?"],
    [["can"], "Short answer: Yes, she [can]."], [["can"], "Asking for permission: [can] I ask you a favour?"], [["Can"], "A request: [Can] you help me?"],
    [["can't", "cannot"], "Sorry … football: I [can't] today."], [["can"], "But tomorrow: I [can] help."]
  ] });

/* ---------- question words ---------- */
P({ id: "q-dialogue", lesson: "questions", type: "text", belt: 2, title: "A new friend", instr: "Read the whole dialogue first, then complete the gaps with a question word: what, where, who, which, how, why…",
  parts: [
    ["#", "A new friend"],
    ["Leo", "Hi! I'm Leo. {1}'s your name?"],
    ["Mia", "Mia. I'm new here."],
    ["Leo", "{2} are you from, Mia?"],
    ["Mia", "From Glasgow, in Scotland."],
    ["Leo", "Cool! {3} old are you?"],
    ["Mia", "Thirteen. And I've got two brothers."],
    ["Leo", "{4} are their names?"],
    ["Mia", "Rory and Finn. Look, this is a photo of them."],
    ["Leo", "{5} is the tall one?"],
    ["Mia", "That's Rory. He plays the guitar."],
    ["Leo", "Really? {6} often does he practise?"],
    ["Mia", "Every day! {7} don't you come to my house on Saturday and meet him?"],
    ["Leo", "Great! {8} time?"],
    ["Mia", "At four. See you then!"]
  ],
  gaps: [
    [["What"], "Name: [What]'s your name?"], [["Where"], "Place: [Where] are you from?"], [["How"], "Age: [How] old are you?"],
    [["What"], "[What] are their names?"], [["Who", "Which"], "A person in the photo: [Who] is the tall one? (Which: one of the two.)"],
    [["How"], "Frequency: [How] often …?"], [["Why"], "A suggestion: [Why] don't you …?"], [["What"], "[What] time?"]
  ] });
P({ id: "q-translate", lesson: "questions", type: "translate", belt: 2, items: [
  T("Dove abiti?", "", ["Where do you live?"], "[Where] + do + subject + verb."),
  T("Quanti anni ha tua sorella?", "", ["How old is your sister?"], "Age: [How old] …?"),
  T("Chi è il tuo attore preferito?", "", ["Who is your favourite actor?", "Who's your favourite actor?", "Who is your favorite actor?", "Who's your favorite actor?"], "People: [Who] …?"),
  T("Di chi è questo zaino?", "", ["Whose backpack is this?", "Whose bag is this?", "Whose rucksack is this?", "Whose schoolbag is this?", "Whose is this backpack?", "Whose is this bag?"], "The owner: [Whose] …?"),
  T("Quanto costa?", "", ["How much is it?", "How much does it cost?"], "Price: [How much] …?"),
  T("Quando è il tuo compleanno?", "", ["When is your birthday?", "When's your birthday?"], "[When] …?"),
  T("Perché sei triste?", "", ["Why are you sad?"], "[Why] …?"),
  T("Quale preferisci, il rosso o il blu?", "", ["Which do you prefer, the red one or the blue one?", "Which one do you prefer, the red one or the blue one?", "Which do you prefer, red or blue?", "Which one do you prefer, red or blue?"], "A choice between a few things: [Which] …?"),
  T("Quanti fratelli hai?", "", ["How many brothers have you got?", "How many brothers do you have?", "How many brothers and sisters have you got?", "How many brothers and sisters do you have?"], "[How many] + plural noun."),
  T("Che ore sono?", "", ["What time is it?", "What's the time?", "What is the time?"], "[What time] is it?")
] });

/* ---------- the imperative and let's ---------- */
P({ id: "imp-translate", lesson: "imperative", type: "translate", belt: 1, items: [
  T("Chiudi la porta, per favore.", "", ["Close the door, please.", "Please close the door.", "Shut the door, please.", "Please shut the door."], "Imperative: base form, [Close] …"),
  T("Non toccare!", "", ["Don't touch!", "Do not touch!", "Don't touch it!", "Do not touch it!"], "Negative: [Don't] + base form."),
  T("Andiamo al cinema!", "", ["Let's go to the cinema!", "Let's go to the movies!"], "A suggestion: [Let's] + base form."),
  T("Siediti.", "", ["Sit down.", "Sit down, please.", "Please sit down.", "Take a seat."], "[Sit down]."),
  T("Non preoccuparti!", "", ["Don't worry!", "Do not worry!"], "[Don't worry]!"),
  T("Non facciamo tardi.", "", ["Let's not be late."], "Negative suggestion: [Let's not] + base form."),
  T("Ascoltate attentamente.", "", ["Listen carefully.", "Listen carefully, please.", "Please listen carefully."], "The same form for one person or many: [Listen]."),
  T("Non correre nei corridoi.", "", ["Don't run in the corridors.", "Do not run in the corridors.", "Don't run in the corridor.", "Do not run in the corridor."], "[Don't run] …"),
  T("Aiutatemi!", "", ["Help me!"], "[Help me]!"),
  T("Prendiamo un taxi.", "", ["Let's take a taxi.", "Let's get a taxi."], "[Let's take] …")
] });
P({ id: "imp-order", lesson: "imperative", type: "order", belt: 1, items: [
  ["the / open / window / please", ["Open the window, please.", "Please open the window."], "Imperative: [Open] …"],
  ["late / be / don't", ["Don't be late."], "[Don't be] …"],
  ["go / let's / the / park / to", ["Let's go to the park."], "[Let's] + base form."],
  ["the / turn / music / down", ["Turn the music down.", "Turn down the music."], "[Turn] … down."],
  ["worry / don't / it / about", ["Don't worry about it."], "[Don't worry] …"],
  ["careful / be", ["Be careful."], "[Be] careful."],
  ["not / let's / tonight / out / go", ["Let's not go out tonight."], "[Let's not] + base form."],
  ["your / hands / wash / dinner / before", ["Wash your hands before dinner."], "[Wash] …"],
  ["right / turn / at / the / lights", ["Turn right at the lights."], "Directions: [Turn right] …"],
  ["forget / don't / umbrella / your", ["Don't forget your umbrella."], "[Don't forget] …"]
] });

/* ---------- prepositions of place ---------- */
P({ id: "place-sort", lesson: "place", type: "sort", belt: 1, instr: "In, on or at? Choose the correct preposition for each place.", cats: ["in", "on", "at"], items: [
  ["the kitchen", 0, "Inside a room: [in] the kitchen."], ["the wall", 1, "A surface: [on] the wall."], ["the bus stop", 2, "A point: [at] the bus stop."],
  ["a car", 0, "[in] a car."], ["the bus", 1, "Public transport: [on] the bus."], ["home", 2, "[at] home."],
  ["the second floor", 1, "Floors: [on] the second floor."], ["the box", 0, "Inside: [in] the box."], ["school", 2, "[at] school."],
  ["the table", 1, "A surface: [on] the table."], ["London", 0, "Cities: [in] London."], ["the ceiling", 1, "A surface: [on] the ceiling."],
  ["the top of the page", 2, "Positions: [at] the top."], ["the picture", 0, "[in] the picture."], ["page 10", 1, "[on] page 10."],
  ["the end of the street", 2, "[at] the end of the street."]
] });
P({ id: "place-text", lesson: "place", type: "text", belt: 1, title: "My bedroom", instr: "Read the whole text first, then complete it with a preposition of place: in, on, at, under, behind, between, opposite.",
  parts: [
    ["#", "My bedroom"],
    ["", "My bedroom is small, but I love it. There's a poster of my favourite band {1} the wall, and my clothes are {2} a big wardrobe. My desk is {3} the wardrobe and the door, and my lamp is {4} the desk, next to my laptop."],
    ["", "My cat often sleeps {5} the desk, where it's dark and quiet. There's a small rug {6} the floor, and my guitar is {7} the door, so I can't open the door completely! We live {8} the second floor, and our school is {9} the end of our street. My best friend lives {10} me: her house is just across the street."]
  ],
  gaps: [
    [["on"], "A surface: [on] the wall."], [["in"], "Inside: [in] a wardrobe."], [["between"], "Two things, one on each side: [between] the wardrobe and the door."],
    [["on"], "A surface: [on] the desk."], [["under"], "Dark and quiet, below the desk: [under] the desk."], [["on"], "A surface: [on] the floor."],
    [["behind"], "The door can't open: the guitar is [behind] it."], [["on"], "Floors: [on] the second floor."], [["at"], "[at] the end of the street."],
    [["opposite"], "Across the street: [opposite] me."]
  ] });

/* ---------- prepositions of time ---------- */
P({ id: "time-text", lesson: "time", type: "text", belt: 2, title: "My week", instr: "Read the whole text first, then complete it with in, on or at.",
  parts: [
    ["#", "My week"],
    ["", "I get up {1} seven o'clock {2} weekdays, but {3} Sundays I stay in bed until ten. School starts {4} eight and finishes {5} half past one. {6} the afternoon I do my homework, and {7} Tuesdays and Thursdays I play basketball. {8} night I read for half an hour."],
    ["", "My favourite month is July: my birthday is {9} 15th July, and {10} summer we always go to the seaside."]
  ],
  gaps: [
    [["at"], "Clock times: [at] seven o'clock."], [["on"], "[on] weekdays."], [["on"], "Days: [on] Sundays."], [["at"], "Times: [at] eight."],
    [["at"], "Times: [at] half past one."], [["In"], "Parts of the day: [In] the afternoon."], [["on"], "Days: [on] Tuesdays."],
    [["At"], "Fixed phrase: [At] night."], [["on"], "Dates: [on] 15th July."], [["in"], "Seasons: [in] summer."]
  ] });
P({ id: "time-translate", lesson: "time", type: "translate", belt: 2, items: [
  T("Ci vediamo lunedì.", "", ["See you on Monday.", "I'll see you on Monday."], "Days: [on] Monday."),
  T("Il film inizia alle nove.", "", ["The film starts at nine.", "The film starts at nine o'clock.", "The movie starts at nine.", "The film begins at nine.", "The movie starts at nine o'clock."], "Clock times: [at] nine."),
  T("Sono nato nel 2011.", "", ["I was born in 2011."], "Years: [in]."),
  T("Andiamo in montagna a Natale.", "", ["We go to the mountains at Christmas."], "Festivals: [at] Christmas."),
  T("Lavoro di notte.", "", ["I work at night."], "[at night]."),
  T("Il mio compleanno è a maggio.", "", ["My birthday is in May."], "Months: [in] May."),
  T("La mattina bevo il caffè.", "", ["I drink coffee in the morning.", "In the morning I drink coffee.", "I have coffee in the morning.", "In the morning I have coffee."], "Parts of the day: [in] the morning."),
  T("Il sabato sera esco con gli amici.", "", ["On Saturday evenings I go out with my friends.", "I go out with my friends on Saturday evenings.", "On Saturday evening I go out with my friends.", "I go out with my friends on Saturday evening."], "Day + part of the day: [on] Saturday evening."),
  T("D'estate fa caldo.", "", ["It's hot in summer.", "It is hot in summer.", "It's hot in the summer.", "It is hot in the summer."], "Seasons: [in] summer."),
  T("La lezione finisce a mezzogiorno.", "", ["The lesson finishes at midday.", "The lesson ends at midday.", "The lesson finishes at noon.", "The lesson ends at noon.", "The lesson finishes at twelve o'clock.", "The lesson ends at twelve o'clock."], "[at] midday.")
] });

/* ---------- adjectives and adverbs ---------- */
P({ id: "aa-rewrite", lesson: "adj-adv", type: "rewrite", belt: 2, instr: "Rewrite each sentence with an adverb.", items: [
  ["He's a careful driver.", ["He drives carefully."], "a careful driver → drives [carefully].", "He drives"],
  ["She's a fast runner.", ["She runs fast."], "Irregular: fast → [fast] (not fastly).", "She runs"],
  ["They're good singers.", ["They sing well."], "Irregular: good → [well].", "They sing"],
  ["My brother is a slow eater.", ["My brother eats slowly."], "slow → [slowly].", "My brother eats"],
  ["Lucia is a hard worker.", ["Lucia works hard."], "Irregular: hard → [hard] (hardly means almost not).", "Lucia works"],
  ["He's a bad player.", ["He plays badly."], "bad → [badly].", "He plays"],
  ["Our teacher is a quiet speaker.", ["Our teacher speaks quietly."], "quiet → [quietly].", "Our teacher speaks"],
  ["You're a terrible dancer!", ["You dance terribly!", "You dance terribly."], "terrible → [terribly].", "You dance"],
  ["She's a beautiful painter.", ["She paints beautifully."], "beautiful → [beautifully].", "She paints"],
  ["Tom always answers in a polite way.", ["Tom always answers politely."], "in a polite way → [politely].", "Tom always answers"]
] });
P({ id: "aa-sort", lesson: "adj-adv", type: "sort", belt: 2, instr: "Is the word in each phrase an adjective (it describes a noun) or an adverb (it describes a verb)? Some words are both.", cats: ["adjective", "adverb"], items: [
  ["a lovely day", 0, "[lovely] describes the noun day: an adjective, even if it ends in -ly."], ["she sings beautifully", 1, "How she sings: [beautifully], an adverb."],
  ["a friendly dog", 0, "[friendly] describes the dog: an adjective."], ["he works hard", 1, "How he works: [hard], an adverb."],
  ["a hard exam", 0, "[hard] describes the exam: an adjective."], ["drive fast", 1, "How they drive: [fast], an adverb."],
  ["a fast car", 0, "[fast] describes the car: an adjective."], ["speak quietly", 1, "How they speak: [quietly], an adverb."],
  ["an early train", 0, "[early] describes the train: an adjective."], ["get up early", 1, "When: [early], an adverb."],
  ["a lonely boy", 0, "[lonely] describes the boy: an adjective."], ["play well", 1, "How they play: [well], an adverb."],
  ["a good player", 0, "[good] describes the player: an adjective."], ["arrive late", 1, "When: [late], an adverb."],
  ["a late lunch", 0, "[late] describes the lunch: an adjective."], ["smile happily", 1, "How: [happily], an adverb."]
] });
P({ id: "aa-translate", lesson: "adj-adv", type: "translate", belt: 2, items: [
  T("Parla lentamente, per favore.", "", ["Speak slowly, please.", "Please speak slowly.", "Talk slowly, please.", "Please talk slowly."], "How? An adverb: [slowly]."),
  T("È un buon cuoco.", "Marco", ["He's a good cook.", "He is a good cook."], "Before a noun: the adjective [good]."),
  T("Cucina bene.", "Marco", ["He cooks well."], "How he cooks: the adverb [well]."),
  T("Guida troppo velocemente.", "mia sorella", ["She drives too fast."], "fast is also the adverb: drives [fast] (not fastly)."),
  T("Lavorano sodo.", "", ["They work hard."], "[hard] (hardly = quasi per niente)."),
  T("Il test era facile.", "", ["The test was easy."], "After be: the adjective [easy]."),
  T("Ho risposto correttamente a tutte le domande.", "", ["I answered all the questions correctly.", "I answered every question correctly.", "I answered all questions correctly."], "How: [correctly]."),
  T("Sembra stanco.", "", ["He looks tired.", "He seems tired."], "After look and seem: the adjective [tired]."),
  T("Siamo arrivati tardi.", "", ["We arrived late.", "We got there late.", "We got here late."], "[late] (lately = recentemente)."),
  T("Canta in modo meraviglioso.", "Anna", ["She sings wonderfully.", "She sings beautifully."], "How: [wonderfully].")
] });

/* ---------- reflexive pronouns and each other ---------- */
P({ id: "rf-mc", lesson: "reflexive", type: "mc", belt: 3, items: [
  ["Be careful with that knife! Don't cut ___.", ["yourself", "you", "yourselves"], 0, "One person: [yourself]."],
  ["The children made the cake by ___.", ["themselves", "theirselves", "them"], 0, "[themselves] (theirselves doesn't exist)."],
  ["Tom and Sara met at a party, and now they phone ___ every day.", ["each other", "themselves", "theirselves"], 0, "Each one phones the other: [each other]."],
  ["I taught ___ to play the guitar.", ["myself", "me", "mine"], 0, "[myself]."],
  ["Help ___ to some cake, everybody!", ["yourselves", "yourself", "you"], 0, "Many people: [yourselves]."],
  ["We really enjoyed ___ at the party.", ["ourselves", "us", "each other"], 0, "enjoy [ourselves]."],
  ["She looked at ___ in the mirror.", ["herself", "her", "himself"], 0, "[herself]."],
  ["My grandparents still love ___ after fifty years.", ["each other", "themselves", "them"], 0, "Each one loves the other: [each other]."],
  ["The door closes by ___.", ["itself", "himself", "it"], 0, "A thing: [itself]."],
  ["Did you hurt ___ when you fell, Max?", ["yourself", "you", "himself"], 0, "[yourself]."],
  ["Jack and I don't like ___ much: we argue all the time.", ["each other", "ourselves", "us"], 0, "[each other]."],
  ["I'm going to have a bath and ___.", ["relax", "relax myself", "relaxing myself"], 0, "[relax] is not reflexive in English (rilassarsi = relax)."],
  ["My brother and I went for a walk in the mountains by ___.", ["ourselves", "us", "ourself"], 0, "Alone, without other people: by [ourselves]."],
  ["At the top we sat down and looked at ___: we were tired but happy.", ["each other", "other", "each"], 0, "One looked at the other: [each other]."],
  ["It was a long walk, but we really enjoyed ___!", ["ourselves", "us", "each other"], 0, "enjoy [ourselves]: enjoy needs an object."]
] });
P({ id: "rf-order", lesson: "reflexive", type: "order", belt: 3, items: [
  ["herself / she / hurt", ["She hurt herself."], "[herself]."],
  ["by / did / yourself / you / it / do", ["Did you do it by yourself?"], "by [yourself] = alone."],
  ["each / other / they / hate", ["They hate each other."], "[each other]."],
  ["enjoyed / we / ourselves", ["We enjoyed ourselves."], "enjoy [ourselves]."],
  ["himself / he / to / cook / taught", ["He taught himself to cook."], "teach [himself]."],
  ["can / look / after / themselves / the / children", ["The children can look after themselves.", "Can the children look after themselves?"], "look after [themselves]."],
  ["yourselves / help / please", ["Please help yourselves.", "Help yourselves, please."], "[yourselves]: many people."],
  ["each / other / we / write / to / every / week", ["We write to each other every week."], "[each other]."],
  ["in / the / mirror / himself / looked / at / he", ["He looked at himself in the mirror."], "[himself]."],
  ["herself / lives / by / she", ["She lives by herself."], "by [herself] = alone."]
] });

/* ---------- prepositions of movement ---------- */
P({ id: "mov-text", lesson: "movement", type: "text", belt: 2, title: "A walk in the mountains", instr: "Read the whole text first, then complete it with a preposition of movement.",
  parts: [
    ["#", "A walk in the mountains"],
    ["", "Last Sunday my brother and I went for a walk in the mountains. We left home early and walked {1} a narrow path next to the river. Then we went {2} a dark forest and {3} a small wooden bridge. After two hours we climbed {4} the hill to the top, and we sat down to look at the view."],
    ["", "On the way back we ran {5} the hill, jumped {6} a little stream and walked {7} an old mountain hut. We went {8} the hut and had a delicious hot chocolate. It was the best I've ever had!"]
  ],
  gaps: [
    [["along", "up", "down"], "From one end towards the other: [along] a path."], [["through"], "Inside, from one side to the other: [through] a forest."],
    [["across", "over"], "From one side to the other of a bridge: [across]."], [["up"], "Towards the top: [up] the hill."],
    [["down"], "From the top: [down] the hill."], [["over", "across"], "Above, from one side to the other: [over] a stream."],
    [["to", "towards", "up to"], "Direction: [to] an old hut."], [["into", "inside"], "Entering: [into] the hut."]
  ] });
P({ id: "mov-errors", lesson: "movement", type: "correct", belt: 2, items: [
  ["He ran across of the road.", ["He ran across the road."], "[across] + noun, without of."],
  ["The cat got out the box.", ["The cat got out of the box."], "[out of] + noun."],
  ["Go on the stairs to the first floor.", ["Go up the stairs to the first floor."], "Towards a higher place: [up] the stairs."],
  ["We drove along the tunnel.", ["We drove through the tunnel."], "Inside, from one end to the other: [through] the tunnel."],
  ["She walked across the forest.", ["She walked through the forest."], "Among the trees: [through] the forest."],
  ["Come in to the kitchen!", ["Come into the kitchen!"], "Entering a place: [into]."],
  ["He fell down of his bike.", ["He fell off his bike."], "From a bike or a horse: fall [off]."],
  ["They walked at the bus stop.", ["They walked to the bus stop."], "Direction: [to]."],
  ["Get off the car, please.", ["Get out of the car, please."], "Car and taxi: get [out of]; bus and train: get off."],
  ["The children ran around of the tree.", ["The children ran around the tree.", "The children ran round the tree."], "[around] + noun."]
] });
P({ id: "mov-translate", lesson: "movement", type: "translate", belt: 2, items: [
  T("Il gatto è saltato sul tavolo.", "", ["The cat jumped onto the table.", "The cat jumped on the table.", "The cat jumped up onto the table.", "The cat jumped up on the table."], "Movement to a surface: [onto]."),
  T("Siamo entrati in classe.", "", ["We went into the classroom.", "We went into class.", "We walked into the classroom."], "[into]."),
  T("Attraversa la strada con attenzione.", "", ["Cross the road carefully.", "Go across the road carefully.", "Walk across the road carefully."], "[across] the road, or cross the road."),
  T("È uscita dal negozio.", "", ["She went out of the shop.", "She came out of the shop.", "She walked out of the shop.", "She left the shop."], "[out of]."),
  T("Il treno è passato sotto il ponte.", "", ["The train went under the bridge.", "The train passed under the bridge."], "[under]."),
  T("Sali le scale.", "", ["Go up the stairs.", "Walk up the stairs.", "Climb the stairs."], "[up] the stairs."),
  T("Siamo passati davanti alla scuola.", "", ["We went past the school.", "We walked past the school.", "We drove past the school.", "We passed the school."], "Without stopping: [past] the school."),
  T("Il cane corre verso di me.", "", ["The dog is running towards me.", "The dog's running towards me.", "The dog is running toward me.", "The dog runs towards me."], "[towards]."),
  T("Scendi dall'autobus alla prossima fermata.", "", ["Get off the bus at the next stop."], "Bus and train: get [off]."),
  T("Abbiamo camminato lungo il fiume.", "", ["We walked along the river.", "We walked by the river."], "[along].")
] });

/* ---------- order of adjectives; one and ones ---------- */
P({ id: "ao-mc", lesson: "adj-order", type: "mc", belt: 3, items: [
  ["She's got ___ hair.", ["long black", "black long", "long and black"], 0, "Size before colour: [long black]."],
  ["We stayed in a ___ hotel.", ["lovely old", "old lovely", "lovely and old"], 0, "Opinion before age: [lovely old]."],
  ["He bought a ___ car.", ["new red Italian", "red new Italian", "Italian new red"], 0, "Age, colour, origin: [new red Italian]."],
  ["It's a ___ table.", ["big round wooden", "round big wooden", "wooden big round"], 0, "Size, shape, material: [big round wooden]."],
  ["I don't like this jacket. I prefer the black ___.", ["one", "ones", "it"], 0, "Singular: the black [one]."],
  ["These shoes are too small. Have you got bigger ___?", ["ones", "one", "them"], 0, "Plural: [ones]."],
  ["What a ___ house!", ["lovely little", "little lovely", "lovely and little"], 0, "Opinion before size: [lovely little]."],
  ["She was wearing a ___ dress.", ["beautiful long silk", "long beautiful silk", "silk beautiful long"], 0, "Opinion, size, material: [beautiful long silk]."],
  ["My grandma has got a ___ cat.", ["big old black", "old big black", "black big old"], 0, "Size, age, colour: [big old black]."],
  ["Which cake do you want? – The chocolate ___, please.", ["one", "ones", "it"], 0, "Singular: the chocolate [one]."],
  ["I need some ___ boots for the mountains.", ["strong brown leather", "brown strong leather", "leather strong brown"], 0, "Quality, colour, material: [strong brown leather]."],
  ["There's a ___ restaurant near the station.", ["small Chinese", "Chinese small", "small and Chinese"], 0, "Size before origin: [small Chinese]."],
  ["On the way back we stopped at a ___ mountain hut.", ["lovely old", "old lovely", "lovely and old"], 0, "Opinion before age: [lovely old]."],
  ["We had some ___ chocolate. It was the best I've ever had.", ["delicious hot", "hot delicious", "delicious and hot"], 0, "Opinion first: [delicious] hot chocolate (hot chocolate is the name of the drink)."]
] });
P({ id: "ao-translate", lesson: "adj-order", type: "translate", belt: 3, items: [
  T("Ha una bella casa vecchia.", "mio zio", ["He's got a beautiful old house.", "He has got a beautiful old house.", "He has a beautiful old house.", "He's got a lovely old house.", "He has got a lovely old house.", "He has a lovely old house."], "Opinion + age: [beautiful old]."),
  T("Voglio una maglietta bianca di cotone.", "", ["I want a white cotton T-shirt.", "I want a white cotton t-shirt.", "I'd like a white cotton T-shirt.", "I'd like a white cotton t-shirt."], "Colour + material: [white cotton]."),
  T("Abbiamo un grande tavolo rotondo.", "", ["We've got a big round table.", "We have got a big round table.", "We have a big round table.", "We've got a large round table.", "We have a large round table."], "Size + shape: [big round]."),
  T("Preferisco quello rosso.", "il maglione", ["I prefer the red one."], "Not repeating the noun: the red [one]."),
  T("Mi piacciono quelli blu.", "i jeans", ["I like the blue ones."], "Plural: the blue [ones]."),
  T("È una piccola città italiana.", "", ["It's a small Italian town.", "It is a small Italian town.", "It's a small Italian city.", "It is a small Italian city."], "Size + origin: [small Italian]."),
  T("Ho comprato delle scarpe nuove nere.", "", ["I bought some new black shoes.", "I've bought some new black shoes.", "I have bought some new black shoes."], "Age + colour: [new black]."),
  T("Era un vecchio film francese.", "", ["It was an old French film.", "It was an old French movie."], "Age + origin: [old French]."),
  T("Quale borsa vuoi? Quella grande o quella piccola?", "", ["Which bag do you want? The big one or the small one?", "Which bag do you want? The big one or the little one?", "Which bag do you want, the big one or the small one?"], "[the big one] / [the small one]."),
  T("Ha dei bellissimi occhi verdi.", "lei", ["She's got beautiful green eyes.", "She has got beautiful green eyes.", "She has beautiful green eyes.", "She's got lovely green eyes.", "She has lovely green eyes."], "Opinion + colour: [beautiful green].")
] });
