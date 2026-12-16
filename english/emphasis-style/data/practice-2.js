/* Emphasis and Style — practice batteries (2): participle clauses, ellipsis and substitution,
   the formal subjunctive, nominalisation; mixed review and final test.
   Formats: see english/basics/data/practice-1.js. */

/* ---------- participle clauses ---------- */
P({ id: "pa-mc", lesson: "participle-clauses", type: "mc", belt: 5, items: [
  ["___ her keys, she couldn't get into the house.", ["Having lost", "Losing", "Lost"], 0, "Before the main action: [Having lost]."],
  ["___ in 1889, the Eiffel Tower is the symbol of Paris.", ["Built", "Building", "Having built"], 0, "Passive: [Built]."],
  ["___ what to say, he stayed silent.", ["Not knowing", "Knowing not", "Not known"], 0, "Negative: [Not knowing]."],
  ["___ down the stairs, I slipped and fell.", ["Running", "Run", "Having run"], 0, "At the same time: [Running]."],
  ["___ by the noise, the baby started to cry.", ["Frightened", "Frightening", "Having frightened"], 0, "Passive meaning: [Frightened]."],
  ["After ___ the report, she sent it to her boss.", ["finishing", "finished", "to finish"], 0, "After + [-ing]."],
  ["With so many people ___, I couldn't concentrate.", ["talking", "talked", "to talk"], 0, "[With] + noun + [-ing]."],
  ["___ twice, he decided not to try again.", ["Having been rejected", "Rejecting", "Having rejected"], 0, "Passive and earlier: [Having been rejected]."],
  ["___ from the plane, the islands looked like green stones.", ["Seen", "Seeing", "Having seen"], 0, "Passive: [Seen] from the plane."],
  ["___ the youngest in the family, she was a bit spoilt.", ["Being", "Been", "Having"], 0, "Reason: [Being]."]
] });
P({ id: "pa-transform", lesson: "participle-clauses", type: "transform", belt: 5, items: [
  ["After she had read the letter, she burned it.", "HAVING", "", "the letter, she burned it.", ["Having read"], "[Having read]."],
  ["Because he didn't have any money, he walked home.", "NOT", "", "any money, he walked home.", ["Not having"], "[Not having]."],
  ["The novel was written in 1920 and it is still popular.", "WRITTEN", "", "in 1920, the novel is still popular.", ["Written"], "Passive: [Written]."],
  ["While I was walking in the park, I saw a fox.", "WALKING", "", "in the park, I saw a fox.", ["Walking", "While walking"], "[(While) walking]."],
  ["Because she felt ill, she stayed at home.", "FEELING", "", "ill, she stayed at home.", ["Feeling"], "Reason: [Feeling]."],
  ["Because prices are rising, families are spending less.", "WITH", "", "rising, families are spending less.", ["With prices"], "[With prices rising]."],
  ["When you arrive, please go to reception.", "ON", "", ", please go to reception.", ["On arriving", "On arrival"], "[On arriving] (or On arrival)."],
  ["Since he had been told the news, he called his mother.", "BEEN", "", "the news, he called his mother.", ["Having been told"], "[Having been told]."]
] });
P({ id: "pa-errors", lesson: "participle-clauses", type: "correct", belt: 5, items: [
  ["Having finish my homework, I went out.", ["Having finished my homework, I went out."], "[Having finished]."],
  ["Building in the 1600s, the villa is now a museum.", ["Built in the 1600s, the villa is now a museum."], "Passive: [Built]."],
  ["Knowing not the answer, I guessed.", ["Not knowing the answer, I guessed."], "[Not knowing]."],
  ["Before to leave, turn off the lights.", ["Before leaving, turn off the lights."], "[Before leaving]."],
  ["With the exams finishing yesterday, the students celebrated.", ["With the exams finished yesterday, the students celebrated.", "With the exams over, the students celebrated."], "Completed, passive meaning: [finished]."],
  ["Having been seeing the film, I didn't want to read the book.", ["Having seen the film, I didn't want to read the book."], "Active and earlier: [Having seen]."]
] });

