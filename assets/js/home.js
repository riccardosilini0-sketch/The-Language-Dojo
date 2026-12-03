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
  $("#demoSpk").innerHTML = icon("sound");
  const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>';
  $("#demoMic").innerHTML = MIC;

  /* ---------- hero demos: real mini-exercises (recordings of the Pronunciation Lab, browser voice as a fallback) ---------- */
  const AUDIO = window.PRONLAB_AUDIO || {};
  const player = new Audio(); player.preload = "auto";
  const say = (text, onEnd) => {
    try { player.pause(); } catch (e) {}
    if (window.speechSynthesis) speechSynthesis.cancel();
    const end = () => onEnd && onEnd();
    const tts = () => {
      if (!window.speechSynthesis) return end();
      const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = .9; u.onend = u.onerror = end; speechSynthesis.speak(u);
    };
    const f = AUDIO[text.toLowerCase()];
    if (!f) return tts();
    player.src = url("english/pronunciation-lab/audio/" + f); player.onended = end; player.onerror = tts;
    const p = player.play(); if (p && p.catch) p.catch(tts);
  };

  // 1. Minimal pairs: a random /ɪ/ – /iː/ pair; play one word, the learner chooses
  (() => {
    const PAIRS = [["ship", "sheep"], ["sit", "seat"], ["fill", "feel"], ["hit", "heat"], ["chip", "cheap"], ["fit", "feet"], ["slip", "sleep"], ["still", "steal"]];
    const box = $("#demoPairs"), opts = [...box.querySelectorAll("#demoOpts button")], fb = $("#demoFb"), spk = $("#demoSpk");
    let pair = PAIRS[0], answer = -1, done = false;
    const next = () => {
      pair = PAIRS[Math.floor(Math.random() * PAIRS.length)]; answer = Math.round(Math.random()); done = false;
      opts.forEach((b, i) => { b.textContent = pair[i]; b.className = ""; b.disabled = false; });
    };
    const play = () => { box.classList.add("playing"); say(pair[answer], () => box.classList.remove("playing")); };
    spk.addEventListener("click", () => {
      if (answer < 0 || done) { next(); fb.className = "demo-ok demo-hint"; fb.textContent = "Listen carefully: short /ɪ/ or long /iː/?"; }
      play();
    });
    opts.forEach((b, i) => b.addEventListener("click", () => {
      if (answer < 0) { fb.className = "demo-ok demo-hint"; fb.textContent = "First tap the speaker to hear the word."; return; }
      if (done) return;
      done = true; opts.forEach(o => o.disabled = true);
      opts[answer].className = "ok"; if (i !== answer) b.className = "no";
      const sound = answer === 0 ? "short /ɪ/" : "long /iː/";
      fb.className = i === answer ? "demo-ok" : "demo-ok demo-no";
      fb.innerHTML = (i === answer ? icon("check") : "") + `<span>${i === answer ? "Correct: " : "Not quite: it was "}<b translate="no">${esc(pair[answer])}</b>, ${sound}. Tap the speaker for a new word.</span>`;
    }));
  })();

  // 2. Record and compare: model recording, then the learner's own voice (stays in the browser)
  (() => {
    const mic = $("#demoMic"), msg = $("#demoRecMsg"), model = $("#demoModel"), mine = $("#demoMine"), card = $("#demoRec");
    const TEXT = "Nice to meet you.";
    let rec = null, chunks = [], clip = null, timer = 0;
    model.addEventListener("click", () => say(TEXT));
    const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if (!canRecord) { mic.disabled = true; msg.textContent = "Recording isn't available in this browser: listen to the model."; return; }
    const stop = () => { clearTimeout(timer); if (rec && rec.state === "recording") rec.stop(); };
    mic.addEventListener("click", async () => {
      if (rec && rec.state === "recording") return stop();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = e => e.data.size && chunks.push(e.data);
        rec.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          card.classList.remove("rec"); mic.innerHTML = MIC; mic.setAttribute("aria-label", "Record yourself");
          if (clip) URL.revokeObjectURL(clip);
          clip = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" }));
          mine.disabled = false; msg.textContent = "Now compare: play the model, then your recording.";
        };
        rec.start(); card.classList.add("rec"); mic.innerHTML = STOP; mic.setAttribute("aria-label", "Stop recording");
        msg.textContent = "Recording… say the sentence, then tap stop."; timer = setTimeout(stop, 6000);
      } catch (e) { msg.textContent = "Allow the microphone to record yourself."; }
    });
    mine.addEventListener("click", () => { if (!clip) return; try { player.pause(); } catch (e) {} player.src = clip; player.play(); });
  })();

  // 3. Word formation: build the word one step at a time
  (() => {
    const WORDS = [
      ["FORTUNE", [["fortunate", "+ -ate: adjective"], ["fortunately", "+ -ly: adverb"], ["unfortunately", "un-: the opposite"]]],
      ["COMFORT", [["comfortable", "+ -able: adjective"], ["uncomfortable", "un-: the opposite"], ["uncomfortably", "+ -ly: adverb"]]],
      ["DECIDE", [["decision", "-de → -sion: noun"], ["decisive", "+ -ive: adjective"], ["indecisive", "in-: the opposite"]]],
      ["HAPPY", [["happiness", "y → i + -ness: noun"], ["unhappy", "un-: the opposite"], ["unhappiness", "un- + -ness: noun"]]]
    ];
    const base = $("#demoBase"), word = $("#demoWord"), step = $("#demoStep"), btn = $("#demoNext");
    let w = 0, k = -1;
    btn.addEventListener("click", () => {
      const steps = WORDS[w][1];
      if (k >= steps.length - 1) { w = (w + 1) % WORDS.length; k = -1; base.textContent = WORDS[w][0]; word.textContent = "?"; step.textContent = "Build the word one step at a time."; btn.textContent = "Next step"; return; }
      k++; word.textContent = steps[k][0]; step.textContent = steps[k][1];
      word.classList.remove("pop"); void word.offsetWidth; word.classList.add("pop");
      if (k === steps.length - 1) btn.textContent = "Another word";
    });
  })();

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
