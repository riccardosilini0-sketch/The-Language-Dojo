/* Topic Vocabulary — practice batteries (6): a translation battery for every topic that had none, an error
   correction battery for the topics without one, and matching for the topics that had only four types.
   Same formats as practice-1.js. */
const TV = (lesson, items) => P({ id: lesson + "-translate", lesson, type: "translate", belt: 2, items: items.map(([it, acc, why]) => T(it, "", acc, why)) });

TV("body", [
  ["Mi fa male la schiena.", ["My back hurts.", "I've got backache.", "I have backache.", "I've got a backache."], "La schiena = [back]."],
  ["Ha gli occhi azzurri.", ["She's got blue eyes.", "She has blue eyes.", "He's got blue eyes.", "He has blue eyes."], "Gli occhi = [eyes], without the."],
  ["Lavati le mani.", ["Wash your hands."], "Body parts with a possessive: [your hands]."],
  ["Mi sono rotto una gamba.", ["I broke my leg.", "I've broken my leg."], "La gamba = [leg]; English uses my."],
  ["Ha i capelli lunghi.", ["She's got long hair.", "She has long hair.", "He's got long hair.", "He has long hair."], "Capelli = [hair], uncountable."],
  ["Ho mal di denti.", ["I've got toothache.", "I have toothache.", "I've got a toothache.", "I have a toothache."], "Mal di denti = [toothache]."],
  ["Alza il braccio.", ["Raise your arm.", "Put your arm up.", "Lift your arm."], "Il braccio = [arm]."],
  ["Mi fanno male i piedi.", ["My feet hurt."], "Piedi = [feet]."]
]);
TV("business", [
  ["L'azienda ha cento dipendenti.", ["The company has a hundred employees.", "The company has one hundred employees.", "The company has 100 employees.", "The firm has a hundred employees."], "Dipendenti = [employees]."],
  ["Abbiamo una riunione alle dieci.", ["We've got a meeting at ten.", "We have a meeting at ten."], "Riunione = [meeting]."],
  ["Il fatturato è aumentato.", ["Turnover has increased.", "Turnover has gone up.", "Sales have increased.", "Revenue has increased."], "Fatturato = [turnover]."],
  ["Hanno firmato il contratto.", ["They signed the contract.", "They've signed the contract.", "They have signed the contract."], "[sign a contract]."],
  ["È il direttore delle vendite.", ["He's the sales manager.", "He is the sales manager."], "[sales manager]."],
  ["Il cliente ha sempre ragione.", ["The customer is always right."], "Cliente (di un negozio) = [customer]."],
  ["Vogliono lanciare un nuovo prodotto.", ["They want to launch a new product."], "[launch a product]."],
  ["La ditta ha fatto un profitto.", ["The company made a profit.", "The firm made a profit.", "The company has made a profit."], "[make a profit]."]
]);
TV("celebrations", [
  ["Buon compleanno!", ["Happy birthday!"], "[Happy birthday]."],
  ["Festeggiamo il Capodanno in piazza.", ["We celebrate New Year's Eve in the square.", "We celebrate New Year in the square."], "Capodanno = [New Year's Eve / New Year]."],
  ["Si sono sposati a giugno.", ["They got married in June."], "Sposarsi = [get married]."],
  ["Abbiamo organizzato una festa a sorpresa.", ["We organised a surprise party.", "We organized a surprise party.", "We've organised a surprise party.", "We threw a surprise party."], "[surprise party]."],
  ["Hai ricevuto molti regali?", ["Did you get a lot of presents?", "Did you get lots of presents?", "Did you receive a lot of presents?", "Did you get many presents?", "Did you get a lot of gifts?"], "Regali = [presents / gifts]."],
  ["Buon Natale!", ["Happy Christmas!", "Merry Christmas!"], "[Happy / Merry Christmas]."],
  ["Abbiamo spento le candeline.", ["We blew out the candles.", "We blew the candles out."], "[blow out the candles]."],
  ["Gli invitati sono arrivati alle otto.", ["The guests arrived at eight.", "The guests arrived at eight o'clock."], "Invitati = [guests]."]
]);
TV("clothes", [
  ["Mettiti la giacca.", ["Put your jacket on.", "Put on your jacket."], "[put on]."],
  ["Posso provare questi pantaloni?", ["Can I try these trousers on?", "Can I try on these trousers?", "Could I try these trousers on?", "Could I try on these trousers?"], "Pantaloni = [trousers]; provare = [try on]."],
  ["Questa maglietta non mi sta.", ["This T-shirt doesn't fit me.", "This t-shirt doesn't fit me.", "This T-shirt doesn't fit."], "La taglia: [fit]."],
  ["Togliti le scarpe.", ["Take off your shoes.", "Take your shoes off."], "[take off]."],
  ["Il blu ti sta bene.", ["Blue suits you.", "Blue looks good on you."], "Stare bene (colore, stile) = [suit]."],
  ["Indossa sempre una cravatta.", ["He always wears a tie."], "Indossare = [wear]."],
  ["Mi serve un costume da bagno.", ["I need a swimsuit.", "I need a swimming costume.", "I need swimming trunks.", "I need a bathing suit."], "[swimsuit]."],
  ["Che taglia porti?", ["What size are you?", "What size do you wear?", "What size do you take?"], "[What size are you]?"]
]);
TV("countries", [
  ["È francese, ma vive in Germania.", ["She's French, but she lives in Germany.", "He's French, but he lives in Germany.", "She is French but she lives in Germany.", "He is French but he lives in Germany."], "Nationalities have a capital letter: [French]."],
  ["Parlano spagnolo in Messico.", ["They speak Spanish in Mexico.", "Spanish is spoken in Mexico."], "[Spanish]."],
  ["Sono stato in Giappone l'anno scorso.", ["I went to Japan last year.", "I was in Japan last year."], "[Japan]."],
  ["Gli svizzeri parlano quattro lingue.", ["The Swiss speak four languages.", "Swiss people speak four languages."], "[the Swiss]."],
  ["Vengo dall'Olanda.", ["I'm from the Netherlands.", "I come from the Netherlands.", "I'm from Holland.", "I come from Holland."], "[the Netherlands]."],
  ["Il Regno Unito è un'isola.", ["The United Kingdom is an island.", "The UK is an island."], "[the United Kingdom], with the."],
  ["Mia nonna è greca.", ["My grandmother is Greek.", "My grandma is Greek."], "[Greek]."],
  ["Qual è la capitale del Portogallo?", ["What's the capital of Portugal?", "What is the capital of Portugal?"], "[Portugal]."]
]);
TV("crime", [
  ["La polizia ha arrestato il ladro.", ["The police arrested the thief.", "The police have arrested the thief."], "Ladro = [thief]; the police + plural verb."],
  ["Mi hanno rubato il portafoglio.", ["My wallet has been stolen.", "My wallet was stolen.", "Someone stole my wallet.", "I've had my wallet stolen."], "[steal] sth."],
  ["Hanno rapinato una banca.", ["They robbed a bank.", "They've robbed a bank.", "A bank has been robbed.", "A bank was robbed."], "[rob] a place or a person."],
  ["C'è stato un testimone?", ["Was there a witness?", "Were there any witnesses?"], "Testimone = [witness]."],
  ["È stato condannato a cinque anni.", ["He was sentenced to five years.", "He has been sentenced to five years."], "[be sentenced to]."],
  ["Hanno chiamato un avvocato.", ["They called a lawyer.", "They've called a lawyer."], "Avvocato = [lawyer]."],
  ["Il giudice l'ha dichiarato colpevole.", ["The judge found him guilty.", "The judge declared him guilty."], "Colpevole = [guilty]."],
  ["Hanno multato l'automobilista.", ["They fined the driver.", "The driver was fined.", "The driver got a fine."], "Multa = [fine]."]
]);
TV("entertainment", [
  ["Andiamo al cinema stasera?", ["Shall we go to the cinema tonight?", "Shall we go to the cinema this evening?", "Do you want to go to the cinema tonight?", "Shall we go to the movies tonight?"], "[the cinema]."],
  ["Il film è uscito la settimana scorsa.", ["The film came out last week.", "The film was released last week.", "The movie came out last week."], "Uscire (film) = [come out]."],
  ["Abbiamo comprato i biglietti per il concerto.", ["We bought tickets for the concert.", "We've bought tickets for the concert.", "We bought the tickets for the concert."], "[tickets for]."],
  ["La serie ha tre stagioni.", ["The series has three seasons.", "The series has got three seasons."], "[series] (singular and plural)."],
  ["Chi è il regista?", ["Who's the director?", "Who is the director?"], "Regista = [director]."],
  ["Lo spettacolo è stato bellissimo.", ["The show was wonderful.", "The show was brilliant.", "The show was amazing.", "The show was great.", "The show was beautiful."], "Spettacolo = [show]."],
  ["Il pubblico ha applaudito.", ["The audience clapped.", "The audience applauded."], "Pubblico = [audience]."],
  ["Mi piacciono le commedie.", ["I like comedies."], "[comedies]."]
]);
TV("environment", [
  ["Dobbiamo ridurre l'inquinamento.", ["We need to reduce pollution.", "We have to reduce pollution.", "We must reduce pollution."], "Inquinamento = [pollution]."],
  ["Ricicli la plastica?", ["Do you recycle plastic?"], "[recycle]."],
  ["Il riscaldamento globale è un problema serio.", ["Global warming is a serious problem."], "[global warming]."],
  ["Spegni la luce per risparmiare energia.", ["Turn off the light to save energy.", "Switch off the light to save energy.", "Turn the light off to save energy."], "[save energy]."],
  ["Molte specie sono in pericolo di estinzione.", ["Many species are in danger of extinction.", "Many species are endangered.", "Many species are at risk of extinction."], "[endangered / in danger of extinction]."],
  ["Usiamo l'energia solare.", ["We use solar energy.", "We use solar power."], "[solar energy]."],
  ["Non buttare i rifiuti per terra.", ["Don't drop litter.", "Don't throw rubbish on the ground.", "Don't drop rubbish on the ground."], "Rifiuti = [rubbish / litter]."],
  ["Il clima sta cambiando.", ["The climate is changing."], "[climate]."]
]);
TV("family", [
  ["Ho due fratelli e una sorella.", ["I've got two brothers and a sister.", "I have two brothers and a sister.", "I have got two brothers and one sister.", "I've got two brothers and one sister."], "Fratelli = [brothers]."],
  ["Mio cugino vive in Australia.", ["My cousin lives in Australia."], "Cugino = [cousin]."],
  ["I miei nonni hanno ottant'anni.", ["My grandparents are eighty.", "My grandparents are eighty years old."], "Nonni = [grandparents]."],
  ["È figlio unico.", ["He's an only child.", "He is an only child."], "[an only child]."],
  ["Mia zia è la sorella di mia madre.", ["My aunt is my mother's sister.", "My aunt is my mum's sister."], "Zia = [aunt]."],
  ["Mi assomiglio a mio padre.", ["I look like my father.", "I look like my dad.", "I take after my father.", "I take after my dad."], "Somigliare = [look like / take after]."],
  ["I miei genitori sono divorziati.", ["My parents are divorced."], "Genitori = [parents]."],
  ["Ho un nipote di due anni.", ["I've got a two-year-old nephew.", "I have a two-year-old nephew.", "I've got a nephew who is two.", "I have a nephew who is two."], "Nipote (figlio del fratello) = [nephew]."]
]);
TV("feelings", [
  ["Sono molto preoccupato.", ["I'm very worried.", "I am very worried.", "I'm really worried."], "[worried]."],
  ["Era arrabbiata con me.", ["She was angry with me.", "She was cross with me.", "She was angry at me."], "[angry with]."],
  ["Mi sento solo.", ["I feel lonely.", "I'm lonely."], "Solo (triste) = [lonely]."],
  ["Siamo emozionati per il viaggio.", ["We're excited about the trip.", "We are excited about the trip."], "[excited about]."],
  ["Mi annoio.", ["I'm bored.", "I am bored."], "[bored]."],
  ["Era molto imbarazzato.", ["He was very embarrassed.", "He was really embarrassed."], "Imbarazzato = [embarrassed]."],
  ["Ho paura dei cani.", ["I'm afraid of dogs.", "I'm scared of dogs.", "I am afraid of dogs."], "[afraid / scared of]."],
  ["Sono orgogliosa di te.", ["I'm proud of you.", "I am proud of you."], "[proud of]."]
]);
TV("global", [
  ["La povertà è un problema mondiale.", ["Poverty is a global problem.", "Poverty is a worldwide problem."], "Povertà = [poverty]."],
  ["Molti rifugiati sono arrivati in Europa.", ["Many refugees have arrived in Europe.", "A lot of refugees have arrived in Europe.", "Many refugees arrived in Europe."], "[refugees]."],
  ["La popolazione mondiale sta crescendo.", ["The world population is growing.", "The world's population is growing."], "[population]."],
  ["Hanno firmato un accordo di pace.", ["They signed a peace agreement.", "They've signed a peace agreement.", "They signed a peace treaty."], "[peace agreement]."],
  ["La disoccupazione è aumentata.", ["Unemployment has increased.", "Unemployment has gone up.", "Unemployment has risen."], "Disoccupazione = [unemployment]."],
  ["Milioni di persone soffrono la fame.", ["Millions of people are starving.", "Millions of people suffer from hunger.", "Millions of people go hungry."], "[hunger / starving]."],
  ["Ci sono ancora molte guerre nel mondo.", ["There are still a lot of wars in the world.", "There are still many wars in the world."], "[wars]."],
  ["I diritti umani vanno rispettati.", ["Human rights must be respected.", "Human rights should be respected."], "[human rights]."]
]);
TV("holidays", [
  ["Abbiamo prenotato un albergo al mare.", ["We've booked a hotel by the sea.", "We have booked a hotel by the sea.", "We booked a hotel by the sea.", "We've booked a hotel at the seaside."], "[book a hotel]."],
  ["Hai fatto le valigie?", ["Have you packed?", "Have you packed your bags?", "Have you packed your suitcase?", "Did you pack your suitcase?"], "Fare le valigie = [pack]."],
  ["Siamo andati in campeggio.", ["We went camping."], "[go camping]."],
  ["Ho preso il sole tutto il giorno.", ["I sunbathed all day.", "I sunbathed all day long."], "Prendere il sole = [sunbathe]."],
  ["Il volo è stato cancellato.", ["The flight was cancelled.", "The flight has been cancelled.", "The flight was canceled."], "[cancelled]."],
  ["Abbiamo visitato i monumenti.", ["We went sightseeing.", "We visited the sights.", "We visited the monuments."], "[go sightseeing]."],
  ["Dove passi le vacanze?", ["Where are you spending your holidays?", "Where do you spend your holidays?", "Where are you going on holiday?"], "[spend your holidays]."],
  ["Ho mandato una cartolina ai nonni.", ["I sent my grandparents a postcard.", "I sent a postcard to my grandparents."], "[postcard]."]
]);
TV("house", [
  ["Abito in un appartamento al terzo piano.", ["I live in a flat on the third floor.", "I live in an apartment on the third floor.", "I live in a third-floor flat."], "[flat], [on the third floor]."],
  ["La cucina è piccola ma luminosa.", ["The kitchen is small but bright.", "The kitchen is small but light."], "[kitchen]."],
  ["Abbiamo un giardino dietro casa.", ["We've got a garden behind the house.", "We have a garden behind the house.", "We've got a back garden.", "We have a back garden."], "[garden]."],
  ["Il bagno è di sopra.", ["The bathroom is upstairs."], "[upstairs]."],
  ["Devo pulire la mia camera.", ["I have to clean my room.", "I need to tidy my room.", "I have to tidy my bedroom.", "I have to clean my bedroom.", "I need to clean my room."], "[tidy / clean my room]."],
  ["Ci siamo trasferiti l'anno scorso.", ["We moved last year.", "We moved house last year."], "Trasferirsi = [move (house)]."],
  ["L'affitto è molto alto.", ["The rent is very high.", "The rent is very expensive."], "Affitto = [rent]."],
  ["Il divano è in soggiorno.", ["The sofa is in the living room.", "The sofa is in the sitting room.", "The sofa is in the lounge."], "[living room]."]
]);
TV("media", [
  ["L'ho letto sul giornale.", ["I read it in the newspaper.", "I read it in the paper."], "[in the newspaper]."],
  ["Il telegiornale è alle otto.", ["The news is at eight.", "The news is on at eight."], "[the news], singular."],
  ["È diventato virale sui social.", ["It went viral on social media."], "[go viral], [social media]."],
  ["Guardo un documentario sugli squali.", ["I'm watching a documentary about sharks.", "I'm watching a documentary on sharks."], "[documentary]."],
  ["La pubblicità è troppo lunga.", ["The advert is too long.", "The adverts are too long.", "The ad is too long.", "The advertisement is too long."], "Pubblicità (spot) = [advert]."],
  ["Il giornalista ha intervistato il sindaco.", ["The journalist interviewed the mayor."], "[journalist]."],
  ["Ascolto la radio in macchina.", ["I listen to the radio in the car."], "[listen to the radio]."],
  ["Non credere a tutte le notizie false.", ["Don't believe all the fake news.", "Don't believe all fake news."], "[fake news]."]
]);
TV("nature", [
  ["Siamo andati in montagna.", ["We went to the mountains."], "[the mountains]."],
  ["Il fiume attraversa la valle.", ["The river runs through the valley.", "The river flows through the valley.", "The river crosses the valley."], "[valley]."],
  ["Nel bosco ci sono molti alberi.", ["There are a lot of trees in the wood.", "There are lots of trees in the woods.", "There are many trees in the forest.", "There are a lot of trees in the forest."], "[wood / forest]."],
  ["Il lago è ghiacciato.", ["The lake is frozen."], "[frozen]."],
  ["Abbiamo visto un'aquila.", ["We saw an eagle."], "[eagle]."],
  ["La spiaggia è piena di conchiglie.", ["The beach is full of shells.", "The beach is full of seashells."], "[shells]."],
  ["Ci sono molti fiori nel prato.", ["There are a lot of flowers in the meadow.", "There are many flowers in the meadow.", "There are lots of flowers in the field."], "[meadow]."],
  ["Il sole tramonta alle sette.", ["The sun sets at seven."], "[set]."]
]);
TV("objects", [
  ["Mi presti una penna?", ["Can you lend me a pen?", "Could you lend me a pen?", "Can I borrow a pen?"], "[lend / borrow]."],
  ["Dov'è il caricabatterie?", ["Where's the charger?", "Where is the charger?"], "[charger]."],
  ["Mi serve un paio di forbici.", ["I need a pair of scissors.", "I need some scissors."], "[a pair of scissors]."],
  ["Ho perso le chiavi.", ["I've lost my keys.", "I lost my keys.", "I have lost my keys."], "[keys]."],
  ["Hai un ombrello?", ["Have you got an umbrella?", "Do you have an umbrella?"], "[umbrella]."],
  ["Il portafoglio è nello zaino.", ["The wallet is in the backpack.", "My wallet is in my backpack.", "The wallet is in the rucksack.", "My wallet is in my bag."], "[wallet]."],
  ["Accendi la lampada.", ["Turn on the lamp.", "Switch on the lamp.", "Turn the lamp on."], "[lamp]."],
  ["Mi serve una bottiglia d'acqua.", ["I need a bottle of water."], "[a bottle of]."]
]);
TV("problems", [
  ["La macchina si è rotta.", ["The car has broken down.", "The car broke down."], "Guastarsi = [break down]."],
  ["Ho perso il treno.", ["I missed the train.", "I've missed the train."], "Perdere (un mezzo) = [miss]."],
  ["Il bagno è allagato.", ["The bathroom is flooded."], "[flooded]."],
  ["Non c'è campo qui.", ["There's no signal here.", "There is no signal here.", "I haven't got a signal here.", "I have no signal here."], "Campo (telefono) = [signal]."],
  ["Mi si è scaricato il telefono.", ["My phone's battery is dead.", "My phone has died.", "My battery's dead.", "My phone battery is flat.", "My phone has run out of battery."], "[my battery is dead / flat]."],
  ["Ci siamo persi.", ["We got lost.", "We're lost.", "We've got lost."], "[get lost]."],
  ["Il computer si è bloccato.", ["The computer has crashed.", "The computer crashed.", "The computer froze."], "[crash / freeze]."],
  ["Ho rovesciato il caffè sulla tastiera.", ["I spilt coffee on the keyboard.", "I spilled coffee on the keyboard.", "I've spilt coffee on the keyboard."], "Rovesciare = [spill]."]
]);
TV("relationships", [
  ["Ci siamo conosciuti all'università.", ["We met at university."], "Conoscersi = [meet]."],
  ["Si sono lasciati.", ["They split up.", "They've split up.", "They broke up.", "They've broken up."], "[split up / break up]."],
  ["Vado d'accordo con mia sorella.", ["I get on well with my sister.", "I get on with my sister.", "I get along with my sister."], "[get on with]."],
  ["Mi fido di lui.", ["I trust him."], "[trust]."],
  ["Abbiamo litigato ieri.", ["We had an argument yesterday.", "We argued yesterday.", "We had a row yesterday.", "We fell out yesterday."], "[have an argument]."],
  ["È il mio migliore amico.", ["He's my best friend.", "He is my best friend."], "[best friend]."],
  ["Sono fidanzati da due anni.", ["They've been engaged for two years.", "They have been engaged for two years.", "They've been together for two years."], "Fidanzati = [engaged]."],
  ["Si è innamorato di lei.", ["He fell in love with her.", "He's fallen in love with her."], "[fall in love with]."]
]);
TV("routine", [
  ["Mi alzo alle sette.", ["I get up at seven.", "I get up at seven o'clock."], "[get up]."],
  ["Faccio colazione con i miei genitori.", ["I have breakfast with my parents."], "[have breakfast]."],
  ["Mi lavo i denti dopo cena.", ["I brush my teeth after dinner.", "I clean my teeth after dinner."], "[brush my teeth]."],
  ["Prendo l'autobus per andare a scuola.", ["I take the bus to school.", "I get the bus to school.", "I go to school by bus."], "[take the bus]."],
  ["Faccio una doccia la sera.", ["I have a shower in the evening.", "I take a shower in the evening.", "I shower in the evening."], "[have a shower]."],
  ["Vado a letto alle undici.", ["I go to bed at eleven.", "I go to bed at eleven o'clock."], "[go to bed]."],
  ["Il sabato dormo fino a tardi.", ["On Saturdays I sleep in.", "On Saturdays I have a lie-in.", "I sleep late on Saturdays.", "On Saturdays I sleep late."], "[sleep in / have a lie-in]."],
  ["Mi vesto in cinque minuti.", ["I get dressed in five minutes."], "[get dressed]."]
]);
TV("science", [
  ["Gli scienziati hanno fatto una scoperta.", ["Scientists have made a discovery.", "The scientists made a discovery.", "Scientists made a discovery."], "[make a discovery]."],
  ["Abbiamo fatto un esperimento in laboratorio.", ["We did an experiment in the lab.", "We did an experiment in the laboratory.", "We carried out an experiment in the lab."], "[do an experiment]."],
  ["L'acqua bolle a cento gradi.", ["Water boils at a hundred degrees.", "Water boils at 100 degrees.", "Water boils at one hundred degrees."], "[boil]."],
  ["Hanno inventato un nuovo vaccino.", ["They've developed a new vaccine.", "They have developed a new vaccine.", "They invented a new vaccine.", "They've invented a new vaccine."], "[vaccine]."],
  ["La Terra gira intorno al Sole.", ["The Earth goes round the Sun.", "The Earth goes around the Sun.", "The Earth orbits the Sun.", "The Earth moves round the Sun."], "[the Earth], [the Sun]."],
  ["Studia fisica all'università.", ["She studies physics at university.", "He studies physics at university.", "She's studying physics at university."], "[physics], singular."],
  ["I risultati della ricerca sono interessanti.", ["The results of the research are interesting.", "The research results are interesting."], "Ricerca = [research], uncountable."],
  ["Il cervello è un organo complesso.", ["The brain is a complex organ."], "[brain]."]
]);
TV("shopping", [
  ["Quanto costa?", ["How much is it?", "How much does it cost?"], "[How much is it]?"],
  ["Posso pagare con la carta?", ["Can I pay by card?", "Can I pay with my card?", "Can I pay by credit card?"], "[pay by card]."],
  ["È in saldo.", ["It's on sale.", "It is on sale.", "It's in the sale."], "[on sale / in the sale]."],
  ["Vorrei restituire queste scarpe.", ["I'd like to return these shoes.", "I would like to return these shoes.", "I'd like to take these shoes back."], "[return / take back]."],
  ["Dov'è la cassa?", ["Where's the checkout?", "Where is the checkout?", "Where's the till?", "Where is the till?"], "Cassa = [checkout / till]."],
  ["Ha lo scontrino?", ["Have you got the receipt?", "Do you have the receipt?"], "Scontrino = [receipt]."],
  ["Sto solo guardando, grazie.", ["I'm just looking, thanks.", "I'm just looking, thank you."], "[I'm just looking]."],
  ["Il negozio chiude alle otto.", ["The shop closes at eight.", "The shop closes at eight o'clock."], "[shop]."]
]);
TV("signs", [
  ["Vietato fumare.", ["No smoking."], "[No smoking]."],
  ["Uscita di emergenza.", ["Emergency exit."], "[Emergency exit]."],
  ["Vernice fresca.", ["Wet paint."], "[Wet paint]."],
  ["Fuori servizio.", ["Out of order."], "[Out of order]."],
  ["Attenti al cane.", ["Beware of the dog."], "[Beware of the dog]."],
  ["Chiuso per ferie.", ["Closed for holidays.", "Closed for the holidays."], "[Closed for holidays]."],
  ["Vietato l'ingresso.", ["No entry."], "[No entry]."],
  ["Spingere.", ["Push."], "[Push]."]
]);
TV("sport", [
  ["Gioco a pallavolo il martedì.", ["I play volleyball on Tuesdays.", "I play volleyball on Tuesday."], "[play] + ball games."],
  ["Faccio nuoto due volte alla settimana.", ["I go swimming twice a week.", "I swim twice a week."], "[go swimming]."],
  ["Hanno vinto la partita tre a uno.", ["They won the match three-one.", "They won the match 3-1.", "They won the game three-one.", "They won the match three to one."], "[win a match]."],
  ["Faccio karate da cinque anni.", ["I've been doing karate for five years.", "I have been doing karate for five years.", "I've done karate for five years."], "[do] + martial arts."],
  ["L'arbitro ha fischiato un rigore.", ["The referee gave a penalty.", "The referee awarded a penalty."], "Arbitro = [referee]; rigore = [penalty]."],
  ["Chi ha segnato il gol?", ["Who scored the goal?"], "[score a goal]."],
  ["Mi alleno in palestra.", ["I train at the gym.", "I work out at the gym.", "I train in the gym."], "[train / work out]."],
  ["La squadra ha perso la finale.", ["The team lost the final."], "[lose the final]."]
]);
TV("travel", [
  ["Il treno è in ritardo.", ["The train is late.", "The train is delayed."], "[late / delayed]."],
  ["Dov'è il binario tre?", ["Where's platform three?", "Where is platform three?", "Where's platform 3?"], "Binario = [platform]."],
  ["Vorrei un biglietto di andata e ritorno.", ["I'd like a return ticket.", "I would like a return ticket.", "I'd like a round-trip ticket."], "[return ticket]."],
  ["Abbiamo perso la coincidenza.", ["We missed the connection.", "We missed our connection.", "We missed the connecting flight."], "[connection]."],
  ["Allacciate le cinture.", ["Fasten your seat belts.", "Fasten your seatbelts."], "[fasten your seat belts]."],
  ["Il volo parte dal gate 12.", ["The flight leaves from gate 12.", "The flight departs from gate 12."], "[gate]."],
  ["Ho noleggiato una macchina.", ["I hired a car.", "I rented a car.", "I've hired a car.", "I've rented a car."], "[hire / rent a car]."],
  ["Il viaggio è durato tre ore.", ["The journey took three hours.", "The journey lasted three hours.", "The trip took three hours."], "Viaggio (spostamento) = [journey]."]
]);
TV("work", [
  ["Lavora come infermiere.", ["He works as a nurse.", "She works as a nurse."], "[work as]."],
  ["Ho fatto domanda per un lavoro.", ["I applied for a job.", "I've applied for a job.", "I have applied for a job."], "[apply for a job]."],
  ["Mi hanno assunto ieri.", ["They hired me yesterday.", "I was hired yesterday.", "I got the job yesterday.", "They took me on yesterday."], "Assumere = [hire / take on]."],
  ["Guadagna bene.", ["He earns a lot.", "She earns a lot.", "He earns good money.", "She earns good money.", "He's well paid.", "She's well paid."], "Guadagnare = [earn]."],
  ["Lavoro a tempo pieno.", ["I work full-time.", "I work full time.", "I have a full-time job."], "[full-time]."],
  ["Il mio capo è molto severo.", ["My boss is very strict."], "Capo = [boss]."],
  ["Si è licenziata.", ["She resigned.", "She quit her job.", "She's resigned.", "She left her job."], "Licenziarsi = [resign / quit]."],
  ["Domani ho un colloquio di lavoro.", ["I've got a job interview tomorrow.", "I have a job interview tomorrow."], "[job interview]."]
]);