/* ---------- ellipsis and substitution ---------- */
P({ id: "el-gap", lesson: "ellipsis", type: "gap", belt: 5, instr: "Complete each reply or sentence with one word: so, not, to, one, ones, do, does, did, can, have…", items: [
  ["Is the shop open today? – I think ___.", [["so"]], "[I think so]."],
  ["Will it be expensive? – I hope ___.", [["not"]], "[I hope not]."],
  ["Would you like to come to the cinema? – I'd love ___.", [["to"]], "[I'd love to]."],
  ["I don't like the green bag. I prefer the black ___.", [["one"]], "[the black one]."],
  ["I don't like these sunglasses. Have you got any cheaper ___?", [["ones"]], "[ones] (plural)."],
  ["I didn't enjoy the party, but my sister ___.", [["did"]], "Past auxiliary: [did]."],
  ["She can't play chess, but her brother ___.", [["can"]], "[can]."],
  ["I've never been to Japan. – Neither ___ I.", [["have"]], "[Neither have I]."],
  ["Did you lock the door? – I'm afraid ___. I forgot.", [["not"]], "[I'm afraid not]."],
  ["He promised to help us, and he did ___.", [["so"]], "Formal: [did so]."]
] });
P({ id: "el-rewrite", lesson: "ellipsis", type: "rewrite", belt: 5, instr: "Rewrite the second sentence or reply, leaving out or replacing the repeated words.", items: [
  ["I haven't read the book, but Marco has read the book.", ["I haven't read the book, but Marco has."], "Auxiliary only: [Marco has]."],
  ["Will they win? – I don't think they will win.", ["Will they win? – I don't think so."], "[I don't think so]."],
  ["I wanted to call you, but I forgot to call you.", ["I wanted to call you, but I forgot to."], "[I forgot to]."],
  ["Which cake would you like? – I'd like the chocolate cake.", ["Which cake would you like? – The chocolate one.", "Which cake would you like? – I'd like the chocolate one."], "[the chocolate one]."],
  ["She likes jazz and I like jazz too.", ["She likes jazz and so do I.", "She likes jazz and I do too."], "[so do I]."],
  ["Can you come? – I'd like to come, but I can't come.", ["Can you come? – I'd like to, but I can't."], "[I'd like to, but I can't]."]
] });
P({ id: "el-check", lesson: "ellipsis", type: "mc", belt: 5, title: "Ellipsis and substitution – Check yourself", instr: "Choose the correct option. Then read the explanations of the answers you got wrong.", items: [
  ["Is it going to rain? – I'm afraid ___.", ["so", "yes", "it"], 0, "[I'm afraid so]."],
  ["Do you need help? – I don't ___.", ["think so", "think it", "think yes"], 0, "[I don't think so]."],
  ["I don't like loud music, and ___ my parents.", ["neither do", "so do", "neither are"], 0, "[neither do my parents]."],
  ["You can borrow my car if you want ___.", ["to", "it", "so"], 0, "[if you want to]."],
  ["Which glasses are yours? – The ___ on the table.", ["ones", "one", "those ones are"], 0, "Plural: [the ones]."],
  ["He said he would finish it, but he hasn't ___ yet.", ["done so", "done", "made so"], 0, "[done so]."],
  ["I'll come with you if ___.", ["necessary", "it necessary", "is necessary"], 0, "Ellipsis: [if necessary]."],
  ["She works harder than I ___.", ["do", "am", "work it"], 0, "Auxiliary: [than I do]."]
] });

