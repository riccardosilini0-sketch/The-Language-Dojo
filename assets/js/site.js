/* =====================================================================
   Language Dojo — shared site shell
   Renders the header and footer on every page and provides small
   helpers (icons, logo, toast, dialog). Each page sets:
     <body data-root="../" data-page="english">
   data-root = path back to the site root, data-page = active nav item.
   ===================================================================== */
(function () {
  "use strict";
  /* ---------- no selecting or copying ----------
     Text, pictures and pages cannot be selected, copied, cut, dragged or opened with the right-click menu.
     Fields where students write (inputs, text areas, editable areas) keep working normally, including copy and paste. */
  (function noCopy() {
    const FIELD = "input, textarea, select, [contenteditable]:not([contenteditable=false])";
    const st = document.createElement("style");
    st.textContent = `html, body, body *:not(input):not(textarea):not(select):not([contenteditable]) { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
      img, svg, video { -webkit-user-drag: none; }
      input, textarea, select, [contenteditable] { -webkit-user-select: text; user-select: text; -webkit-touch-callout: default; }`;
    document.head.appendChild(st);
    const inField = e => { const t = e.target && e.target.nodeType === 3 ? e.target.parentElement : e.target; return t && t.closest && t.closest(FIELD); };
    // dragging stays possible for what the site itself lets you move (draggable="true": the teacher's list, the worksheet builder)
    const movable = e => { const t = e.target && e.target.nodeType === 3 ? e.target.parentElement : e.target; return t && t.closest && t.closest('[draggable="true"]'); };
    ["copy", "cut", "contextmenu", "dragstart", "selectstart"].forEach(ev =>
      document.addEventListener(ev, e => { if (!inField(e) && !(ev === "dragstart" && movable(e))) e.preventDefault(); }, true));
  })();

  const body = document.body;
  const ROOT = body.dataset.root || "";
  const PAGE = body.dataset.page || "home";
  const C = window.DOJO_CATALOG || { languages: [], skills: [], resources: [], news: [] };
  let markCount = 0;

  /* ---------- interface language (metalanguage) ----------
     English by default; the choice is remembered on this device. Only the interface
     is translated (assets/js/i18n.js): content in the target language never changes.
     ?lang=it or ?lang=en in the address also sets the language. */
  const LANG_KEY = "language-dojo-lang", LANGS = ["en", "it"];
  let LANG = "en";
  try {
    const qs = new URLSearchParams(location.search), q = qs.get("lang");
    // ?ws=1: the page is read by the PDF Worksheet Builder (content in English, preference untouched)
    if (qs.get("ws")) LANG = "en";
    else {
      if (LANGS.includes(q)) localStorage.setItem(LANG_KEY, q);
      if (LANGS.includes(localStorage.getItem(LANG_KEY))) LANG = localStorage.getItem(LANG_KEY);
    }
  } catch (e) {}
  const DICT = LANG !== "en" && window.DOJO_I18N ? window.DOJO_I18N[LANG] : null;
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  // translate one interface string; returns null when there is no translation
  function T(s) {
    if (!DICT || !s) return null;
    const E = DICT.exact;
    if (has(E, s)) return E[s];
    const vals = [];
    const tpl = s.replace(/“([^”]*)”|\d+/g, (m, q) => { vals.push(q !== undefined ? q : m); return q !== undefined ? `“{${vals.length - 1}}”` : `{${vals.length - 1}}`; });
    if (vals.length && has(E, tpl)) return E[tpl].replace(/\{(\d+)\}/g, (m, i) => vals[+i]);
    for (const p in DICT.prefixes || {}) if (s.startsWith(p) && s.length > p.length) return DICT.prefixes[p] + s.slice(p.length);
    for (const [re, rep] of DICT.patterns || []) {
      const m = s.match(re); if (!m) continue;
      const r = typeof rep === "function" ? rep(...m, T) : s.replace(re, rep);
      if (r) return r;
    }
    if (s.includes(" · ")) { let any = false; const out = s.split(" · ").map(p => { const t = T(p); if (t) any = true; return t || p; }); if (any) return out.join(" · "); }
    if (s.includes(", ")) { const out = s.split(", ").map(T); if (out.every(Boolean)) return out.join(", "); }
    return null;
  }
  const t = s => T(s) || s;
  // content in the target language is never translated (exercise sentences, answers, verb forms…)
  const SKIP = "script,style,textarea,[lang=ja],[translate=no],.sentence,.tiles,.built,.halves,.dlg,.q-prompt,.q-source,.q-context,.ans,.rv .s,.vtable tbody,.flashcard .word,.forms,.q-big,.given,.tchips,.extable td"
    + (/\/phonetics\//.test(location.pathname) ? "" : ",.opts:not(.judge)");
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  const OUT = DICT ? new Set(Object.values(DICT.exact)) : null;
  function trText(n) {
    const p = n.parentElement; if (!p || p.closest(SKIP)) return;
    const v = n.nodeValue, k = v.replace(/\s+/g, " ").trim();
    if (!/[A-Za-z]/.test(k) || OUT.has(k)) return;
    const r = T(k);
    if (r != null && r !== k) n.nodeValue = v.match(/^\s*/)[0] + r + v.match(/\s*$/)[0];
  }
  function translate(root) {
    if (!DICT || !root) return;
    if (root.nodeType === 3) return trText(root);
    if (root.nodeType !== 1 || root.closest("script,style")) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) trText(n);
    [root, ...root.querySelectorAll("[placeholder],[aria-label],[title],[alt]")].forEach(el => ATTRS.forEach(a => trAttr(el, a)));
  }
  function trAttr(el, a) {
    const v = el.getAttribute(a); if (!v || !/[A-Za-z]/.test(v) || OUT.has(v)) return;
    const r = T(v.replace(/\s+/g, " ").trim()); if (r != null && r !== v) el.setAttribute(a, r);
  }
  function setLang(l) { try { localStorage.setItem(LANG_KEY, l); } catch (e) {} location.reload(); }
  if (DICT) document.documentElement.lang = LANG;

  const url = p => ROOT + p;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* logo mark (assets/js/brand.js) */
  function mark(cls = "mark", label) {
    const id = "ldBrush" + (++markCount);
    return `<svg class="${cls}" viewBox="0 0 100 100" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${(window.DOJO_MARK_SVG || "").replace(/ldBrush/g, id)}</svg>`;
  }
  function lockup(href) {
    return `<a class="lockup" href="${href}" aria-label="Language Dojo — home">${mark()}<span class="name">Language Dojo</span></a>`;
  }

  /* icons (stroke icons, 24px grid) */
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    verbs: '<path d="M4 7h7M4 12h11M4 17h7"/><path d="M15 5l4 2-4 2M17 15l3 2-3 2"/>',
    grammar: '<path d="M4 20 10 4h1l6 16M6.5 14h9"/><path d="M19 4v6"/>',
    vocabulary: '<rect x="4" y="3" width="14" height="18" rx="2"/><path d="M8 8h6M8 12h6M8 16h3"/><path d="M18 7h2v14H8"/>',
    pronunciation: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    listening: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    reading: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>',
    writing: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    speaking: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    device: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    free: '<path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>',
    save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
    sound: '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>'
  };
  const icon = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

  const STATUS = { available: "Available", development: "In development", planned: "Coming soon" };
  const status = s => `<span class="status ${s}">${STATUS[s] || s}</span>`;
  const firstAvailable = C.resources.find(r => r.status === "available" && r.featured) || C.resources.find(r => r.status === "available");

  /* ---------- header with dropdown menus ---------- */
  const caret = '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const liveLangs = C.languages.filter(l => l.status === "available");
  const langMenu = l => l.menu || [
    ...C.resources.filter(r => r.lang === l.id && r.status === "available").map(r => [r.title, r.size || "", r.url]),
    [`All ${l.name} resources`, "Every resource for this language", l.url]
  ];
  // what the lists of the site show for a resource: the resource, or its parts when it has them (Skills → Reading, Writing…)
  const entries = r => r.parts ? r.parts.map(p => ({ title: p.title, url: r.url + "#" + p.hash, level: p.level || r.level, items: [p.text], topic: r.topic, area: r.area })) : [r];
  const navItems = [
    { k: "home", label: "Home", href: "index.html" },
    { k: "about", label: "About", href: "index.html#about", menu: [["How it works", "Learn, practise, check", "index.html#about"], ["The belt system", "Levels from White to Black", "index.html#belts"], ["For teachers", "PDF worksheets and class use", "index.html#teachers"], ["Today's activities", "Choose the activities of a lesson and share them with a QR code", "today/index.html"]] },
    // with one language the menu is the language itself (English → its topics); with several, "Languages" lists them all
    liveLangs.length === 1
      ? { k: "languages", label: liveLangs[0].name, href: liveLangs[0].url, groups: [{ l: liveLangs[0], items: C.resources.filter(r => r.lang === liveLangs[0].id && r.status === "available") }] }
      : { k: "languages", label: "Languages", href: "index.html#train", groups: liveLangs.map(l => ({ l, items: C.resources.filter(r => r.lang === l.id && r.status === "available") })) }
  ];
  // language pages and their resources highlight "Languages"
  const ACTIVE = PAGE === "today" ? "about" : ["home", "about"].includes(PAGE) ? PAGE : "languages";
  // the colour of each training area is a token of the design system (assets/css/dojo.css: --a-grammar, --a-lexis…)
  const areaColor = id => `var(--a-${esc(id)},var(--a-tools))`;
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    const item = n => {
      const active = n.k === ACTIVE ? ' active" aria-current="page' : "";
      // the menu lists the training areas of each language with their topics: any topic is one move away from any page
      if (n.groups) return `<div class="nav-item has-menu is-mega"><a class="nl${active}" href="${url(n.href)}">${n.label}</a><button class="sub-toggle" type="button" aria-label="Show ${n.label} menu" aria-expanded="false">${caret}</button>
        <div class="dropdown mega">${n.groups.map(({ l, items }) => {
          const areas = (C.areas || []).map(a => ({ a, rs: items.filter(r => r.area === a.id) })).filter(x => x.rs.length);
          return `<div class="dd-group">${n.groups.length > 1 ? `<a class="dd-lang" href="${url(l.url)}"><b>${esc(l.name)}</b></a>` : ""}
          <div class="dd-areas">${areas.map(({ a, rs }) => `<div class="dd-area${rs.length > 8 ? " wide" : ""}${rs.flatMap(entries).length > 4 ? " tall" : ""}" style="--ac:${areaColor(a.id)}"><a class="dd-h" href="${url(l.url)}#area-${esc(a.id)}"><b>${esc(a.name)}</b></a>
            <div class="dd-links">${rs.flatMap(entries).map(r => `<a href="${url(r.url)}">${esc(r.title)}</a>`).join("")}</div></div>`).join("")}
          <a class="dd-all" href="${url(l.url)}"><b>All ${esc(l.name)} resources</b></a></div></div>`;
        }).join("")}</div></div>`;
      if (!n.menu) return `<div class="nav-item"><a class="nl${active}" href="${url(n.href)}">${n.label}</a></div>`;
      return `<div class="nav-item has-menu"><a class="nl${active}" href="${url(n.href)}">${n.label}</a><button class="sub-toggle" type="button" aria-label="Show ${n.label} menu" aria-expanded="false">${caret}</button>
        <div class="dropdown">${n.menu.map(([t, sub, h]) => h ? `<a href="${url(h)}"><b>${esc(t)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}</a>` : `<span class="dd-off"><b>${esc(t)}</b><span>${esc(sub)}</span></span>`).join("")}</div></div>`;
    };
    header.innerHTML = `<button class="skip" type="button">Skip to content</button><div class="wrap">${lockup(url("index.html"))}
      <div class="hd-tools">
      <nav class="site-nav" id="site-nav" aria-label="Main">
        ${navItems.map(item).join("")}
      </nav>
      <div class="lang-switch" role="group" aria-label="Interface language">${LANGS.map(l => `<button type="button" data-ui-lang="${l}" aria-pressed="${l === LANG}" lang="${l}">${l.toUpperCase()}</button>`).join("")}</div>
      <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">${icon("menu")}</button>
      </div></div>`;
    header.querySelector(".lang-switch").addEventListener("click", e => { const b = e.target.closest("[data-ui-lang]"); if (b && b.dataset.uiLang !== LANG) setLang(b.dataset.uiLang); });
    // a button, not a #link: the learning apps use the # of the address for their own pages
    header.querySelector(".skip").addEventListener("click", () => { const m = document.querySelector("main"); if (m) { m.tabIndex = -1; m.style.outline = "none"; m.focus(); m.scrollIntoView(); } });
    const btn = header.querySelector(".menu-btn"), nav = header.querySelector(".site-nav");
    const menu = o => { nav.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); btn.setAttribute("aria-label", t(o ? "Close menu" : "Open menu")); btn.innerHTML = icon(o ? "close" : "menu"); document.documentElement.style.overflow = o ? "hidden" : ""; };
    btn.addEventListener("click", () => menu(!nav.classList.contains("open")));
    window.matchMedia("(max-width:860px)").addEventListener("change", () => menu(false));
    nav.addEventListener("click", e => {
      const tg = e.target.closest(".sub-toggle");
      if (tg) { const it = tg.parentElement, o = !it.classList.contains("open"); header.querySelectorAll(".nav-item.open").forEach(x => { x.classList.remove("open"); x.querySelector(".sub-toggle").setAttribute("aria-expanded", "false"); }); if (o) { it.classList.add("open"); tg.setAttribute("aria-expanded", "true"); } return; }
      if (e.target.closest("a")) { menu(false); header.querySelectorAll(".nav-item.open").forEach(x => x.classList.remove("open")); }
    });
    document.addEventListener("click", e => { if (!header.contains(e.target)) header.querySelectorAll(".nav-item.open").forEach(x => x.classList.remove("open")); });
    document.addEventListener("keydown", e => { if (e.key !== "Escape") return; header.querySelectorAll(".nav-item.open").forEach(x => { x.classList.remove("open"); x.querySelector(".sub-toggle").setAttribute("aria-expanded", "false"); }); if (nav.classList.contains("open")) { menu(false); btn.focus(); } });
  }

  /* ---------- footer ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    const year = Math.max(2026, new Date().getFullYear());
    footer.innerHTML = `<div class="wrap">
      <div class="top">
        <div>${lockup(url("index.html"))}<p>Free English practice, from the first words to C2.</p></div>
        ${liveLangs.map(l => `<div><h4>${esc(l.name)}</h4><ul>${(C.areas || []).filter(a => C.resources.some(r => r.lang === l.id && r.area === a.id && r.status === "available")).map(a => `<li><a href="${url(l.url)}#area-${a.id}">${esc(a.name)}</a></li>`).join("")}</ul></div>`).join("")}
        <div><h4>Tools</h4><ul><li><a href="${url("today/index.html")}">Today's activities</a></li><li><a href="${url("worksheet/index.html")}">PDF Worksheet Builder</a></li></ul></div>
        <div><h4>Language Dojo</h4><ul><li><a href="${url("index.html#about")}">How it works</a></li><li><a href="${url("index.html#belts")}">The belt system</a></li><li><a href="${url("index.html#teachers")}">For teachers</a></li></ul></div>
      </div>
      <div class="bottom"><span>© ${year} Language Dojo · Created by Riccardo Silini Nedrotti. All rights reserved.</span></div>
      ${liveLangs.some(l => l.id === "japanese") ? `<div class="credits">Stroke-order data: <a href="https://kanjivg.tagaini.net" rel="noopener">KanjiVG</a> by Ulrich Apel, CC BY-SA 3.0.</div>` : ""}</div>`;
  }

  /* ---------- resource badge: the brush mark in white on the resource colour ---------- */
  const badge = document.getElementById("appBadge");
  if (badge) badge.innerHTML = mark("badge-mark");

  /* ---------- five empty, hidden elements beside the section name ----------
     The link to the PDF Worksheet Builder was here (a, svg, two paths, span). Today's activities finds the answers of a
     student again by the place of each element inside <main>, for up to 14 days: without these the places would move. */
  const WS_SECTIONS = ["english-basics", "reported-speech", "relative-clauses", "verb-patterns", "conditionals", "comparison", "quantifiers", "questions", "linking-words", "verb-tenses", "dependent-prepositions", "modal-verbs", "passive-voice", "emphasis-style", "word-formation", "vocabulary", "collocations", "irregular-verbs", "phrasal-verbs", "skills", "phonetics", "japanese-dojo"];
  const here = C.resources.find(r => r.url && location.pathname.endsWith(r.url.replace(/index\.html$/, "")) || location.pathname.endsWith(r.url));
  const titleRow = document.querySelector(".app-title");
  if (here && titleRow && WS_SECTIONS.includes(here.id) && !new URLSearchParams(location.search).get("ws")) {
    const gap = document.createElement("span");
    gap.hidden = true; gap.innerHTML = "<i></i><i></i><i></i><i></i>";
    titleRow.appendChild(gap);
  }

  /* ---------- toast & dialog ---------- */
  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function dialog({ title, text, ok = "OK", cancel = "Cancel", danger = false }) {
    return new Promise(res => {
      const m = document.createElement("div"); m.className = "modal";
      m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true"><h2>${title}</h2><p>${text}</p><div class="actions">${cancel ? `<button class="btn soft" data-a="0">${cancel}</button>` : ""}<button class="btn ${danger ? "primary" : "ink"}" data-a="1">${ok}</button></div></div>`;
      const close = v => { m.remove(); document.removeEventListener("keydown", onKey); res(v); };
      const onKey = e => { if (e.key === "Escape") close(false); };
      m.addEventListener("click", e => { if (e.target === m) close(false); const b = e.target.closest("[data-a]"); if (b) close(b.dataset.a === "1"); });
      document.addEventListener("keydown", onKey);
      document.body.appendChild(m); m.querySelector("[data-a]").focus();
    });
  }

  /* ---------- scroll reveal ---------- */
  function reveal() {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach(e => io.observe(e));
  }

  /* In-page navigation of the learning apps (#routes): the app re-renders the view itself, so the
     browser must not restore old scroll positions, and after a route change the page scrolls back to
     the top of the view (at the section tabs) when the reader was further down. */
  // The site no longer saves anything: remove progress stored by earlier versions.
  try { Object.keys(localStorage).filter(k => k.startsWith("language-dojo:")).forEach(k => localStorage.removeItem(k)); } catch (e) {}
  if (document.querySelector(".app-hero") && "scrollRestoration" in history) history.scrollRestoration = "manual";
  // A link to the page you are already on (e.g. "Back" at the end of a practice session, which
  // runs without changing the address) would do nothing: re-run the app's router instead.
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^='#']"); if (!a || e.defaultPrevented || !document.querySelector(".app-hero")) return;
    if (a.getAttribute("href") === (location.hash || "#") ) { e.preventDefault(); window.dispatchEvent(new HashChangeEvent("hashchange")); }
  });
  function viewTop() {
    const view = document.getElementById("view") || [...document.querySelectorAll(".view")].find(v => !v.hidden); if (!view) return null;
    // The header and tabs scroll with the page: go back to the tabs, so the section menu is in view.
    const tabs = document.querySelector(".tabs"), el = tabs && tabs.offsetParent ? tabs : view; // the tabs are hidden in Today's activities
    return Math.max(0, el.getBoundingClientRect().top + window.scrollY - 12);
  }
  // Scroll back to the top of the view after a route change. Done twice: now, and again once the new
  // content has been drawn (mobile browsers can move the page while the old view is replaced).
  function toView(force) {
    const target = viewTop(); if (target == null) return;
    if (force || window.scrollY > target) window.scrollTo({ top: target, behavior: "instant" });
    const y0 = window.scrollY;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const t = viewTop(); if (t == null) return;
      if (window.scrollY > t + 2 && window.scrollY >= y0) window.scrollTo({ top: t, behavior: "instant" });
    }));
  }
  // A learning app opened from a link starts at the top, even if the browser tried to keep a scroll position.
  if (document.querySelector(".app-hero")) window.addEventListener("load", () => {
    const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (nav && nav.type !== "navigate") return;
    const id = decodeURIComponent(location.hash.slice(1));
    if (window.scrollY > 0 && !(id && document.getElementById(id))) { const t = viewTop(); window.scrollTo({ top: location.hash.length > 1 && t ? Math.min(window.scrollY, t) : 0, behavior: "instant" }); }
  });


  /* ---------- Translations: accept the reasonable ways of saying the same thing ----------
     transForms(sentence) gives the forms used to compare a student's translation with the model answers:
     common synonyms and British / American pairs become one word (speak = talk, this = it, film = movie…),
     "have got" = "have", an optional "that" after verbs like think / say, and a time expression at the start
     (Yesterday I went…) is moved to the end (I went… yesterday). Only translation exercises use it, so the
     vocabulary exercises that teach the difference between two words are not affected. */
  const SYN = [
    ["it", "this", "that"], ["talk", "speak"], ["talks", "speaks"], ["talking", "speaking"], ["talked", "spoke", "spoken"],
    ["start", "begin"], ["starts", "begins"], ["starting", "beginning"], ["started", "began", "begun"],
    ["call", "phone", "ring"], ["calls", "phones", "rings"], ["calling", "phoning", "ringing"], ["called", "phoned", "rang", "rung"],
    ["big", "large"], ["small", "little"], ["film", "movie"], ["films", "movies"], ["mum", "mother", "mom", "mummy"], ["dad", "father", "daddy"],
    ["kids", "children"], ["kid", "child"], ["holiday", "vacation"], ["holidays", "vacations"], ["flat", "apartment"], ["flats", "apartments"],
    ["shop", "store"], ["shops", "stores"], ["rubbish", "garbage", "trash"], ["underground", "subway", "metro", "tube"], ["pavement", "sidewalk"],
    ["jumper", "sweater", "pullover"], ["trainers", "sneakers"], ["chips", "fries"], ["mobile", "cellphone", "smartphone", "phone"],
    ["often", "frequently"], ["maybe", "perhaps"], ["nearly", "almost"], ["really", "very"], ["whole", "entire"], ["sure", "certain"],
    ["quickly", "fast"], ["happy", "glad", "pleased"], ["beautiful", "lovely", "nice", "pretty"], ["town", "city"], ["towns", "cities"],
    ["answer", "reply"], ["answered", "replied"], ["a lot of", "lots of", "many", "plenty of"], ["at the moment", "now", "right now", "currently"],
    ["photo", "picture", "photograph"], ["photos", "pictures", "photographs"], ["got", "received"], ["each", "every"], ["till", "until"], ["toilet", "bathroom", "loo"], ["okay", "ok", "all right", "alright", "fine"]
  ];
  const SYNRE = SYN.map(g => [new RegExp("\\b(" + g.slice(1).map(w => w.replace(/ /g, "\\s+")).join("|") + ")\\b", "g"), g[0]]);
  const TIME = "(yesterday|today|tomorrow|tonight|now|at the moment|recently|lately|nowadays|these days|(last|next|this|every) (night|morning|afternoon|evening|day|week|weekend|month|year|summer|winter|spring|autumn|time)|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?|in the (morning|afternoon|evening)|at the weekend|on sundays|\\w+ (days?|weeks?|months?|years?|hours?|minutes?) ago)";
  function transForms(str) {
    let s = String(str || "").toLowerCase().replace(/[’‘`´ʼ]/g, "'").replace(/[.!?;:,"“”]/g, " ").replace(/\s+/g, " ").trim();
    s = s.replace(/\b(have|has|had|'ve|'s|'d)\s+got\b/g, "$1").replace(/\s+/g, " ");
    const m = s.match(new RegExp("^" + TIME + " (.+)$"));
    if (m) s = m[m.length - 1] + " " + m[1];
    const out = new Set([s]);
    out.add(s.replace(/\b(think|thought|say|said|know|knew|hope|hoped|believe|feel|felt|sure|told \w+) that\b/g, "$1"));
    // prepositions that change nothing: talk to / with, different from / to / than, at / on the weekend
    const PREP = [[/\b(talk|talks|talking|talked) with\b/g, "$1 to"], [/\bdifferent (to|than)\b/g, "different from"], [/\bon the weekend\b/g, "at the weekend"], [/\bin the weekend\b/g, "at the weekend"]];
    return [...out].map(x => { SYNRE.forEach(([re, w]) => { x = x.replace(re, w); }); PREP.forEach(([re, w]) => { x = x.replace(re, w); }); return x.replace(/\s+/g, " ").trim(); });
  }
  // true if the student's translation matches one of the answers, directly or after transForms;
  // same(answers, given) is the exercise's own comparison (contractions, punctuation…)
  const transOk = (answers, given, same) => same(answers, given) ||
    transForms(given).some(g => same(answers.flatMap(transForms), g));

  /* ---------- Today's activities: the bar that leads the students from one activity to the next ----------
     The list is opened from a link given by the teacher (today/?a=…); it is kept in this browser tab only
     (sessionStorage) and disappears when the tab is closed. When the teacher asked for it (S.rec = address of
     the teacher's Google Sheet script), the score of every exercise the student checks is sent there, with the
     student's name and class, and so is the text of a writing task when the student presses Send. Nothing else
     is sent: not the pages opened, not the activities marked as done.
     One attempt only (S.once, chosen by the teacher): the first score of each exercise is final. The buttons that
     start an exercise again are hidden, a second check is not recorded, and the sheet keeps only the first row. */
  const TODAY = "dojo-today";
  let leaving = false; // the bar is taking the student to the next activity
  const inFrame = window.top !== window || !!new URLSearchParams(location.search).get("ws");
  const todayGet = () => { if (inFrame) return null; try { const S = JSON.parse(sessionStorage.getItem(TODAY) || "null"); return S && S.items && S.items.length ? S : null; } catch (e) { return null; } };
  const todayPut = S => { try { sessionStorage.setItem(TODAY, JSON.stringify(S)); } catch (e) {} todayKeep(S); };
  /* Today's activities only: a copy of the work is kept on this device (localStorage), under the lesson and the
     student's name and class (S.save, set by today.js), so that the student can close the page and finish later:
     the list, the ticks, the scores and the answers written in every activity (the "dojo-today-log:" entries).
     Copies older than 14 days are removed by today.js. Nothing else of the site is saved. */
  let keepT = 0;
  function todayKeep(S, now) {
    if (!S || !S.save || inFrame) return;
    clearTimeout(keepT);
    const write = () => {
      try {
        const logs = {};
        for (let k = 0; k < sessionStorage.length; k++) { const key = sessionStorage.key(k); if (key && key.indexOf("dojo-today-log:") === 0) logs[key.slice(15)] = JSON.parse(sessionStorage.getItem(key) || "[]"); }
        localStorage.setItem(S.save, JSON.stringify({ v: 1, at: Date.now(), S, logs }));
      } catch (e) {}
    };
    if (now) write(); else keepT = setTimeout(write, 300);
  }
  window.addEventListener("pagehide", () => { const S = todayGet(); if (S) todayKeep(S, true); });
  // one line in the teacher's sheet: one exercise checked, with its score
  function todaySend(S, ev, extra) {
    if (!S || !S.rec || !S.student || (ev !== "result" && ev !== "text")) return;
    const i = S.cur >= 0 ? S.cur : -1, a = S.items[i] || {};
    const data = Object.assign({ v: 1, ev, once: S.once ? 1 : 0, lesson: S.title, code: S.code || "", student: S.student.name, klass: S.student.klass || "",
      n: i >= 0 ? i + 1 : "", of: S.items.length, activity: a.title || "", section: a.sec || "", page: location.pathname.replace(/^.*?\/(english|japanese|today)\//, "$1/") + location.hash, at: new Date().toISOString() }, extra || {});
    const body = JSON.stringify(data);
    try { fetch(S.rec, { method: "POST", mode: "no-cors", keepalive: true, body }).catch(() => { try { navigator.sendBeacon(S.rec, body); } catch (e) {} }); }
    catch (e) { try { navigator.sendBeacon(S.rec, body); } catch (x) {} }
  }
  // called by every exercise engine when the answers are checked: { title, type, score, total, mark? }
  let lastResult = "";
  // a score of 80% or more is signed with the dojo's seal, pressed on the result card
  function stamp(r) {
    if (!r || !(r.total > 0) || r.score / r.total < 0.8 || !window.DOJO_HANKO_SVG) return;
    setTimeout(() => {
      const el = [...document.querySelectorAll(".score, .act-score")].filter(e => e.offsetParent && parseFloat(e.textContent) === r.score).pop();
      if (!el) return;
      // a score line inside an activity (Real Life) takes the seal at its end; a result card takes it in its corner
      const inline = el.classList.contains("act-score"), box = inline ? el : (el.closest(".card") || el.parentElement);
      if (box.querySelector(":scope > .hanko")) return;
      if (!inline && getComputedStyle(box).position === "static") box.style.position = "relative";
      box.insertAdjacentHTML("beforeend", `<span class="hanko${inline ? " inline" : ""}">${window.DOJO_HANKO_SVG}</span>`);
    }, 0);
  }
  function result(r) {
    stamp(r);
    const S = todayGet(); if (!S || !r || !(r.total > 0) || replaying) return;
    const k = [location.pathname, location.hash, r.title, r.score, r.total].join("|"), now = Date.now();
    if (k === lastResult.k && now - lastResult.t < 5000) return; // the same result drawn twice
    lastResult = { k, t: now };
    const i = S.cur >= 0 ? S.cur : 0;
    // one attempt only: the first result of each exercise of this activity is the one that counts
    if (S.once) {
      const fk = i + "|" + (r.title || "");
      S.final = S.final || {};
      if (S.final[fk]) { toast(t("Only your first attempt counts: this score is not recorded.")); return; }
      S.final[fk] = `${r.score}/${r.total}`;
    }
    // checking the answers is what completes an activity: it counts as done whichever way the student moves on
    S.scores = S.scores || []; S.scores[i] = `${r.score}/${r.total}`; S.done[i] = true; todayPut(S);
    document.dispatchEvent(new Event("dojo-today")); // the bar shows the new score
    if (S.rec && S.student) { todaySend(S, "result", { title: r.title || "", type: r.type || "", score: r.score, total: r.total, pct: Math.round(r.score / r.total * 100), mark: r.mark || "" }); toast(t("Result sent to your teacher")); }
  }
  // the text of a writing task, sent to the teacher's sheet: { title, type, text, words }.
  // Returns "sent", "again" (already sent, one attempt only), "replay" (the page is being restored) or "off" (no sheet).
  const todayRec = () => { const S = todayGet(); return !!(S && S.rec && S.student); };
  const todayOnce = () => { const S = todayGet(); return !!(S && S.once); };
  function todayText(r) {
    const S = todayGet(); if (!S || !S.rec || !S.student) return "off";
    if (replaying) return "replay";
    const i = S.cur >= 0 ? S.cur : 0;
    S.sent = S.sent || {};
    if (S.once && S.sent[i]) { toast(t("You have already sent this text.")); return "again"; }
    S.sent[i] = true; S.done[i] = true; todayPut(S);
    todaySend(S, "text", { title: r.title || "", type: r.type || "", words: r.words || 0, text: String(r.text || "").slice(0, 20000) });
    toast(t("Your text has been sent to your teacher."));
    document.dispatchEvent(new Event("dojo-today"));
    return "sent";
  }
  (function todayBar() {
    if (inFrame || PAGE === "today") return;
    let S = todayGet(); if (!S) return;
    const save = () => todayPut(S);
    // which activity is open: the address of this page (the interface language does not count)
    const norm = u => { const x = new URL(u, location.href); x.searchParams.delete("lang"); return x.pathname.replace(/index\.html$/, "") + x.search + x.hash; };
    // an exercise must be checked (or a practice session finished) before moving on; flashcards, recording,
    // writing tasks and the dialogues and role plays of Real-Life English have no score, so they can be left at any time
    const needsCheck = i => { const a = S.items[i] || {}; return !/#(cards|record)$/.test(a.href || "") && !/[:\/](dialogue|roleplay)$/.test(a.href || "") && !/^Writing/i.test(a.label || "") && a.label !== "Lesson"; };
    const isWriting = i => /^Writing/i.test((S.items[i] || {}).label || "");
    // a lesson is finished when the student has scrolled down to its end
    const isLesson = i => ((S.items[i] || {}).label || "") === "Lesson";
    const read = i => !!(S.read && S.read[i]);
    const checked = i => !!(S.scores && S.scores[i]);
    // when the teacher collects the results, a writing task is finished when its text has been sent
    const unsent = i => S.rec && S.student && isWriting(i) && !(S.sent && S.sent[i]);
    const bar = document.createElement("div");
    bar.className = "today-bar"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Today's activities");
    const draw = () => {
      S = todayGet() || S;
      const here = norm(location.href), i = S.items.findIndex(a => norm(a.href) === here);
      if (i >= 0 && i !== S.cur) S.cur = i;
      // a lesson of the list shows the lesson only: its practice and the links to other lessons are hidden
      body.classList.toggle("today-lesson", i >= 0 && isLesson(i));
      if (i >= 0) save();
      const cur = S.cur >= 0 ? S.cur : 0, n = S.items.length, a = S.items[cur];
      const next = S.items.findIndex((x, j) => j > cur && !S.done[j]), anyLeft = S.done.some((d, j) => !d && j !== cur);
      // the score so far: every activity checked until now, added up (the last attempt of each one)
      let sc = 0, tot = 0; (S.scores || []).forEach(x => { const m = /^(\d+)\/(\d+)$/.exec(x || ""); if (m) { sc += +m[1]; tot += +m[2]; } });
      const pct = tot ? Math.round(sc / tot * 100) : null;
      bar.innerHTML = `<div class="tb-steps" aria-hidden="true">${S.items.map((x, j) => `<i class="${j === cur ? "now" : S.done[j] ? "done" : ""}"></i>`).join("")}</div><div class="wrap">
        <a class="tb-list" href="${esc(S.list)}">${icon("menu")}<span>Today's activities</span></a>
        <span class="tb-now"><b>Activity ${cur + 1} of ${n}</b><span translate="no">${esc(a.title)}</span></span>
        <span class="tb-score${pct == null ? "" : pct >= 75 ? " good" : pct >= 50 ? " mid" : " low"}" title="Score so far"><b>${pct == null ? "–" : pct + "%"}</b><span>${tot ? `Score so far · ${sc}/${tot}` : "Score so far"}</span></span>
        <button type="button" class="btn primary sm tb-next${(needsCheck(cur) && !checked(cur)) || unsent(cur) || (isLesson(cur) && !read(cur)) ? " locked" : ""}">${icon("check")}<span>${next >= 0 ? "Done – next activity" : anyLeft ? "Done – back to the list" : "Done – finish"}</span></button>
</div>`;
    };
    bar.addEventListener("click", e => {
      if (!e.target.closest(".tb-next")) return;
      S = todayGet() || S;
      const cur = S.cur >= 0 ? S.cur : 0;
      if (needsCheck(cur) && !checked(cur)) { toast(t("First finish the exercise and check your answers.")); return; }
      if (unsent(cur)) { toast(t("First send your text to your teacher.")); return; }
      if (isLesson(cur) && !read(cur)) { toast(t("First read the whole lesson, down to the end.")); return; }
      S.done[cur] = true;
      const next = S.items.findIndex((x, j) => j > cur && !S.done[j]);
      if (next >= 0) S.cur = next;
      save(); window.scrollTo(0, 0);
      go(next >= 0 ? S.items[next].href : S.list);
    });
    // the next page is always loaded afresh, also when it is another battery of the same page (only the # changes):
    // the exercise starts clean and its answers are kept under its own name
    function go(href) {
      leaving = true;
      const u = new URL(href, location.href), same = u.pathname === location.pathname && u.search === location.search;
      location.href = u.href;
      if (same) location.reload();
    }
    window.addEventListener("hashchange", draw);
    document.addEventListener("dojo-today", draw);
    draw();
    // a lesson of the list: it counts as read once the end of the lesson has been on the screen
    const watchLesson = () => {
      S = todayGet() || S;
      const i = S.cur >= 0 ? S.cur : 0, a = S.items[i];
      if (!isLesson(i) || read(i) || norm(a.href) !== norm(location.href)) return;
      const v = document.getElementById("view") || [...document.querySelectorAll(".view")].find(x => !x.hidden);
      if (!v || !v.textContent.trim()) return;
      if (v.getBoundingClientRect().bottom <= window.innerHeight - bar.offsetHeight + 24) {
        S.read = S.read || []; S.read[i] = true; save(); draw();
        toast(t("Lesson read: you can go on to the next activity."));
      }
    };
    let watchQ = false;
    const watchSoon = () => { if (watchQ) return; watchQ = true; requestAnimationFrame(() => { watchQ = false; watchLesson(); }); };
    window.addEventListener("scroll", watchSoon, { passive: true });
    window.addEventListener("resize", watchSoon);
    window.addEventListener("hashchange", () => setTimeout(watchLesson, 400));
    setTimeout(watchLesson, 800); body.appendChild(bar); body.classList.add("has-today-bar");
  })();

  /* ---------- Today's activities: a closed track ----------
     While a student follows the teacher's list (this browser tab), the site only lets them move between the
     activities of the list and the list itself: the menus, the section tabs, the breadcrumbs and every link or
     button that would lead elsewhere (next battery, back to practice…) are hidden, and any other address is
     brought back to the activity. The bar at the bottom is the only way forward. Closing the tab ends it. */
  function todayLock() {
    if (inFrame || body.classList.contains("today-lock")) return;
    const S = todayGet(); if (!S) return;
    if (PAGE === "today" && !/[?&]a=/.test(location.search)) return; // the teacher's planner
    const norm = u => { try { const x = new URL(u, location.href); x.searchParams.delete("lang"); return x.pathname.replace(/index\.html$/, "") + x.search + x.hash; } catch (e) { return ""; } };
    const OK = new Set(S.items.map(a => norm(a.href)).concat(norm(S.list)));
    // where to go back to: this address if it is on the list, otherwise the activity in progress
    const back = () => { const T = todayGet() || S, i = T.cur >= 0 ? T.cur : 0; return (T.items[i] || T.items[0]).href; };
    if (!OK.has(norm(location.href))) { location.replace(back()); return; }
    // on the list page every activity can be opened; inside an activity only that activity and the list:
    // the exercise's own "Next battery", "Choose another battery"… disappear, and the Done button of the bar
    // is the one way forward (it marks the activity as done and opens the next one)
    const HERE = PAGE === "today" ? OK : new Set([norm(location.href), norm(S.list)]);
    const ok = u => HERE.has(norm(u));
    body.classList.add("today-lock");
    let good = location.href;
    const say = () => toast(t("Stay on today's activities: when you have finished, press “Done – next activity” at the bottom."));
    // links that leave the track disappear (also those drawn later by the exercises); with one attempt only,
    // so do the buttons that start an exercise again (Try again, Repeat, Retry my mistakes, New test…)
    const RETRY = '[data-act="reset"],[data-act="retry"],[data-act="again"],[data-act="repeat"],[data-act="newcustom"],[data-q="again"],[data-q="mistakes"]';
    const hide = () => {
      document.querySelectorAll("a[href]").forEach(a => {
        if (a.closest(".today-bar")) return;
        if (a.closest(".site-header")) { a.removeAttribute("href"); return; }
        if (!ok(a.href)) a.classList.add("tl-off");
      });
      if (S.once && PAGE !== "today") document.querySelectorAll("main " + RETRY.split(",").join(",main ")).forEach(b => b.classList.add("tl-off"));
    };
    let queued = false;
    new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; hide(); }); }).observe(body, { childList: true, subtree: true });
    hide();
    // a click on anything that would still lead elsewhere is stopped
    document.addEventListener("click", e => {
      if (S.once && PAGE !== "today" && e.target.closest && e.target.closest(RETRY) && !e.target.closest(".today-bar")) {
        e.preventDefault(); e.stopImmediatePropagation(); toast(t("Only your first attempt counts: this exercise cannot be done again.")); return;
      }
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.closest(".today-bar") || ok(a.href)) return;
      e.preventDefault(); e.stopImmediatePropagation(); say();
    }, true);
    // an exercise button or the browser's Back button that changes the address: back to the activity
    const guard = e => {
      if (leaving || ok(location.href)) { good = location.href; return; }
      e.stopImmediatePropagation();
      history.replaceState(history.state, "", good);
      if (e.type === "hashchange") window.dispatchEvent(new HashChangeEvent("hashchange"));
      say();
    };
    window.addEventListener("hashchange", guard, true);
    window.addEventListener("popstate", guard, true);
    if (PAGE !== "today") todayMemory(norm(location.href));
  }

  /* ---------- Today's activities: the answers stay ----------
     While the list is open in this tab, what the student does in an activity (answers typed, options chosen,
     Check, Try again…) is written down in this tab only (sessionStorage). When the activity is opened again, the
     same exercise is drawn (the random choices of the page start from the same point) and the steps are done
     again, so the student finds the answers and the result as they left them. Nothing is sent again. */
  let replaying = false, oldOrder = false;
  function todayMemory(page) {
    const KEY = "dojo-today-log:" + page;
    // the same random choices every time this activity is opened in this tab
    let seed = 2166136261; for (const ch of page) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619) >>> 0;
    Math.random = function () { seed = (seed + 0x6D2B79F5) >>> 0; let x = seed; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    let log = []; try { log = JSON.parse(sessionStorage.getItem(KEY) || "[]"); } catch (e) {}
    // since December 2026 grouped questions are mixed (spread, in exercises.js): a log that starts with ["o"] was written
    // with the mixed order; a log without it is older, and its activity is drawn in the old order
    const MIXED = ["o", "", 0];
    oldOrder = log.length > 0 && log[0][0] !== "o";
    const save = () => { if (!oldOrder && log.length && (log.length > 800 || log[0][0] !== "o")) log = [MIXED, ...log.filter(x => x[0] !== "o").slice(-799)]; try { sessionStorage.setItem(KEY, JSON.stringify(log.slice(-800))); } catch (e) {} todayKeep(todayGet()); };
    // an element is found again by its place inside the page content (main) or inside the open dialog
    const roots = () => ({ m: document.querySelector("main") || body, d: [...document.querySelectorAll(".modal")].pop() });
    const where = el => { const r = roots(); for (const k of ["d", "m"]) if (r[k] && r[k].contains(el)) return [k, [...r[k].getElementsByTagName("*")].indexOf(el)]; return null; };
    const find = (k, i) => { const r = roots()[k]; return r ? r.getElementsByTagName("*")[i] : null; };
    const skip = el => !el || el.closest(".today-bar, .site-header, .site-footer, #toast");
    document.addEventListener("click", e => {
      if (replaying || !e.isTrusted || skip(e.target)) return;
      const lab = e.target.closest("label"); if (lab && lab.control && lab.control !== e.target) return; // the click it passes on to its control is noted
      const w = where(e.target); if (w) { log.push(["c", ...w]); save(); }
    }, true);
    const val = e => {
      const x = e.target; if (replaying || !e.isTrusted || skip(x) || !("value" in x)) return;
      const w = where(x); if (!w) return;
      const last = log[log.length - 1];
      if (last && last[0] === "v" && last[1] === w[0] && last[2] === w[1]) last[3] = x.value; else log.push(["v", ...w, x.value]);
      save();
    };
    document.addEventListener("input", val, true); document.addEventListener("change", val, true);
    document.addEventListener("keydown", e => {
      if (replaying || !e.isTrusted || e.key !== "Enter" || skip(e.target)) return;
      const w = where(e.target); if (w) { log.push(["k", ...w]); save(); }
    }, true);
    if (!log.length) return;
    // opened again: do the same steps once the exercise is on the page
    const wait = ms => new Promise(r => setTimeout(r, ms));
    window.addEventListener("load", async () => {
      replaying = true;
      const play = HTMLMediaElement.prototype.play, speak = window.speechSynthesis && speechSynthesis.speak;
      HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
      if (speak) speechSynthesis.speak = () => {};
      body.classList.add("today-restoring");
      try {
        await wait(250);
        for (const [t, k, i, v] of log) {
          const el = find(k, i); if (!el) { await wait(120); continue; }
          if (t === "c") el.click();
          else if (t === "v") { el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); if (el.tagName === "SELECT") el.dispatchEvent(new Event("change", { bubbles: true })); }
          else if (t === "k") el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
          await wait(t === "v" ? 0 : 40);
        }
        await wait(200);
      } catch (e) {}
      HTMLMediaElement.prototype.play = play; if (speak) speechSynthesis.speak = speak;
      body.classList.remove("today-restoring"); replaying = false;
      window.scrollTo(0, 0);
    });
  }
  todayLock(); // the list page calls it again once it has saved the list (assets/js/today/today.js)

  /* ---------- the compact index used for every list of the site ----------
     row({ href | act, title, sub, meta, badge, color, attrs, notr }) → one line: badge, title and one line of text,
     details on the right, arrow. list(rows, title) wraps them in one card, with an optional heading. */
  function row(o) {
    const tag = o.href ? "a" : o.act || o.attrs ? "button" : "div";
    const at = o.href ? `href="${o.href}"` : tag === "button" ? `type="button" ${o.act ? `data-act="${o.act}"` : ""}` : "";
    return `<${tag} class="idx-row${o.cls ? " " + o.cls : ""}" ${at} ${o.attrs || ""}>
      ${o.badge != null ? `<span class="idx-b" style="${o.color ? `background:${o.color}` : ""}" aria-hidden="true">${o.badge}</span>` : ""}
      <span class="idx-t"><b${o.notr ? ' translate="no"' : ""}>${o.title}</b>${o.sub ? `<span>${o.sub}</span>` : ""}</span>
      ${o.meta ? `<span class="idx-m">${o.meta}</span>` : ""}${tag !== "div" ? `<span class="idx-go" aria-hidden="true">${icon("arrow")}</span>` : ""}</${tag}>`;
  }
  // the levels a resource covers ("A1–B1"): the scale of the six belts, the ones it covers in colour, and the levels in words
  const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];
  function levels(level) {
    const f = String(level || "").match(/[ABC][12]/g), a = f ? CEFR.indexOf(f[0]) : 0, b = f ? CEFR.indexOf(f[f.length - 1]) : 5, L = window.DojoBelts ? window.DojoBelts.list : [];
    return `<span class="lvl">${L.length ? `<i aria-hidden="true">${CEFR.map((c, i) => `<u${i >= a && i <= b ? ` class="on" style="--bc:${L[i].color}"` : ""}></u>`).join("")}</i>` : ""}<span>${esc(level || "")}</span></span>`;
  }
  const list = (rows, title, id) => `${title ? `<h3 class="idx-h"${id ? ` id="${id}"` : ""}>${title}</h3>` : ""}<div class="idx-list">${rows.join("")}</div>`;

  window.Dojo = { ROOT, areaColor, entries, url, esc, mark, icon, row, list, levels, status, STATUS, catalog: C, toast, dialog, reveal, toView, lang: LANG, t, result, todaySend, todayKeep, todayLock, todayText, todayRec, todayOnce, todayOldOrder: () => oldOrder, transForms, transOk };
  // translate the page now, and everything the apps draw later
  if (DICT) {
    translate(document.body); translate(document.querySelector("title"));
    new MutationObserver(ms => ms.forEach(m => m.type === "characterData" ? trText(m.target) : m.type === "attributes" ? trAttr(m.target, m.attributeName) : m.addedNodes.forEach(translate)))
      .observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  document.addEventListener("DOMContentLoaded", reveal);
})();
