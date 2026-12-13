/* Real-Life English · B1 · At the doctor's */
RL.add({
  id: "b1-doctor", band: "B1", level: 3, theme: "Health", time: 60,
  title: "It's been hurting for a week",
  situation: "Matteo is studying in Edinburgh. He has had a pain in his knee since a football match last week, so he has made an appointment with a doctor at the local surgery.",
  skills: ["explain a health problem in detail", "describe how something happened and how it feels", "answer a doctor's questions precisely", "understand advice and ask about what happens next"],
  speakers: {
    Doctor: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "GP (family doctor)" },
    Matteo: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "student" }
  },
  lines: [
    ["Doctor", "Hello, Matteo, come in and have a seat. {What seems to be the problem?}"],
    ["Matteo", "Hi. It's my right knee. {It's been hurting for} about a week, and it isn't getting better."],
    ["Doctor", "I see. {How did it happen?}"],
    ["Matteo", "I was playing football last Saturday. I was running for the ball, and I turned suddenly. I felt something go in my knee, and I had to stop."],
    ["Doctor", "Did you hear a pop or a crack?"],
    ["Matteo", "No, {I don't think so}. But it swelled up that evening."],
    ["Doctor", "And {how would you describe} the pain? Is it sharp, or more of a dull ache?"],
    ["Matteo", "Most of the time it's a dull ache. But {it gets worse} when I go down the stairs. Then it's quite sharp."],
    ["Doctor", "{On a scale of one to ten}, how bad is it?"],
    ["Matteo", "Normally about three. On the stairs, maybe six or seven."],
    ["Doctor", "Have you taken anything for it?"],
    ["Matteo", "Just some ibuprofen for the first few days. And I put ice on it."],
    ["Doctor", "Good. Can I have a look? Can you lie down here and bend your knee for me? … Does this hurt?"],
    ["Matteo", "A little. Ow, {yes, that does}."],
    ["Doctor", "OK. {The good news is} I don't think it's anything serious. It's probably a sprain, so the ligaments are stretched, not torn."],
    ["Matteo", "{That's a relief.} So what should I do?"],
    ["Doctor", "Rest it for now. No football or running for at least two weeks. Keep using ice two or three times a day, and keep your leg up when you're sitting down."],
    ["Matteo", "Two weeks? We've got a match on Saturday…"],
    ["Doctor", "{I'm afraid you'll have to miss it.} If you play too soon, you could make it much worse."],
    ["Matteo", "OK, {fair enough}. {What happens if} it doesn't get better?"],
    ["Doctor", "If it's still painful in two weeks, or if it gives way when you walk, come back and I'll refer you to a physiotherapist."],
    ["Matteo", "Right. Thanks very much, doctor."],
    ["Doctor", "{You're welcome. Look after that knee.}"]
  ],

  listening: [
    { type: "mc", title: "First listening", items: [
      ["Why has Matteo come to the doctor?", ["He has a pain in his knee.", "He has a fever.", "He needs a certificate for football."], 0, "“It's my right knee. It's been hurting for about a week.”"],
      ["How did the injury happen?", ["He fell down the stairs.", "He turned suddenly while playing football.", "Another player kicked him."], 1, "“I was running for the ball, and I turned suddenly.”"],
      ["What does the doctor think it is?", ["A broken bone.", "A sprain.", "Nothing at all."], 1, "“It's probably a sprain.”"],
      ["What does the doctor tell him to do?", ["Rest, use ice and keep his leg up.", "Play gently on Saturday.", "Go to hospital."], 0, "“Rest it… Keep using ice… keep your leg up.”"],
      ["When should he come back?", ["Tomorrow.", "If it still hurts in two weeks, or it gives way.", "Only if he wants to play again."], 1, "“If it's still painful in two weeks, or if it gives way when you walk, come back.”"]
    ] },
    { type: "gaps", free: true, title: "The doctor's notes", instr: "Complete the doctor's notes with one word or a number.", items: [
      ["Right", ["knee"], ": pain for about one week", "“It's my right knee.”", 1],
      ["Cause: twisted it playing", ["football"], "", "“I was playing football last Saturday.”", 3],
      ["Swelling: yes, the same", ["evening"], "", "“It swelled up that evening.”", 5],
      ["Pain: about 3/10; on stairs 6–", ["7", "seven"], "/10", "“…maybe six or seven.”", 9],
      ["Medication taken:", ["ibuprofen"], "(first few days)", "“Just some ibuprofen for the first few days.”", 11],
      ["No sport for at least", ["2", "two"], "weeks", "“…for at least two weeks.”", 16]
    ] },
    { type: "tf", ns: true, title: "True, false or not said?", items: [
      ["Matteo heard a crack when it happened.", false, "“Did you hear a pop or a crack?” “No, I don't think so.”"],
      ["The pain is worse when he goes down the stairs.", true, "“It gets worse when I go down the stairs.”"],
      ["The doctor thinks the ligaments are torn.", false, "“…the ligaments are stretched, not torn.”"],
      ["Matteo is happy to miss Saturday's match.", false, "He protests (“We've got a match on Saturday…”), then accepts it reluctantly: “fair enough”."],
      ["Matteo has had problems with this knee before.", null, "Nobody asks or says."]
    ] },
    { type: "mc", kind: "listeningIntent", title: "Why do they say it?", items: [
      ["The doctor asks “On a scale of one to ten, how bad is it?” Why?", ["To measure the pain in a simple, comparable way.", "To give him a mark.", "Because she doesn't believe him."], 0, "A pain scale is a standard way for doctors to understand how serious pain is."],
      ["“The good news is…” What does it prepare?", ["Something positive after a worrying situation.", "A joke.", "The price of the visit."], 0, "It introduces reassuring news."],
      ["The doctor says “I'm afraid you'll have to miss it.” What tone is this?", ["Firm but kind.", "Angry.", "Uncertain."], 0, "I'm afraid softens a clear instruction."]
    ] }
  ],

  vocab: [
    ["surgery / GP", "ambulatorio / medico di base", "In the UK you see a GP (general practitioner) at a surgery.", "I've got an appointment at the surgery at ten."],
    ["swell up", "gonfiarsi", "The knee swelled up after the injury.", "My ankle swelled up after I twisted it."],
    ["sharp / dull pain", "dolore acuto / sordo", "Sharp: strong and sudden. Dull: constant and not very strong.", "I've got a sharp pain in my back when I bend."],
    ["ache", "dolore (continuo)", "A dull ache: a constant, not very strong pain.", "After the marathon, I ached all over."],
    ["bend", "piegare", "Bend your knee.", "Bend your knees when you lift something heavy."],
    ["sprain", "distorsione", "An injury to the ligaments, often of the ankle or knee.", "It's not broken, it's just a bad sprain."],
    ["ligament", "legamento", "The tissue that connects bones in a joint.", "He tore a ligament playing rugby."],
    ["give way", "cedere", "If the knee gives way, it suddenly can't hold your weight.", "My knee gave way and I fell."],
    ["physiotherapist", "fisioterapista", "Often shortened to physio.", "The physio gave me exercises to do at home."]
  ],

  expressions: [
    { fn: "Explaining the problem", note: "Present perfect continuous (It's been hurting for…) for something that started in the past and continues now.", items: [
      ["It's my right knee.", "where"],
      ["It's been hurting for about a week.", "how long"],
      ["It isn't getting better.", "how it's developing"],
      ["It swelled up that evening.", "what happened after"]
    ] },
    { fn: "Describing how it happened", note: "Past continuous for the background, past simple for the events.", items: [
      ["I was playing football last Saturday.", "background"],
      ["I turned suddenly and felt something go in my knee.", "the events"],
      ["I had to stop.", "the consequence"]
    ] },
    { fn: "Describing pain", note: "Doctors want to know the type, the intensity and what makes it worse.", items: [
      ["Most of the time it's a dull ache.", "type"],
      ["It gets worse when I go down the stairs.", "what makes it worse"],
      ["On the stairs, it's quite sharp.", "type"],
      ["On a scale of one to ten, about three.", "intensity"]
    ] },
    { fn: "Understanding advice and asking about next steps", note: "Ask what to do and what to do if things don't improve.", items: [
      ["So what should I do?", "asking for advice"],
      ["Rest it for now.", "instruction"],
      ["What happens if it doesn't get better?", "next steps"],
      ["I'll refer you to a physiotherapist.", "sending to a specialist"]
    ] }
  ],

  natural: [
    ["What seems to be the problem?", "fixed phrase", "the doctor's standard opening question", "Come in and have a seat. {What seems to be the problem?}", "Qual è il problema?", "“{What seems to be the problem}?” “I've had a cough for two weeks.”"],
    ["have a seat", "collocation", "sit down (polite)", "Come in and {have a seat}.", "si accomodi", "Please {have a seat}, the manager will be with you shortly."],
    ["felt something go", "spoken English", "felt a sudden movement or damage in a part of the body", "I {felt something go} in my knee.", "ho sentito qualcosa che cedeva", "I {felt something go} in my back when I lifted the box."],
    ["The good news is…", "fixed phrase", "introduces something positive", "{The good news is} I don't think it's anything serious.", "La buona notizia è che…", "{The good news is} the train is only ten minutes late."],
    ["keep your leg up", "collocation", "keep your leg raised (on a chair or cushion)", "{Keep your leg up} when you're sitting down.", "tenere la gamba sollevata", "Sit down and {keep your feet up}."],
    ["refer someone to", "collocation", "send a patient to a specialist", "I'll {refer you to} a physiotherapist.", "indirizzare a, mandare da", "My GP {referred me to} a skin specialist."],
    ["Look after yourself.", "spoken English", "take care of yourself (said when someone is ill or injured)", "{Look after that knee.}", "Abbi cura di te.", "Bye, and {look after yourself}!"]
  ],

  practice: [
    { type: "mc", title: "Describing a health problem", instr: "Choose the correct option.", items: [
      ["My back ___ for three days.", ["has been hurting", "is hurting", "hurts"], 0, "Present perfect continuous with for + period, for something that continues now."],
      ["I ___ tennis when I hurt my wrist.", ["was playing", "played", "have played"], 0, "Background action: past continuous."],
      ["It gets ___ when I walk.", ["worse", "worst", "more bad"], 0, "Bad → worse."],
      ["I've got a ___ in my stomach.", ["pain", "hurt", "ache pain"], 0, "A pain in + part of the body."],
      ["Can you ___ your arm for me?", ["bend", "fold", "turn round"], 0, "Bend an arm or a leg."]
    ] },
    { type: "rewrite", title: "At the doctor's", instr: "Rewrite each sentence using the words in brackets.", items: [
      ["My ankle started to hurt on Monday and it still hurts. (been / since)", ["My ankle has been hurting since Monday.", "My ankle's been hurting since Monday."], "Has been + -ing + since + point in time."],
      ["The pain is stronger in the evening. (gets worse)", ["The pain gets worse in the evening.", "It gets worse in the evening."], "Get worse = become more painful."],
      ["The doctor sent me to a specialist. (referred)", ["The doctor referred me to a specialist.", "My doctor referred me to a specialist."], "Refer someone to someone."],
      ["How strong is the pain from one to ten? (scale)", ["On a scale of one to ten, how bad is the pain?", "On a scale of one to ten, how bad is it?", "On a scale of one to ten, how strong is the pain?", "On a scale of 1 to 10, how bad is it?"], "On a scale of one to ten…"]
    ] },
    { type: "match", title: "Questions and answers", instr: "Match the doctor's questions with the patient's answers.", options: [
      ["A", "Since Thursday."], ["B", "Yes, I'm allergic to penicillin."], ["C", "I slipped on the ice."], ["D", "It's sharp, especially when I breathe in."], ["E", "Some paracetamol, but it didn't help."]
    ], items: [
      ["How long have you had it?", "A", "A point in time with since."],
      ["How did it happen?", "C", "The event."],
      ["How would you describe the pain?", "D", "The type of pain."],
      ["Have you taken anything for it?", "E", "Medicine taken."],
      ["Are you allergic to anything?", "B", "Allergies."]
    ] }
  ],

  roleplays: [
    { title: "The appointment",
      situation: "Student A has a health problem (choose: a sports injury, a pain that won't go away, a skin problem, sleeping badly for weeks). Student B is the doctor.",
      goal: "A explains the problem precisely; B asks enough questions to understand it, gives advice and explains what happens next.",
      roles: [
        { name: "The patient", brief: ["Prepare: what, since when, how it happened, what makes it better or worse, what you have taken.", "Describe the pain or problem precisely (sharp/dull, scale 1 to 10).", "React to the advice: you have an important event soon (a match, a trip, an exam). Negotiate!", "Ask what happens if it doesn't get better."] },
        { name: "The doctor", brief: ["Open: What seems to be the problem?", "Ask at least six questions: how long, how, type of pain, scale, medicine, allergies.", "Give a probable explanation and clear advice (rest, medicine, what to avoid, for how long).", "Explain when A should come back."], secret: "A has to miss the important event: you must say no firmly but kindly." }
      ],
      twist: "While B examines A, A remembers something important they forgot to say (an allergy, another symptom). It changes B's advice.",
      language: ["What seems to be the problem?", "It's been hurting for…", "I was…ing when…", "It gets worse when…", "On a scale of one to ten…", "Have you taken anything for it?", "The good news is…", "I'm afraid you'll have to…", "What happens if…?", "I'll refer you to…"],
      variant: "A calls the doctor's surgery to describe the problem to the receptionist and get an appointment on the same day." }
  ]
});
