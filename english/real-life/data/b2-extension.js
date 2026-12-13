/* Real-Life English · B2 · Negotiating with someone in authority */
RL.add({
  id: "b2-extension", band: "B2", level: 4, theme: "University", time: 70,
  title: "I was wondering if I could have an extension",
  situation: "Ravi is a first-year history student at a university in Leeds. His essay is due on Friday, but his grandmother has been in hospital and he has fallen behind. He goes to see his tutor, Dr Harper, during her office hours.",
  skills: ["make a difficult request to someone in authority", "explain your circumstances without sounding like you're making excuses", "negotiate when the first answer is not what you hoped", "accept conditions and commit to them"],
  speakers: {
    Ravi: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "first-year student" },
    Harper: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "his tutor (Dr Harper)" }
  },
  lines: [
    ["Ravi", "Hi, Dr Harper. {Is this a good time?}"],
    ["Harper", "Of course, Ravi, come in. What can I do for you?"],
    ["Ravi", "It's about the essay on the Industrial Revolution. {I was wondering if} I could have an extension. {I appreciate it's short notice.}"],
    ["Harper", "I see. What's happened?"],
    ["Ravi", "My grandmother was taken into hospital ten days ago, in Birmingham. I've been going back and forth to help my mum, and {I've fallen quite far behind}. {I wouldn't ask unless} it was serious."],
    ["Harper", "I'm sorry to hear that. How is she now?"],
    ["Ravi", "Better, thanks. She's been home since Monday. But I've only written about a third of the essay."],
    ["Harper", "Right. {Well, the way it works is this}: I can give a short extension myself, up to five working days. For anything longer, you'd need to apply for extenuating circumstances, with some evidence."],
    ["Ravi", "{To be honest}, I was hoping for two weeks. I also work at the weekends, so five days doesn't give me much time."],
    ["Harper", "{I understand}, but {I have to be fair to} the other students. Many of them have jobs too. Two weeks would really need to go through the formal process."],
    ["Ravi", "{That's fair enough.} Would a letter from the hospital count as evidence?"],
    ["Harper", "It should do, yes. A short letter or a discharge note would be fine."],
    ["Ravi", "OK. {Would it be possible to} start with your five days, and apply for the formal extension at the same time, {just in case}?"],
    ["Harper", "That's sensible. {And would it help if} you sent me a plan of the essay by Wednesday? I could give you some feedback, so you don't waste time going in the wrong direction."],
    ["Ravi", "That would be really helpful. {I'll make sure} it's with you by Wednesday morning."],
    ["Harper", "Good. {Just so we're clear}, though: the extension is for the circumstances, not for the part-time job. If you're struggling with the workload generally, we should talk about that separately."],
    ["Ravi", "{Point taken.} {I'll be honest}, the job has been a bit much this term. Maybe I could cut down my hours."],
    ["Harper", "That might be worth thinking about. Student support can also help you plan your time. I'll send you the link."],
    ["Ravi", "Thanks. {I really appreciate you being so understanding.}"],
    ["Harper", "Not at all. Look after yourself, and give my best to your grandmother."],
    ["Ravi", "I will. See you on Thursday."]
  ],

  listening: [
    { type: "mc", title: "First listening", items: [
      ["Why does Ravi need an extension?", ["He lost his essay.", "His grandmother was in hospital and he's fallen behind.", "He's been ill."], 1, "“My grandmother was taken into hospital… I've fallen quite far behind.”"],
      ["How much of the essay has he written?", ["About a third.", "About half.", "Nothing."], 0, "“I've only written about a third of the essay.”"],
      ["What can Dr Harper give him herself?", ["Two weeks.", "Up to five working days.", "Nothing at all."], 1, "“I can give a short extension myself, up to five working days.”"],
      ["What do they agree?", ["Five days now, and a formal application for more, just in case.", "Two weeks immediately.", "No extension."], 0, "“…start with your five days, and apply for the formal extension at the same time.”"],
      ["What will Ravi send by Wednesday?", ["The whole essay.", "A plan of the essay.", "The hospital letter."], 1, "“…you sent me a plan of the essay by Wednesday.”"]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["Ravi's grandmother is still in hospital.", false, "“She's been home since Monday.”"],
      ["Dr Harper accepts his job as a reason for a longer extension.", false, "“The extension is for the circumstances, not for the part-time job.”"],
      ["A letter from the hospital can be used as evidence.", true, "“It should do, yes.”"],
      ["Ravi has asked for extensions before.", null, "Not mentioned."],
      ["Ravi is thinking of working fewer hours.", true, "“Maybe I could cut down my hours.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Negotiating with authority", instr: "What is the effect of each sentence?", items: [
      ["Ravi: “I appreciate it's short notice.”", ["He shows awareness that his request causes a problem.", "He's complaining about the deadline.", "He's asking for notice."], 0, "Acknowledging the inconvenience makes a request more acceptable."],
      ["Ravi: “I wouldn't ask unless it was serious.”", ["He shows this is an exceptional request.", "He's threatening.", "He's joking."], 0, "It frames the request as rare and justified."],
      ["Dr Harper: “I have to be fair to the other students.”", ["She explains the principle behind her limit.", "She's accusing Ravi of cheating.", "She's changing the subject."], 0, "Explaining the reason makes a refusal easier to accept."],
      ["Dr Harper: “Just so we're clear, though: …”", ["She's going to make a condition or limit very explicit.", "She's ending the meeting.", "She's apologising."], 0, "Just so we're clear introduces an important clarification."],
      ["Ravi: “Point taken.”", ["He accepts the criticism briefly, without arguing.", "He disagrees.", "He doesn't understand."], 0, "Point taken = I accept what you say."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["I was", ["wondering"], "if I could have an extension.", "I was wondering if I could… = a very polite request.", 2],
      ["I've fallen quite far", ["behind"], ".", "Fall behind = not do as much work as you should by a certain time.", 4],
      ["…apply for the formal extension at the same time, just in", ["case"], "?", "Just in case = as a precaution.", 12],
      ["I'll make", ["sure"], "it's with you by Wednesday morning.", "Make sure = guarantee.", 14],
      ["Maybe I could cut", ["down"], "my hours.", "Cut down (on) = reduce.", 16]
    ] }
  ],

  vocab: [
    ["extension", "proroga", "Extra time to finish a piece of work.", "The tutor gave me a three-day extension."],
    ["office hours", "orario di ricevimento", "When a teacher is available to see students.", "Come and see me in my office hours on Tuesday."],
    ["fall behind", "rimanere indietro", "Not keep up with the work.", "I was ill for a week and fell behind with my reading."],
    ["working days", "giorni lavorativi", "Monday to Friday, not weekends or holidays.", "Delivery takes three to five working days."],
    ["extenuating circumstances", "circostanze attenuanti (gravi motivi documentati)", "Serious events outside your control that affect your work.", "You can apply for extenuating circumstances if you're seriously ill."],
    ["evidence", "prove, documentazione", "Documents that show something is true. Uncountable.", "Do you have any evidence of the problem?"],
    ["discharge note", "lettera di dimissione (ospedaliera)", "A document given when a patient leaves hospital.", "The discharge note explains the treatment."],
    ["workload", "carico di lavoro", "The amount of work you have to do.", "The workload in the final year is huge."],
    ["sensible", "sensato, ragionevole", "False friend: sensitive = sensibile.", "That's a sensible idea."]
  ],

  expressions: [
    { fn: "Making a difficult request", note: "Past continuous (I was wondering) and acknowledging the inconvenience make a request very polite.", items: [
      ["Is this a good time?", "checking"],
      ["I was wondering if I could have an extension.", "very polite request"],
      ["I appreciate it's short notice.", "acknowledging the problem"],
      ["I wouldn't ask unless it was serious.", "showing it's exceptional"]
    ] },
    { fn: "Explaining circumstances without making excuses", note: "Give facts, take responsibility for your part, don't exaggerate.", items: [
      ["My grandmother was taken into hospital ten days ago.", "facts"],
      ["I've fallen quite far behind.", "honest consequence"],
      ["I'll be honest, the job has been a bit much this term.", "admitting your part"]
    ] },
    { fn: "Negotiating", note: "When the first answer isn't enough, explain why and propose a combination.", items: [
      ["To be honest, I was hoping for two weeks.", "stating what you wanted"],
      ["Would it be possible to start with your five days…?", "proposal"],
      ["…and apply for the formal extension at the same time, just in case?", "a back-up plan"],
      ["Would a letter from the hospital count as evidence?", "checking the conditions"]
    ] },
    { fn: "What the person in authority says", note: "Recognise how limits and conditions are expressed politely but firmly.", items: [
      ["The way it works is this: …", "explaining the rules"],
      ["I have to be fair to the other students.", "the principle"],
      ["Would it help if you sent me a plan?", "a helpful offer with a condition"],
      ["Just so we're clear, though: …", "making a condition explicit"]
    ] },
    { fn: "Accepting and committing", note: "Show you accept the conditions and say exactly what you will do.", items: [
      ["That's fair enough.", ""],
      ["I'll make sure it's with you by Wednesday morning.", "commitment"],
      ["Point taken.", "accepting criticism"],
      ["I really appreciate you being so understanding.", "thanking"]
    ] }
  ],

  natural: [
    ["I was wondering if…", "fixed phrase", "a very polite way to ask for something", "{I was wondering if} I could have an extension.", "Mi chiedevo se…", "{I was wondering if} you could help me with my CV."],
    ["short notice", "collocation", "very little warning before something happens", "{I appreciate it's short notice.}", "poco preavviso", "Sorry for the {short notice}, but the meeting has moved to today."],
    ["go back and forth", "idiom", "travel repeatedly between two places", "I've been {going back and forth} to help my mum.", "fare avanti e indietro", "She {goes back and forth} between Milan and London for work."],
    ["fall behind", "phrasal verb", "fail to keep up with work or payments", "I've {fallen quite far behind}.", "rimanere indietro", "If you miss lessons, you'll {fall behind}."],
    ["just in case", "fixed phrase", "as a precaution, if something happens", "…apply at the same time, {just in case}?", "per sicurezza", "Take an umbrella, {just in case}."],
    ["a bit much", "spoken English", "too much, more than is reasonable", "The job has been {a bit much} this term.", "un po' troppo", "Three exams in one day is {a bit much}."],
    ["cut down (on)", "phrasal verb", "reduce", "Maybe I could {cut down} my hours.", "ridurre", "I'm trying to {cut down on} sugar."],
    ["give my best to", "fixed phrase", "send my good wishes to", "{Give my best to} your grandmother.", "salutami / porta i miei saluti a", "{Give my best to} your parents!"]
  ],

  practice: [
    { type: "rewrite", title: "More polite requests", instr: "Rewrite each request using the words in brackets.", items: [
      ["Can I leave early today? (wondering)", ["I was wondering if I could leave early today.", "I was wondering if I could leave early today?"], "I was wondering if I could + verb."],
      ["Give me two more days. (Would it be possible)", ["Would it be possible to have two more days?", "Would it be possible to give me two more days?", "Would it be possible for me to have two more days?"], "Would it be possible to + verb?"],
      ["I know I'm asking at the last minute. (short notice)", ["I appreciate it's short notice.", "I know it's short notice.", "I appreciate this is short notice.", "Sorry for the short notice."], "Short notice."],
      ["I only ask because it's serious. (wouldn't / unless)", ["I wouldn't ask unless it was serious.", "I wouldn't ask unless it were serious."], "I wouldn't ask unless…"],
      ["Let me make this clear: the deadline is final. (Just so we're clear)", ["Just so we're clear, the deadline is final.", "Just so we're clear: the deadline is final."], "Just so we're clear."]
    ] },
    { type: "mc", kind: "bestResponse", title: "Responding to a limit", instr: "Your teacher or boss says no to part of your request. Choose the best reply.", items: [
      ["“I can give you two days, not a week.”", ["That's ridiculous.", "I understand. Would it be possible to have the two days now and discuss more if I need it?", "Fine, whatever."], 1, "Accept the limit and propose a combination."],
      ["“I have to be fair to everyone else.”", ["That's fair enough.", "Everyone else doesn't matter.", "But I'm special."], 0, "Accept the principle."],
      ["“Would it help if you sent me a draft?”", ["That would be really helpful. I'll send it by Monday.", "Maybe.", "I don't need help."], 0, "Accept and commit to a deadline."],
      ["“The extension is for the illness, not for your hobbies.”", ["Point taken.", "My hobbies are important too.", "I'll do what I want."], 0, "Accept briefly."]
    ] },
    { type: "match", title: "Situation and strategy", instr: "Match each sentence with the strategy it uses.", options: [
      ["A", "acknowledging the inconvenience"], ["B", "presenting the request as exceptional"], ["C", "proposing a back-up plan"], ["D", "offering something in return"], ["E", "checking a condition"]
    ], items: [
      ["“I know you're very busy at the moment.”", "A", "It recognises the other person's situation."],
      ["“I've never missed a deadline before.”", "B", "It shows this is unusual."],
      ["“If two days isn't enough, I'll fill in the form as well.”", "C", "A plan B."],
      ["“I'm happy to cover your shift next week in exchange.”", "D", "Give and take."],
      ["“Would a doctor's note be acceptable?”", "E", "Asking what is required."]
    ] }
  ],

  roleplays: [
    { title: "Asking for more time",
      situation: "Student A needs more time for something important: a school project, a work report, the payment of a bill, returning a library book needed by others. Student B has the authority to say yes or no.",
      goal: "A explains honestly and negotiates; B is fair, has limits and sets conditions. You must end with a clear agreement that both of you can state.",
      roles: [
        { name: "The person asking", brief: ["Choose a real-sounding reason (illness in the family, a technical disaster, too many deadlines at once).", "Request politely, acknowledge the inconvenience, show it's exceptional.", "If the first answer isn't enough, explain why and propose a combination.", "Accept conditions and commit to specific actions and dates."], secret: "Part of the problem is your fault (you started late). Admit it if B asks the right question." },
        { name: "The person in authority", brief: ["Listen, show empathy, ask questions.", "Explain your rules and the principle (fairness to others).", "Offer something less than A asks, with conditions (evidence, a draft, a meeting).", "Make the conditions explicit: Just so we're clear…"] }
      ],
      twist: "B's manager sends a message: no extensions this week for anyone, except with official evidence. How does this change things?",
      language: ["Is this a good time?", "I was wondering if…", "I appreciate it's short notice.", "I wouldn't ask unless…", "I've fallen behind.", "To be honest, I was hoping for…", "Would it be possible to…?", "just in case", "The way it works is this:…", "Just so we're clear,…", "I'll make sure…", "Point taken."],
      variant: "At work: A asks the manager for a day off at very short notice, in the busiest week of the year." }
  ]
});
