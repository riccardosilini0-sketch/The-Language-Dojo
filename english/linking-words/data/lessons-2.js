/* Linking Words — more lessons (December 2026): whatever, whoever, however, no matter how, whether … or.
   Same lesson format as lessons.js. */
GL.config.levels[4] = GL.config.levels[4] + "; whatever, wherever, no matter how, whether … or not";

L({ id: "whatever", group: "meaning", belt: 4, title: "Whatever, however, no matter how", short: "Whatever happens · wherever you go · no matter how hard I try · whether or not",
  intro: "Words ending in [-ever] (whatever, whoever, whichever, wherever, whenever, however) and the expression [no matter + wh-word] mean ‘it makes no difference what / who / where…’. They introduce a clause of [concession]: the main clause is true in every case. [whether … or (not)] does the same with two alternatives.",
  pattern: { key: {"k": "-ever word / no matter", "x": "clause", "w": "main clause"},
    rows: [
      ["it doesn't matter what, who, where", "{k:Whatever · Whoever · Wherever} {x:clause}, {w:main clause}", "{k:Whatever} {x:you do}, {w:don't panic}."],
      ["it doesn't matter how", "{k:However} + adjective + {x:clause}, {w:main clause}", "{k:However tired} {x:I am}, {w:I go running}."],
      ["more emphatic", "{k:No matter + what · how …} {x:clause}, {w:main clause}", "{k:No matter how much} {x:it costs}, {w:I'll buy it}."],
      ["in both cases", "{w:main clause} {k:whether} {x:… or not}", "{w:We'll go} {k:whether} {x:it rains or not}."]] },
  form: [
    "After these words, use the [present] for the future: [Wherever] you [go], I'll follow you (not ~~will go~~).",
    "[whatever], [whoever] and [whichever] can also be the subject or object of a verb: Take [whichever] you want. [Whoever] said that was wrong.",
    "[may] is sometimes used in formal style: [However] difficult it [may] be, we must try."
  ],
  table: [["Word", "Meaning", "Example"],
    ["whatever", "it doesn't matter what", "Whatever you do, don't panic."],
    ["whoever", "it doesn't matter who", "Whoever wins, we'll celebrate."],
    ["wherever", "it doesn't matter where", "Sit wherever you like."],
    ["whenever", "every time / at any time", "Come whenever you want."],
    ["however + adjective", "it doesn't matter how", "However tired I am, I go running."],
    ["no matter + wh-", "it doesn't matter…", "No matter how much it costs, I'll buy it."],
    ["whether … or not", "in both cases", "We'll go whether it rains or not."]],
  uses: [
    ["Any thing, person or place", "", [["[Whatever] you do, don't tell Mum.", "Qualunque cosa tu faccia, non dirlo alla mamma."], ["You can sit [wherever] you like.", "Puoi sederti dove vuoi."]]],
    ["However and no matter how", "", [["[However much] I eat, I'm always hungry.", "Per quanto io mangi, ho sempre fame."], ["[No matter how] hard it is, don't give up.", "Per quanto sia difficile, non arrenderti."]]],
    ["Whether … or (not)", "", [["[Whether] you agree [or not], the decision is made.", "Che tu sia d'accordo o no, la decisione è presa."]]],
    ["Whenever = every time", "", [["[Whenever] I hear this song, I think of you.", "Ogni volta che sento questa canzone, penso a te."]]]
  ],
  mistakes: [
    ["Whatever will happen, I'll be there.", "Whatever happens, I'll be there.", "Present for the future after [whatever]."],
    ["However I try hard, I can't do it.", "However hard I try, I can't do it.", "[however] + adjective / adverb first: However hard I try."],
    ["No matter you say, I won't change my mind.", "No matter what you say, I won't change my mind.", "[no matter] + wh-word."],
    ["I'll come if it rains or not.", "I'll come whether it rains or not.", "Two alternatives: [whether … or not]."],
    ["Who ever told you that is wrong.", "Whoever told you that is wrong.", "[whoever]: one word."]
  ],
  contrasts: [
    ["However: two meanings", "", [["linker", "It was cold. [However], we went out.", "Faceva freddo. Tuttavia, siamo usciti.", "= but, at the start of a sentence"], ["concession", "[However cold] it was, we went out.", "Per quanto facesse freddo, siamo usciti.", "however + adjective"]]]
  ] });