/* ---------- formal subjunctive ---------- */
P({ id: "sj-gap", lesson: "subjunctive", type: "gap", belt: 6, instr: "Complete the sentences with the formal subjunctive (base form) of the verb in brackets.", items: [
  ["The doctor recommended that she ___ (rest) for a week.", [["rest", "should rest"]], "Subjunctive: [rest] (no -s)."],
  ["It is essential that every student ___ (be) present.", [["be", "should be"]], "[be] for every person."],
  ["They demanded that the company ___ (pay) compensation.", [["pay", "should pay"]], "[pay]."],
  ["I insist that he ___ (apologise) immediately.", [["apologise", "apologize", "should apologise", "should apologize"]], "[apologise]."],
  ["We suggest that the meeting ___ (postpone).", [["be postponed", "should be postponed"]], "Passive subjunctive: [be postponed]."],
  ["It is vital that the patient ___ (not / eat) anything.", [["not eat", "should not eat"]], "Negative: [not eat]."],
  ["The judge ordered that the prisoner ___ (release).", [["be released", "should be released"]], "[be released]."],
  ["She asked that her name ___ (not / mention).", [["not be mentioned", "should not be mentioned"]], "[not be mentioned]."]
] });
P({ id: "sj-mc", lesson: "subjunctive", type: "mc", belt: 6, items: [
  ["The committee proposed that the rule ___ changed.", ["be", "is", "was"], 0, "Subjunctive: [be] changed."],
  ["It is important that he ___ on time.", ["arrive", "arrives", "arrived"], 0, "No -s: [arrive]."],
  ["___ that as it may, we must continue.", ["Be", "Is", "Being"], 0, "Fixed phrase: [Be that as it may]."],
  ["We'll work at the weekend, if need ___.", ["be", "is", "been"], 0, "Fixed phrase: [if need be]."],
  ["Come what ___, I'll be there for you.", ["may", "might", "will"], 0, "Fixed phrase: [Come what may]."],
  ["Suffice ___ to say that the project was a failure.", ["it", "is", "this"], 0, "Fixed phrase: [Suffice it to say]."],
  ["My parents insisted that I ___ to university.", ["go", "went", "goes"], 0, "Subjunctive: [go]."],
  ["It's crucial that nobody ___ about this.", ["find out", "will find out", "found out"], 0, "Subjunctive: [find out] (formal; informal English also uses finds out)."]
] });
P({ id: "sj-errors", lesson: "subjunctive", type: "correct", belt: 6, items: [
  ["The coach insisted that every player trains on Saturday.", ["The coach insisted that every player train on Saturday.", "The coach insisted that every player should train on Saturday."], "Subjunctive: [train]."],
  ["It is essential that the form is signed.", ["It is essential that the form be signed.", "It is essential that the form should be signed."], "[be signed]."],
  ["I suggest that he doesn't drive tonight.", ["I suggest that he not drive tonight.", "I suggest that he should not drive tonight.", "I suggest that he shouldn't drive tonight."], "[not drive]."],
  ["She recommended that we were careful.", ["She recommended that we be careful.", "She recommended that we should be careful."], "[be careful]."],
  ["They requested that the windows are kept closed.", ["They requested that the windows be kept closed.", "They requested that the windows should be kept closed."], "[be kept]."]
] });

/* ---------- nominalisation ---------- */
P({ id: "no-gap", lesson: "nominalisation", type: "gap", belt: 6, instr: "Complete the formal sentences with the noun form of the word in brackets.", items: [
  ["The ___ (close) of the factory led to many job losses.", [["closure"]], "close → [closure]."],
  ["There has been a sharp ___ (rise) in prices.", [["rise", "increase"]], "[rise] (noun)."],
  ["Their ___ (refuse) to cooperate surprised everyone.", [["refusal"]], "refuse → [refusal]."],
  ["The ___ (arrive) of the guests was delayed by fog.", [["arrival"]], "arrive → [arrival]."],
  ["There is growing ___ (aware) of the problem.", [["awareness"]], "aware → [awareness]."],
  ["The ___ (fail) of the project was due to poor planning.", [["failure"]], "fail → [failure]."],
  ["The ___ (available) of cheap flights has changed tourism.", [["availability"]], "available → [availability]."],
  ["A detailed ___ (analyse) of the data is needed.", [["analysis"]], "analyse → [analysis]."],
  ["The ___ (grow) of online shopping has hurt small shops.", [["growth"]], "grow → [growth]."],
  ["The ___ (introduce) of the new rules caused confusion.", [["introduction"]], "introduce → [introduction]."]
] });
P({ id: "no-transform", lesson: "nominalisation", type: "transform", belt: 6, items: [
  ["Because the factory closed, many people lost their jobs.", "CLOSURE", "The", "led to the loss of many jobs.", ["closure of the factory"], "[The closure of the factory]."],
  ["Prices rose rapidly last year.", "RAPID", "There was a", "in prices last year.", ["rapid rise", "rapid increase"], "Adverb → adjective: [a rapid rise]."],
  ["The government decided to raise taxes, and this was unpopular.", "DECISION", "The government's", "taxes was unpopular.", ["decision to raise"], "[decision to raise]."],
  ["We didn't plan carefully, so the event failed.", "DUE", "The failure of the event was", "careful planning.", ["due to a lack of", "due to the lack of"], "[due to a lack of]."],
  ["People believe that the plan will work.", "WIDELY", "It is", "that the plan will work.", ["widely believed"], "Impersonal: [It is widely believed]."],
  ["Because we lack funds, we can't continue the project.", "LACK", "A", "prevents us from continuing the project.", ["lack of funds"], "[A lack of funds]."]
] });
P({ id: "no-sort", lesson: "nominalisation", type: "sort", belt: 6, instr: "Is each word or expression typical of informal or of formal English?", cats: ["Informal", "Formal"], items: [
  ["get", 0, "Formal: obtain / receive."], ["obtain", 1, "Formal of get."], ["buy", 0, "Formal: purchase."], ["purchase", 1, "Formal of buy."],
  ["find out", 0, "Formal: discover."], ["discover", 1, "Formal of find out."], ["a lot of", 0, "Formal: a considerable number / amount of."], ["sufficient", 1, "Formal of enough."],
  ["put off", 0, "Formal: postpone."], ["postpone", 1, "Formal of put off."], ["help", 0, "Formal: assist."], ["therefore", 1, "Formal of so."]
] });

