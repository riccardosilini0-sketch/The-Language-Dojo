/* Skill Development — Video Comprehension.
   Short educational videos (TED-Ed) with three tasks each: true or false (vtf), multiple choice (vmc)
   and sentence completion (vsentences: the missing words are the exact words heard in the video,
   as in B2 First Listening). Played with TED's official embedded player (embed.ted.com: fewer ads than
   YouTube; never downloaded or copied); the YouTube id is kept only as a reference.
   the questions are written for Language Dojo and the transcript stays on TED.com.
   TED-Ed lessons: © TED Conferences, licensed under CC BY-NC-ND 4.0 (non-commercial use, video unaltered).
   Times in the explanations refer to the official transcript on TED.com. */
const TEDED = (slug, speaker, title, youtube, end) => ({ provider: "ted", slug, youtube, start: 0, end, speaker, title, source: "TED-Ed",
  page: `https://www.ted.com/talks/${slug}`, transcript: `https://www.ted.com/talks/${slug}/transcript`,
  credit: "© TED Conferences, available at TED.com. Licensed under CC BY-NC-ND 4.0." });

const V_TEA = TEDED("shunan_teng_the_history_of_tea", "Shunan Teng", "The history of tea", "LaLvVc1sS20", 298);
const V_CHOC = TEDED("deanna_pucciarelli_the_history_of_chocolate", "Deanna Pucciarelli", "The history of chocolate", "ibjUpk9Iagk", 281);
const V_FRANKLIN = TEDED("claudio_l_guerra_rosalind_franklin_dna_s_unsung_hero", "Cláudio L. Guerra", "Rosalind Franklin: DNA’s unsung hero", "BIP0lYrdirI", 250);
const V_CURIE = TEDED("shohini_ghose_the_genius_of_marie_curie", "Shohini Ghose", "The genius of Marie Curie", "w6JFRi0Qm_s", 303);

