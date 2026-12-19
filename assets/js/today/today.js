/* =====================================================================
   Language Dojo — Today's activities
   Teacher: choose activities from any section, put them in order, then share
   them with a link or a QR code (projected on the board).
   Students: the link opens the list of activities; each one opens in its own
   section and a bar at the bottom of the page leads to the next one (site.js).

   The list lives entirely in the link: ?t=<title>&a=<activity>&a=<activity>…
   activity = code~route~label~title   (code: see sources.js; label "!mc" = DojoEx.TYPE.mc)
   Nothing is sent anywhere. The students' progress (activities done) is kept
   only in the browser tab (sessionStorage) and disappears when it is closed.
   ===================================================================== */
(function () {
  "use strict";
  const { esc, toast, catalog: C } = window.Dojo;
  const t = window.Dojo.t || (x => x);
  const ROOT = window.Dojo.ROOT || "../";
  const { SOURCES, CEFR } = window.DojoToday;
  const B = window.DojoBelts, EX = window.DojoEx;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICON = {
    grip: I('<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>'),
    up: I('<path d="m18 15-6-6-6 6"/>'), down: I('<path d="m6 9 6 6 6-6"/>'), x: I('<path d="M18 6 6 18M6 6l12 12"/>'),
    arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'), search: I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    qr: I('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>'),
    link: I('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    eye: I('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    check: I('<path d="M20 6 9 17l-5-5"/>'), edit: I('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>')
  };
  const res = id => C.resources.find(r => r.id === id);
  // only the sections published on the site
  const SECS = SOURCES.filter(s => { const r = res(s.id); return r && r.status === "available"; });
  const byCode = Object.fromEntries(SECS.map(s => [s.code, s])), byId = Object.fromEntries(SECS.map(s => [s.id, s]));
  const secTitle = id => (res(id) || {}).title || id;
  const bdot = l => l ? `<i class="bdot" style="background:${B.get(l).color}"></i>` : "";
  const beltTxt = l => l ? `${B.get(l).short} · ${CEFR[l]}` : "";

  /* ---------------- links ---------------- */
  const key = a => a.sec + "~" + a.r;
  const label = a => a.lk ? (EX.TYPE[a.lk] || a.label) : a.label;
  // where an activity opens, from the site root
  function href(a) {
    let page = res(a.sec).url, r = a.r;
    if (r.includes("/")) { const k = r.indexOf("/"); page = page.replace(/index\.html$/, "") + r.slice(0, k) + "/index.html"; r = r.slice(k + 1); }
    return ROOT + page + (r.includes("#") ? "?" + r : "#" + r);
  }
  const clean = s => String(s || "").replace(/~/g, "-").replace(/\s+/g, " ").trim();
  const encode = a => [byId[a.sec].code, a.r, a.lk ? "!" + a.lk : clean(a.label), clean(a.title)].join("~");
  function decode(s) {
    const [code, r, lab, ...rest] = String(s).split("~"), sec = byCode[code];
    if (!sec || !r) return null;
    const lk = lab && lab[0] === "!" ? lab.slice(1) : null;
    return { sec: sec.id, r, lk, label: lk ? (EX.TYPE[lk] || "") : (lab || ""), title: rest.join("-") };
  }
  // rec: ask the students' names and send their results (only when the Google Sheet is set up); code: identifies this lesson in the sheet;
  // once: one attempt only – every exercise can be done once and its first score is final
  function listURL(title, items, rec, code, once) {
    const q = new URLSearchParams(); if (title) q.set("t", title); if (rec && ENDPOINT) { q.set("r", "1"); if (code) q.set("l", code); } if (once) q.set("o", "1"); items.forEach(a => q.append("a", encode(a)));
    return new URL(ROOT + "today/?" + q.toString(), location.href).href;
  }

  const CFG = window.DOJO_TODAY_CONFIG || {}, ENDPOINT = /^https?:\/\//.test(CFG.endpoint || "") ? CFG.endpoint : "";
  const params = new URLSearchParams(location.search);
  const fromLink = params.getAll("a").map(decode).filter(Boolean);
  if (fromLink.length && !params.has("edit")) student(params.get("t") || "", fromLink);
  else planner();

  /* =================================================================
     STUDENT VIEW
     ================================================================= */
  function student(title, items) {
    const KEY = "dojo-today", sig = location.search;
    /* finishing later (this lesson only, nothing else of the site): the work is kept on this device under
       "dojo-today-save:<lesson>:<name|class>" (site.js, todayKeep) for 14 days. Opening the same link again and
       typing the same name and class brings it back; with the teacher's sheet, the scores already recorded there
       are brought back too, also on another device. */
    const SAVE = "dojo-today-save:", DAYS = 14;
    const fnv = str => { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h.toString(36); };
    const lid = fnv([params.get("l") || "", params.get("t") || "", ...params.getAll("a")].join("\n"));
    const norm = x => String(x || "").replace(/\s+/g, " ").trim().toLowerCase();
    const saveKey = st => SAVE + lid + ":" + (st ? norm(st.name) + "|" + norm(st.klass) : "-");
    const readSave = k => { try { const r = JSON.parse(localStorage.getItem(k) || "null"); return r && r.S && r.S.items && r.S.items.length === items.length ? r : null; } catch (e) { return null; } };
    const dropSave = k => { try { localStorage.removeItem(k); } catch (e) {} };
    try { // copies older than 14 days are removed
      const old = Date.now() - DAYS * 864e5, gone = [];
      for (let k = 0; k < localStorage.length; k++) { const key = localStorage.key(k); if (key && key.indexOf(SAVE) === 0) { let at = 0; try { at = JSON.parse(localStorage.getItem(key)).at || 0; } catch (e) {} if (at < old) gone.push(key); } }
      gone.forEach(dropSave);
    } catch (e) {}
    const clearLogs = () => { try { const ks = []; for (let k = 0; k < sessionStorage.length; k++) { const key = sessionStorage.key(k); if (key && key.indexOf("dojo-today-log:") === 0) ks.push(key); } ks.forEach(k => sessionStorage.removeItem(k)); } catch (e) {} };
    const fresh = () => ({ sig, list: location.href, title: title || "Today's activities", items: items.map(a => ({ href: new URL(href(a), location.href).href, label: label(a), title: a.title, sec: secTitle(a.sec) })), done: items.map(() => false), cur: -1,
      rec: params.get("r") === "1" ? ENDPOINT : "", code: params.get("l") || "", once: params.get("o") === "1", student: null, scores: [], opened: [], started: Date.now() });
    let S = null; try { S = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) {}
    const isNew = !S || S.sig !== sig; // this tab has just opened the link (nothing of this lesson in it yet)
    if (isNew) { S = fresh(); clearLogs(); }
    if (!S.rec && !S.save) S.save = saveKey(null); // no names asked: the work is kept under the link alone
    // no names asked: a copy of this lesson on this device is offered when the link is opened in a new tab (read before anything is saved)
    const r0 = isNew && !S.rec ? readSave(S.save) : null;
    // work saved on this device: activities done, or only answers written (not checked yet) in some activity
    const hasWork = r => !!r && (r.S.done.some(Boolean) || Object.values(r.logs || {}).some(l => Array.isArray(l) && l.length));
    const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (Dojo.todayKeep) Dojo.todayKeep(S); };
    // the saved work comes back into this tab: the list, the scores and the answers inside every activity
    const restore = r => {
      clearLogs();
      try { Object.keys(r.logs || {}).forEach(pg => sessionStorage.setItem("dojo-today-log:" + pg, JSON.stringify(r.logs[pg]))); } catch (e) {}
      const keep = { sig, list: location.href, rec: S.rec, code: S.code, once: S.once };
      S = Object.assign(r.S, keep); save();
    };
    const fmtDate = ms => { const d = new Date(ms || Date.now()); return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; };
    // the scores already in the teacher's sheet (another device, or this one after the copy was removed)
    const fromSheet = () => new Promise(resolve => {
      if (!S.rec || !S.student) return resolve(0);
      const ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(() => { if (ctl) ctl.abort(); resolve(0); }, 8000);
      fetch(S.rec, { method: "POST", body: JSON.stringify({ v: 1, ev: "resume", lesson: S.title, code: S.code || "", student: S.student.name, klass: S.student.klass || "" }), signal: ctl ? ctl.signal : undefined })
        .then(r => r.text()).then(txt => {
          clearTimeout(tm);
          let d = null; try { d = JSON.parse(txt); } catch (e) {} // an older script answers with plain text: nothing to bring back
          if (!d || !Array.isArray(d.results)) return resolve(0);
          let added = 0;
          // the activity: its number in the list, checked against its title (the teacher may have changed the order)
          const which = x => { const i = (+x.n || 0) - 1; if (S.items[i] && (!x.activity || S.items[i].title === x.activity)) return i; return S.items.findIndex(a => a.title === x.activity); };
          S.scores = S.scores || []; S.final = S.final || {}; S.sent = S.sent || {};
          d.results.forEach(x => {
            const i = which(x); if (i < 0 || !(+x.total > 0)) return;
            const sc = `${+x.score}/${+x.total}`;
            if (S.once) { const fk = i + "|" + (x.title || ""); if (!S.final[fk]) S.final[fk] = sc; }
            if (!S.done[i]) { S.done[i] = true; S.scores[i] = sc; added++; }
          });
          (d.texts || []).forEach(x => { const i = which(x); if (i < 0) return; S.sent[i] = true; if (!S.done[i]) { S.done[i] = true; added++; } });
          save(); resolve(added);
        }).catch(() => { clearTimeout(tm); resolve(0); });
    });
    // a saved copy was found: go on or start again
    const askResume = (r, k, then) => {
      const d = r.S.done.filter(Boolean).length;
      $("#view").innerHTML = `
        <div class="card td-name td-resume">
          <h2>Welcome back!</h2>
          <p>You started these activities on this device on <b translate="no">${fmtDate(r.S.started || r.at)}</b>.</p>
          <p class="td-resume-n"><b translate="no">${d}/${r.S.items.length}</b> <span>activities done</span></p>
          <div class="td-resume-b"><button type="button" class="btn primary lg" data-go>Continue where I left off ${ICON.arrow}</button>
          <button type="button" class="btn soft" data-new>Start again</button></div>
          ${r.S.student ? `<p class="td-resume-who"><span>Not you?</span> <button type="button" class="td-link" data-other>Use another name</button></p>` : ""}
        </div>`;
      $("[data-go]").onclick = () => { restore(r); then(true); };
      $("[data-new]").onclick = () => { dropSave(k); clearLogs(); const st = S.student; S = fresh(); S.student = st; S.save = k; save(); then(false); };
      const o = $("[data-other]"); if (o) o.onclick = () => { S.student = null; S.save = ""; askName(); };
    };
    // the saved copy is not overwritten before the student has chosen to go on or to start again
    if (hasWork(r0)) { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} } else save();
    if (window.Dojo && Dojo.todayLock) Dojo.todayLock();
    document.body.classList.add("td-student");
    $("#heroTitle").textContent = S.title; $("#heroTitle").setAttribute("translate", "no");
    $("#heroSub").textContent = "Do the activities in order. When you have finished one, press the Done button at the bottom of the page: it takes you to the next one.";
    document.title = `${S.title} · Language Dojo`;
    // results are sent to the teacher: first the student's name and class
    const askName = () => {
      const old = S.student || {};
      $("#view").innerHTML = `
        <form class="card td-name" id="nameForm" autocomplete="off">
          <h2>Before you start</h2>
          <p>Your teacher will see your name, the score of each exercise you check and the texts you send.</p>
          <label class="fl"><span>Name and surname</span><input id="sn" type="text" required maxlength="60" value="${esc(old.name || "")}" autocomplete="name"></label>
          <label class="fl"><span>Class</span><input id="sk" type="text" maxlength="20" value="${esc(old.klass || "")}" placeholder="e.g. 2N"></label>
          <button type="submit" class="btn primary lg">Start ${ICON.arrow}</button>
          <p class="td-resume-tip">Did you start these activities before? Type the same name and class: you go on where you left off.</p>
        </form>`;
      $("#sn").focus();
      $("#nameForm").addEventListener("submit", async e => {
        e.preventDefault();
        const name = $("#sn").value.replace(/\s+/g, " ").trim(), klass = $("#sk").value.replace(/\s+/g, " ").trim();
        if (name.length < 2) { $("#sn").focus(); return; }
        const st = { name, klass }, k = saveKey(st), same = S.save === k;
        S.student = st; S.save = k;
        const r = same ? null : readSave(k);
        // the work done so far in this tab goes with the new name, unless that name has its own saved work
        // "Start again" does not bring back the scores in the sheet, except with one attempt only (they are final)
        const goOn = async cont => {
          save();
          $("#view").innerHTML = `<div class="ws-loading">Looking for your work…</div>`;
          const n = cont === false && !S.once ? 0 : await fromSheet();
          draw();
          if (n) toast(n === 1 ? t("1 activity you had already done was found") : t(`${n} activities you had already done were found`));
        };
        if (r) askResume(r, k, goOn); else goOn();
      });
    };
    // the final page: the score of all the activities, in colour, with a message
    const band = p => p >= 85 ? ["top", "Excellent work!", "You really know this. Well done!"] : p >= 75 ? ["good", "Good job!", "Most of your answers are right: look again at the few mistakes."]
      : p >= 50 ? ["mid", "Keep training!", "You are on the right track. Read the explanations of your mistakes and try again."] : ["low", "You need more practice!", "Read the explanations under each answer carefully, then do the activities again."];
    const pctOf = x => { const m = /^(\d+)\/(\d+)$/.exec(x || ""); return m && +m[2] ? Math.round(+m[1] / +m[2] * 100) : null; };
    function summary(sc, tot) {
      const n = S.items.length;
      if (!tot) return `<div class="card td-end top"><div class="td-end-main"><div><h3>Well done!</h3><p>You have finished today's activities.</p></div></div></div>`;
      const p = Math.round(sc / tot * 100), [k, h, msg] = band(p);
      return `<div class="card td-end ${k}">
        <div class="td-end-main">
          <div class="td-ring" style="--p:${p}"><b>${p}%</b></div>
          <div><span class="td-end-k">Today's result</span><h3>${h}</h3><p>${msg}</p>
            <p class="td-end-n"><b>${sc}/${tot}</b> <span>correct answers</span> · <span>${n} ${n === 1 ? "activity" : "activities"} completed</span></p></div>
        </div>
        <ol class="td-end-list">${S.items.map((a, i) => { const q = pctOf(S.scores && S.scores[i]); return `<li><span translate="no">${esc(a.title)}</span><span class="td-end-s ${q == null ? "" : band(q)[0]}">${S.scores && S.scores[i] ? `${esc(S.scores[i])} · ${q}%` : "–"}</span></li>`; }).join("")}</ol>
      </div>`;
    }
    const draw = () => {
      if (S.rec && !S.student) return askName();
      const n = S.items.length, d = S.done.filter(Boolean).length, next = S.done.findIndex(x => !x);
      let sc = 0, tot = 0; (S.scores || []).forEach(x => { const m = /^(\d+)\/(\d+)$/.exec(x || ""); if (m) { sc += +m[1]; tot += +m[2]; } });
      $("#view").innerHTML = `
        <div class="td-prog"><div class="bar" aria-hidden="true"><span style="width:${Math.round(d / n * 100)}%;background:var(--ok)"></span></div><span class="sc">${d} of ${n} done</span>${tot ? `<span class="sc td-sofar"><span>Score so far</span> · <b>${Math.round(sc / tot * 100)}%</b> · ${sc}/${tot}</span>` : ""}</div>
        ${d === n ? summary(sc, tot) : ""}
        <ol class="td-list">${S.items.map((a, i) => `
          <li class="card td-item ${S.done[i] ? "done" : ""} ${i === next ? "next" : ""}">
            <button type="button" class="td-tick" data-tick="${i}" tabindex="-1" aria-label="${S.done[i] ? "Done" : "Activity " + (i + 1)}">${S.done[i] ? ICON.check : `<span>${i + 1}</span>`}</button>
            <a class="td-main" href="${esc(a.href)}" data-open="${i}">
              <span class="bt-type">${esc(a.label)}</span><b translate="no">${esc(a.title)}</b><small translate="no">${esc(a.sec)}</small>
            </a>
            ${S.scores && S.scores[i] ? `<span class="td-score" title="Your last score">${esc(S.scores[i])}</span>` : ""}
            <a class="btn ${i === next ? "primary" : "soft"} sm td-go" href="${esc(a.href)}" data-open="${i}">${S.done[i] ? "Open again" : "Start"} ${ICON.arrow}</a>
          </li>`).join("")}</ol>
        ${S.once ? `<p class="td-who td-once">${ICON.check}<span>Each exercise can be done only once: your first score is final.</span></p>` : ""}
        ${S.rec && S.student ? `<p class="td-who">${ICON.check}<span>Your results are sent to your teacher as <b translate="no">${esc(S.student.name)}</b>${S.student.klass ? ` <span translate="no">(${esc(S.student.klass)})</span>` : ""}.</span> <button type="button" class="td-link" data-name>Change</button></p>` : ""}
        <p class="td-teacher">Are you the teacher? <a href="${esc(location.pathname + location.search.replace(/^\?/, "?edit=1&"))}">${ICON.edit} Edit this list</a></p>`;
    };
    $("#view").addEventListener("click", e => {
      const tk = e.target.closest("[data-tick]");
      if (tk) return; // activities are marked as done by the bar at the bottom, once the answers are checked
      if (e.target.closest("[data-name]")) { askName(); return; }
      const o = e.target.closest("[data-open]");
      if (o) { S.cur = +o.dataset.open; save(); }
    });
    // coming back with the browser's Back button: show the ticks set on the other pages
    window.addEventListener("pageshow", e => { if (!e.persisted) return; try { const s = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (s && s.sig === sig) S = s; } catch (x) {} draw(); });
    if (hasWork(r0)) askResume(r0, S.save, () => draw());
    else draw();
  }

  /* =================================================================
     TEACHER VIEW: choose the activities
     ================================================================= */
  function planner() {
    const DRAFT = "dojo-today-draft";
    const newCode = () => { const c = "abcdefghjkmnpqrstuvwxyz23456789"; let x = ""; for (let i = 0; i < 5; i++) x += c[Math.floor(Math.random() * c.length)]; return x; };
    const st = { sec: SECS[0].id, f: { q: "", topic: "all", belt: "all" }, cache: {}, loading: {}, items: [], title: "", rec: true, once: false, code: newCode() };
    try { const d = JSON.parse(sessionStorage.getItem(DRAFT) || "null"); if (d) { st.items = d.items || []; st.title = d.title || ""; if (byId[d.sec]) st.sec = d.sec; if (d.rec === false) st.rec = false; st.once = !!d.once; if (d.code) st.code = d.code; } } catch (e) {}
    if (fromLink.length) { st.items = fromLink; st.title = params.get("t") || ""; st.rec = params.get("r") === "1"; st.once = params.get("o") === "1"; st.code = params.get("l") || newCode(); history.replaceState(null, "", location.pathname); }
    st.items = st.items.filter(a => byId[a.sec]);
    const save = () => { try { sessionStorage.setItem(DRAFT, JSON.stringify({ items: st.items, title: st.title, sec: st.sec, rec: st.rec, once: st.once, code: st.code })); } catch (e) {} };
    save();

    /* ---- loading a section (hidden page, ?ws=1) ---- */
    function frame(page, ready, extract) {
      return new Promise((resolve, reject) => {
        const fr = document.createElement("iframe");
        fr.className = "ws-frame"; fr.setAttribute("aria-hidden", "true"); fr.tabIndex = -1; fr.src = ROOT + page + "?ws=1";
        let tries = 0;
        const poll = () => {
          let w = null; try { w = fr.contentWindow; } catch (e) {}
          try { if (w && w.document.readyState === "complete" && ready(w)) { const out = extract(w); fr.remove(); resolve(out); return; } }
          catch (e) { fr.remove(); reject(e); return; }
          if (++tries > 150) { fr.remove(); reject(new Error("timeout")); return; }
          setTimeout(poll, 100);
        };
        fr.addEventListener("load", poll); $("#loader").appendChild(fr);
      });
    }
    function load(id) {
      if (st.cache[id]) return Promise.resolve(st.cache[id]);
      if (st.loading[id]) return st.loading[id];
      const s = byId[id];
      const p = s.kind === "frame" ? frame(res(id).url, s.ready, s.list) : s.kind === "custom" ? s.list(frame) : Promise.resolve(s.list());
      return (st.loading[id] = p.then(list => { list.forEach(a => { a.sec = id; }); st.cache[id] = list; return list; }, e => { delete st.loading[id]; throw e; }));
    }

    $("#heroTitle").textContent = "Today's activities";
    $("#heroSub").textContent = "Choose the activities for your lesson. The students open them with a link or a QR code and find them in order, one after the other.";
    // sections grouped by area, in the order of the site
    const areaName = id => ((C.areas || []).find(a => a.id === (res(id) || {}).area) || {}).name || "";
    const areas = [...new Set(SECS.map(s => areaName(s.id)))];
    $("#view").innerHTML = `
      <div class="ws-layout td-layout">
        <div class="ws-cat">
          <div class="ws-filters td-filters">
            <label class="td-sec"><span>Section</span><select id="fs" aria-label="Section">${areas.map(a => `<optgroup label="${esc(a)}">${SECS.filter(s => areaName(s.id) === a).map(s => `<option value="${s.id}" ${st.sec === s.id ? "selected" : ""}>${esc(secTitle(s.id))}</option>`).join("")}</optgroup>`).join("")}</select></label>
            <div class="td-sub" id="filters"></div>
          </div>
          <div id="catList" class="ws-list"><div class="ws-loading">Loading the activities…</div></div>
        </div>
        <aside class="ws-side card td-side" id="side"></aside>
      </div>
      <div class="td-qr" id="qr" hidden></div>`;
    $("#fs").addEventListener("change", e => { st.sec = e.target.value; st.f = { q: "", topic: "all", belt: "all" }; save(); drawCatalogue(); });
    drawSide(); drawCatalogue();

    const has = a => st.items.some(x => key(x) === key(a));
    function visible() {
      const q = st.f.q.trim().toLowerCase();
      return (st.cache[st.sec] || []).filter(a => (st.f.topic === "all" || a.topic === st.f.topic) && (st.f.belt === "all" || String(a.belt) === st.f.belt)
        && (!q || (a.title + " " + a.topic + " " + label(a) + " " + a.group).toLowerCase().includes(q)));
    }
    async function drawCatalogue() {
      const id = st.sec;
      $("#catList").innerHTML = `<div class="ws-loading">Loading the activities…</div>`; $("#filters").innerHTML = "";
      try { await load(id); } catch (e) { $("#catList").innerHTML = `<div class="card empty"><h3>This section could not be loaded</h3>Check your connection and try again.</div>`; return; }
      if (st.sec !== id) return;
      const list = st.cache[id], uniq = a => [...new Set(a)];
      const topics = uniq(list.map(a => a.topic)), belts = uniq(list.map(a => a.belt).filter(Boolean)).sort();
      $("#filters").innerHTML = `
        <label class="search">${ICON.search}<input id="fq" type="search" placeholder="Search" value="${esc(st.f.q)}" autocomplete="off" aria-label="Search the activities"></label>
        ${topics.length > 1 ? `<select id="ft" aria-label="Topic"><option value="all">All topics</option>${topics.map(t => `<option ${st.f.topic === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>` : ""}
        ${belts.length > 1 ? `<select id="fb" aria-label="Level"><option value="all">All levels</option>${belts.map(l => `<option value="${l}" ${st.f.belt === String(l) ? "selected" : ""}>${B.get(l).name} · ${CEFR[l]}</option>`).join("")}</select>` : ""}`;
      $("#fq").addEventListener("input", e => { st.f.q = e.target.value; drawList(); });
      if ($("#ft")) $("#ft").addEventListener("change", e => { st.f.topic = e.target.value; drawList(); });
      if ($("#fb")) $("#fb").addEventListener("change", e => { st.f.belt = e.target.value; drawList(); });
      drawList();
    }
    function drawList() {
      const list = visible();
      if (!list.length) { $("#catList").innerHTML = `<div class="card empty"><h3>Nothing found</h3>Change the search or the filters.</div>`; return; }
      const groups = [...new Set(list.map(a => a.group || ""))];
      $("#catList").innerHTML = groups.map(g => {
        const inG = list.filter(a => (a.group || "") === g), topics = [...new Set(inG.map(a => a.topic))];
        return `${g ? `<h3 class="ws-g">${esc(g)}</h3>` : ""}${topics.map(t => `<div class="ws-topic">${t && t !== g ? `<h4>${esc(t)}</h4>` : ""}${inG.filter(a => a.topic === t).map(a => `
          <label class="ws-row ${has(a) ? "on" : ""}"><input type="checkbox" data-k="${esc(key(a))}" ${has(a) ? "checked" : ""}>
            <span class="ws-t"><span class="bt-type">${esc(label(a))}</span><b translate="no">${esc(a.title)}</b></span>
            <span class="ws-m">${bdot(a.belt)}${beltTxt(a.belt)}</span></label>`).join("")}</div>`).join("")}`;
      }).join("");
      $("#catList").onchange = e => {
        const c = e.target.closest("input[data-k]"); if (!c) return;
        const a = st.cache[st.sec].find(x => key(x) === c.dataset.k);
        if (c.checked) { if (!has(a)) st.items.push({ sec: a.sec, r: a.r, lk: a.lk || null, label: a.label, title: a.title }); }
        else st.items = st.items.filter(x => key(x) !== key(a));
        c.closest(".ws-row").classList.toggle("on", c.checked); save(); drawSide();
      };
    }
    function drawSide() {
      const n = st.items.length;
      $("#side").innerHTML = `<div class="ws-side-h"><h3>Your lesson</h3><span class="ws-count">${n} ${n === 1 ? "activity" : "activities"}</span></div>
        <label class="fl td-title"><span>Title for the students</span><input id="tt" type="text" value="${esc(st.title)}" placeholder="e.g. 2N · Past simple" maxlength="60"></label>
        ${n ? `<ol class="ws-sel" id="sel">${st.items.map((a, i) => `<li draggable="true" data-i="${i}"><span class="grip" title="Drag to reorder">${ICON.grip}</span><span class="n">${i + 1}</span>
            <span class="ws-st"><span class="bt-type">${esc(label(a))}</span><b translate="no">${esc(a.title)}</b><small>${esc(secTitle(a.sec))}</small></span>
            <span class="ws-act"><button type="button" data-mv="-1" aria-label="Move up" ${i ? "" : "disabled"}>${ICON.up}</button><button type="button" data-mv="1" aria-label="Move down" ${i < n - 1 ? "" : "disabled"}>${ICON.down}</button><button type="button" data-rm aria-label="Remove">${ICON.x}</button></span></li>`).join("")}</ol>
          ${ENDPOINT ? `<label class="td-rec"><input type="checkbox" id="rec" ${st.rec ? "checked" : ""}><span><b>Ask the students' names and send their results to my Google Sheet</b><small>Lesson code in the sheet: <span translate="no">${esc(st.code)}</span></small></span></label>` : ""}
          <label class="td-rec"><input type="checkbox" id="once" ${st.once ? "checked" : ""}><span><b>One attempt only</b><small>The students cannot do an exercise again: their first score is final.</small></span></label>
          <div class="td-share">
            <button type="button" class="btn primary" data-act="qr">${ICON.qr} Show the QR code</button>
            <div class="td-share-2"><button type="button" class="btn soft sm" data-act="copy">${ICON.link} Copy the link</button><a class="btn soft sm" data-act="open" href="#" target="_blank" rel="noopener">${ICON.eye} Open as a student</a></div>
            <button type="button" class="td-clear" data-act="clear">Remove all</button>
          </div>`
        : `<p class="ws-empty">No activities yet. Tick the activities you want in the list: they will appear here, in order.</p>`}`;
      $("#tt").addEventListener("input", e => { st.title = e.target.value; save(); });
      if ($("#rec")) $("#rec").addEventListener("change", e => { st.rec = e.target.checked; save(); });
      if ($("#once")) $("#once").addEventListener("change", e => { st.once = e.target.checked; save(); });
      const sel = $("#sel");
      if (sel) {
        let drag = null;
        sel.addEventListener("dragstart", e => { const li = e.target.closest("li"); drag = +li.dataset.i; li.classList.add("drag"); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", String(drag)); } catch (x) {} });
        sel.addEventListener("dragend", e => { const li = e.target.closest("li"); if (li) li.classList.remove("drag"); $$(".over", sel).forEach(x => x.classList.remove("over")); });
        sel.addEventListener("dragover", e => { e.preventDefault(); const li = e.target.closest("li"); $$(".over", sel).forEach(x => x.classList.remove("over")); if (li) li.classList.add("over"); });
        sel.addEventListener("drop", e => { e.preventDefault(); const li = e.target.closest("li"); if (!li || drag === null) return; const [m] = st.items.splice(drag, 1); st.items.splice(+li.dataset.i, 0, m); drag = null; save(); drawSide(); });
        sel.addEventListener("click", e => {
          const li = e.target.closest("li"); if (!li) return; const i = +li.dataset.i;
          const mv = e.target.closest("[data-mv]"), rm = e.target.closest("[data-rm]");
          if (mv) { const j = i + +mv.dataset.mv; [st.items[i], st.items[j]] = [st.items[j], st.items[i]]; }
          else if (rm) st.items.splice(i, 1); else return;
          save(); drawSide(); if (st.cache[st.sec]) drawList();
        });
      }
      $("#side").onclick = e => {
        const a = e.target.closest("[data-act]"); if (!a) return;
        const link = listURL(st.title.trim(), st.items, st.rec, st.code, st.once);
        if (a.dataset.act === "open") { a.href = link; return; }
        if (a.dataset.act === "copy") copy(link);
        if (a.dataset.act === "qr") showQR(link);
        if (a.dataset.act === "clear") { st.items = []; st.code = newCode(); save(); drawSide(); if (st.cache[st.sec]) drawList(); }
      };
    }
    function copy(link) {
      const done = () => toast("Link copied");
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(link).then(done, () => fallback());
      else fallback();
      function fallback() { const t = document.createElement("textarea"); t.value = link; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch (e) { toast("Select the link and copy it"); } t.remove(); }
    }
    // full screen, for the projector: the title, a large QR code and the link
    function showQR(link) {
      const box = $("#qr");
      let code = ""; try { code = window.DojoQR.svg(link, { ecl: "L", border: 3, label: "QR code of the link" }); } catch (e) { code = `<p class="td-qr-err">The link is too long for a QR code: remove some activities.</p>`; }
      box.innerHTML = `<div class="td-qr-in" role="dialog" aria-modal="true" aria-label="QR code">
          <button type="button" class="td-qr-x" data-close aria-label="Close">${ICON.x}</button>
          <span class="eyebrow">Today's activities</span>
          <h2 translate="no">${esc(st.title.trim() || "Today's activities")}</h2>
          <div class="td-qr-code">${code}</div>
          <p class="td-qr-how">Scan the code with your phone or tablet, or open the link:</p>
          <div class="td-qr-link"><input type="text" readonly value="${esc(link)}" aria-label="Link"><button type="button" class="btn soft sm" data-copy>${ICON.link} Copy</button></div>
          <p class="td-qr-n">${st.items.length} ${st.items.length === 1 ? "activity" : "activities"}</p>
        </div>`;
      box.hidden = false; document.body.classList.add("td-noscroll");
      const close = () => { box.hidden = true; box.innerHTML = ""; document.body.classList.remove("td-noscroll"); document.removeEventListener("keydown", onKey); };
      const onKey = e => { if (e.key === "Escape") close(); };
      document.addEventListener("keydown", onKey);
      box.onclick = e => { if (e.target === box || e.target.closest("[data-close]")) close(); if (e.target.closest("[data-copy]")) copy(link); };
      box.querySelector("input").addEventListener("focus", e => e.target.select());
      box.querySelector("[data-close]").focus();
    }
  }
  window.__today = { href, encode, decode, listURL }; // used by automated tests
})();
