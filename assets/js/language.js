/* Language Dojo — language space.
   Reads <body data-lang="english"> and shows that language's resources from catalog.js
   as a compact index: one row per resource, grouped by training area, with a search box
   and a level filter. To open a new language: copy english/index.html into a new
   folder, change data-lang, and add the language and its resources to catalog.js. */
(function () {
  "use strict";
  const { url, esc, icon, catalog: C } = window.Dojo;
  const id = document.body.dataset.lang;
  const lang = C.languages.find(l => l.id === id) || { name: id };
  const res = C.resources.filter(r => r.lang === id && r.status === "available");
  document.title = `${lang.name} · Language Dojo`;
  document.getElementById("langName").textContent = lang.name;
  document.getElementById("crumbName").textContent = lang.name;


  /* ---- levels: "A1–B1" → [1, 3]; "All levels" and anything else → every level ---- */
  const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const range = r => { const m = String(r.level || "").match(/([ABC][12])\s*[–-]\s*([ABC][12])/) || String(r.level || "").match(/^([ABC][12])$/);
    if (!m) return [1, 6]; const a = CEFR.indexOf(m[1]) + 1, b = CEFR.indexOf(m[2] || m[1]) + 1; return [a, b]; };
  const levels = CEFR.filter((c, i) => res.some(r => { const [a, b] = range(r); return a <= i + 1 && i + 1 <= b; }));

  const areas = (C.areas || []).filter(a => res.some(r => r.area === a.id));
  const loose = res.filter(r => !areas.some(a => a.id === r.area));
  const areaIcon = a => a.icon || "grammar";
  // searchable in English and in the interface language (Italian titles: "periodo ipotetico")
  const tr = window.Dojo.t || (x => x);
  const words = (r, a) => { const t = [r.title, r.topic, ...(r.items || []), a ? a.name : ""]; return t.concat(t.map(x => tr(x || ""))).join(" ").toLowerCase(); };
  const row = (r, a) => `
    <a class="res-row" href="${url(r.url)}" data-text="${esc(words(r, a))}" data-lv="${range(r).join("-")}">
      <span class="rr-ic" style="background:${r.accent || "var(--ai)"}" aria-hidden="true">${icon(a ? areaIcon(a) : "grammar")}</span>
      <span class="rr-t"><b>${esc(r.title)}</b><span>${esc((r.items || []).join(" · "))}</span></span>
      ${r.level ? `<span class="rr-lv">${esc(r.level)}</span>` : ""}
      <span class="rr-go" aria-hidden="true">${icon("arrow")}</span>
    </a>`;

  const box = document.getElementById("areas");
  box.innerHTML = `
    <div class="lang-tools">
      <label class="lang-search">${icon("search")}<input id="lq" type="search" placeholder="Find a topic…" autocomplete="off" aria-label="Find a topic"></label>
      ${levels.length > 1 ? `<div class="lang-lv" role="group" aria-label="Level"><button type="button" class="on" data-lv="0">All levels</button>${levels.map(l => `<button type="button" data-lv="${CEFR.indexOf(l) + 1}">${l}</button>`).join("")}</div>` : ""}
    </div>
    ${areas.map(a => `<section class="area-block" id="area-${esc(a.id)}">
        <h2 class="area-title"><span class="si">${icon(areaIcon(a))}</span>${esc(a.name)}</h2>${a.intro ? `<p class="area-intro">${esc(a.intro)}</p>` : ""}
        <div class="res-list">${res.filter(r => r.area === a.id).map(r => row(r, a)).join("")}</div></section>`).join("")}
    ${loose.length ? `<section class="area-block"><div class="res-list">${loose.map(r => row(r, null)).join("")}</div></section>` : ""}
    <div class="card empty lang-none" hidden><h3>No topics found</h3>Try another word or another level.</div>
    <section class="lang-teachers" aria-label="For teachers">
      <h2>For teachers</h2>
      <div class="lt-grid">
        <a class="lang-teach" href="${url("today/index.html")}"><span class="si">${icon("target")}</span><span><b>Today's activities</b><span>Choose the exercises of a lesson, share them with a QR code and receive the scores.</span></span>${icon("arrow")}</a>
        <a class="lang-teach" href="${url("worksheet/index.html")}"><span class="si">${icon("file")}</span><span><b>PDF Worksheet Builder</b><span>Printable worksheets with the exercises you choose, with or without the answer key.</span></span>${icon("arrow")}</a>
      </div>
    </section>`;

  /* ---- filtering ---- */
  let q = "", lv = 0;
  const apply = () => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let any = false;
    box.querySelectorAll(".area-block").forEach(sec => {
      let n = 0;
      sec.querySelectorAll(".res-row").forEach(el => {
        const [a, b] = el.dataset.lv.split("-").map(Number);
        const ok = words.every(w => el.dataset.text.includes(w)) && (!lv || (a <= lv && lv <= b));
        el.hidden = !ok; if (ok) n++;
      });
      sec.hidden = !n; if (n) any = true;
      const intro = sec.querySelector(".area-intro"); if (intro) intro.hidden = !!(words.length || lv);
    });
    box.querySelector(".lang-none").hidden = any;
  };
  box.querySelector("#lq").addEventListener("input", e => { q = e.target.value; apply(); });
  const lvBox = box.querySelector(".lang-lv");
  if (lvBox) lvBox.addEventListener("click", e => {
    const b = e.target.closest("[data-lv]"); if (!b) return;
    lv = +b.dataset.lv; lvBox.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); apply();
  });
})();
