/* Skill Development — Video Comprehension, second set: two TED-Ed videos for each level A2–C1.
   Same formats as data/video.js (vtf, vmc, vsentences) and the same TEDED helper (TED's own player).
   Times in the explanations refer to the official transcript on TED.com. */
const V_CATS = TEDED("tony_buffington_why_do_cats_act_so_weird", "Tony Buffington", "Why do cats act so weird?", null, 282);
const V_DOGS = TEDED("alexandra_horowitz_how_do_dogs_see_with_their_noses", "Alexandra Horowitz", "How do dogs “see” with their noses?", null, 252);
const V_SPICE = TEDED("rose_eveleth_the_science_of_spiciness", "Rose Eveleth", "The science of spiciness", null, 219);
const V_PLASTIC = TEDED("emma_bryce_what_really_happens_to_the_plastic_you_throw_away", "Emma Bryce", "What really happens to the plastic you throw away?", null, 232);
const V_INSOMNIA = TEDED("dan_kwartler_what_causes_insomnia", "Dan Kwartler", "What causes insomnia?", null, 288);
const V_BILINGUAL = TEDED("mia_nacamulli_the_benefits_of_a_bilingual_brain", "Mia Nacamulli", "The benefits of a bilingual brain", null, 288);
const V_MATH = TEDED("jeff_dekofsky_is_math_discovered_or_invented", "Jeff Dekofsky", "Is math discovered or invented?", null, 295);
const V_CARS = TEDED("patrick_lin_the_ethical_dilemma_of_self_driving_cars", "Patrick Lin", "The ethical dilemma of self-driving cars", null, 240);