Skills.add(
  /* ================= The history of tea (B1) ================= */
  { id: "vc-tea-tf", skill: "video", level: 3, type: "vtf", time: 10,
    title: "The history of tea", topic: "History of food and drink",
    intro: "A TED-Ed animation about how tea travelled from ancient China to the rest of the world.",
    video: V_TEA,
    statements: [
      ["According to the legend, Shennong poisoned himself 72 times in one day.", true, "“During a long day… Shennong accidentally poisoned himself 72 times.”", "0:07"],
      ["The video says that tea can really cure poisonings.", false, "“Tea doesn’t actually cure poisonings.” It is only a legend.", "0:29"],
      ["Tea was first grown in China about 6,000 years ago.", true, "“Tea was first cultivated there as early as 6,000 years ago.”", "0:38"],
      ["The tea plant of ancient China is a different type from the one grown today.", false, "It “is the same type that’s grown around the world today”.", "0:48"],
      ["Artists drew pictures in the foam of the tea, like coffee art today.", true, "“They would draw extravagant pictures in the foam of the tea, very much like the espresso art…”", "1:35"],
      ["Tea arrived in Europe in large quantities in the early 1600s.", true, "“Around the early 1600s when Dutch traders brought tea to Europe in large quantities.”", "2:20"],
      ["By 1700, tea in Europe was cheaper than coffee.", false, "The opposite: tea “sold for ten times the price of coffee”.", "2:48"],
      ["Today, tea is the most popular drink in the world.", false, "It is “the second most consumed beverage in the world after water”.", "4:21"]
    ] },
  { id: "vc-tea-mc", skill: "video", level: 3, type: "vmc", time: 10,
    title: "The history of tea", topic: "History of food and drink",
    intro: "A TED-Ed animation about how tea travelled from ancient China to the rest of the world.",
    video: V_TEA,
    questions: [
      ["At first, how did people in China consume tea?", ["As a medicine for poisonings", "As a vegetable or cooked with grain porridge", "As a cold drink with sugar", "As a powder mixed with milk"], 1, "“It was eaten as a vegetable or cooked with grain porridge.”", "0:55"],
      ["Which were the three essential Chinese export goods?", ["Tea, porcelain and silk", "Tea, coffee and silk", "Tea, rice and silver", "Tea, porcelain and opium"], 0, "Tea was one of three essential export goods, “along with porcelain and silk”.", "2:04"],
      ["Who made tea popular with the English aristocracy?", ["Dutch traders", "King Charles II", "Catherine of Braganza", "Robert Fortune"], 2, "“Many credit Queen Catherine of Braganza… for making tea popular with the English aristocracy.”", "2:27"],
      ["Why was the clipper ship created?", ["To carry opium to China", "Because trading companies raced to bring tea to Europe first", "To explore China’s mountains", "To fight in the Opium War"], 1, "It “was born out of intense competition between Western trading companies… racing to bring their tea back to Europe first”.", "2:56"],
      ["What happened when Britain started trading opium for tea?", ["Tea became cheaper in Europe", "Many people in China became addicted to the drug", "China became richer", "Britain stopped drinking tea"], 1, "“A public health problem within China as people became addicted to the drug.”", "3:15"],
      ["Where did Robert Fortune take the tea trees and the tea workers?", ["To Hong Kong", "To Japan", "To Darjeeling, India", "To London"], 2, "He smuggled them “into Darjeeling, India”.", "4:05"]
    ] },
  { id: "vc-tea-sc", skill: "video", level: 3, type: "vsentences", time: 12,
    title: "The history of tea", topic: "History of food and drink",
    intro: "A TED-Ed animation about how tea travelled from ancient China to the rest of the world.",
    video: V_TEA,
    sentences: [
      ["In the forest, Shennong was looking for edible grains and", ".", ["herbs"], "“In search of edible grains and herbs.”", "0:07"],
      ["Tea was first grown 1,500 years before the pharaohs built the Great", "of Giza.", ["Pyramids", "Pyramid"], "“Before the pharaohs built the Great Pyramids of Giza.”", "0:44"],
      ["Tea changed from food to drink when people realised that heat and", "could create a complex taste.", ["moisture"], "“A combination of heat and moisture.”", "1:02"],
      ["To make matcha, people packed tea into portable", "and then ground it into powder.", ["cakes"], "“Pack it into portable cakes, grind it into powder.”", "1:16"],
      ["In the 9th century, a Japanese", "brought the first tea plant to Japan.", ["monk"], "“A Japanese monk brought the first tea plant to Japan.”", "1:45"],
      ["The Japanese rituals around tea led to the Japanese tea", ".", ["ceremony"], "“The creation of the Japanese tea ceremony.”", "1:49"],
      ["In the 14th century, the emperor changed from tea cakes to", "tea.", ["loose leaf", "loose-leaf", "loose"], "“From tea pressed into cakes to loose leaf tea.”", "1:59"],
      ["At first, Britain paid for Chinese tea with", ".", ["silver"], "“Britain paid for all this Chinese tea with silver.”", "3:09"],
      ["At the end of the war, China gave the port of", "to the British.", ["Hong Kong"], "The Qing Dynasty “ceded the port of Hong Kong to the British”.", "3:41"],
      ["There are many ways of making tea, from sugary Turkish tea to salty Tibetan", "tea.", ["butter"], "“From sugary Turkish Rize tea to salty Tibetan butter tea.”", "4:25"]
    ] },

  /* ================= The history of chocolate (B1) ================= */
  { id: "vc-choc-tf", skill: "video", level: 3, type: "vtf", time: 10,
    title: "The history of chocolate", topic: "History of food and drink",
    intro: "A TED-Ed animation about chocolate, from a sacred drink in Mesoamerica to the bars we eat today.",
    video: V_CHOC,
    statements: [
      ["Before the 16th century, chocolate existed only in Mesoamerica.", true, "“Until then, chocolate only existed in Mesoamerica.”", "0:15"],
      ["The first chocolate drink was sweet and relaxing.", false, "It was “not a relaxing cup of hot cocoa, but a bitter, invigorating concoction”.", "0:37"],
      ["The Aztecs used cacao beans as money.", true, "“Aztecs used cacao beans as currency.”", "1:02"],
      ["Hernán Cortés visited Moctezuma’s court in 1519.", true, "“In 1519 when Hernán Cortés visited the court of Moctezuma.”", "1:13"],
      ["In Europe, chocolate was first used as a medicine.", true, "“Its bitter taste made it suitable as a medicine for ailments, like upset stomachs.”", "1:42"],
      ["Producing chocolate on a large scale was quick and easy.", false, "It “was difficult and time consuming to produce on a large scale”.", "2:01"],
      ["Cocoa can grow in any climate.", false, "Cocoa “can only grow near the equator”.", "2:53"],
      ["More than 2 million children are affected by child labour on cocoa plantations.", true, "“An estimation of more than 2 million children affected.”", "3:24"]
    ] },
  { id: "vc-choc-mc", skill: "video", level: 3, type: "vmc", time: 10,
    title: "The history of chocolate", topic: "History of food and drink",
    intro: "A TED-Ed animation about chocolate, from a sacred drink in Mesoamerica to the bars we eat today.",
    video: V_CHOC,
    questions: [
      ["What did the first chocolate makers mix with the ground cacao beans?", ["Sugar and milk", "Cornmeal and chili peppers", "Honey and vanilla", "Water and salt"], 1, "The beans “were ground and mixed with cornmeal and chili peppers”.", "0:30"],
      ["What was the name of the feathered serpent god for the Aztecs?", ["Kukulkan", "Quetzalcoatl", "Moctezuma", "Tenochtitlan"], 1, "“Known to the Maya as Kukulkan and to the Aztecs as Quetzalcoatl.”", "0:51"],
      ["How was chocolate served at Moctezuma’s court?", ["Cold, in small bowls", "Fifty jugs were brought out and poured into golden cups", "In cups made of cacao shells", "Only to the king, in one golden jug"], 1, "“The king had 50 jugs of the drink brought out and poured into golden cups.”", "1:23"],
      ["What made chocolate popular in the Spanish court?", ["Adding more chili", "Sweetening it with honey, sugar or vanilla", "Mixing it with milk", "Making it solid"], 1, "“Sweetening it with honey, sugar, or vanilla quickly made chocolate a popular delicacy.”", "1:47"],
      ["What could Coenraad van Houten’s cocoa press do?", ["Add milk powder to cocoa", "Separate the cocoa butter from the cocoa", "Grind the beans faster", "Make chocolate cheaper to ship"], 1, "It “could separate the cocoa’s natural fat, or cocoa butter”.", "2:18"],
      ["By the 20th century, chocolate…", ["was still a luxury for rich people", "had become a treat for everyone", "was sold only in Europe", "was forbidden in some countries"], 1, "It “was no longer an elite luxury but had become a treat for the public”.", "2:47"]
    ] },
  { id: "vc-choc-sc", skill: "video", level: 3, type: "vsentences", time: 12,
    title: "The history of chocolate", topic: "History of food and drink",
    intro: "A TED-Ed animation about chocolate, from a sacred drink in Mesoamerica to the bars we eat today.",
    video: V_CHOC,
    sentences: [
      ["As far back as", "BCE, people in Mesoamerica prepared the beans of the cacao tree.", ["1900", "1,900"], "“As far back as 1900 BCE.”", "0:22"],
      ["The first chocolate drink was bitter, invigorating and frothing with", ".", ["foam"], "“A bitter, invigorating concoction frothing with foam.”", "0:40"],
      ["The Aztecs gave chocolate to soldiers as a", "for success in battle.", ["reward"], "“Gave it to soldiers as a reward for success in battle.”", "1:07"],
      ["The missionaries’ stories gave chocolate a reputation as an", ".", ["aphrodisiac"], "“Gave it a reputation as an aphrodisiac.”", "1:37"],
      ["Soon, no aristocratic home was complete without dedicated chocolate", ".", ["ware"], "“Without dedicated chocolate ware.”", "1:55"],
      ["Production used plantations and imported slave labour in the", "and on islands off the coast of Africa.", ["Caribbean"], "“In the Caribbean and on islands off the coast of Africa.”", "2:06"],
      ["The world of chocolate changed forever in", ", with the cocoa press.", ["1828"], "“The world of chocolate would change forever in 1828.”", "2:14"],
      ["Daniel Peter was a", "chocolatier.", ["Swiss"], "“A Swiss chocolatier named Daniel Peter.”", "2:38"],
      ["In 2015, Côte d’Ivoire provided", "of the world’s cocoa.", ["two-fifths", "two fifths", "2/5"], "“Providing two-fifths of the world’s cocoa as of 2015.”", "3:09"],
      ["Chocolate still has an aura of something sensual, decadent and", ".", ["forbidden"], "“Something sensual, decadent, and forbidden.”", "3:53"]
    ] },

  /* ================= Rosalind Franklin: DNA’s unsung hero (B2) ================= */
  { id: "vc-franklin-tf", skill: "video", level: 4, type: "vtf", time: 10,
    title: "Rosalind Franklin: DNA’s unsung hero", topic: "Women in science",
    intro: "A TED-Ed animation about the scientist whose work made the discovery of the double helix possible.",
    video: V_FRANKLIN,
    statements: [
      ["Rosalind Franklin was born in London in 1920.", true, "“Rosalind Elsie Franklin was born in London in 1920.”", "0:57"],
      ["She won a scholarship to Cambridge to study physics.", false, "She went to Cambridge “to study chemistry”.", "1:11"],
      ["At King’s College, Franklin shone x-rays on dry crystals of DNA.", false, "She shone high-energy x-rays “on tiny, wet crystals of DNA”.", "1:32"],
      ["Maurice Wilkins thought that Franklin had been hired as his assistant.", true, "“A labmate who assumed Franklin had been hired as his assistant.”", "1:46"],
      ["Franklin knew that Wilkins had shown Photo 51 to Watson and Crick.", false, "“Without Franklin’s knowledge, Wilkins took Photo 51 and showed it to Watson and Crick.”", "2:15"],
      ["Watson and Crick calculated the exact position of every atom in DNA.", false, "“Instead of calculating the exact position of every atom, they did a quick analysis of Franklin’s data.”", "2:21"],
      ["Franklin had already stopped working on DNA when she died.", true, "“Franklin had already stopped working on DNA and died of cancer in 1958.”", "3:05"],
      ["A Nobel Prize can be given to a person after their death.", false, "Franklin “would have been recognized by a Nobel Prize if only they could be awarded posthumously”.", "3:21"]
    ] },
  { id: "vc-franklin-mc", skill: "video", level: 4, type: "vmc", time: 10,
    title: "Rosalind Franklin: DNA’s unsung hero", topic: "Women in science",
    intro: "A TED-Ed animation about the scientist whose work made the discovery of the double helix possible.",
    video: V_FRANKLIN,
    questions: [
      ["How did Watson describe Franklin in his book “The Double Helix”?", ["As a brilliant and friendly scientist", "As a plain-dressing, belligerent scientist", "As his best assistant", "As the real discoverer of DNA"], 1, "She was described as “a plain-dressing, belligerent scientist”, which her biographers show is “far from true”.", "0:28"],
      ["What did Franklin’s research on the structure of coal lead to?", ["Better gas masks for the British during the Second World War", "A cheaper fuel for British factories", "Her first Nobel Prize", "A new kind of x-ray machine"], 0, "Her research “led to better gas masks for the British during World War II”.", "1:16"],
      ["How long did it take just to get Photo 51?", ["10 hours", "100 hours", "A month", "A year"], 1, "“Just getting the image took 100 hours.” The calculations would take a year.", "2:01"],
      ["What is DNA made of, according to the video?", ["One long straight strand", "Two helicoidal strands with bases in the centre", "Three strands twisted like a rope", "Tiny crystals of carbon"], 1, "“Two helicoidal strands, one opposite the other with bases in the center.”", "2:33"],
      ["How did the journal publish the manuscripts in 1953?", ["Franklin’s came first", "Only Watson and Crick’s was published", "Together, but with Franklin’s last", "Franklin’s was published a year later"], 2, "“The journal published the manuscripts together, but put Franklin’s last.”", "2:54"],
      ["What happened thanks to Franklin’s work on the structure of viruses?", ["She won a Nobel Prize in 1962", "A colleague won a Nobel Prize in 1982", "Watson and Crick changed their model", "Viruses were discovered for the first time"], 1, "“Her work on the structure of viruses led to a Nobel for a colleague in 1982.”", "3:31"]
    ] },
  { id: "vc-franklin-sc", skill: "video", level: 4, type: "vsentences", time: 12,
    title: "Rosalind Franklin: DNA’s unsung hero", topic: "Women in science",
    intro: "A TED-Ed animation about the scientist whose work made the discovery of the double helix possible.",
    video: V_FRANKLIN,
    sentences: [
      ["Franklin’s biographers interviewed many people", "to her.", ["close"], "“Interviewed many people close to her.”", "0:43"],
      ["Today we know that her scientific contributions have been vastly", ".", ["underplayed"], "“Her scientific contributions have been vastly underplayed.”", "0:50"],
      ["Franklin joined King’s College in", ".", ["1951"], "“In 1951, she joined King’s College.”", "1:23"],
      ["At that time, DNA was one of the", "topics in science.", ["hottest"], "“Then one of the hottest topics in science.”", "1:29"],
      ["Franklin", "the x-ray lab and got to work.", ["upgraded"], "“Franklin upgraded the x-ray lab and got to work.”", "1:32"],
      ["The calculations necessary to analyse Photo 51 would take", ".", ["a year", "one year", "1 year"], "“The calculations necessary to analyze it would take a year.”", "2:03"],
      ["DNA is made of two helicoidal", ", one opposite the other.", ["strands"], "“DNA is made of two helicoidal strands.”", "2:33"],
      ["The bases are in the centre, like the rungs of a", ".", ["ladder"], "“Like rungs of a ladder.”", "2:37"],
      ["The journal published the two manuscripts together, but put Franklin’s", ".", ["last"], "“But put Franklin’s last.”", "2:56"],
      ["Franklin’s work revolutionised medicine, biology and", ".", ["agriculture"], "“Whose work revolutionized medicine, biology, and agriculture.”", "3:42"]
    ] },

  /* ================= The genius of Marie Curie (B2) ================= */
  { id: "vc-curie-tf", skill: "video", level: 4, type: "vtf", time: 10,
    title: "The genius of Marie Curie", topic: "Women in science",
    intro: "A TED-Ed animation about Marie Curie, the first person to win Nobel Prizes in two different sciences.",
    video: V_CURIE,
    statements: [
      ["To look at Marie Curie’s manuscripts today, you have to sign a waiver.", true, "“You’ll have to sign a waiver and put on protective gear.”", "0:07"],
      ["Marie grew up in Paris.", false, "She grew up “in Warsaw in Russian-occupied Poland”.", "0:27"],
      ["As a woman, Marie could not continue her education in Poland.", true, "“As a woman, she was barred from pursuing higher education.”", "0:38"],
      ["In Paris, Marie lived mainly on bread and tea.", true, "She survived “largely on bread and tea”.", "1:00"],
      ["Pierre and Marie worked in separate laboratories.", false, "Pierre “shared his lab and his heart with her”.", "1:09"],
      ["Marie and Pierre married many years after they met.", false, "“The pair quickly married and became a formidable scientific team.”", "1:25"],
      ["Marie Curie was the first woman to win a Nobel Prize.", true, "The 1903 prize made her “the first female Nobel Laureate”.", "3:04"],
      ["Marie won her second Nobel Prize in physics.", false, "In 1911 she won another Nobel, “this time in chemistry”.", "3:38"]
    ] },
  { id: "vc-curie-mc", skill: "video", level: 4, type: "vmc", time: 10,
    title: "The genius of Marie Curie", topic: "Women in science",
    intro: "A TED-Ed animation about Marie Curie, the first person to win Nobel Prizes in two different sciences.",
    video: V_CURIE,
    questions: [
      ["Why did Marie go back to Warsaw after her studies in Paris?", ["She wanted to study medicine", "She longed to be back in Poland", "She lost her job in Paris", "Pierre asked her to leave"], 1, "“But she longed to be back in Poland.” There she found it hard to get an academic position.", "1:15"],
      ["Who discovered in 1896 that uranium emitted a mysterious radiation?", ["Pierre Curie", "Henri Becquerel", "Marie Curie", "A Polish teacher"], 1, "“In 1896, Henri Becquerel discovered that uranium spontaneously emitted… radiation.”", "1:35"],
      ["What did Marie conclude about radiation?", ["It came from outside the atoms", "It came from something fundamental within the atoms", "It was caused by chemical changes", "It came only from uranium"], 1, "Radiation “was coming from something fundamental within the atoms of each element”.", "2:00"],
      ["By 1902, how much pure radium chloride salt had the Curies extracted?", ["Ten grams", "One gram", "A tenth of a gram", "Several tons"], 2, "“A tenth of a gram of pure radium chloride salt from several tons of pitchblende.”", "2:42"],
      ["What did Marie do after Pierre’s death?", ["She left Paris", "She took over his teaching position at the Sorbonne", "She stopped her research", "She went back to Poland"], 1, "She “took over Pierre’s teaching position at the Sorbonne, becoming the school’s first female professor”.", "3:27"],
      ["What did Marie Curie do during World War I?", ["She worked as a nurse", "She opened mobile radiology units", "She went back to Poland", "She stopped her research"], 1, "“She opened mobile radiology units during World War I.”", "4:02"]
    ] },
  { id: "vc-curie-sc", skill: "video", level: 4, type: "vsentences", time: 12,
    title: "The genius of Marie Curie", topic: "Women in science",
    intro: "A TED-Ed animation about Marie Curie, the first person to win Nobel Prizes in two different sciences.",
    video: V_CURIE,
    sentences: [
      ["Marie Curie’s remains were placed in a", "coffin.", ["lead-lined", "lead lined"], "“Interred in a lead-lined coffin.”", "0:16"],
      ["To save money, Marie worked as a governess and", ".", ["tutor"], "“Working as a governess and tutor.”", "0:52"],
      ["In Paris she sometimes fainted from near", ".", ["starvation"], "“Sometimes fainting from near starvation.”", "1:05"],
      ["Pierre Curie shared his lab and his", "with her.", ["heart"], "“Who shared his lab and his heart with her.”", "1:09"],
      ["The radiation from uranium could interact with photographic", ".", ["film"], "“Radiation that could interact with photographic film.”", "1:41"],
      ["The Curies focused on a super radioactive ore called", ".", ["pitchblende"], "“A super radioactive ore called pitchblende.”", "2:14"],
      ["Along the way, the Curies also coined the term", ".", ["radioactivity"], "“They also coined the term radioactivity along the way.”", "2:38"],
      ["In 1906 Pierre was crushed by a horse-drawn", ".", ["cart"], "“Pierre was crushed by a horse-drawn cart.”", "3:20"],
      ["Curie died in 1934 of a", "disease.", ["bone marrow", "bone-marrow"], "“Curie died in 1934 of a bone marrow disease.”", "4:12"],
      ["Her research blazed trails in oncology, technology, medicine and", ".", ["nuclear physics"], "“Blazing trails in oncology, technology, medicine, and nuclear physics.”", "4:26"]
    ] }
);
