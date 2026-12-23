/* Language Dojo — homepage sections, generated from catalog.js */
(function () {
  "use strict";
  const { url, esc, icon, catalog: C } = window.Dojo;
  const $ = s => document.querySelector(s);
  const B = window.DojoBelts;


  const langs = C.languages.filter(l => l.status === "available");
  const lang = langs[0] || { url: "english/index.html", id: "english", name: "English" };
  const res = C.resources.filter(r => r.status === "available" && langs.some(l => l.id === r.lang));

  // hero: the two ways in
  $("#heroCtas").innerHTML = `<a class="btn primary lg" href="${url(lang.url)}">Start training</a>
    <a class="btn soft lg" href="${url("worksheet/index.html")}">Create a PDF worksheet</a>`;

  // hero: the floor. A room of four and a half mats, one mat for each training area of the catalog;
  // the words on a mat are what you train there.
  const areas = (C.areas || []).filter(a => res.some(r => r.area === a.id));
  const inArea = a => res.filter(r => r.area === a.id);
  const WORDS = { grammar: "If I were you…", lexis: "give up, look after", pronunciation: "ship /ɪ/, sheep /iː/", communication: "Hi there!", skills: "Read, write, listen" };
  $("#floor").innerHTML = areas.slice(0, 5).map(a => `<a class="mat" href="${url(lang.url)}#area-${esc(a.id)}" style="--ac:var(--a-${esc(a.id)});--ac-bg:var(--a-${esc(a.id)}-bg)">
    <b>${esc(a.name)}</b>${WORDS[a.id] ? `<span translate="no" lang="en">${esc(WORDS[a.id])}</span>` : ""}</a>`).join("");
  // what you can train: every topic, one line for each area
  $("#areasGrid").innerHTML = areas.map(a => `<section class="tp" style="--ac:${window.Dojo.areaColor(a.id)}">
    <h3><a href="${url(lang.url)}#area-${esc(a.id)}">${esc(a.name)}</a></h3>
    <ul>${inArea(a).flatMap(window.Dojo.entries).map(r => `<li><a href="${url(r.url)}">${esc(r.title)}</a></li>`).join("")}</ul></section>`).join("");

  // the belt system
  const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];
  $("#beltPath").innerHTML = B.list.map((b, i) => `<li style="--bc:${b.color}"><i aria-hidden="true"></i><b>${esc(b.short)}</b><span>${CEFR[i]}</span></li>`).join("");

  // how it works
  const how = [["Learn", "Short lessons explain each point with clear rules, examples and Italian translations."],
    ["Practise", "Focused exercises of many kinds: choose, complete, transform, correct, listen and write."],
    ["Check", "Every answer is corrected at once, with an explanation. Belt tests show how far you have come."]];
  $("#how").innerHTML = how.map(([t, d], i) => `<li><span class="how-n" aria-hidden="true">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("");

  // for students and teachers
  const perks = [["free", "Free to use"], ["shield", "Ad-free"], ["save", "No account needed"], ["device", "Phone, tablet and computer"], ["sound", "Audio for listening and pronunciation"], ["file", "Printable PDF worksheets"]];
  $("#perks").innerHTML = perks.map(p => `<li>${icon(p[0])}<span>${p[1]}</span></li>`).join("");
  $("#teacherTools").innerHTML = [["today/index.html", "Today's activities", "Choose the exercises of a lesson, share them with a QR code and receive the scores."],
    ["worksheet/index.html", "PDF Worksheet Builder", "Printable worksheets with the exercises you choose, with or without the answer key."]]
    .map(([h, t, d]) => `<a href="${url(h)}"><b>${t}</b><span>${d}</span></a>`).join("");
})();