Skills.add(
  /* ================= A2 · Why do cats act so weird? ================= */
  { id: "vc-cats-tf", skill: "video", level: 2, type: "vtf", time: 10,
    title: "Why do cats act so weird?", topic: "Animals",
    intro: "A TED-Ed animation that explains the strange things cats do, with the help of a cat called Grizmo.",
    video: V_CATS,
    statements: [
      ["There are more than 2 million YouTube videos of cats.", true, "“The 26 billion views of over 2 million YouTube videos.”", "0:14"],
      ["In the wild, cats hunted small animals but bigger animals also hunted them.", true, "Cats were “solitary predators of smaller animals and prey for larger carnivores”.", "0:40"],
      ["Grizmo needs to climb to find her dinner today.", false, "“Grizmo doesn’t need these particular skills to find and hunt down dinner in her food bowl today.”", "1:24"],
      ["Cats in the wild ate one big meal a day.", false, "Their prey is small, so “cats in the wild needed to eat many times each day”.", "1:44"],
      ["Cats scratch the couch because they hate it.", false, "“It’s not that Grizmo hates your couch”: her ancestors kept their claws ready to survive.", "2:39"],
      ["Cats like a clean litter box because predators can’t find them so easily.", true, "A clean box is “less likely to give away her location to any predators”.", "3:15"],
      ["Cats purr only when they are happy.", false, "They purr “for any number of reasons, such as happiness, stress, and hunger”.", "3:34"],
      ["A cat’s purr may help to heal muscles and bones.", true, "“Her purr is healing her muscles and bones, and maybe even yours, too.”", "3:51"]
    ] },
  { id: "vc-cats-mc", skill: "video", level: 2, type: "vmc", time: 10,
    title: "Why do cats act so weird?", topic: "Animals",
    intro: "A TED-Ed animation that explains the strange things cats do, with the help of a cat called Grizmo.",
    video: V_CATS,
    questions: [
      ["Why do cats climb to high places?", ["To sleep", "To look at their territory and find prey", "To get away from water", "To keep warm"], 1, "Cats climbed “to survey their territory and spot prey in the wild”.", "1:13"],
      ["Why does Grizmo like to put her paw into boxes and holes?", ["Small prey hide in tiny spaces", "She is looking for water", "She is cold", "She wants to play with people"], 0, "“Small prey tend to hide in tiny spaces”, so she is curious about them.", "2:02"],
      ["Why do cats sharpen their claws?", ["To keep them ready for climbing, hunting and self-defence", "To make a noise", "To clean them", "To show that the furniture is theirs"], 0, "“Cats needed sharp claws for climbing, hunting, and self-defense.”", "2:24"],
      ["What is the frequency of a cat’s purr?", ["5–15 hertz", "25–150 hertz", "200–500 hertz", "1,000 hertz"], 1, "The purr is “between 25 and 150 hertz”.", "3:41"],
      ["What does the video say about our homes at the end?", ["They are too small for cats", "For cats, they are their jungles", "They are dangerous for cats", "Cats don’t like them"], 1, "“To them, our homes are their jungles.”", "4:23"]
    ] },
  { id: "vc-cats-sc", skill: "video", level: 2, type: "vsentences", time: 10,
    title: "Why do cats act so weird?", topic: "Animals",
    intro: "A TED-Ed animation that explains the strange things cats do, with the help of a cat called Grizmo.",
    video: V_CATS,
    sentences: [
      ["One thing is certain: cats are very", ".", ["entertaining"], "“Cats are very entertaining.”", "0:27"],
      ["Cats are both predator and", ".", ["prey"], "“As both predator and prey.”", "0:49"],
      ["To stay fed, cats use a stalk, pounce, kill,", "strategy.", ["eat"], "“A stalk, pounce, kill, eat strategy.”", "1:49"],
      ["Grizmo likes to chase and pounce on little", ".", ["toys"], "“Grizmo prefers to chase and pounce on little toys.”", "1:54"],
      ["Sharpening their claws also helps cats to relieve some", ".", ["stress"], "“And relieve some stress, too.”", "2:36"],
      ["Grizmo is an expert at squeezing into small", ".", ["spaces"], "“An expert at squeezing into small spaces.”", "3:07"],
      ["Her purring makes Grizmo an excellent", "companion.", ["nap"], "“An excellent nap companion.”", "3:51"],
      ["Or maybe cats think that we are the", "!", ["prey"], "“Or maybe they think we’re the prey.”", "4:38"]
    ] },

  /* ================= A2 · How do dogs “see” with their noses? ================= */
  { id: "vc-dogs-tf", skill: "video", level: 2, type: "vtf", time: 10,
    title: "How do dogs “see” with their noses?", topic: "Animals",
    intro: "A TED-Ed animation about the amazing world that dogs discover with their noses.",
    video: V_DOGS,
    statements: [
      ["For a dog, what it sees is more interesting than what it smells.", false, "What she sees is “not terribly interesting”, but what she smells “is a totally different story”.", "0:16"],
      ["The outside of a dog’s nose is wet.", true, "“Her nose’s moist, spongy outside.” Moist means a little wet.", "0:28"],
      ["Dogs can smell separately with each nostril.", true, "“The ability to smell separately with each nostril.”", "0:34"],
      ["Humans have more smell cells than dogs.", false, "Dogs have “several hundred millions of them, compared to our five million”.", "1:04"],
      ["Dogs breathe out through the same opening that they breathe in through.", false, "“Dogs exhale through slits at the side of their nose.”", "1:12"],
      ["A dog can smell a little perfume in a big stadium.", true, "“A dog would have no trouble smelling it in an enclosed stadium.”", "1:53"],
      ["Dogs can tell when a person is sick.", true, "“It can even tell them when someone is pregnant or sick.”", "2:44"],
      ["Dogs can only smell what is happening now.", false, "A dog’s nose “can traverse time”: it smells the past and the future too.", "3:01"]
    ] },
  { id: "vc-dogs-mc", skill: "video", level: 2, type: "vmc", time: 10,
    title: "How do dogs “see” with their noses?", topic: "Animals",
    intro: "A TED-Ed animation about the amazing world that dogs discover with their noses.",
    video: V_DOGS,
    questions: [
      ["Why is smelling with two nostrils useful?", ["It helps the dog know where a smell comes from", "It helps the dog breathe faster", "It helps the dog run faster", "It keeps the nose clean"], 0, "Smelling in stereo “helps to determine the direction of the smell’s source”.", "0:37"],
      ["How many smell cells do humans have?", ["About five million", "Several hundred million", "100 million", "50,000"], 0, "Dogs have hundreds of millions, “compared to our five million”.", "1:04"],
      ["For dogs, what are trees and fire hydrants like?", ["Notice boards with messages", "Toys", "Places to sleep", "Maps of the city"], 0, "They “are aromatic bulletin boards carrying messages of who’s been by”.", "3:16"],
      ["How does the future arrive to a dog’s nose?", ["In the breeze", "In the ground", "In the rain", "In its food"], 0, "“The future is in the breeze, alerting them to something or someone approaching.”", "3:25"],
      ["With training, what can dogs help us find?", ["Only lost toys", "Bombs and cancer", "Gold and money", "Water under the ground"], 1, "They can alert us to invisible threats “ranging from bombs to cancer”.", "3:55"]
    ] },
  { id: "vc-dogs-sc", skill: "video", level: 2, type: "vsentences", time: 10,
    title: "How do dogs “see” with their noses?", topic: "Animals",
    intro: "A TED-Ed animation about the amazing world that dogs discover with their noses.",
    video: V_DOGS,
    sentences: [
      ["The outside of a dog’s nose is moist and", ".", ["spongy"], "“Her nose’s moist, spongy outside.”", "0:28"],
      ["Smelling with each nostril is like smelling in", ".", ["stereo"], "“Smelling in stereo.”", "0:37"],
      ["Inside the nose, one fold is for breathing and one is just for", ".", ["smelling"], "“One for breathing and one just for smelling.”", "0:56"],
      ["If you can smell perfume in a small room, a dog can smell it in a", ".", ["stadium", "enclosed stadium"], "“In an enclosed stadium.”", "1:56"],
      ["Every passing person or car has a different odour", ".", ["profile"], "“A distinct odor profile.”", "2:11"],
      ["Dogs can understand our", "states, like stress or anger.", ["emotional"], "“It alerts them to our various emotional states.”", "2:41"],
      ["A dog smells an entire", "from start to finish.", ["story"], "“A dog smells an entire story from start to finish.”", "3:33"],
      ["A dog’s nose shows a whole other", "beyond our eyes.", ["world"], "“A whole other world beyond our eyes.”", "4:06"]
    ] },

  /* ================= B1 · The science of spiciness ================= */
  { id: "vc-spice-tf", skill: "video", level: 3, type: "vtf", time: 10,
    title: "The science of spiciness", topic: "Food and science",
    intro: "A TED-Ed animation about why spicy food burns – and why many people love it anyway.",
    video: V_SPICE,
    statements: [
      ["Spiciness is a taste, like sweet or salty.", false, "“It’s not actually a taste, like sweet or salty or sour.”", "0:21"],
      ["The same receptors react to spicy food and to extreme heat.", true, "They are “the same receptors that are activated by extreme heat”.", "0:40"],
      ["Menthol activates your cold receptors.", true, "“The cool, minty compound is activating your cold receptors.”", "0:50"],
      ["Wasabi burns your nose because its molecules float up into your sinuses.", true, "Its small molecules “easily float up into your sinuses”.", "1:27"],
      ["A sweet bell pepper has 1,200 Scoville heat units.", false, "“A sweet bell pepper gets 0 Scoville heat units.” 1,200–2,400 is Tabasco sauce.", "1:50"],
      ["Archaeologists know exactly why people started eating hot peppers.", false, "“Nobody really knows when or why humans started eating hot peppers.”", "2:19"],
      ["Spices developed mostly in colder climates.", false, "“Spice developed mostly in warmer climates.”", "2:43"],
      ["People who like spicy food feel less pain than other people.", false, "They “don’t rate the burn any less painful… They just seem to like the pain more.”", "3:22"]
    ] },
  { id: "vc-spice-mc", skill: "video", level: 3, type: "vmc", time: 10,
    title: "The science of spiciness", topic: "Food and science",
    intro: "A TED-Ed animation about why spicy food burns – and why many people love it anyway.",
    video: V_SPICE,
    questions: [
      ["Why do you start to sweat when you eat a chili pepper?", ["Your body thinks it is touching a dangerous heat source", "The pepper is very hot when you eat it", "Spicy food makes you hungry", "Your mouth gets dry"], 0, "“Your body thinks it’s in contact with a dangerous heat source and reacts accordingly.”", "0:56"],
      ["Which spicy foods have small molecules that go up into your nose?", ["Black pepper and chili peppers", "Mustard, horseradish and wasabi", "Bell peppers and tomatoes", "Tabasco and paprika"], 1, "“Mustard, horseradish, and wasabi are made up of smaller molecules.”", "1:27"],
      ["What does the Scoville scale measure?", ["How much the capsaicin can be diluted before nobody can feel the heat", "The temperature of the food", "The size of the pepper", "How much the pepper costs"], 0, "It “measures how much its capsaicin content can be diluted before the heat is no longer detectable”.", "1:41"],
      ["The two hottest peppers are about…", ["twice as hot as pepper spray", "half as hot as pepper spray", "as hot as Tabasco", "ten times hotter than pepper spray"], 1, "They measure “about half the units found in pepper spray”.", "2:06"],
      ["According to one theory, why did people start adding spices to food?", ["To kill bacteria", "To make it sweeter", "To change its colour", "To keep it warm"], 0, "“Humans started adding spices to food to kill off bacteria.”", "2:39"],
      ["People who like spicy food are more likely to enjoy…", ["quiet activities", "activities full of adrenaline, like gambling", "sweet food", "cold weather"], 1, "They “are more likely to enjoy other adrenaline-rich activities, like gambling”.", "3:03"]
    ] },
  { id: "vc-spice-sc", skill: "video", level: 3, type: "vsentences", time: 12,
    title: "The science of spiciness", topic: "Food and science",
    intro: "A TED-Ed animation about why spicy food burns – and why many people love it anyway.",
    video: V_SPICE,
    sentences: [
      ["Wasabi can make your eyes", ".", ["water"], "“Why does wasabi make your eyes water?”", "0:12"],
      ["When you eat something spicy, your heart starts beating", ".", ["faster"], "“Your heart starts beating faster.”", "1:04"],
      ["Peppers cause the same fight-or-", "response as most threats.", ["flight"], "“The same fight-or-flight response.”", "1:06"],
      ["Chili peppers burn your mouth, and wasabi burns your", ".", ["nose"], "“Chili peppers burn your mouth, and wasabi burns your nose.”", "1:36"],
      ["Tabasco sauce has between 1,200 and", "Scoville units.", ["2,400", "2400"], "“Tabasco sauce clocks in between 1,200-2,400 units.”", "1:53"],
      ["One of the two hottest peppers is called the Carolina", ".", ["Reaper"], "“The Trinidad Moruga Scorpion and the Carolina Reaper.”", "2:02"],
      ["Spices like mustard have been found with human objects from", "years ago.", ["23,000", "23000"], "“As far back as 23,000 years ago.”", "2:23"],
      ["A 6,000-year-old pot contained charred fish, meat and", ".", ["mustard"], "A crockpot “lined with charred fish and meat, also contained mustard”.", "2:34"],
      ["For some people, eating spicy food is like riding", ".", ["rollercoasters", "roller coasters", "rollercoaster", "roller coaster"], "“Eating spicy food is like riding rollercoasters.”", "2:55"],
      ["The taste for spicy food may even be", ".", ["genetic"], "“The taste for spicy food may even be genetic.”", "3:10"]
    ] },

  /* ================= B1 · What really happens to the plastic you throw away? ================= */
  { id: "vc-plastic-tf", skill: "video", level: 3, type: "vtf", time: 10,
    title: "What really happens to the plastic you throw away?", topic: "Environment",
    intro: "A TED-Ed animation that follows three plastic bottles on three very different journeys.",
    video: V_PLASTIC,
    statements: [
      ["The plastic of the bottles was made from oil and gas.", true, "It was formed “by chemically bonding oil and gas molecules together”.", "0:29"],
      ["Bottle one ends up in the ocean.", false, "Bottle one “ends up in a landfill”. Bottle two goes to the ocean.", "1:10"],
      ["Leachate is a harmful liquid that can poison ecosystems.", true, "It “can move into groundwater, soil and streams, poisoning ecosystems”.", "1:36"],
      ["Bottle one can take 100 years to decompose.", false, "“It can take bottle one an agonizing 1,000 years to decompose.”", "1:48"],
      ["The Great Pacific Garbage Patch is the only area of plastic in the world’s seas.", false, "“This is one of five plastic-filled gyres in the world’s seas.”", "2:22"],
      ["Some animals think that plastic is food.", true, "They “mistake the brightly colored plastic bits for food”.", "2:35"],
      ["Most plastics biodegrade quickly in the sea.", false, "“Most plastics don’t biodegrade.” They break into smaller and smaller pieces.", "3:00"],
      ["Bottle three is recycled and can become something new.", true, "“Bottle three is now ready to be reborn as something completely new.”", "3:37"]
    ] },
  { id: "vc-plastic-mc", skill: "video", level: 3, type: "vmc", time: 10,
    title: "What really happens to the plastic you throw away?", topic: "Environment",
    intro: "A TED-Ed animation that follows three plastic bottles on three very different journeys.",
    video: V_PLASTIC,
    questions: [
      ["What happened to the plastic pellets?", ["They were melted and reformed in moulds", "They were burned to make energy", "They were thrown into the sea", "They were sold as toys"], 0, "They “were melted at manufacturing plants and reformed in molds”.", "0:46"],
      ["How does bottle two reach the ocean?", ["A truck takes it there", "It travels down a stream and a river", "Someone throws it from a ship", "The wind carries it"], 1, "“A stream that flows into a river, and a river that reaches the ocean.”", "1:58"],
      ["Why do some seabirds starve?", ["Plastic makes them feel full when they’re not", "They can’t fly because of the plastic", "They eat too much fish", "The water is too cold"], 0, "“Plastic makes them feel full when they’re not, so they starve to death.”", "2:41"],
      ["How do the toxins from plastic reach people?", ["Through the food chain: lanternfish, squid, tuna, us", "Through the air", "Only through drinking water", "Through the rain"], 0, "“It’s eaten by lanternfish… squid… tuna, and the tuna are eaten by us.”", "2:50"],
      ["What are microplastics?", ["Very small pieces of plastic", "A new kind of bottle", "Fish that eat plastic", "Recycled plastic"], 0, "Plastics “break down into smaller and smaller pieces called micro plastics”.", "3:02"],
      ["What happens first to bottle three at the plant?", ["It is squeezed flat and pressed into a block", "It is burned", "It is washed and sold again", "It is sent to the ocean"], 0, "He and his companions “are squeezed flat and compressed into a block”.", "3:17"]
    ] },
  { id: "vc-plastic-sc", skill: "video", level: 3, type: "vsentences", time: 12,
    title: "What really happens to the plastic you throw away?", topic: "Environment",
    intro: "A TED-Ed animation that follows three plastic bottles on three very different journeys.",
    video: V_PLASTIC,
    sentences: [
      ["The three bottles were “born” in an oil", ".", ["refinery"], "“Conceived in this oil refinery.”", "0:25"],
      ["Oil and gas molecules were bonded together to make", ".", ["monomers"], "“To make monomers.”", "0:31"],
      ["The plastic was made in the form of millions of", ".", ["pellets"], "“In the form of millions of pellets.”", "0:43"],
      ["The landfill gets bigger every", ".", ["day"], "“This huge dump expands each day.”", "1:16"],
      ["The harmful stew made by rainwater and waste is called", ".", ["leachate"], "“A harmful stew called leachate.”", "1:36"],
      ["Bottle two is pulled into a huge", "where trash collects.", ["vortex"], "“A massive vortex, where trash accumulates.”", "2:08"],
      ["The pollutants turn the water into a cloudy plastic", ".", ["soup"], "“A cloudy plastic soup.”", "2:27"],
      ["Some seabirds get", "in the mess.", ["entangled"], "“Some animals, like seabirds, get entangled in the mess.”", "2:32"],
      ["The blocks are shredded into tiny pieces, which are washed and", ".", ["melted"], "“Which are washed and melted.”", "3:29"],
      ["For bottle three, suddenly the", "is the limit.", ["sky"], "“Suddenly the sky is the limit.”", "3:44"]
    ] },

  /* ================= B2 · What causes insomnia? ================= */
  { id: "vc-insomnia-tf", skill: "video", level: 4, type: "vtf", time: 12,
    title: "What causes insomnia?", topic: "Health",
    intro: "A TED-Ed animation about the world’s most common sleep disorder and how to break the cycle.",
    video: V_INSOMNIA,
    statements: [
      ["Insomnia is the most common sleep disorder in the world.", true, "“Insomnia, the world’s most common sleep disorder.”", "0:28"],
      ["Jet lag can disturb your biological clock.", true, "“Jetlag can throw off your biological clock.”", "0:43"],
      ["At bedtime, insomniacs’ bodies produce chemicals that slow the heart down.", false, "The chemicals end up “increasing heart rate and blood pressure”.", "1:27"],
      ["In a state of hyperarousal, the brain ignores small noises.", false, "It makes it “impossible to ignore any slight discomfort or nighttime noise”.", "1:37"],
      ["In healthy sleep, our metabolism slows down to save glucose.", true, "“Our metabolism slows to conserve this glucose for waking hours.”", "1:52"],
      ["Insomnia often leads to death.", false, "“Insomnia rarely leads to death.”", "2:34"],
      ["The video recommends using your bed only for sleeping.", true, "“Only use your bed for sleeping.”", "3:10"],
      ["People with DSPD have a circadian rhythm shorter than 24 hours.", false, "Their rhythm is “significantly longer than 24 hours”.", "4:10"]
    ] },
  { id: "vc-insomnia-mc", skill: "video", level: 4, type: "vmc", time: 12,
    title: "What causes insomnia?", topic: "Health",
    intro: "A TED-Ed animation about the world’s most common sleep disorder and how to break the cycle.",
    video: V_INSOMNIA,
    questions: [
      ["What is the “unsolvable loop” at the heart of insomnia?", ["Stress about losing sleep keeps you awake", "Drinking coffee late at night", "Noise from a snoring partner", "Having bad dreams"], 0, "“What if the very thing keeping you awake was stress about losing sleep?”", "0:23"],
      ["Why do insomniacs wake up exhausted?", ["Their metabolism speeds up and burns the brain’s glucose", "They dream too much", "They sleep for too long", "They eat too late"], 0, "Adrenaline “speeds up their metabolisms… burning through the brain’s supply of energy-giving glucose”.", "2:01"],
      ["When is insomnia diagnosed as chronic?", ["When the cycles of stress and restlessness last several months", "After one sleepless night", "When you snore", "When you take sleeping pills"], 0, "“When these cycles… last several months, they’re diagnosed as chronic insomnia.”", "2:27"],
      ["Why should the bedroom be dark and cool?", ["To minimise “threats” during hyperarousal", "To save energy", "To help you dream", "To stop snoring"], 0, "“To minimize ‘threats’ during hyperarousal.”", "3:04"],
      ["What is the risk of over-the-counter sleeping pills?", ["They can be highly addictive", "They are too expensive", "They make you sleep all day", "They only work for children"], 0, "They “can be highly addictive, leading to withdrawal that worsens symptoms”.", "3:46"],
      ["What percentage of patients diagnosed with chronic insomnia actually have DSPD?", ["About 8%", "About 18%", "About 50%", "About 80%"], 0, "“Approximately 8% of patients… are actually suffering from… DSPD.”", "3:58"]
    ] },
  { id: "vc-insomnia-sc", skill: "video", level: 4, type: "vsentences", time: 12,
    title: "What causes insomnia?", topic: "Health",
    intro: "A TED-Ed animation about the world’s most common sleep disorder and how to break the cycle.",
    video: V_INSOMNIA,
    sentences: [
      ["A snoring partner, physical pain or emotional", "can cause a restless night.", ["distress"], "“A snoring partner, physical pain, or emotional distress.”", "0:36"],
      ["Eventually,", "catches up with all of us.", ["exhaustion"], "“Eventually, exhaustion catches up with all of us.”", "0:55"],
      ["The brain floods the body with fight-flight-or-", "chemicals.", ["freeze"], "“Flooding the body with fight-flight-or-freeze chemicals.”", "1:23"],
      ["Our brain’s primary source of energy is cerebral", ".", ["glucose"], "“Our brain’s primary source of energy is cerebral glucose.”", "1:52"],
      ["Insomnia’s chemical mechanisms are similar to", "attacks.", ["anxiety"], "“Similar to anxiety attacks.”", "2:36"],
      ["If you’re restless, try relaxing activities like reading, meditating or", ".", ["journaling", "journalling"], "“Like reading, meditating, or journaling.”", "3:13"],
      ["Set consistent resting and", "times.", ["waking"], "“Setting consistent resting and waking times.”", "3:20"],
      ["The circadian rhythm is also sensitive to", ".", ["light"], "“This clock, or circadian rhythm, is also sensitive to light.”", "3:29"],
      ["DSPD stands for delayed sleep", "disorder.", ["phase"], "“Delayed sleep phase disorder, or DSPD.”", "4:05"],
      ["It’s worth having a stable routine, but try not to", "any sleep over it.", ["lose"], "“But try not to lose any sleep over it.”", "4:44"]
    ] },

  /* ================= B2 · The benefits of a bilingual brain ================= */
  { id: "vc-bilingual-tf", skill: "video", level: 4, type: "vtf", time: 12,
    title: "The benefits of a bilingual brain", topic: "Language and the brain",
    intro: "A TED-Ed animation about the different types of bilinguals and what speaking more languages does to the brain.",
    video: V_BILINGUAL,
    statements: [
      ["Most people in the world speak more than one language.", true, "You “belong to the world’s bilingual and multilingual majority”.", "0:18"],
      ["Speaking and writing are the passive parts of language ability.", false, "Speaking and writing are the active parts; “listening and reading” are the passive ones.", "0:38"],
      ["Most bilinguals use their two languages in exactly the same way.", false, "They “know and use their languages in varying proportions”.", "0:52"],
      ["Gabriella’s family moved from Peru to the US when she was two.", true, "Her family “immigrates to the US from Peru when she’s two-years old”.", "1:04"],
      ["The left hemisphere is more active in emotional and social processes.", false, "It is “the right hemisphere” that is “more active in emotional and social ones”.", "2:05"],
      ["People who learn a second language as adults show less emotional bias in it.", true, "They “exhibit less emotional bias and a more rational approach” in the second language.", "2:52"],
      ["Being bilingual can delay diseases like Alzheimer’s by up to five years.", true, "It can “delay the onset of diseases, like Alzheimer’s and dementia, by as much as five years”.", "3:23"],
      ["Before the 1960s, bilingualism was seen as an advantage for children.", false, "“Bilingualism was considered a handicap that slowed a child’s development.”", "3:40"]
    ] },
  { id: "vc-bilingual-mc", skill: "video", level: 4, type: "vmc", time: 12,
    title: "The benefits of a bilingual brain", topic: "Language and the brain",
    intro: "A TED-Ed animation about the different types of bilinguals and what speaking more languages does to the brain.",
    video: V_BILINGUAL,
    questions: [
      ["Gabriella is a compound bilingual. What does this mean?", ["She develops two linguistic codes at the same time, with one set of concepts", "She learns English by translating from Spanish", "She learned English only at school", "She speaks Spanish only at home"], 0, "She “develops two linguistic codes simultaneously, with a single set of concepts”.", "1:12"],
      ["Gabriella’s parents are probably subordinate bilinguals. This means that they…", ["learn the new language by filtering it through their first language", "learned both languages as babies", "speak English better than Spanish", "never use their first language"], 0, "They “learn a secondary language by filtering it through their primary language”.", "1:36"],
      ["Why might a casual observer not notice the type of bilingual?", ["All types can become fully proficient in a language", "They all have the same accent", "Bilinguals rarely speak", "There is only one type"], 0, "“All types of bilingual people can become fully proficient… the difference may not be apparent.”", "1:46"],
      ["According to the critical period hypothesis, why do children learn languages more easily?", ["Their brains can use both hemispheres", "They have more free time", "Their teachers are better", "They are less shy"], 0, "The plasticity of their brains “lets them use both hemispheres in language acquisition”.", "2:28"],
      ["Which difference in bilingual brains is actually visible?", ["A higher density of grey matter", "A bigger brain", "Less activity when speaking", "A smaller left hemisphere"], 0, "“Higher density of the grey matter that contains most of your brain’s neurons and synapses.”", "3:12"],
      ["What did a recent study show about switching between languages?", ["It caused some slower reactions but activated, and possibly strengthened, a part of the brain", "It damaged the memory", "It had no effect at all", "It made all reactions faster"], 0, "Reaction times and errors increased, but switching “triggered more activity in, and potentially strengthened, the dorsolateral prefrontal cortex”.", "3:54"]
    ] },
  { id: "vc-bilingual-sc", skill: "video", level: 4, type: "vsentences", time: 12,
    title: "The benefits of a bilingual brain", topic: "Language and the brain",
    intro: "A TED-Ed animation about the different types of bilinguals and what speaking more languages does to the brain.",
    video: V_BILINGUAL,
    sentences: [
      ["Knowing other languages makes it easier to travel and to watch movies without", ".", ["subtitles"], "“Watching movies without subtitles.”", "0:25"],
      ["Gabriella’s teenage brother might be a", "bilingual.", ["coordinate"], "“Her teenage brother, on the other hand, might be a coordinate bilingual.”", "1:25"],
      ["Recent advances in brain", "technology have given neurolinguists a glimpse into the bilingual brain.", ["imaging"], "“Recent advances in brain imaging technology.”", "1:55"],
      ["The difference between the two hemispheres is a matter of degree, not an absolute", ".", ["split"], "“A matter of degree, not an absolute split.”", "2:16"],
      ["Children can use both hemispheres thanks to the", "of their developing brains.", ["plasticity"], "“Because the plasticity of their developing brains…”", "2:32"],
      ["In most adults, language is lateralised to one hemisphere, usually the", ".", ["left"], "“Usually the left.”", "2:42"],
      ["The grey matter contains most of the brain’s neurons and", ".", ["synapses"], "“Most of your brain’s neurons and synapses.”", "3:16"],
      ["The old view of bilingualism was based largely on", "studies.", ["flawed"], "“A view based largely on flawed studies.”", "3:50"],
      ["This part of the brain plays a large role in executive function and problem", ".", ["solving"], "“Executive function, problem solving, switching between tasks.”", "4:14"],
      ["When it comes to our brains, a little exercise can go a long", ".", ["way"], "“A little exercise can go a long way.”", "4:43"]
    ] },

  /* ================= C1 · Is math discovered or invented? ================= */
  { id: "vc-math-tf", skill: "video", level: 5, type: "vtf", time: 12,
    title: "Is math discovered or invented?", topic: "Philosophy of science",
    intro: "A TED-Ed animation about one of the oldest debates in philosophy: does mathematics exist without us?",
    video: V_MATH,
    statements: [
      ["The Pythagoreans believed that numbers were living entities.", true, "They “believed numbers were both living entities and universal principles”.", "0:46"],
      ["Plato thought that mathematical concepts existed only in the human mind.", false, "Plato argued they “were concrete and as real as the universe itself, regardless of our knowledge of them”.", "1:02"],
      ["Kronecker believed that all numbers were created by humans.", false, "“God created the natural numbers, all else is the work of man.”", "1:53"],
      ["Hilbert tried to axiomatise all of mathematics, as Euclid had done with geometry.", true, "“Hilbert attempted to axiomatize all of mathematics, as Euclid had done with geometry.”", "2:07"],
      ["For Poincaré, non-Euclidean geometry proved that Euclidean geometry was a universal truth.", false, "It proved that Euclidean geometry “was not a universal truth” but the result of one set of rules.", "2:19"],
      ["Hardy expected his number theory to have many practical uses.", false, "He “had boasted that none of his work would ever be found useful” – yet it helped establish cryptography.", "3:11"],
      ["Fibonacci found his sequence by studying an idealised rabbit population.", true, "He found it “while looking at the growth of an idealized rabbit population”.", "3:31"],
      ["Einstein used Riemann’s work about a century after it was developed.", true, "Riemann’s work of the 1850s was used by Einstein “a century later”.", "3:48"]
    ] },
  { id: "vc-math-mc", skill: "video", level: 5, type: "vmc", time: 15,
    title: "Is math discovered or invented?", topic: "Philosophy of science",
    intro: "A TED-Ed animation about one of the oldest debates in philosophy: does mathematics exist without us?",
    video: V_MATH,
    questions: [
      ["According to the “invented” view, what determines whether a mathematical statement is true?", ["Rules that humans created", "The laws of nature", "The will of God", "The way numbers behave in the physical world"], 0, "“Their truth values are based on rules that humans created.”", "1:17"],
      ["How did Hilbert and those who shared his approach see mathematics?", ["As a deeply philosophical game, but a game nonetheless", "As a divine creation", "As a physical substance", "As a useless abstraction"], 0, "They “saw mathematics as a deeply philosophical game but a game nonetheless”.", "2:12"],
      ["What did Wigner mean by “the unreasonable effectiveness of mathematics”?", ["Theories developed with no practical aim later turn out to explain how the universe works", "Mathematics is too difficult for most people", "Mathematics is rarely useful in physics", "Mathematics should be made simpler"], 0, "Purely mathematical theories “have proven decades or even centuries later to be the framework necessary to explain how the universe has been working all along”.", "2:55"],
      ["Which field did Hardy’s number theory help to establish?", ["Cryptography", "Astronomy", "Architecture", "Navigation"], 0, "His number theory “helped establish cryptography”.", "3:11"],
      ["What was knot theory later used to explain?", ["How DNA unravels itself during replication", "How planets move", "How languages evolve", "How bridges are built"], 0, "It “was used in the late 20th century to explain how DNA unravels itself during the replication process”.", "3:58"],
      ["How does the video end?", ["It leaves the question open, with a riddle about counting trees", "It concludes that mathematics is invented", "It concludes that mathematics is discovered", "It says that the question is meaningless"], 0, "The answer “might depend on the specific concept”; the video ends with a zen-koan-like question about uncounted trees.", "4:38"]
    ] },
  { id: "vc-math-sc", skill: "video", level: 5, type: "vsentences", time: 15,
    title: "Is math discovered or invented?", topic: "Philosophy of science",
    intro: "A TED-Ed animation about one of the oldest debates in philosophy: does mathematics exist without us?",
    video: V_MATH,
    sentences: [
      ["Since ancient times, mankind has", "debated whether mathematics was discovered or invented.", ["hotly"], "“Mankind has hotly debated…”", "0:15"],
      ["The Pythagoreans called the number one “the", "”.", ["monad"], "“They called the number one, ‘the monad’.”", "0:53"],
      ["Euclid believed that nature was the physical", "of mathematical laws.", ["manifestation"], "“The physical manifestation of mathematical laws.”", "1:10"],
      ["On the other view, mathematics is an invented logic", ".", ["exercise"], "“Mathematics is thus an invented logic exercise.”", "1:29"],
      ["Our brains use patterns to invent useful but artificial order from", ".", ["chaos"], "“To invent useful but artificial order from chaos.”", "1:40"],
      ["Many purely mathematical theories were developed in a", ", with no view towards describing physical phenomena.", ["vacuum"], "“Developed in a vacuum.”", "2:58"],
      ["Part of Hardy’s theoretical work became the Hardy-Weinberg law in", ".", ["genetics"], "“The Hardy-Weinberg law in genetics.”", "3:24"],
      ["The Fibonacci sequence appears even in the branching of", "in the lungs.", ["bronchi"], "“Even the branching of bronchi in the lungs.”", "3:45"],
      ["Knot theory may even provide key explanations for", "theory.", ["string"], "“It may even provide key explanations for string theory.”", "4:12"],
      ["These questions are so deep that the debate often becomes", "in nature.", ["spiritual"], "“The debate often becomes spiritual in nature.”", "4:34"]
    ] },

  /* ================= C1 · The ethical dilemma of self-driving cars ================= */
  { id: "vc-cars-tf", skill: "video", level: 5, type: "vtf", time: 12,
    title: "The ethical dilemma of self-driving cars", topic: "Technology and ethics",
    intro: "A TED-Ed thought experiment: in an unavoidable crash, how should a self-driving car decide what to hit?",
    video: V_CARS,
    statements: [
      ["The situation described at the start is a thought experiment.", true, "“This is a thought experiment.”", "0:07"],
      ["In the scenario, the car can stop in time to avoid the collision.", false, "“Your car can’t stop in time to avoid the collision.”", "0:24"],
      ["If a human driver swerved, it would be seen as a deliberate decision.", false, "It “would be understood as just that, a reaction, not a deliberate decision”.", "0:56"],
      ["Self-driving cars are expected to reduce traffic accidents dramatically.", true, "They “are predicted to dramatically reduce traffic accidents and fatalities”.", "1:22"],
      ["With self-driving cars, accidents will no longer happen.", false, "“Accidents can and will still happen.”", "1:41"],
      ["The principle “minimise harm” easily leads to clear moral decisions.", false, "It “quickly leads to morally murky decisions”.", "1:54"],
      ["Owners of the vehicles the car targets may suffer through no fault of their own.", true, "They “will suffer the negative consequences of this algorithm through no fault of their own”.", "2:51"],
      ["The speaker says that reality will play out exactly like thought experiments.", false, "“Reality may not play out exactly like our thought experiments, but that’s not the point.”", "3:34"]
    ] },
  { id: "vc-cars-mc", skill: "video", level: 5, type: "vmc", time: 15,
    title: "The ethical dilemma of self-driving cars", topic: "Technology and ethics",
    intro: "A TED-Ed thought experiment: in an unavoidable crash, how should a self-driving car decide what to hit?",
    video: V_CARS,
    questions: [
      ["Why could a programmed swerve look like “premeditated homicide”?", ["The decision is taken in advance, not in a moment of panic", "Programmers want to cause accidents", "The car drives faster than a human", "Swerving is always illegal"], 0, "A human reacts “with no forethought”, but a programmer instructs the car in advance.", "1:10"],
      ["Which of these is NOT mentioned as a benefit of self-driving cars?", ["Cheaper car insurance", "Less road congestion", "Fewer harmful emissions", "Less stressful driving time"], 0, "The video mentions “eased road congestion, decreased harmful emissions, and minimized unproductive and stressful driving time”, not insurance.", "1:31"],
      ["If the car chooses the biker with a helmet because she’s more likely to survive, what is the problem?", ["It penalises the responsible motorist", "It breaks the speed limit", "It protects the passenger too much", "It makes a random choice"], 0, "“Then aren’t you penalizing the responsible motorist?”", "2:14"],
      ["Saving the biker without a helmet because he’s irresponsible means that the car is…", ["meting out street justice", "minimising harm", "acting randomly", "protecting its passenger"], 0, "“The robot car is now meting out street justice.”", "2:24"],
      ["Why does the speaker call the design a kind of “targeting algorithm”?", ["It systematically favours or discriminates against certain things to crash into", "It helps the car find its destination", "It chooses the fastest route", "It targets other cars’ software"], 0, "“It’s systematically favoring or discriminating against a certain type of object to crash into.”", "2:39"],
      ["According to the speaker, what are thought experiments for?", ["To isolate and stress test our intuitions on ethics", "To predict exactly what will happen", "To design faster cars", "To entertain the audience"], 0, "“They’re designed to isolate and stress test our intuitions on ethics.”", "3:39"]
    ] },
  { id: "vc-cars-sc", skill: "video", level: 5, type: "vsentences", time: 15,
    title: "The ethical dilemma of self-driving cars", topic: "Technology and ethics",
    intro: "A TED-Ed thought experiment: in an unavoidable crash, how should a self-driving car decide what to hit?",
    video: V_CARS,
    sentences: [
      ["You find yourself boxed in on all", "by other cars.", ["sides"], "“Boxed in on all sides by other cars.”", "0:15"],
      ["A large, heavy object falls off the", "in front of you.", ["truck"], "“Falls off the truck in front of you.”", "0:19"],
      ["The SUV has a high passenger safety", ".", ["rating"], "“Which has a high passenger safety rating.”", "0:47"],
      ["A human reaction would be an instinctual, panicked move with no forethought or", ".", ["malice"], "“With no forethought or malice.”", "1:06"],
      ["Self-driving cars remove human", "from the driving equation.", ["error"], "“By removing human error from the driving equation.”", "1:27"],
      ["Outcomes may be decided months or years in advance by programmers or policy", ".", ["makers"], "“By programmers or policy makers.”", "1:49"],
      ["Even “minimise harm” quickly leads to morally", "decisions.", ["murky"], "“Morally murky decisions.”", "1:59"],
      ["Would you buy a car that would save you at any", "?", ["cost"], "“One that would save you at any cost.”", "3:09"],
      ["Spotting these moral hairpin", "now will help us.", ["turns"], "“Spotting these moral hairpin turns now.”", "3:46"],
      ["They will allow us to cruise confidently and", "into our brave new future.", ["conscientiously"], "“Cruise confidently and conscientiously.”", "3:53"]
    ] }
);
