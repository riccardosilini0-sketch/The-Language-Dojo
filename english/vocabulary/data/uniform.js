/* Topic Vocabulary — the same structure for every lesson: three examples for each use and two comparisons.
   X(lesson id, [examples to add to use 0, use 1, use 2], [comparisons to add], changes?) */
const X = (id, add, cmp, fn) => {
  const l = GL.lessons.find(x => x.id === id); if (!l) return;
  if (fn) fn(l);
  add.forEach((exs, i) => { if (l.uses[i]) l.uses[i][2].push(...exs); });
  if (cmp) l.contrasts = (l.contrasts || []).concat(cmp);
};

X("family", [
  [["My [grandparents] live in the same village as us.", "I miei nonni abitano nel nostro stesso paese."]],
  [["We [fell out] last year, but now we're friends again.", "Abbiamo litigato l'anno scorso, ma ora siamo di nuovo amici."]],
  [["My cousin has [straight] blond hair and blue eyes.", "Mia cugina ha i capelli biondi lisci e gli occhi azzurri."]]
]);
X("house", [
  [["We live in a [block of flats] on the edge of town.", "Abitiamo in un condominio alla periferia della città."]],
  [["My clothes are in the [wardrobe] and my books are on the [shelves].", "I vestiti sono nell'armadio e i libri sulle mensole."]],
  [["It's your turn to [take out the rubbish].", "Tocca a te portare fuori la spazzatura."]]
], [["Rent or rent out?", "", [["rent", "We [rent] a flat in Turin.", "Prendiamo in affitto un appartamento a Torino.", "you pay"], ["rent out", "They [rent out] their flat to students.", "Affittano l'appartamento a studenti.", "you receive money"]]]]);
X("food", [
  [["We need [a loaf of] bread, [a carton of] milk and some eggs.", "Ci servono una pagnotta, un cartone di latte e delle uova."], ["Can you get [a jar of] honey too?", "Puoi prendere anche un barattolo di miele?"]],
  [["[Fry] the onions, then [add] the tomatoes.", "Soffriggi le cipolle, poi aggiungi i pomodori."]],
  [["Could we see the [dessert] menu, please?", "Possiamo vedere il menù dei dolci, per favore?"]]
], [["Cook or cooker?", "", [["cook", "My dad is a great [cook].", "Mio papà è un ottimo cuoco.", "a person"], ["cooker", "The pan is on the [cooker].", "La pentola è sui fornelli.", "a machine"]]]]);
X("celebrations", [[["[Easter] is in April this year.", "Quest'anno Pasqua è ad aprile."]], [], []]);
X("routine", [
  [["I [set my alarm] for half past six.", "Punto la sveglia alle sei e mezza."]],
  [["My brother [does] karate twice a week.", "Mio fratello fa karate due volte alla settimana."]],
  [["On Sundays I [have a lie-in] until ten.", "La domenica dormo fino alle dieci."]]
]);
X("school", [
  [["[Maths] is my favourite subject.", "La matematica è la mia materia preferita."], ["We have two hours of [PE] on Fridays.", "Il venerdì abbiamo due ore di educazione fisica."]],
  [["I [took] the exam yesterday and I think I [passed]!", "Ho fatto l'esame ieri e credo di averlo superato!"]],
  [["We have to [hand in] the project by Monday.", "Dobbiamo consegnare la ricerca entro lunedì."]]
]);
X("shopping", [
  [["Where are the [changing rooms]?", "Dove sono i camerini?"]],
  [["Can I [pay by card]?", "Posso pagare con la carta?"], ["Keep the [receipt] in case you want to change it.", "Tieni lo scontrino nel caso tu voglia cambiarlo."], ["It was in the [sales] – a real [bargain]!", "Era in saldo: un vero affare!"]],
  [["This kettle is [faulty]. Can I have a [refund]?", "Questo bollitore è difettoso. Posso avere un rimborso?"]]
], [["Receipt or recipe?", "A false friend.", [["receipt", "Here's your [receipt].", "Ecco lo scontrino.", "proof that you paid"], ["recipe", "a [recipe] for pizza", "una ricetta", "instructions for cooking"]]],
  ["Shop or store?", "", [["shop", "a small [shop] (BrE)", "un negozio", "British English"], ["store", "a department [store]", "un grande magazzino", "big shops in BrE; any shop in AmE"]]]], l => {
  // fit and suit are now in the lesson on clothes: this use is about paying
  l.uses[1] = ["Paying", "", []];
  l.contrasts = l.contrasts.filter(c => !/fit/i.test(c[0]));
  l.short = "Supermarket, receipt, refund, bargain";
  l.intro = "The words for shops and supermarkets, paying and prices, and what to say when you take something back. For clothes and fashion, see the lesson on clothes.";
});
X("town", [[], [], [["There's [nothing to do] here in the evening.", "Qui la sera non c'è niente da fare."]]]);
X("weather", [[], [["There will be [sunny spells] in the afternoon.", "Nel pomeriggio ci saranno schiarite."]], [["The [floods] closed all the roads.", "Le alluvioni hanno chiuso tutte le strade."]]]);
X("nature", [
  [["Our [kitten] sleeps all day.", "Il nostro gattino dorme tutto il giorno."]],
  [["A [fox] crossed the road in front of our car.", "Una volpe ha attraversato la strada davanti alla nostra macchina."]],
  [["There's a beautiful [island] just off the [coast].", "C'è un'isola bellissima poco lontano dalla costa."]]
]);
X("travel", [
  [["We [got off] the train at the wrong station.", "Siamo scesi dal treno alla stazione sbagliata."]],
  [["Have you [checked in] online?", "Hai fatto il check-in online?"]],
  [["Our flight was [cancelled] because of the fog.", "Il nostro volo è stato cancellato per la nebbia."]]
]);
X("health", [
  [["I've got a [sore throat] and a [temperature].", "Ho mal di gola e la febbre."]],
  [["He [sprained] his ankle playing basketball.", "Si è slogato la caviglia giocando a basket."]],
  [["The doctor gave me a [prescription] for some antibiotics.", "Il medico mi ha dato una ricetta per degli antibiotici."]]
]);
X("work", [
  [["I've sent my [CV] to ten companies.", "Ho mandato il mio curriculum a dieci aziende."]],
  [["She's [in charge of] a team of twelve people.", "È responsabile di una squadra di dodici persone."]],
  [["He [earns] more since his [promotion].", "Guadagna di più da quando è stato promosso."]]
]);
X("feelings", [
  [["She's very [reliable]: she always does what she says.", "È molto affidabile: fa sempre quello che dice."]],
  [["I was so [relieved] when I heard the news.", "Ero così sollevato quando ho sentito la notizia."]],
  [["The lesson was [boring], so everyone was [bored].", "La lezione era noiosa, quindi tutti erano annoiati."], ["It's [exciting] news – I'm really [excited]!", "È una notizia emozionante: sono davvero entusiasta!"]]
]);
X("environment", [
  [["Last summer's [heatwave] lasted a month.", "L'ondata di caldo della scorsa estate è durata un mese."]],
  [["[Plastic] waste is [harming] sea life.", "I rifiuti di plastica danneggiano la vita marina."]],
  [["We've [cut down on] meat and we cycle to school.", "Abbiamo ridotto la carne e andiamo a scuola in bici."]]
], [["Environment or ambient?", "A false friend.", [["environment", "protect the [environment]", "proteggere l'ambiente", "nature, the world"], ["surroundings", "pleasant [surroundings]", "un ambiente piacevole", "the place around you"]]]]);
X("media", [
  [["My phone's [battery is low] – can I use your [charger]?", "Il telefono ha la batteria scarica: posso usare il tuo caricabatterie?"]],
  [["She has over a million [followers].", "Ha più di un milione di follower."]],
  [["I read the [headlines] on my phone every morning.", "Ogni mattina leggo i titoli sul telefono."]]
], [["News: singular or plural?", "", [["the news", "The [news] is good.", "Le notizie sono buone.", "uncountable, singular verb"], ["a piece of news", "I've got [a piece of news].", "Ho una notizia.", "one item"]]]]);
X("science", [[["The [data] show a clear increase.", "I dati mostrano un chiaro aumento."]], [], [["Many phones can now be charged with a [wireless] charger.", "Molti telefoni ora si possono caricare con un caricabatterie senza fili."]]]);
