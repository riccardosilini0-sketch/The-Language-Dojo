/* Skill Development — B2 First, practice for single parts, Advanced stage (Reading and Use of English Parts 1–4).
   Original texts and tasks written for Language Dojo. Formats in core.js; the last field of a kwt item: see b2-exam.js. */
(() => {
  const U = { skill: "use", level: 4, exam: "b2", stage: 3 };
  Skills.add(
    { ...U, id: "b2-u1-busy", part: "u1", type: "mcc", time: 10, title: "The problem with being busy", topic: "Work and lifestyle",
      text: ["Ask colleagues how they are, and the {1} are that they will answer with a single word: busy. It is said with a sigh but also, if we are honest, with a {2} of pride. In many workplaces, a full diary has come to be {3} as proof that a person matters. It was not always so. A century ago, it was leisure that people liked to show {4}, since only the rich could afford to do nothing.",
        "Researchers who study working habits have {5} serious doubt on the idea that long hours lead to better results. Beyond a certain point, they argue, tired people make mistakes which somebody else then has to put {6}. So why do we find it so hard to {7} down? One psychologist suggests a simple test. The next time you are tempted to tell somebody how busy you are, ask yourself whether you are complaining or {8}."],
      gaps: [
        [["facts", "chances", "reasons", "cases"], 1, "The chances are that… = it is likely that…"],
        [["hint", "slice", "pinch", "piece"], 0, "A hint of pride = a small amount that you can just notice. ‘Pinch’ is for salt or spices."],
        [["assumed", "believed", "regarded", "supposed"], 2, "Regard something as… Only ‘regarded’ is followed by ‘as’."],
        [["up", "out", "over", "off"], 3, "Show off = try to impress people with something you have. ‘Show up’ means arrive."],
        [["cast", "made", "laid", "held"], 0, "Cast doubt on something = make people less sure about it."],
        [["fair", "right", "true", "well"], 1, "Put a mistake right = correct it."],
        [["sink", "drop", "slow", "fall"], 2, "Slow down = be less active, do things less quickly."],
        [["praising", "admiring", "flattering", "boasting"], 3, "Boast = talk with too much pride about yourself. The other verbs need an object: you praise, admire or flatter somebody."]
      ] },

    { ...U, id: "b2-u2-weekend", part: "u2", type: "open", time: 10, title: "The invention of the weekend", topic: "History and work",
      text: ["For most of human history, the idea of two days off work in a {1} would have seemed absurd. {2} it not been for the factories of nineteenth-century Britain, we might still be without a weekend.",
        "At that time, Sunday was the only free day of the week, {3} many workers extended by simply failing to turn up on Monday. The habit was {4} widespread that it even had a name: Saint Monday. Factory owners, for {5} an empty workshop meant lost money, eventually offered a compromise. Their employees could stop work early on Saturday {6} return for arriving on time on Monday. Football clubs and theatres were quick to take advantage {7} the change.",
        "The full two-day weekend did not become common until well into the twentieth century. Some people are now beginning to ask {8} the time has come to add a third."],
      gaps: [
        [["row"], "In a row = one after the other."],
        [["had"], "Had it not been for… = if it had not been for… (inversion in a third conditional)."],
        [["which"], "A relative pronoun after a comma, object of ‘extended’: they extended Sunday. ‘That’ is not possible after a comma."],
        [["so"], "So + adjective + that… introduces a result."],
        [["whom"], "After a preposition, the relative pronoun for people is ‘whom’: for the owners, an empty workshop meant lost money."],
        [["in"], "In return for = in exchange for."],
        [["of"], "Take advantage of something."],
        [["whether", "if"], "An indirect question: ask whether / if…"]
      ] },

    { ...U, id: "b2-u3-old-books", part: "u3", type: "wf", time: 10, title: "The smell of old books", topic: "Science and culture",
      text: ["Walk into a second-hand bookshop and you will notice a smell that is quite {1}: sweet, dusty and a little like vanilla. The {2} for it is purely chemical. As paper ages, the substances in it break down, and some of these have a pleasant scent.",
        "For years this was seen as little more than a curiosity, but {3} now believe that it could be of real {4}. By analysing the air around a book, they can judge how quickly it is ageing without touching it, which is a great advantage when the book is rare or {5}. Museums have also begun to take smells more {6}. One team has even managed to {7} the scent of a historic library so that future generations can enjoy it. Critics find such projects rather {8}, but anyone who has ever opened an old novel and breathed in will understand."],
      gaps: [
        ["MISTAKE", ["unmistakable", "unmistakeable"], "Two changes, a prefix and a suffix: unmistakable = impossible to confuse with anything else."],
        ["EXPLAIN", ["explanation"], "A noun after ‘the’, with a change of spelling: explain → explanation."],
        ["SCIENCE", ["scientists"], "A plural noun for people (the verb is ‘believe’): science → scientists."],
        ["SIGNIFY", ["significance"], "A noun after ‘of real’: of real significance = really important."],
        ["REPLACE", ["irreplaceable"], "A negative prefix and a suffix: irreplaceable = that cannot be replaced."],
        ["SERIOUS", ["seriously"], "An adverb: take something seriously."],
        ["CREATE", ["recreate", "re-create"], "A verb with the prefix re-: create again."],
        ["PRACTICE", ["impractical", "unpractical"], "‘But’ in the second part shows that the critics are negative: impractical = not sensible or useful."]
      ] },

    { ...U, id: "b2-u4-emphasis", part: "u4", type: "kwt", time: 12, words: "2–5", title: "Emphasis, inversion and the passive", topic: "Complex structures",
      items: [
        ["I had never heard such a strange story before.", "HAD", "Never before", "such a strange story.", ["had I heard"], "After ‘never’ at the beginning of the sentence, the auxiliary comes before the subject.", [["had I"], ["I heard"]]],
        ["As soon as we sat down, the lights went out.", "SOONER", "No", "down than the lights went out.", ["sooner had we sat"], "No sooner had + subject + past participle … than…", [["sooner had"], ["we sat"]]],
        ["Perhaps somebody took your umbrella by mistake.", "MAY", "Your umbrella", "by mistake.", ["may have been taken"], "A past possibility in the passive: may have been + past participle.", [["may have"], ["been taken"]]],
        ["Because of the price of the flat, they couldn’t buy it.", "SO", "The flat", "they couldn’t buy it.", ["was so expensive that", "was so expensive", "cost so much that", "cost so much"], "So + adjective + that + result.", [["was so", "cost so"], ["expensive that", "much that"]]],
        ["Please don’t tell anyone about this.", "PREFER", "I would", "tell anyone about this.", ["prefer you not to"], "Would prefer somebody (not) to do something.", [["prefer you"], ["not to"]]],
        ["Everybody thinks that he left the country years ago.", "THOUGHT", "He", "the country years ago.", ["is thought to have left"], "Passive reporting with a perfect infinitive, because he left before now.", [["is thought"], ["to have left"]]]
      ] },

    { ...U, id: "b2-u4-expressions", part: "u4", type: "kwt", time: 12, words: "2–5", title: "Phrasal verbs and fixed expressions", topic: "Vocabulary in structures",
      items: [
        ["We haven’t got any milk left.", "RUN", "We", "milk.", ["have run out of"], "Run out of something = have none left.", [["have run"], ["out of"]]],
        ["My parents were against my idea of leaving college.", "APPROVE", "My parents", "my idea of leaving college.", ["did not approve of", "do not approve of"], "Approve of something = think it is a good idea.", [["did not", "do not"], ["approve of"]]],
        ["I’m sure it wasn’t Lucy you saw, because she’s in Spain.", "HAVE", "It", "Lucy you saw, because she’s in Spain.", ["cannot have been", "could not have been"], "Can’t / couldn’t have + past participle = I’m sure it wasn’t true.", [["cannot have", "could not have"], ["have been"]]],
        ["The manager is responsible for training new staff.", "CHARGE", "The manager", "training new staff.", ["is in charge of"], "Be in charge of something = be responsible for it.", [["is in"], ["charge of"]]],
        ["It’s not worth complaining about the noise.", "POINT", "There", "about the noise.", ["is no point in complaining", "is no point complaining", "is not any point complaining"], "There is no point (in) + -ing.", [["is no point", "is not any point"], ["complaining", "in complaining"]]],
        ["Call me the moment you hear any news.", "SOON", "Let me", "you hear any news.", ["know as soon as"], "Let somebody know = tell them; as soon as = the moment that.", [["know"], ["as soon as"]]]
      ] }
  );
})();
