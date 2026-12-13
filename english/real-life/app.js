/* =====================================================================
   Real-Life English & Dialogues — interface
   One lesson = one recorded conversation and seven steps (A–G, see data/core.js).
   Audio: one recording per line of the dialogue (data/audio.js, made by tools/audio),
   so a line can be replayed on its own and followed in the text; until a recording
   exists the browser voice reads the line. Nothing is saved or sent, except the scores
   of Today's activities (Dojo.result).
   ===================================================================== */
(function () {
  "use strict";
  const { esc, toast } = window.Dojo;
  const B = window.DojoBelts, EX = window.DojoEx, RL = window.RL;
  const LESSONS = RL.lessons, BANDS = RL.bands;
  const AUDIO = window.RL_AUDIO || {};
  const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICON = {
    back: I('<path d="M19 12H5M11 18l-6-6 6-6"/>'), arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    check: I('<path d="M20 6 9 17l-5-5"/>'), x: I('<path d="M18 6 6 18M6 6l12 12"/>'),
    restart: I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    play: I('<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>'), pause: I('<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>'),
    prev: I('<path d="M6 5v14M19 5 9 12l10 7z"/>'), next: I('<path d="M18 5v14M5 5l10 7-10 7z"/>'),
    sound: I('<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>'),
    clock: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    print: I('<path d="M7 9V3h10v6M7 18H4v-7h16v7h-3"/><path d="M7 14h10v7H7z"/>'),
    eye: I('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    speak: I('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'),
    alert: I('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>'), target: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>')
  };

  /* the seven steps of a lesson */
  const STEPS = [
    ["dialogue", "A", "The Dialogue", "Dialogue"],
    ["listening", "B", "Listening Comprehension", "Listening"],
    ["vocabulary", "C", "Vocabulary in Context", "Vocabulary"],
    ["expressions", "D", "Useful Expressions & Communicative Functions", "Expressions"],
    ["natural", "E", "Phrasal Verbs, Idioms & Natural English", "Natural English"],
    ["practice", "F", "Language Practice", "Practice"],
    ["roleplay", "G", "Role Play – Your Turn to Speak", "Role play"]
  ];
  const stepIdx = k => STEPS.findIndex(s => s[0] === k);
  const bandOf = l => BANDS.find(b => b.id === l.band) || BANDS[0];
  const bandChip = id => { const b = BANDS.find(x => x.id === id) || { level: 2 }; return `<span class="belt-chip"><i style="background:${B.get(b.level).color}"></i><span translate="no">${esc(id)}</span></span>`; };
  // the three level tabs: A2 (with A2+), B1 (with B1+), B2
  const TABLV = [["a2", "A2", ["A2", "A2+"]], ["b1", "B1", ["B1", "B1+"]], ["b2", "B2", ["B2"]]];
  const tabOfBand = id => (TABLV.find(t => t[2].includes(id)) || TABLV[0])[0];
  const plain = s => String(s).replace(/[{}]/g, "");
  // what is read aloud for a word or expression (same rule as tools/audio/build_jobs.js)
  const spoken = t => plain(t).replace(/\s*\([^)]*\)/g, "").replace(/\s*\+\s*-?[a-z-]+/gi, "").replace(/([.?!])\s+\/\s+/g, "$1 ").replace(/\s+\/\s+/g, ", ").replace(/\s+/g, " ").trim();
  const marked = s => esc(s).replace(/\{([^}]+)\}/g, '<mark class="kx">$1</mark>');
  const words = l => l.lines.reduce((n, [, t]) => n + (plain(t).match(/[A-Za-z0-9’'-]+/g) || []).length, 0);

  /* ---------------- answer checking (as in Skill Development) ---------------- */
  function variants(s) {
    s = String(s || "").toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/[“”"]/g, "").replace(/\s+/g, " ").trim().replace(/[.!?,;:]+$/g, "").trim();
    s = s.replace(/[,;:]/g, "").replace(/\blet's\b/g, "let us").replace(/\bwon't\b/g, "will not").replace(/\bcan't\b/g, "cannot").replace(/\bcan not\b/g, "cannot").replace(/\bshan't\b/g, "shall not").replace(/n't\b/g, " not")
      .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will");
    let out = [s];
    for (const [re, a, b] of [[/'s\b/, " is", " has"], [/'d\b/, " had", " would"]])
      while (out.length < 64 && out.some(x => re.test(x))) out = out.flatMap(x => re.test(x) ? [x.replace(re, a), x.replace(re, b)] : [x]);
    return out.map(x => x.replace(/\s+/g, " ").trim());
  }
  const accepts = (list, given) => { const g = variants(given); return !!String(given || "").trim() && list.some(a => variants(a).some(v => g.includes(v))); };

  /* =====================================================================
     AUDIO: the recording of each line (data/audio.js: "lesson:line" → file),
     or the browser voice while the recording does not exist yet.
     Short phrases (vocabulary, expressions) are recorded with one voice: "x:" + text in lower case.
     ===================================================================== */
  const player = new Audio(); player.preload = "auto";
  const FEMALE = /Sonia|Ada|Libby|Abbi|Bella|Hollie|Maisie|Olivia|Emily|Ava|Jenny|Natasha|Aria|Clara|Molly/;
  let voices = [];
  const loadVoices = () => { try { voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); } catch (e) {} };
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  // a browser voice for a speaker: British first, different for each speaker when possible
  function ttsVoice(azure, n) {
    if (!voices.length) return null;
    const gb = voices.filter(v => /GB/i.test(v.lang)), pool = gb.length ? gb : voices;
    const fem = FEMALE.test(azure || "");
    const guess = pool.filter(v => fem ? /female|woman|Sonia|Libby|Kate|Serena|Susan|Hazel|Martha|Stephanie|Fiona|Moira|Tessa|Karen|Samantha/i.test(v.name) : /male|man|Ryan|Daniel|Arthur|Oliver|George|Thomas|Rishi|Alex|Fred/i.test(v.name) && !/female/i.test(v.name));
    const list = guess.length ? guess : pool;
    return list[n % list.length];
  }
  let audioToken = 0;
  function stopAll() { audioToken++; try { player.pause(); } catch (e) {} if (window.speechSynthesis) speechSynthesis.cancel(); $$(".spk.playing").forEach(b => b.classList.remove("playing")); }
  // play one clip; resolves when it ends (or is stopped)
  function playClip(file, text, azure, n, rate) {
    return new Promise(resolve => {
      const my = audioToken;
      const tts = () => {
        if (my !== audioToken) return resolve(false);
        if (!window.speechSynthesis) { toast("Audio is not available in this browser."); return resolve(false); }
        const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; const v = ttsVoice(azure, n); if (v) u.voice = v;
        u.rate = .92 * rate; u.onend = () => resolve(my === audioToken); u.onerror = () => resolve(false); speechSynthesis.speak(u);
      };
      if (!file) return tts();
      player.src = "audio/" + file; player.playbackRate = rate;
      player.onended = () => resolve(my === audioToken); player.onerror = tts;
      const p = player.play(); if (p && p.catch) p.catch(err => { if (err && err.name === "NotAllowedError") resolve(false); else tts(); });
    });
  }
  const lineFile = (l, i) => AUDIO[`${l.id}:${i}`];
  const missingAudio = l => l.lines.some((x, i) => !lineFile(l, i));
  // a short phrase (expression, word): its own recording or the browser voice
  function sayPhrase(text, btn) {
    stopAll(); const t = plain(text);
    if (btn) btn.classList.add("playing");
    playClip(AUDIO["x:" + t.toLowerCase()], spoken(t), "en-GB-AdaMultilingualNeural", 0, 1).then(() => btn && btn.classList.remove("playing"));
  }
  const spk = (text, label = "Listen") => `<button type="button" class="spk" data-say="${esc(plain(text))}" aria-label="${label}: ${esc(plain(text))}" title="${label}">${ICON.sound}</button>`;

  /* ---------- the dialogue player (one per page) ----------
     state: line being played, playing or not, speed, text visible or not, key expressions highlighted */
  const P = { l: null, i: 0, playing: false, rate: 1, root: null, once: false };
  const speakers = l => Object.keys(l.speakers);
  const spIndex = (l, sp) => speakers(l).indexOf(sp);
  function playerHtml(l, mode) {
    const sps = speakers(l);
    return `<div class="dlg-player ${mode}" id="dlgPlayer">
      <div class="pl-ctrl">
        <button type="button" class="pl-btn" data-pl="prev" aria-label="Previous line" title="Previous line">${ICON.prev}</button>
        <button type="button" class="pl-main" data-pl="toggle" aria-label="Play">${ICON.play}</button>
        <button type="button" class="pl-btn" data-pl="next" aria-label="Next line" title="Next line">${ICON.next}</button>
        <div class="pl-info"><b class="pl-now">Play the conversation</b><span class="pl-count">${l.lines.length} lines</span></div>
        <div class="seg pl-rate" role="group" aria-label="Speed"><button type="button" data-rate="1" class="on">Normal</button><button type="button" data-rate="0.8">Slower</button></div>
      </div>
      <div class="pl-track" aria-hidden="true">${l.lines.map(([sp], i) => `<i data-i="${i}" class="s${spIndex(l, sp) % 3}"></i>`).join("")}</div>
      ${missingAudio(l) ? `<p class="pl-note">The recordings of this conversation are being prepared: for now your browser's voice reads it.</p>` : ""}
      <span class="sr-only" aria-live="polite" id="plLive"></span></div>`;
  }
  function plDraw() {
    const r = P.root; if (!r || !P.l) return;
    const pl = $("#dlgPlayer", r); if (!pl) return;
    $(".pl-main", pl).innerHTML = P.playing ? ICON.pause : ICON.play;
    $(".pl-main", pl).setAttribute("aria-label", P.playing ? "Pause" : "Play");
    const [sp] = P.l.lines[P.i];
    $(".pl-now", pl).textContent = P.playing || P.once ? `${sp}` : window.Dojo.t("Play the conversation");
    $(".pl-now", pl).setAttribute("translate", P.playing || P.once ? "no" : "yes");
    $(".pl-count", pl).textContent = P.playing || P.once ? `Line ${P.i + 1} of ${P.l.lines.length}` : `${P.l.lines.length} lines`;
    $$(".pl-track i", pl).forEach((x, j) => { x.classList.toggle("now", j === P.i && (P.playing || P.once)); x.classList.toggle("past", j < P.i && (P.playing || P.once)); });
    $$(".ln", r).forEach(x => x.classList.toggle("now", +x.dataset.i === P.i && P.playing));
  }
  async function plRun(from, single) {
    stopAll(); const my = audioToken;
    P.i = from; P.playing = true; P.once = true; plDraw();
    for (let i = from; i < P.l.lines.length; i++) {
      P.i = i; plDraw();
      const ln = $(`.ln[data-i="${i}"]`, P.root);
      if (ln && !ln.closest("[hidden]") && $("#dlgFollow", P.root) && $("#dlgFollow", P.root).checked) ln.scrollIntoView({ block: "nearest", behavior: "smooth" });
      const [sp, text] = P.l.lines[i];
      const ok = await playClip(lineFile(P.l, i), plain(text), (P.l.speakers[sp] || {}).voice, spIndex(P.l, sp), P.rate);
      if (!ok || my !== audioToken) return;
      if (single) break;
      await new Promise(r => setTimeout(r, 380 / P.rate));
      if (my !== audioToken) return;
    }
    P.playing = false; if (!single && P.i >= P.l.lines.length - 1) { P.i = 0; P.once = false; } plDraw();
  }
  function plStop() { stopAll(); P.playing = false; plDraw(); }
  function bindPlayer(root, l) {
    P.l = l; P.root = root; P.i = 0; P.playing = false; P.once = false;
    plDraw();
  }
  document.addEventListener("click", e => {
    const s = e.target.closest("[data-say]"); if (s) { e.preventDefault(); P.playing = false; plDraw(); sayPhrase(s.dataset.say, s); return; }
    const b = e.target.closest("[data-pl]"); if (b && P.l) {
      const a = b.dataset.pl;
      if (a === "toggle") { if (P.playing) plStop(); else plRun(P.i); }
      else if (a === "prev") plRun(P.once ? Math.max(0, P.i - 1) : 0, true);
      else if (a === "next") plRun(P.once ? Math.min(P.l.lines.length - 1, P.i + 1) : 0, true);
      else if (a === "line") { plRun(+b.dataset.i, true); }
      else if (a === "from") { plRun(+b.dataset.i); }
      return;
    }
    const r = e.target.closest("[data-rate]"); if (r && P.l) { P.rate = +r.dataset.rate; $$("[data-rate]").forEach(x => x.classList.toggle("on", x === r)); player.playbackRate = P.rate; }
  });

  /* ---------------- router ---------------- */
  $("#tabs").innerHTML = [["home", "The path"], ...TABLV.map(t => [t[0], t[1]]), ["roleplays", "Role plays"]].map(([k, l]) => `<a class="tab" href="#${k}" data-tab="${k}">${l}</a>`).join("");
  const view = () => $("#view");
  let curLesson = null;
  function route() {
    stopAll(); P.l = null; P.playing = false;
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, "")) || "home";
    // #l-<lesson>:<step> (a slash is also accepted, but Today's activities reads a slash as a folder)
    const m = /^l-([a-z0-9-]+?)(?:[:\/]([a-z]+))?$/.exec(h);
    const lesson = m && byId[m[1]];
    const tab = lesson ? tabOfBand(lesson.band) : ["home", "roleplays", ...TABLV.map(t => t[0])].includes(h) ? h : "home";
    $$(".tab").forEach(a => { const on = a.dataset.tab === tab; a.classList.toggle("active", on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    window.Dojo.toView();
    curLesson = null;
    if (lesson) return renderLesson(lesson, stepIdx(m[2]) >= 0 ? m[2] : "dialogue");
    if (tab === "roleplays") return renderRoleIndex();
    if (tab === "home") return renderHome();
    return renderLevel(TABLV.find(t => t[0] === tab));
  }
  window.addEventListener("hashchange", route);

  /* ---------------- lesson rows ---------------- */
  const num = l => LESSONS.indexOf(l) + 1;
  const lessonRow = l => window.Dojo.row({ href: `#l-${l.id}`, badge: `<span translate="no">${num(l)}</span>`, color: B.get(bandOf(l).level).color, title: esc(l.title), notr: true,
    sub: `<span translate="no">${l.skills.map(esc).join(" · ")}</span>`, meta: `${bandChip(l.band)}<span class="rl-th">${esc(l.theme)}</span>` });

  /* ---------------- THE PATH (overview) ---------------- */
  function renderHome() {
    view().innerHTML = `
      <div class="vhead"><p>Every lesson starts from a conversation in a real situation. You listen, understand, collect the words and expressions people actually use, practise them, and then get ready to have a similar conversation in class, without a script.</p></div>
      <ol class="rl-steps" aria-label="The steps of every lesson">${STEPS.map(([k, L, , s]) => `<li><span class="sl">${L}</span><span>${s}</span></li>`).join("")}</ol>
      ${BANDS.filter(b => LESSONS.some(l => l.band === b.id)).map(b => `<section class="band" id="band-${esc(b.id.replace("+", "p"))}">
        <div class="band-h">${bandChip(b.id)}<h3>${esc(b.name)}</h3></div><p class="band-d">${esc(b.desc)}</p>
        ${window.Dojo.list(LESSONS.filter(l => l.band === b.id).map(lessonRow))}</section>`).join("")}`;
  }
  function renderLevel(t) {
    const bands = BANDS.filter(b => t[2].includes(b.id) && LESSONS.some(l => l.band === b.id));
    view().innerHTML = `<div class="vhead"><h2>Level ${esc(t[1])}</h2></div>` + bands.map(b => `<section class="band">
      <div class="band-h">${bandChip(b.id)}<h3>${esc(b.name)}</h3></div><p class="band-d">${esc(b.desc)}</p>
      ${LESSONS.filter(l => l.band === b.id).map(l => `<a class="card card-link les-card" href="#l-${esc(l.id)}">
        <span class="lc-n" style="background:${B.get(b.level).color}" translate="no">${num(l)}</span>
        <span class="lc-b"><span class="lc-top"><span class="rl-th">${esc(l.theme)}</span><span class="tk-time">${ICON.clock}${l.time} min</span></span>
          <b translate="no">${esc(l.title)}</b><span class="lc-sit" translate="no">${esc(l.situation)}</span>
          <span class="lc-sk"><span class="lc-skl">You will learn to</span> <span translate="no">${l.skills.map(esc).join(" · ")}</span></span></span></a>`).join("")}</section>`).join("");
  }

  /* ---------------- ROLE PLAYS (all of them, for the class) ---------------- */
  function renderRoleIndex() {
    view().innerHTML = `<div class="vhead"><h2>Role plays</h2><p>Every role play of the path, for speaking in pairs or small groups. Open one to see the role cards; each student can show only their own card.</p></div>`
      + BANDS.filter(b => LESSONS.some(l => l.band === b.id)).map(b => `<div class="lv-head">${bandChip(b.id)} <span class="band-n">${esc(b.name)}</span></div>`
        + window.Dojo.list(LESSONS.filter(l => l.band === b.id).flatMap(l => l.roleplays.map((r, i) => window.Dojo.row({ href: `#l-${l.id}:roleplay`, badge: ICON.speak, color: B.get(b.level).color, title: esc(r.title), notr: true,
          sub: `<span translate="no">${esc(l.title)}</span> · ${r.roles.length} students`, meta: "" }))))).join("");
  }

  /* ---------------- LESSON ---------------- */
  function renderLesson(l, step) {
    curLesson = l;
    const k = stepIdx(step), b = bandOf(l), i = LESSONS.indexOf(l);
    const prevL = LESSONS[i - 1], nextL = LESSONS[i + 1];
    const tabK = tabOfBand(l.band);
    const [, L, name] = STEPS[k];
    const nav = `<nav class="stepper" aria-label="Steps of the lesson">${STEPS.map(([s, SL, , short], j) => `<a href="#l-${l.id}:${s}" class="${j === k ? "on" : j < k ? "done" : ""}"${j === k ? ' aria-current="step"' : ""}><span class="sl">${SL}</span><span class="st">${short}</span></a>`).join("")}</nav>`;
    const nextStep = STEPS[k + 1], prevStep = STEPS[k - 1];
    const foot = `<div class="step-foot">
      ${prevStep ? `<a class="btn soft" href="#l-${l.id}:${prevStep[0]}">${ICON.back}<span><span class="sl">${prevStep[1]}</span> ${prevStep[3]}</span></a>` : prevL ? `<a class="btn soft" href="#l-${prevL.id}">${ICON.back}<span>Previous lesson</span></a>` : "<span></span>"}
      ${nextStep ? `<a class="btn ink" href="#l-${l.id}:${nextStep[0]}"><span>Next: <span class="sl">${nextStep[1]}</span> ${nextStep[3]}</span>${ICON.arrow}</a>`
        : nextL ? `<a class="btn ink" href="#l-${nextL.id}"><span>Next lesson: <span translate="no">${esc(nextL.title)}</span></span>${ICON.arrow}</a>` : ""}</div>`;
    view().innerHTML = `<a class="back" href="#${tabK}">${ICON.back} Level ${esc(TABLV.find(t => t[0] === tabK)[1])}</a>
      <div class="les-head">
        <div class="tk-chips">${bandChip(l.band)}<span class="rl-th">${esc(l.theme)}</span><span class="tk-time">${ICON.clock}${l.time} min</span><span class="les-n">Lesson ${num(l)} of ${LESSONS.length}</span></div>
        <h2 translate="no">${esc(l.title)}</h2></div>
      ${nav}
      <div class="step-h"><span class="sl big">${L}</span><h3>${name}</h3></div>
      <div id="stepBody"></div>${foot}`;
    const body = $("#stepBody");
    ({ dialogue: stepDialogue, listening: stepListening, vocabulary: stepVocab, expressions: stepExpr, natural: stepNatural, practice: stepPractice, roleplay: stepRole })[step](l, body);
    const on = $(".stepper .on"); if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
  }

  /* ----- A · the dialogue ----- */
  const people = l => `<div class="cast">${speakers(l).map((sp, j) => `<div class="who s${j % 3}"><span class="av" aria-hidden="true">${esc(sp[0])}</span><span><b translate="no">${esc(sp)}</b><span translate="no">${esc(l.speakers[sp].role)}</span></span></div>`).join("")}</div>`;
  const transcript = (l, opts = {}) => `<div class="dlg${opts.cls ? " " + opts.cls : ""}" id="dlgText" translate="no">${l.lines.map(([sp, t], i) => `
      <div class="ln s${spIndex(l, sp) % 3}" data-i="${i}"><button type="button" class="ln-play" data-pl="line" data-i="${i}" aria-label="Listen to line ${i + 1}" title="Listen to this line">${ICON.sound}</button><span class="ln-sp">${esc(sp)}</span><span class="ln-t">${marked(t)}</span></div>`).join("")}</div>`;
  function stepDialogue(l, box) {
    box.innerHTML = `<div class="sit card"><p class="sit-t" translate="no">${esc(l.situation)}</p>${people(l)}
        <p class="sit-sk"><b>You will learn to</b> <span translate="no">${l.skills.map(esc).join(" · ")}</span></p></div>
      <div class="dlg-wrap">
        <div class="dlg-steps">
          <p><span class="n">1</span><span>Listen to the whole conversation without reading. Who are the people? What do they want?</span></p>
          <p><span class="n">2</span><span>Listen again and follow the text. Tap a line to hear it again.</span></p>
          <p><span class="n">3</span><span>Show the key expressions: you will study them in the next steps.</span></p></div>
        ${playerHtml(l, "full")}
        <div class="dlg-opts">
          <label class="sw"><input type="checkbox" id="dlgShow"><span>Show the text</span></label>
          <label class="sw"><input type="checkbox" id="dlgKeys"><span>Key expressions</span></label>
          <label class="sw"><input type="checkbox" id="dlgFollow" checked><span>Follow the audio</span></label>
          <span class="dlg-wc">${words(l)} words</span></div>
        <div id="dlgHidden" class="dlg-hidden"><p>The text is hidden: listen first.</p><button type="button" class="btn soft sm" data-act="show-text">${ICON.eye} Show the text</button></div>
        <div id="dlgBox" hidden>${transcript(l)}</div>
      </div>`;
    bindPlayer(box, l);
    const show = v => { $("#dlgBox").hidden = !v; $("#dlgHidden").hidden = v; $("#dlgShow").checked = v; };
    show(!!RLstate.shown[l.id]);
    $("#dlgShow").addEventListener("change", e => { RLstate.shown[l.id] = e.target.checked; show(e.target.checked); });
    $("#dlgKeys").addEventListener("change", e => $("#dlgText").classList.toggle("keys", e.target.checked));
    box.addEventListener("click", e => { if (e.target.closest("[data-act=show-text]")) { RLstate.shown[l.id] = true; show(true); } });
  }
  // remembered while the page is open: the text of a dialogue already shown once
  const RLstate = { shown: {} };

  /* ----- B · listening comprehension ----- */
  function stepListening(l, box) {
    box.innerHTML = `<p class="step-intro">Listen to the conversation as many times as you need, then do the activities. Check your answers after each one: the transcript opens when you have checked at least one activity.</p>
      <div class="lis-grid"><div class="lis-side">${playerHtml(l, "compact")}
        <button class="btn soft sm" type="button" data-act="transcript" id="trBtn" disabled>Show transcript</button>
        <div id="trBox" hidden>${transcript(l, { cls: "small keys-off" })}</div></div>
      <div class="lis-main">${l.listening.map((a, i) => activityHtml(l, a, "lis", i)).join("")}</div></div>`;
    bindPlayer(box, l);
    bindActivities(box, l, l.listening, "lis", () => { $("#trBtn").disabled = false; });
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-act=transcript]"); if (!b) return;
      const tr = $("#trBox"); tr.hidden = !tr.hidden; b.textContent = tr.hidden ? "Show transcript" : "Hide transcript";
    });
  }

  /* ----- C · vocabulary ----- */
  function stepVocab(l, box) {
    box.innerHTML = `<p class="step-intro">The words worth learning from this conversation, with their meaning in this situation. Listen to them and read the extra example: it shows the word in another context.</p>
      <div class="voc">${l.vocab.map(([en, it, ctx, ex]) => `<div class="voc-i card">
        <div class="voc-h">${spk(en)}<b translate="no">${esc(en)}</b><span class="voc-it" translate="no">${esc(it)}</span></div>
        <p class="voc-c" translate="no">${esc(ctx)}</p>${ex ? `<p class="voc-ex" translate="no">${marked(ex)}</p>` : ""}</div>`).join("")}</div>`;
  }

  /* ----- D · useful expressions and communicative functions ----- */
  function stepExpr(l, box) {
    box.innerHTML = `<p class="step-intro">The language people use to do things with words: offer, ask, refuse, suggest, complain… Each group gives you more than one way to do the same thing, so you can choose the one that fits the situation.</p>
      <div class="fns">${l.expressions.map((f, i) => `<section class="fn card">
        <h4><span class="fn-n">${i + 1}</span><span translate="no">${esc(f.fn)}</span></h4>
        <p class="fn-note" translate="no">${esc(f.note)}</p>
        <ul class="fn-list">${f.items.map(([x, c]) => `<li>${spk(x)}<span class="fx" translate="no">${marked(x)}</span>${c ? `<span class="fc" translate="no">${esc(c)}</span>` : ""}</li>`).join("")}</ul></section>`).join("")}</div>`;
  }

  /* ----- E · phrasal verbs, idioms and natural English ----- */
  function stepNatural(l, box) {
    box.innerHTML = `<p class="step-intro">The phrasal verbs, idioms, collocations and spoken formulas that make the conversation sound natural.</p>
      <div class="nat">${l.natural.map(([x, kind, mean, ctx, it, ex]) => `<div class="nat-i card">
        <div class="nat-h">${spk(x)}<b translate="no">${esc(x)}</b><span class="nat-k">${esc(kind)}</span></div>
        <p class="nat-m" translate="no">${esc(mean)}</p>
        <dl><div><dt>In the dialogue</dt><dd translate="no">${marked(ctx)}</dd></div>${it ? `<div><dt>In Italian</dt><dd translate="no">${esc(it)}</dd></div>` : ""}<div><dt>Another example</dt><dd translate="no" class="nat-ex">${marked(ex)}</dd></div></dl></div>`).join("")}</div>`;
  }

  /* ----- F · language practice ----- */
  function stepPractice(l, box) {
    box.innerHTML = `<p class="step-intro">Use the expressions of the lesson in new situations. Check each activity and read the explanations.</p>
      <div class="pr-acts">${l.practice.map((a, i) => activityHtml(l, a, "pr", i)).join("")}</div>`;
    bindActivities(box, l, l.practice, "pr");
  }

  /* ----- G · role play ----- */
  function stepRole(l, box) {
    box.innerHTML = `<div class="rp-how card"><h4>Before you speak</h4><ol>
        <li>Work in pairs (or in a group, if the role play has more roles). Decide who is who.</li>
        <li>Read only your own card. Take two minutes to plan what you want to say: write a few key words, not sentences.</li>
        <li>Look back at the expressions of steps D and E and choose three or four you want to use.</li>
        <li>Have the conversation without reading. When your teacher announces the complication, react to it: that is the point.</li>
        <li>Then swap roles, or try the variant.</li></ol></div>
      ${l.roleplays.map((r, i) => `<section class="rp card" data-rp="${i}">
        <div class="rp-top"><h4 translate="no">${esc(r.title)}</h4>
          <div class="rp-tools"><div class="seg rp-who" role="group" aria-label="Show the cards">${r.roles.map((x, j) => `<button type="button" data-who="${j}">${String.fromCharCode(65 + j)}</button>`).join("")}<button type="button" data-who="all" class="on">All</button></div>
          <button type="button" class="btn soft sm" data-act="print" data-rp="${i}">${ICON.print} Print</button></div></div>
        <p class="rp-sit" translate="no">${esc(r.situation)}</p>
        <p class="rp-goal">${ICON.target}<span><b>Goal</b> <span translate="no">${esc(r.goal)}</span></span></p>
        <div class="rp-roles">${r.roles.map((x, j) => `<div class="rp-role" data-role="${j}"><div class="rp-rh"><span class="rp-l">${String.fromCharCode(65 + j)}</span><b translate="no">${esc(x.name)}</b></div>
          <ul translate="no">${x.brief.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
          ${x.secret ? `<p class="rp-sec"><b>Only you know</b> <span translate="no">${esc(x.secret)}</span></p>` : ""}</div>`).join("")}</div>
        ${r.twist ? `<p class="rp-twist">${ICON.alert}<span><b>The complication · for the teacher</b> <span translate="no">${esc(r.twist)}</span></span></p>` : ""}
        <div class="rp-lang"><b>Language you can use</b><ul translate="no">${r.language.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        ${r.variant ? `<div class="rp-var"><b>Variant</b> <span translate="no">${esc(r.variant)}</span></div>` : ""}</section>`).join("")}`;
    box.addEventListener("click", e => {
      const w = e.target.closest("[data-who]");
      if (w) { const s = w.closest(".rp"); $$("[data-who]", s).forEach(x => x.classList.toggle("on", x === w)); $$(".rp-role", s).forEach(x => { x.hidden = w.dataset.who !== "all" && x.dataset.role !== w.dataset.who; }); const tw = $(".rp-twist", s); if (tw) tw.hidden = w.dataset.who !== "all"; return; }
      const p = e.target.closest("[data-act=print]");
      if (p) { const s = p.closest(".rp"); $$(".rp").forEach(x => x.classList.toggle("print-me", x === s)); $$("[data-who=all]", s).forEach(x => x.click()); document.body.classList.add("rl-print"); window.print(); setTimeout(() => document.body.classList.remove("rl-print"), 500); }
    });
  }

  /* =====================================================================
     ACTIVITIES (listening and practice)
     ===================================================================== */
  const KIND = { mc: "mc", tf: "trueFalse", match: "matching", gaps: "gaps", order: "rebuild", rewrite: "transform" };
  const LIS = { mc: "listeningMC", tf: "listeningTF", match: "listeningMatch", gaps: "listeningGaps" };
  const typeLabel = (a, where) => EX.TYPE[a.kind || (where === "lis" ? LIS[a.type] : KIND[a.type])] || EX.TYPE[KIND[a.type]] || "Practice";
  const INSTR = {
    mc: "Choose the best answer.", tf: "Decide whether each statement is true or false.", match: "Match each item with the right option.",
    gaps: "Complete the sentences with the missing words.", order: "Put the lines of the conversation in the right order: tap them one after the other.",
    rewrite: "Write your answer, then check it."
  };
  const items = a => a.type === "order" ? [a.items] : a.items;
  function activityHtml(l, a, where, n) {
    const id = `${where}${n}`;
    const instr = a.instr || (a.type === "tf" && a.ns ? "Decide whether each statement is true, false, or if the speakers don't say." : INSTR[a.type]);
    let body = "";
    if (a.type === "mc") body = a.items.map(([q, opts], i) => `<div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${i + 1}</span><span>${marked(q)}</span></p>
      <div class="ch" translate="no">${shuffle(opts.map((o, j) => j)).map((j, pos) => `<button type="button" class="chb" data-o="${j}"><span class="k">${"ABCD"[pos]}</span><span>${marked(opts[j])}</span></button>`).join("")}</div><div class="exp"></div></div>`).join("");
    if (a.type === "tf") body = a.items.map(([s], i) => `<div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${i + 1}</span><span>${esc(s)}</span></p>
      <div class="tf"><button type="button" class="tfb" data-v="t">${ICON.check} True</button><button type="button" class="tfb" data-v="f">${ICON.x} False</button>${a.ns ? `<button type="button" class="tfb" data-v="n">Doesn't say</button>` : ""}</div><div class="exp"></div></div>`).join("");
    if (a.type === "match") body = `<div class="sents" translate="no">${a.options.map(([k, d]) => `<div class="sent"><span class="k">${esc(k)}</span><span>${marked(d)}</span></div>`).join("")}</div>`
      + a.items.map(([it], i) => `<div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${i + 1}</span><span>${marked(it)}</span></p>
      <div class="ml">${a.options.map(([k]) => `<button type="button" class="mlb" data-l="${esc(k)}">${esc(k)}</button>`).join("")}</div><div class="exp"></div></div>`).join("");
    if (a.type === "gaps") body = a.items.map(([b, ans, af, , line], i) => `<div class="qitem" data-q="${i}"><p class="cs" translate="no"><span class="qn">${i + 1}</span>${line != null && where === "lis" ? `<button type="button" class="spk sm" data-pl="line" data-i="${line}" aria-label="Listen to this line" title="Listen to this line">${ICON.sound}</button>` : ""}${marked(b)} <input type="text" data-q="${i}" size="${Math.max(8, Math.max(...ans.map(x => x.length)) + 2)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Answer ${i + 1}"> ${marked(af)}</p><div class="exp"></div></div>`).join("");
    if (a.type === "order") body = `<div class="ord" translate="no"><div class="ord-pool">${shuffle(a.items.map((x, i) => i)).map(i => `<button type="button" class="ord-b" data-i="${i}"><b>${esc(a.items[i][0])}</b> ${esc(a.items[i][1])}</button>`).join("")}</div>
      <ol class="ord-done"></ol><button type="button" class="btn soft sm ord-undo" data-act="undo">${ICON.restart} Undo</button></div><div class="exp"></div>`;
    if (a.type === "rewrite") body = a.items.map(([s, ans], i) => `<div class="qitem" data-q="${i}"><p class="qq" translate="no"><span class="qn">${i + 1}</span><span>${marked(s)}</span></p>
      <input class="rw" type="text" data-q="${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Answer ${i + 1}"><div class="exp"></div></div>`).join("");
    return `<section class="act card" id="${id}" data-act-id="${id}">
      <div class="ex-head"><div class="q-meta"><span class="q-kind">${esc(typeLabel(a, where))}</span></div><h4 class="ex-title" translate="no">${esc(a.title)}</h4><p class="ex-instr">${esc(instr)}</p></div>
      <div class="act-body">${body}</div>
      <div class="act-foot"><button class="btn ink" type="button" data-act="check">${ICON.check} Check answers</button></div><div class="act-res" aria-live="polite"></div></section>`;
  }

  const why = (text, ok) => `<div class="why ${ok ? "good" : "bad"}"><b>${ok ? "Correct." : "Not quite."}</b> <span translate="no">${marked(text)}</span></div>`;
  function bindActivities(box, l, list, where, onCheck) {
    const state = list.map(() => ({ sel: {}, order: [], checked: false, warned: false }));
    box.addEventListener("click", e => {
      const sec = e.target.closest(".act"); if (!sec) return;
      const n = +sec.id.replace(where, ""), a = list[n], S = state[n]; if (!a) return;
      const b = e.target.closest("button"); if (!b) return;
      if (!S.checked) {
        if (b.matches(".chb")) { const q = b.closest(".qitem"); S.sel[q.dataset.q] = +b.dataset.o; $$(".chb", q).forEach(x => x.classList.toggle("on", x === b)); return; }
        if (b.matches(".tfb")) { const q = b.closest(".qitem"); S.sel[q.dataset.q] = b.dataset.v; $$(".tfb", q).forEach(x => x.classList.toggle("on", x === b)); return; }
        if (b.matches(".mlb")) { const q = b.closest(".qitem"); S.sel[q.dataset.q] = b.dataset.l; $$(".mlb", q).forEach(x => x.classList.toggle("on", x === b)); return; }
        if (b.matches(".ord-b")) { S.order.push(+b.dataset.i); b.hidden = true; drawOrder(sec, a, S); return; }
        if (b.dataset.act === "undo") { const i = S.order.pop(); if (i != null) $(`.ord-b[data-i="${i}"]`, sec).hidden = false; drawOrder(sec, a, S); return; }
      }
      if (b.dataset.act === "check") { if (check(sec, a, S, where)) { S.checked = true; foot(sec, true); onCheck && onCheck(); } return; }
      if (b.dataset.act === "retry") { const fresh = document.createElement("div"); fresh.innerHTML = activityHtml(l, a, where, n); sec.replaceWith(fresh.firstElementChild); state[n] = { sel: {}, order: [], checked: false, warned: false }; return; }
      if (b.dataset.act === "answers") { reveal(sec, a); toast("All the correct answers are shown."); }
    });
  }
  function drawOrder(sec, a, S) {
    $(".ord-done", sec).innerHTML = S.order.map(i => `<li><b>${esc(a.items[i][0])}</b> ${esc(a.items[i][1])}</li>`).join("");
  }
  function foot(sec, checked) {
    $(".act-foot", sec).innerHTML = checked ? `<button class="btn soft" type="button" data-act="retry">${ICON.restart} Try again</button>${sec.querySelector("input") ? `<button class="btn soft" type="button" data-act="answers">Show all answers</button>` : ""}` : "";
  }
  function check(sec, a, S, where) {
    const n = a.type === "order" ? 1 : a.items.length;
    const val = i => { const x = $(`input[data-q="${i}"]`, sec); return x ? x.value : ""; };
    const answered = a.type === "order" ? S.order.length === a.items.length : ["gaps", "rewrite"].includes(a.type) ? a.items.every((x, i) => val(i).trim()) : Object.keys(S.sel).length === a.items.length;
    if (!answered && !S.warned) { S.warned = true; toast(a.type === "order" ? "Put all the lines in order first, or press Check answers again to check anyway." : "Answer all the questions first, or press Check answers again to check anyway."); return false; }
    let ok = 0;
    if (a.type === "mc") a.items.forEach(([, , ans, w], i) => {
      const q = $(`.qitem[data-q="${i}"]`, sec), good = S.sel[i] === ans; if (good) ok++;
      $$(".chb", q).forEach(x => { x.disabled = true; const o = +x.dataset.o; if (o === ans) x.classList.add("right"); else if (o === S.sel[i]) x.classList.add("wrong"); });
      $(".exp", q).innerHTML = why(w, good);
    });
    if (a.type === "tf") a.items.forEach(([, ans, w], i) => {
      const v = ans === true ? "t" : ans === false ? "f" : "n", q = $(`.qitem[data-q="${i}"]`, sec), good = S.sel[i] === v; if (good) ok++;
      $$(".tfb", q).forEach(x => { x.disabled = true; if (x.dataset.v === v) x.classList.add("right"); else if (x.dataset.v === S.sel[i]) x.classList.add("wrong"); });
      $(".exp", q).innerHTML = why(w, good);
    });
    if (a.type === "match") a.items.forEach(([, ans, w], i) => {
      const q = $(`.qitem[data-q="${i}"]`, sec), good = S.sel[i] === ans; if (good) ok++;
      $$(".mlb", q).forEach(x => { x.disabled = true; if (x.dataset.l === ans) x.classList.add("right"); else if (x.dataset.l === S.sel[i]) x.classList.add("wrong"); });
      $(".exp", q).innerHTML = why(w, good);
    });
    if (a.type === "gaps") a.items.forEach(([, ans, , w], i) => {
      const inp = $(`input[data-q="${i}"]`, sec), good = accepts(ans, val(i)); if (good) ok++;
      inp.disabled = true; inp.classList.add(good ? "right" : "wrong");
      $(`.qitem[data-q="${i}"] .exp`, sec).innerHTML = `<p class="kwans" translate="no">${esc(ans[0])}</p>` + why(w, good);
    });
    if (a.type === "rewrite") a.items.forEach(([, ans, w], i) => {
      const inp = $(`input[data-q="${i}"]`, sec), good = accepts(ans, val(i)); if (good) ok++;
      inp.disabled = true; inp.classList.add(good ? "right" : "wrong");
      $(`.qitem[data-q="${i}"] .exp`, sec).innerHTML = `<p class="kwans" translate="no">${esc(ans[0])}</p>${ans.length > 1 ? `<p class="also" translate="no"><span>Also possible:</span> ${ans.slice(1).map(esc).join(" · ")}</p>` : ""}` + why(w, good);
    });
    if (a.type === "order") {
      const good = S.order.length === a.items.length && S.order.every((x, i) => x === i); if (good) ok = 1;
      $$(".ord-b", sec).forEach(x => x.disabled = true); $(".ord-undo", sec).hidden = true;
      $(".ord-done", sec).innerHTML = a.items.map((x, i) => `<li class="${S.order[i] === i ? "right" : "wrong"}"><b>${esc(x[0])}</b> ${esc(x[1])}</li>`).join("");
      $$(".ord-b", sec).forEach(x => x.hidden = true);
      $(".exp", sec).innerHTML = why(a.why || "This is the natural order of the conversation.", good);
    }
    const pct = Math.round(ok / n * 100);
    $(".act-res", sec).innerHTML = `<div class="act-score"><span class="sc">${ok}<span> / ${n}</span></span><span class="bar"><span style="width:${pct}%;background:${pct >= 80 ? "var(--ok)" : pct >= 60 ? "var(--kincha)" : "var(--shu)"}"></span></span><span>${pct >= 80 ? "Excellent work." : pct >= 60 ? "Good progress." : "Keep training."}</span></div>`;
    if (curLesson && window.Dojo.result) window.Dojo.result({ title: `${curLesson.title} · ${a.title}`, type: typeLabel(a, where), score: ok, total: n });
    return true;
  }
  function reveal(sec, a) {
    if (a.type === "gaps" || a.type === "rewrite") a.items.forEach((x, i) => { const inp = $(`input[data-q="${i}"]`, sec); if (inp) inp.value = (a.type === "gaps" ? x[1] : x[1])[0]; });
  }

  route();
  // used by Today's activities and the search of the English page (opened with ?ws=1)
  window.__reallife = { LESSONS, BANDS, STEPS, typeLabel, variants, accepts, words };
})();