/* ---------- error correction for the topics without one ---------- */
P({ id: "app-errors", lesson: "appearance", type: "correct", belt: 2, items: [
  ["She has the blue eyes.", ["She has blue eyes.", "She's got blue eyes."], "No the with physical features."],
  ["He's very high for his age.", ["He's very tall for his age.", "He is very tall for his age."], "People are [tall], buildings are high."],
  ["My sister has hairs long.", ["My sister has long hair.", "My sister's got long hair."], "hair is uncountable; adjective before the noun: [long hair]."],
  ["He wears glasses and a moustaches.", ["He wears glasses and a moustache.", "He has glasses and a moustache."], "One moustache: [a moustache]."],
  ["He's got a brown hair.", ["He's got brown hair.", "He has brown hair.", "He has got brown hair."], "hair (on the head) is uncountable: no a."],
  ["What does your brother look?", ["What does your brother look like?"], "Appearance: [What does he look like]?"]
] });
P({ id: "food-errors", lesson: "food", type: "correct", belt: 2, items: [
  ["Can I have a bread, please?", ["Can I have some bread, please?", "Can I have a piece of bread, please?"], "bread is uncountable: [some bread]."],
  ["I'd like a coffee with few milk.", ["I'd like a coffee with a little milk.", "I would like a coffee with a little milk."], "Uncountable, a small amount: [a little]."],
  ["The soup is too much hot.", ["The soup is too hot."], "[too] + adjective."],
  ["We ate a delicious meat.", ["We ate some delicious meat.", "We had some delicious meat."], "meat is uncountable."],
  ["Can we have the count, please?", ["Can we have the bill, please?"], "Il conto = [the bill]."],
  ["I'm vegetarian, so I don't eat fishes.", ["I'm vegetarian, so I don't eat fish.", "I am vegetarian, so I don't eat fish."], "Food: [fish] (no s)."]
] });
P({ id: "money-errors", lesson: "money", type: "correct", belt: 2, items: [
  ["I won a lot of money with my job.", ["I earn a lot of money with my job.", "I earn a lot of money in my job."], "Work: [earn]; win = a prize."],
  ["Can you borrow me ten euros?", ["Can you lend me ten euros?", "Could you lend me ten euros?"], "Give for a time: [lend]."],
  ["I spent all my money for clothes.", ["I spent all my money on clothes."], "[spend money on]."],
  ["The moneys are on the table.", ["The money is on the table."], "money is uncountable: [is]."],
  ["Do you accept credit cards? – Sorry, only cash money.", ["Do you accept credit cards? – Sorry, only cash."], "Contanti = [cash]."],
  ["I paid the dinner.", ["I paid for the dinner."], "[pay for] sth."]
] });
P({ id: "sen-errors", lesson: "senses", type: "correct", belt: 2, items: [
  ["This cake tastes deliciously.", ["This cake tastes delicious."], "Sense verbs + adjective: [tastes delicious]."],
  ["It smells like good.", ["It smells good."], "smell + adjective (smell like + noun)."],
  ["I'm hearing a strange noise.", ["I can hear a strange noise.", "I hear a strange noise."], "Senses: [can hear], not continuous."],
  ["You look like tired.", ["You look tired."], "look + adjective."],
  ["This fabric feels softly.", ["This fabric feels soft."], "feel + adjective."],
  ["Can you feel the smell of gas?", ["Can you smell gas?", "Can you smell the gas?"], "Sentire un odore = [smell]."]
] });

