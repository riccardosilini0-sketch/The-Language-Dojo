/* Real-Life English · B1 · Disagreeing about a film */
RL.add({
  id: "b1-the-film", band: "B1", level: 3, theme: "Culture and free time", time: 60,
  title: "What did you think of it?",
  situation: "Nadia and Leo have just come out of the cinema after watching a science-fiction film everybody's talking about. Nadia loved it. Leo didn't.",
  skills: ["give your opinion and justify it", "agree and disagree in a friendly way", "describe a film: plot, characters, effects, ending", "admit a good point and still keep your opinion"],
  speakers: {
    Nadia: { voice: "en-GB-Sonia:DragonHDLatestNeural", role: "loved the film" },
    Leo: { voice: "en-GB-Ollie:DragonHDLatestNeural", role: "didn't" }
  },
  lines: [
    ["Nadia", "Wow. {What did you think of it?}"],
    ["Leo", "Honestly? {It wasn't really my thing.}"],
    ["Nadia", "Really? {I thought it was brilliant!} The special effects were incredible. That scene in the storm on the other planet…"],
    ["Leo", "OK, {I'll give you that}, it looked amazing. But it was way too long. Nearly three hours! I kept checking my phone."],
    ["Nadia", "{I know what you mean}, the middle part was a bit slow. But {for me}, the slow parts made the ending more powerful."],
    ["Leo", "{That's the thing}, though. I didn't understand the ending at all. Was she dead or not?"],
    ["Nadia", "That's the point! It's meant to be open. You decide what happened."],
    ["Leo", "{I'm not convinced.} I think the director just didn't know how to finish it."],
    ["Nadia", "{Come on!} That's a bit unfair. And what about the acting? Maya Brooks was fantastic as the captain."],
    ["Leo", "Yeah, {I agree with you there}. She was the best thing in it. But the other characters were really flat. I didn't care about any of them."],
    ["Nadia", "{I don't agree.} The robot was hilarious, and the scene with her daughter at the end nearly made me cry."],
    ["Leo", "{Each to their own}, I suppose. I just prefer films with a clear story. You know, a beginning, a middle and an end."],
    ["Nadia", "{So would you recommend it or not?}"],
    ["Leo", "Hmm. {I'd say} it's worth seeing on a big screen, for the effects. But {I wouldn't watch it again}."],
    ["Nadia", "{Fair enough.} I'm definitely going to see it again. Maybe I'll understand even more the second time."],
    ["Leo", "{Good luck with that!} Next time, I'm choosing the film, OK?"],
    ["Nadia", "Deal. As long as it's not another superhero film."],
    ["Leo", "{No promises!}"]
  ],

  listening: [
    { type: "match", title: "Who thinks what?", instr: "Match each opinion with the person who has it. Sometimes they agree.", options: [["N", "Nadia only"], ["L", "Leo only"], ["B", "both of them"]], items: [
      ["The special effects were great.", "B", "Nadia: “incredible”; Leo: “it looked amazing”."],
      ["The film was too long.", "L", "“It was way too long.” Nadia only admits the middle was a bit slow."],
      ["The open ending was a good idea.", "N", "“That's the point! It's meant to be open.”"],
      ["Maya Brooks was excellent.", "B", "Leo: “I agree with you there. She was the best thing in it.”"],
      ["The other characters weren't interesting.", "L", "“The other characters were really flat.”"],
      ["She wants to see it again.", "N", "“I'm definitely going to see it again.”"]
    ] },
    { type: "mc", title: "Listen for details", items: [
      ["How long was the film?", ["About two hours.", "Nearly three hours.", "Over three hours."], 1, "“Nearly three hours!”"],
      ["What did Leo do during the film?", ["He fell asleep.", "He kept checking his phone.", "He left early."], 1, "“I kept checking my phone.”"],
      ["What didn't Leo understand?", ["The beginning.", "The ending.", "The robot."], 1, "“I didn't understand the ending at all.”"],
      ["What does Leo recommend?", ["Don't see it at all.", "See it on a big screen for the effects.", "Wait for it on TV."], 1, "“It's worth seeing on a big screen, for the effects.”"],
      ["What kind of film does Nadia not want next time?", ["A superhero film.", "A comedy.", "Another science-fiction film."], 0, "“As long as it's not another superhero film.”"]
    ] },
    { type: "mc", kind: "listeningIntent", title: "How do they disagree?", instr: "Choose what the speaker is doing.", items: [
      ["Leo: “It wasn't really my thing.”", ["He's saying he didn't like it, gently.", "He's saying the film was bad for everyone.", "He's asking a question."], 0, "Not my thing = I don't personally like it; it's a soft way to give a negative opinion."],
      ["Leo: “OK, I'll give you that, it looked amazing.”", ["He's admitting Nadia is right on this point.", "He's giving her a present.", "He's changing his opinion completely."], 0, "I'll give you that = I accept that point."],
      ["Nadia: “Come on! That's a bit unfair.”", ["She's inviting him to come.", "She's protesting in a friendly way.", "She's very angry."], 1, "Come on! here = don't be ridiculous (friendly)."],
      ["Leo: “Each to their own, I suppose.”", ["Everyone has their own taste: they can disagree.", "Everyone should pay for their own ticket.", "He agrees with Nadia now."], 0, "Each to their own = people like different things, and that's fine."]
    ] },
    { type: "gaps", title: "Listen and complete", instr: "Write one or two words in each gap.", items: [
      ["But it was way too", ["long"], ". Nearly three hours!", "Way too = much too (informal).", 3],
      ["It's meant to be", ["open"], ". You decide what happened.", "An open ending: the story doesn't give a final answer.", 6],
      ["Yeah, I agree with you", ["there"], ".", "I agree with you there = on this point, yes.", 9],
      ["I'd say it's worth", ["seeing"], "on a big screen.", "It's worth + -ing.", 13]
    ] }
  ],

  vocab: [
    ["special effects", "effetti speciali", "The images created with computers or technical tricks.", "The special effects in the old Star Wars films still look good."],
    ["scene", "scena", "A part of a film in one place and time.", "The final scene was filmed in Iceland."],
    ["ending", "finale", "How the story finishes. An open ending doesn't explain everything.", "I hate films with a sad ending."],
    ["director", "regista", "The person who directs the film. A director in a company is a different job.", "Who's the director of this film?"],
    ["acting", "recitazione", "How the actors play their roles.", "The acting was excellent, but the story was boring."],
    ["character", "personaggio", "A person in a story. Flat characters are not interesting or realistic.", "The main character is a young detective."],
    ["hilarious", "esilarante", "Extremely funny.", "The robot was hilarious."],
    ["recommend", "consigliare", "Say that something is good and others should try it.", "Can you recommend a good series?"]
  ],

  expressions: [
    { fn: "Asking for and giving opinions", note: "Use I thought (past) when you talk about a film you have just seen.", items: [
      ["What did you think of it?", "not “How did you think…”"],
      ["I thought it was brilliant!", "positive"],
      ["It wasn't really my thing.", "gentle negative"],
      ["For me, the slow parts made the ending more powerful.", "personal view"],
      ["I'd say it's worth seeing on a big screen.", "softened opinion"]
    ] },
    { fn: "Agreeing and partly agreeing", note: "You can agree on one point and still disagree overall.", items: [
      ["I agree with you there.", "on this point"],
      ["I know what you mean.", "I understand your point"],
      ["OK, I'll give you that.", "I accept this point"],
      ["Fair enough.", "I accept your decision or opinion"]
    ] },
    { fn: "Disagreeing in a friendly way", note: "Between friends, disagreement can be direct, but keep it light.", items: [
      ["Really?", "surprise"],
      ["I'm not convinced.", "doubt"],
      ["I don't agree.", "clear"],
      ["Come on! That's a bit unfair.", "friendly protest"],
      ["Each to their own, I suppose.", "agreeing to disagree"]
    ] },
    { fn: "Recommending", note: "It's worth + -ing is very common in reviews and recommendations.", items: [
      ["Would you recommend it?", "asking"],
      ["It's worth seeing on a big screen.", "recommending"],
      ["I wouldn't watch it again.", "a limit"],
      ["Don't miss it!", "strong recommendation"]
    ] }
  ],

  natural: [
    ["not my thing", "spoken English", "I don't personally like it (it's not my kind of thing)", "Honestly? {It wasn't really my thing.}", "non fa per me", "Jazz {isn't really my thing}."],
    ["way too", "spoken English", "much too (informal)", "It was {way too} long.", "decisamente troppo", "This coffee's {way too} sweet."],
    ["I'll give you that.", "spoken English", "I accept that point (even though I still disagree in general)", "OK, {I'll give you that}, it looked amazing.", "Questo te lo concedo.", "He's annoying, but he's clever, {I'll give you that}."],
    ["That's the point!", "spoken English", "that's exactly the purpose / what matters", "{That's the point!} It's meant to be open.", "È proprio questo il punto!", "“It's difficult.” “{That's the point}, it's a challenge!”"],
    ["Each to their own.", "fixed phrase", "people have different tastes, and that's OK", "{Each to their own}, I suppose.", "De gustibus. / Ognuno ha i suoi gusti.", "“You like pineapple on pizza?” “{Each to their own}!”"],
    ["it's worth + -ing", "fixed phrase", "it's a good idea to do it; it's good enough to do", "It's {worth seeing} on a big screen.", "vale la pena di", "The museum is {worth visiting}."],
    ["No promises!", "spoken English", "I can't promise that (often joking)", "“Not another superhero film.” “{No promises!}”", "Non prometto niente!", "“Will you be on time?” “{No promises}!”"]
  ],

  practice: [
    { type: "mc", kind: "naturalEnglish", title: "Opinions about films", instr: "Choose the natural option.", items: [
      ["___ did you think of the film?", ["What", "How", "Which"], 0, "What did you think of…? (in Italian: Che ne pensi? / Come ti è sembrato?)"],
      ["The film was ___ long for me: nearly three hours!", ["way too", "very much", "a lot of"], 0, "Way too + adjective = much too (informal). Very much and a lot of can't go before an adjective."],
      ["The museum is worth ___.", ["visiting", "to visit", "visit"], 0, "Worth + -ing."],
      ["I'm not ___. I think the book was better.", ["convinced", "convincing", "agree"], 0, "I'm not convinced = I doubt it."],
      ["The ___ was terrible: nobody believed the characters.", ["acting", "playing", "recitation"], 0, "Acting = recitazione."]
    ] },
    { type: "match", kind: "bestResponse", title: "Reply to your friend", instr: "Match each comment with the best reply.", options: [
      ["A", "I know what you mean, but the music was great."], ["B", "Really? I thought it was hilarious."], ["C", "Fair enough. Let's choose something else next time."], ["D", "Yeah, I agree with you there."], ["E", "Each to their own!"]
    ], items: [
      ["“The comedy wasn't funny at all.”", "B", "Disagreeing with surprise."],
      ["“The main actor was fantastic.” (You think so too.)", "D", "Agreeing."],
      ["“The story was a bit predictable.”", "A", "Accept part, then add a positive."],
      ["“Horror films aren't my thing.”", "C", "Accepting their taste and moving on."],
      ["“I love films with no dialogue at all.”", "E", "Different tastes: fine."]
    ] },
    { type: "rewrite", title: "Soften your opinion", instr: "Rewrite each opinion so it sounds less direct, using the words in brackets.", items: [
      ["The film was bad. (my thing)", ["It wasn't really my thing.", "It wasn't my thing.", "The film wasn't really my thing."], "Not my thing: a personal, gentle negative."],
      ["You're wrong about the ending. (not convinced)", ["I'm not convinced about the ending.", "I'm not convinced.", "I'm not convinced by the ending."], "I'm not convinced: doubt, not attack."],
      ["You should see it in the cinema. (worth)", ["It's worth seeing in the cinema.", "It's worth seeing at the cinema.", "It's worth seeing it in the cinema."], "It's worth + -ing."],
      ["OK, you're right, the music was good. (give)", ["OK, I'll give you that, the music was good.", "I'll give you that, the music was good.", "OK, I'll give you that."], "I'll give you that."]
    ] }
  ],

  roleplays: [
    { title: "After the show",
      situation: "Two friends have just seen the same film, series, concert or match. One loved it, the other didn't. Choose something real that you both know, or invent it.",
      goal: "Discuss at least four aspects (story, characters, acting, music, effects, ending, length…). Each of you must admit at least one good point of the other person, and you must decide whether to recommend it.",
      roles: [
        { name: "The fan", brief: ["You loved it. Explain why with concrete examples (a scene, a character, a moment).", "Defend it when your friend criticises it, but accept one fair criticism.", "Try to convince your friend to give it a second chance."] },
        { name: "The critic", brief: ["You didn't like it. Explain why with concrete examples.", "Disagree politely: it wasn't my thing, I'm not convinced, way too…", "Admit at least one good point (I'll give you that…).", "Say if you'd recommend it to anyone, and to whom."] }
      ],
      twist: "A third friend arrives who hasn't seen it yet and asks: should I go? You have one minute to agree on an answer.",
      language: ["What did you think of it?", "I thought it was…", "It wasn't really my thing.", "I know what you mean, but…", "I agree with you there.", "I'm not convinced.", "I'll give you that.", "Come on!", "Each to their own.", "It's worth + -ing."],
      variant: "A book you read at school: one of you loved it, the other found it boring. Would you recommend it to next year's class?" }
  ]
});
