/* Skill Development — Cambridge Exams: the part of B1 Preliminary, B2 First or C1 Advanced that each earlier task practises.
   New exam tasks give exam and part in their own data (a2-*.js, b1-*.js, b2-*.js, c1-*.js). Parts: see EXAMS in app.js.
   r-c1-walkable (gapped sentences) is not placed: C1 Advanced Part 7 removes whole paragraphs. */
[
  ["r-b1-clubs", "b1", "r2"], ["r-b1-phone-box", "b1", "r3"], ["r-b1-wrong-train", "b1", "r4"],
  ["u-b1-screens", "b1", "r5"], ["u-b1-bike-city", "b1", "r5"], ["u-b1-first-job", "b1", "r6"], ["u-b1-cooking", "b1", "r6"],
  ["w-b1-email", "b1", "w1"], ["w-b1-article", "b1", "w2"], ["w-b1-story", "b1", "w2"],
  ["u-b2-microadventures", "b2", "u1"], ["u-b2-yawning", "b2", "u2"], ["u-b2-remote-work", "b2", "u3"], ["u-b2-transformations", "b2", "u4"],
  ["r-b2-fear", "b2", "u5"], ["r-b2-boredom", "b2", "u6"], ["r-b2-young-founders", "b2", "u7"],
  ["w-b2-essay", "b2", "w1"], ["w-b2-review", "b2", "w2"], ["w-b2-formal-email", "b2", "w2"],
  ["u-c1-habits", "c1", "u1"], ["u-c1-smell", "c1", "u2"], ["u-c1-failure", "c1", "u3"], ["u-c1-transformations", "c1", "u4"],
  ["r-c1-slow-reading", "c1", "u5"], ["r-c1-careers", "c1", "u8"],
  ["w-c1-essay", "c1", "w1"], ["w-c1-proposal", "c1", "w2"], ["w-c1-report", "c1", "w2"]
].forEach(([id, exam, part]) => { const t = Skills.tasks.find(x => x.id === id); if (t) Object.assign(t, { exam, part }); });
