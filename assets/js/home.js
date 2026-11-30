/* Language Dojo — homepage sections, generated from catalog.js */
(function () {
  "use strict";
  const { url, esc, mark, icon, catalog: C } = window.Dojo;
  const $ = s => document.querySelector(s);
  const B = window.DojoBelts;


  const langs = C.languages.filter(l => l.status === "available");
  const lang = langs[0] || { url: "english/index.html", id: "english", name: "English" };
  const res = C.resources.filter(r => r.status === "available" && langs.some(l => l.id === r.lang));

  // hero: the two ways in, and a few facts
  $("#heroCtas").innerHTML = `<a class="btn primary lg" href="${url(lang.url)}">Start training ${icon("arrow")}</a>
    <a class="btn soft lg" href="${url("worksheet/index.html")}">${icon("file")} Create a PDF worksheet</a>`;
  $("#demoCheck").innerHTML = icon("check");
  $("#demoSpk").innerHTML = icon("sound");
  $("#demoMic").innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

  // what you can train: one tile per area of the language page
  const areas = (C.areas || []).filter(a => res.some(r => r.area === a.id));
  $("#areasGrid").innerHTML = areas.map((a, i) => {
    const list = res.filter(r => r.area === a.id), max = i === 0 ? 12 : 5;
    return `<a class="card card-link area-tile reveal" href="${url(lang.url)}#area-${esc(a.id)}">
      <span class="at-ic">${icon(a.icon)}</span>
      <h3>${esc(a.name)}</h3>
      <p>${esc(a.intro || "")}</p>
      <ul>${list.slice(0, max).map(r => `<li>${esc(r.title)}</li>`).join("")}${list.length > max ? `<li class="more">+ ${list.length - max} more</li>` : ""}</ul>
      <span class="at-foot"><span class="at-n">${list.length} ${list.length === 1 ? "resource" : "resources"}</span><span class="link-arrow">Open ${icon("arrow")}</span></span>
    </a>`;
  }).join("");

  // the belt system
  const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];
  $("#beltPath").innerHTML = B.list.map((b, i) => `<li style="--bc:${b.color};--bs:${b.stroke || b.color}">
    <span class="bp-belt">${B.svg ? B.svg(b.level) : ""}</span><b>${esc(b.short)}</b><span class="bp-cefr">${CEFR[i]}</span></li>`).join("");

  // how it works
  const how = [["book", "Learn", "Short lessons explain each point with clear rules, examples and Italian translations."],
    ["target", "Practise", "Focused exercises of many kinds: choose, complete, transform, correct, listen and write."],
    ["check", "Check", "Every answer is corrected at once, with an explanation. Belt tests and mock exams show how far you have come."]];
  $("#how").innerHTML = how.map(([ic, t, d], i) => `<li class="reveal"><span class="how-n">${i + 1}</span><span class="how-ic">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`).join("");

  // for students and teachers
  const perks = [["free", "Free to use"], ["shield", "Ad-free"], ["save", "No account needed"], ["device", "Phone, tablet and computer"], ["sound", "Audio for listening and pronunciation"], ["file", "Printable PDF worksheets"]];
  $("#perks").innerHTML = perks.map(p => `<div class="perk reveal">${icon(p[0])}<h3>${p[1]}</h3></div>`).join("");
  $("#teach").innerHTML = `<div class="teach-txt"><span class="eyebrow">For teachers</span><h3>Your own worksheet in a minute</h3>
      <p>Choose exercises from any section, put them in order, add a title and download a printable PDF: a student version, or a teacher's version with the answer key.</p>
      <a class="btn primary" href="${url("worksheet/index.html")}">${icon("file")} Create a PDF worksheet</a></div>
    <div class="teach-art" aria-hidden="true"><div class="sheet"><i></i><i></i><i class="s"></i><i></i><i class="s"></i><i></i></div><div class="sheet back"></div></div>`;

  window.Dojo.reveal();
})();
