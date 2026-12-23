/* Skill Development — B2 First: complete preparation (pages #b2…, drawn by ../b2.js).
   Load it after the B2 tasks and before the other b2-*.js files of the course.
     stages   1 Foundation · 2 Intermediate · 3 Advanced, for the tasks written before the stages existed
              (new tasks carry stage: 1–3 in their own data)
     mocks    n, topics (one line), parts {u1…u7, l1…l4: task id}, w1 (essay), w2 [three tasks], s (Speaking set),
              shared: true when its tasks are also in the practice pages.
              A task with mock: <n> in its data belongs only to that examination and is left out of the practice lists.
     halves   Part 4 marking: every answer is worth 2 marks, one for each half. New kwt items carry their halves as last field:
              [[first halves], [second halves]]; those of the earlier tasks are here.
   Checks: node tools/b2-check.js (formats, answer keys, word limits, word counts, quotes). */
(() => {
  const b2 = window.Skills.b2 = { stages: {}, mocks: [], speaking: [], guides: { parts: {}, writing: [], speaking: [] } };
  const S = (n, ids) => ids.forEach(id => { b2.stages[id] = n; });
  S(1, ["b2-u1-board-games", "b2-u2-street-food", "b2-u3-volunteering", "b2-u4-set-1", "u-b2-transformations", "b2-u5-offline", "b2-u6-kilimanjaro",
    "b2-u7-young-chefs", "b2-u7-adult-learners", "b2-w1-free-time", "b2-l1-school", "b2-l1-places", "b2-l2-robots", "b2-l3-cooking", "b2-l4-app"]);
  S(2, ["b2-u1-citizen-science", "u-b2-microadventures", "b2-u2-sleep", "u-b2-yawning", "b2-u3-bees", "u-b2-remote-work", "b2-u4-set-2", "b2-u5-miniature", "r-b2-fear",
    "b2-u6-museum-night", "r-b2-young-founders", "b2-w1-tourism", "w-b2-essay", "w-b2-review", "w-b2-formal-email", "b2-w2-report-town",
    "b2-l1-people", "b2-l2-island", "b2-l2-radio", "b2-l3-jobs", "b2-l3-moving", "b2-l4-bees", "b2-l4-swim"]);
  S(3, ["r-b2-boredom"]);

  b2.mocks.push(
    { n: 1, shared: true, topics: "Citizen science, sleep, a miniature maker, a museum at night, young chefs, beekeeping",
      parts: { u1: "b2-u1-citizen-science", u2: "b2-u2-sleep", u3: "b2-u3-volunteering", u4: "b2-u4-set-1", u5: "b2-u5-miniature", u6: "b2-u6-museum-night", u7: "b2-u7-young-chefs",
        l1: "b2-l1-school", l2: "b2-l2-robots", l3: "b2-l3-cooking", l4: "b2-l4-bees" },
      w1: "b2-w1-free-time", w2: ["b2-w2-report-town", "b2-w2-email-visit", "b2-w2-review-app"], s: "one" },
    { n: 2, shared: true, topics: "Board games, street food, urban bees, life offline, Kilimanjaro, learning languages, an app for books",
      parts: { u1: "b2-u1-board-games", u2: "b2-u2-street-food", u3: "b2-u3-bees", u4: "b2-u4-set-2", u5: "b2-u5-offline", u6: "b2-u6-kilimanjaro", u7: "b2-u7-adult-learners",
        l1: "b2-l1-places", l2: "b2-l2-island", l3: "b2-l3-jobs", l4: "b2-l4-app" },
      w1: "b2-w1-tourism", w2: ["w-b2-formal-email", "b2-w2-article-mistake", "b2-w2-review-book"], s: "two" },
    { n: 3, shared: true, topics: "Microadventures, yawning, remote work, fear, boredom, young founders, open-water swimming",
      parts: { u1: "u-b2-microadventures", u2: "u-b2-yawning", u3: "u-b2-remote-work", u4: "u-b2-transformations", u5: "r-b2-fear", u6: "r-b2-boredom", u7: "r-b2-young-founders",
        l1: "b2-l1-people", l2: "b2-l2-radio", l3: "b2-l3-moving", l4: "b2-l4-swim" },
      w1: "w-b2-essay", w2: ["w-b2-review", "b2-w2-article-object", "b2-w2-report-canteen"], s: "three" },
    { n: 4, topics: "Night trains, songs, repair cafés, an old cinema, film sounds, sharing a home, subtitles, playgrounds",
      parts: { u1: "b2-m4-u1", u2: "b2-m4-u2", u3: "b2-m4-u3", u4: "b2-m4-u4", u5: "b2-m4-u5", u6: "b2-m4-u6", u7: "b2-m4-u7", l1: "b2-m4-l1", l2: "b2-m4-l2", l3: "b2-m4-l3", l4: "b2-m4-l4" },
      w1: "b2-m4-w1", w2: ["b2-m4-w2-article", "b2-m4-w2-letter", "b2-m4-w2-review"], s: "four" }
  );

  const halves = {
    "b2-u4-set-1": [[["I have"], ["have ever"]], [["reminded me"], ["to bring", "to take"]], [["did not need"], ["to buy"]], [["such a"], ["crowded train"]], [["would rather"], ["stay"]], [["is said"], ["to be"]]],
    "b2-u4-set-2": [[["spite of"], ["being", "feeling"]], [["should have"], ["brought", "taken"]], [["got my bike"], ["stolen"]], [["can't have"], ["sent"]], [["has been"], ["working", "employed"]], [["if Anna"], ["had not helped"]]],
    "u-b2-transformations": [[["since"], ["I last went"]], [["may have"], ["missed"]], [["will be"], ["announced"]], [["wish I"], ["had studied"]], [["even though"], ["it was"]], [["you mind"], ["lending"]]]
  };
  Object.entries(halves).forEach(([id, hs]) => { const t = Skills.tasks.find(x => x.id === id); hs.forEach((h, i) => { t.items[i][6] = h; }); });

  /* Listening: voices, the examiner's words and the introductions shared by the new recordings (formats in core.js).
     twice: true on a Part 1 task → each extract is recorded twice in a row, as in the exam. */
  const N = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"], hd = x => `en-${x}:DragonHDLatestNeural`;
  b2.lis = {
    V: { narr: hd("GB-Ryan"), ada: hd("GB-Ada"), sonia: hd("GB-Sonia"), ollie: hd("GB-Ollie"), ava: hd("US-Ava"), emma: hd("US-Emma"), jenny: hd("US-Jenny"), aria: hd("US-Aria"), andrew: hd("US-Andrew"), brian: hd("US-Brian"), davis: hd("US-Davis"), steffan: hd("US-Steffan"), adam: hd("US-Adam") },
    P1: "Part One. You will hear people talking in eight different situations. For each question, choose the best answer, A, B or C. [pause 4]",
    P2: s => `Part Two. You will hear ${s}. For each question, complete the sentence with a word or short phrase. You now have forty-five seconds to look at Part Two. [pause 45]`,
    P3: (s, ask) => `Part Three. You will hear five short extracts in which ${s}. Choose from the list, A to H, ${ask}. Use the letters only once. There are three extra letters which you do not need to use. You now have thirty seconds to look at Part Three. [pause 30]`,
    P4: s => `Part Four. You will hear ${s}. For each question, choose the best answer, A, B or C. You now have one minute to look at Part Four. [pause 60]`,
    heads: list => Object.fromEntries(list.map((c, i) => [i, `${N[i]} · ${c}`])),
    intro: (i, c) => ["Narrator", `${N[i]}. ${c} [pause 5]`],
    speaker: i => ["Narrator", `Speaker ${N[i]}. [pause 1]`]
  };
})();
