/* Conditionals and Wishes — the unreal past (December 2026). The section, first called Conditionals,
   also covers wishes and the other structures that use a past tense for an unreal present.
   Same lesson format as lessons.js. */
GL.config.intro = "Conditional sentences and wishes: real and imaginary situations and their results (if it rains, we'll stay at home · if I won the lottery, I'd travel · if I had studied, I would have passed), and the other structures that use a past tense for something unreal: I wish, if only, it's time, would rather, as if. The lessons go from the zero and first conditional to mixed and formal conditionals.";
GL.config.reviewTitle = "Mixed Conditionals and Wishes";
GL.config.levels[4] = GL.config.levels[4] + "; it's time, would rather, as if (the unreal past)";

L({ id: "unreal-past", group: "beyond", belt: 4, title: "It's time, would rather, as if: the unreal past", short: "It's time we left · I'd rather you didn't · as if he owned the place",
  intro: "After some expressions English uses a [past tense with a present or future meaning], to show that the situation is [not real] or not yet true: the same ‘unreal past’ as in the second conditional and after I wish. A past perfect after these expressions refers to the past.",
  pattern: { key: {"k": "expression", "x": "subject", "w": "unreal past"},
    rows: [
      ["it should happen now", "{k:It's time} {x:subject} {w:past simple}", "{k:It's time} {x:we} {w:left}."],
      ["my own preference", "{k:would rather} {w:base form}", "I{k:'d rather} {w:walk}."],
      ["someone else's action", "{k:would rather} {x:subject} {w:past simple}", "I{k:'d rather} {x:you} {w:stayed}."],
      ["regret about someone else", "{k:would rather} {x:subject} {w:past perfect}", "I{k:'d rather} {x:you} {w:hadn't come}."],
      ["not true", "{k:as if · as though} {x:subject} {w:past simple}", "He acts {k:as if} {x:he} {w:were} the boss."],
      ["imaginary", "{k:Suppose · What if} {x:subject} {w:past simple}?", "{k:What if} {x:we} {w:missed} the plane?"]] },
  form: [
    "[It's high time] + past simple is stronger: It's high time you [found] a job.",
    "[It's time] + [to] + base form = a simple statement: [It's time to go].",
    "[as if / as though] + present = it is probably true: You look [as if] you['re] tired. (you probably are)",
    "[as if] + past perfect = an unreal past: She looked at me [as if] she [had never seen] me before.",
    "With a present tense, what if is a real possibility: What if it [rains]?",
    "Compare: [I wish] + past (see Unless, in case, I wish, if only) and [if only] follow the same rule."
  ],
  uses: [
    ["It's time", "Often a criticism: it should already have happened.", [["[It's time] you [cleaned] your room.", "Sarebbe ora che tu pulissi la tua stanza."], ["[It's high time] the government [did] something.", "Era ora che il governo facesse qualcosa."]]],
    ["Would rather", "", [["[I'd rather] not talk about it.", "Preferirei non parlarne."], ["[I'd rather] you [didn't] tell anyone.", "Preferirei che tu non lo dicessi a nessuno."]]],
    ["As if, as though", "", [["She spends money [as if] she [were] a millionaire.", "Spende soldi come se fosse milionaria."], ["It looks [as if] it's going to rain.", "Sembra che stia per piovere."]]],
    ["Suppose, what if", "", [["[Suppose] you [won] the lottery. What would you buy?", "Supponi di vincere alla lotteria. Cosa compreresti?"], ["[What if] someone [saw] us?", "E se qualcuno ci vedesse?"]], 5]
  ],
  mistakes: [
    ["It's time we go home.", "It's time we went home.", "[It's time] + subject + [past simple]."],
    ["I'd rather you don't call me so late.", "I'd rather you didn't call me so late.", "would rather + other subject + [past simple]."],
    ["I'd rather to stay here.", "I'd rather stay here.", "would rather + base form, without to."],
    ["I'd rather that you come with us.", "I'd rather you came with us.", "Past simple after would rather + subject (that is usually left out)."],
    ["He behaves like he is the king.", "He behaves as if he were the king.", "Unreal comparison: [as if] + past (were). ‘Like’ is informal."],
    ["It's high time you start studying.", "It's high time you started studying.", "[It's high time] + past simple."]
  ],
  contrasts: [
    ["Would rather: same subject or different subject?", "", [["same subject", "I['d rather] [go] by train.", "Preferirei andare in treno.", "base form"], ["different subject", "I['d rather] you [went] by train.", "Preferirei che tu andassi in treno.", "past simple"]]],
    ["As if + present or past?", "", [["present", "He looks [as if] he's ill.", "Sembra malato.", "probably true"], ["past", "He talks [as if] he [were] ill.", "Parla come se fosse malato.", "not true"]]]
  ] });