/* ---------- matching for the topics with four types ---------- */
const MH = (lesson, pairs) => P({ id: lesson + "-match", lesson, type: "halves", belt: 2, instr: "Match each beginning with its ending.",
  left: pairs.map(p => p[0]), right: pairs.map((_, i) => pairs[(i * 3 + 1) % pairs.length][1]),
  answers: pairs.map((_, i) => "abcdefgh"[[...Array(pairs.length).keys()].find(j => (j * 3 + 1) % pairs.length === i)]), why: pairs.map(p => p[2]) });
MH("computers", [["I forgot my", "password, so I couldn't log in.", "[password]."], ["Don't forget to save", "your file before you close it.", "[save a file]."], ["My laptop crashed and", "I lost all my work.", "[crash]."], ["You can download", "the app for free.", "[download]."], ["Click on the link", "to open the page.", "[click on]."], ["Please attach the document", "to your email.", "[attach]."], ["I need to charge", "my phone – the battery is low.", "[charge]."]]);
MH("health", [["I've got a sore", "throat and a cough.", "[sore throat]."], ["The doctor gave me", "a prescription for antibiotics.", "[prescription]."], ["She broke her arm and", "had to wear a plaster cast.", "[cast]."], ["I think I've caught", "a cold.", "[catch a cold]."], ["Take two tablets", "three times a day.", "[tablets]."], ["He was taken to hospital", "in an ambulance.", "[ambulance]."], ["I need to make an appointment", "with the dentist.", "[make an appointment]."]]);
MH("politics", [["People vote", "in a general election.", "[vote]."], ["The Prime Minister", "is the head of the government.", "[Prime Minister]."], ["Parliament passed", "a new law on education.", "[pass a law]."], ["The opposition criticised", "the government's plan.", "[opposition]."], ["The party won", "most of the seats.", "[seats]."], ["Citizens have the right", "to protest peacefully.", "[right to]."], ["The minister resigned", "after the scandal.", "[resign]."]]);
MH("time-numbers", [["The meeting starts", "at half past nine.", "[half past]."], ["My birthday is", "on the third of May.", "[ordinal numbers]."], ["We've been waiting", "for a quarter of an hour.", "[a quarter of an hour]."], ["There are sixty minutes", "in an hour.", "[sixty]."], ["I was born", "in two thousand and ten.", "[years]."], ["The shop is open", "from nine to five.", "[from … to]."], ["See you in", "a fortnight – two weeks from now.", "[fortnight]."]]);
MH("town", [["Turn left", "at the traffic lights.", "[traffic lights]."], ["The museum is", "opposite the town hall.", "[opposite]."], ["You can cross the road", "at the zebra crossing.", "[zebra crossing]."], ["The bus stop is", "next to the post office.", "[next to]."], ["Go straight on", "until you reach the roundabout.", "[roundabout]."], ["We parked", "in the car park behind the station.", "[car park]."], ["The library is", "on the corner of the square.", "[on the corner]."]]);
MH("university", [["She's doing a degree", "in economics.", "[degree in]."], ["I have to hand in", "my essay by Friday.", "[hand in]."], ["He lives in", "a hall of residence on the campus.", "[hall of residence]."], ["The lecturer gave", "a fascinating lecture.", "[lecture]."], ["You need good grades", "to get a scholarship.", "[scholarship]."], ["After three years she graduated", "with a first-class degree.", "[graduate]."], ["I'm taking notes", "during the seminar.", "[take notes]."]]);
MH("weather", [["It's pouring", "with rain – take an umbrella!", "[pouring with rain]."], ["There was a terrible storm", "with thunder and lightning.", "[thunder and lightning]."], ["It's freezing:", "the temperature is below zero.", "[freezing]."], ["The weather forecast says", "it will be sunny tomorrow.", "[forecast]."], ["It's very foggy, so", "drive carefully.", "[foggy]."], ["After the rain", "there was a beautiful rainbow.", "[rainbow]."], ["It's so humid that", "my clothes won't dry.", "[humid]."]]);