/* ---------- review ---------- */
P({ id: "fs-text", lesson: "review", type: "text", belt: 6, title: "A letter of complaint", instr: "Read the whole letter first, then complete the gaps with one word in each gap.",
  parts: [
    ["#", "A letter of complaint"],
    ["", "Dear Sir or Madam,"],
    ["", "I am writing to complain about the service I received at your hotel last weekend. Not {1} was my room not ready when I arrived, but it had not been cleaned. No sooner {2} I unpacked than the air conditioning stopped working. {3} I found most unacceptable, however, was the attitude of the staff."],
    ["", "{4} told that the manager was unavailable, I asked to speak to someone else. At no time {5} anyone offer an apology. It was only when I threatened to post a review {6} the receptionist agreed to help me."],
    ["", "I would therefore request that the cost of the room {7} refunded in full. I suggest that your staff {8} given further training. {9} I not receive a reply within fourteen days, I shall take the matter further."],
    ["", "Yours faithfully,", ],
    ["", "Anna Rossi"]
  ],
  gaps: [
    [["only"], "[Not only was] … but."], [["had"], "[No sooner had I unpacked] … than."], [["What"], "wh-cleft: [What] I found most unacceptable."], [["Having"], "Participle clause: [Having been] told."],
    [["did"], "[At no time did anyone] offer."], [["that"], "it-cleft: [It was only when … that]."], [["be"], "Subjunctive: [be] refunded."], [["be"], "Subjunctive: [be] given."], [["Should"], "Formal conditional: [Should] I not receive."]
  ] });
P({ id: "fs-final", lesson: "review", type: "mc", belt: 6, test: true, title: "Emphasis and Style – Final test", instr: "Choose the correct option. The result shows your score out of 100.", items: [
  ["Rarely ___ such a talented young player.", ["have I seen", "I have seen", "I saw"], 0, "[Rarely have I seen]."],
  ["Hardly had we arrived ___ the party ended.", ["when", "than", "then"], 0, "[Hardly … when]."],
  ["Not until he spoke ___ him.", ["did I recognise", "I recognised", "recognised I"], 0, "[Not until … did I]."],
  ["Such ___ his anger that he couldn't speak.", ["was", "is it", "it was"], 0, "[Such was]."],
  ["It was the noise ___ woke me up.", ["that", "what", "who"], 0, "it-cleft: [that]."],
  ["What I'd like to do ___ travel round the world.", ["is", "it is", "are"], 0, "[What I'd like to do is]."],
  ["I ___ lock the door. I'm sure!", ["did", "do", "have"], 0, "Emphatic [did lock]."],
  ["Where ___ have you been all day?", ["on earth", "in earth", "on the earth"], 0, "[on earth]."],
  ["___ the train, we waited for the next one.", ["Having missed", "Missing", "Missed"], 0, "Earlier action: [Having missed]."],
  ["___ in Chinese, the instructions were useless to us.", ["Written", "Writing", "Having written"], 0, "Passive: [Written]."],
  ["Is she coming? – I hope ___.", ["so", "it", "yes"], 0, "[I hope so]."],
  ["I wanted to go, but I wasn't able ___.", ["to", "it", "so"], 0, "[able to]."],
  ["It is essential that he ___ informed.", ["be", "is", "was"], 0, "Subjunctive: [be]."],
  ["The ___ of the new law led to protests.", ["introduction", "introduce", "introducing of"], 0, "Nominalisation: [introduction]."],
  ["Only by practising every day ___ improve.", ["will you", "you will", "you"], 0, "[Only by … will you]."],
  ["Much ___ I admire him, I don't agree with him.", ["as", "though as", "that"], 0, "[Much as] = although."],
  ["Under no circumstances ___ leave the room.", ["must you", "you must", "must"], 0, "[must you]."],
  ["Into the room ___.", ["walked a tall stranger", "a tall stranger did walk", "did walk a tall stranger"], 0, "Movement + main verb + noun subject."],
  ["I don't like this one. Can I see the other ___?", ["ones", "one's", "it"], 0, "[the other ones]."],
  ["It is widely ___ that the economy will improve.", ["believed", "believing", "belief"], 0, "Impersonal passive: [It is widely believed]."]
] });
