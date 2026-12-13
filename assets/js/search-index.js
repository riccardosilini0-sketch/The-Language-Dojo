/* =====================================================================
   Language Dojo — search inside the sections
   Builds the list of every lesson and exercise of a language, so that the
   search box of the language page finds "present perfect", "can", "/ɪ/"…
   Each section page is opened in a hidden frame (?ws=1, as the PDF Worksheet
   Builder does) and read through the hook it exposes; nothing is stored on
   a server. The list is kept for the browser tab (sessionStorage).

     DojoSearch.load("english", (done, total) => …) → Promise<[{ sec, t, k, h }]>
       sec: catalog id of the section, t: title, k: kind (Lesson, Multiple choice…), h: hash
   ===================================================================== */
window.DojoSearch = (function () {
  "use strict";
  const C = window.Dojo.catalog, ROOT = window.Dojo.ROOT || "../";
  const KEY = "dojo-search-v1";

  /* ---- what each kind of section contains ---- */
  const grammar = w => {
    const G = w.__grammar, EX = w.DojoEx, out = [];
    G.LESSONS.forEach(l => out.push({ t: l.title, k: "Lesson", h: "l-" + l.id }));
    G.ORDERED.forEach(b => out.push({ t: b.title, k: EX.TYPE[b.typeKey] || "Practice", h: "b-" + b.id }));
    return out;
  };
  const READ = {
    grammar: { ready: w => w.__grammar && w.DojoEx, list: grammar },
    tenses: { ready: w => w.__tenseDojo && w.DojoEx, list: w => {
      const T = w.__tenseDojo, EX = w.DojoEx;
      return (T.TOPICS || Object.values(T.byId)).map(t => ({ t: t.title, k: "Topic", h: "t-" + t.id }))
        .concat(T.BATS.concat(T.TESTS).map(b => ({ t: b.title, k: b.test ? "Level test" : EX.TYPE[b.typeKey] || "Practice", h: "b-" + b.id })));
    } },
    depprep: { ready: w => w.__depprep && w.DojoEx, list: w => [{ t: "Verbs, adjectives and nouns + prepositions", k: "Reference", h: "reference" }]
      .concat(w.__depprep.BATS.map(b => ({ t: b.title, k: w.DojoEx.TYPE[b.typeKey] || "Practice", h: "b-" + b.id }))) },
    skills: { ready: w => w.__skills, list: w => w.__skills.TASKS.map(t => ({ t: t.title, k: w.__skills.typeLabel(t), h: "t-" + t.id })) },
    reallife: { ready: w => w.__reallife, list: w => w.__reallife.LESSONS.flatMap(l => [{ t: `${l.title} (${l.theme})`, k: "Dialogue", h: "l-" + l.id }]
      .concat(l.roleplays.map(r => ({ t: r.title, k: "Role play", h: `l-${l.id}:roleplay` })))) },
    phonetics: { ready: w => w.__phon, list: w => {
      const P = w.__phon;
      return P.LESSONS.map(l => ({ t: l.title, k: "Lesson", h: l.id }))
        .concat(P.SOUNDS.map(s => ({ t: `/${s.ipa}/ as in “${s.keyword}”`, k: "Sound", h: s.id })));
    } }
  };
  const KIND = { "verb-tenses": "tenses", "dependent-prepositions": "depprep", skills: "skills", phonetics: "phonetics", "real-life": "reallife" };
  // sections built on the grammar engine; the others (Irregular Verbs, Phrasal Verbs, Pronunciation Lab) are found by their name
  const GRAMMAR = ["english-basics", "modal-verbs", "comparison", "quantifiers", "questions", "passive-voice", "conditionals", "verb-patterns",
    "relative-clauses", "reported-speech", "linking-words", "emphasis-style", "vocabulary", "collocations", "word-formation"];

  function frame(page, ready, extract) {
    return new Promise((resolve, reject) => {
      const fr = document.createElement("iframe");
      fr.setAttribute("aria-hidden", "true"); fr.tabIndex = -1; fr.src = ROOT + page + "?ws=1";
      fr.style.cssText = "position:absolute;width:1024px;height:700px;left:-9999px;top:0;border:0;visibility:hidden";
      let tries = 0;
      const poll = () => {
        let w = null; try { w = fr.contentWindow; } catch (e) {}
        try { if (w && w.document.readyState === "complete" && ready(w)) { const out = extract(w); fr.remove(); resolve(out); return; } }
        catch (e) { fr.remove(); reject(e); return; }
        if (++tries > 150) { fr.remove(); reject(new Error("timeout")); return; }
        setTimeout(poll, 100);
      };
      fr.addEventListener("load", poll); document.body.appendChild(fr);
    });
  }

  let loading = null;
  function load(lang, progress) {
    if (loading) return loading;
    try { const c = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (c && c.lang === lang && c.v === C.resources.length) { progress && progress(1, 1); return (loading = Promise.resolve(c.items)); } } catch (e) {}
    const secs = C.resources.filter(r => r.lang === lang && r.status === "available" && (GRAMMAR.includes(r.id) || KIND[r.id]));
    const items = []; let done = 0;
    progress && progress(0, secs.length);
    // three sections at a time: quick enough, and light for the school computers
    const queue = secs.slice();
    const worker = async () => {
      while (queue.length) {
        const r = queue.shift(), R = READ[KIND[r.id] || "grammar"];
        try { (await frame(r.url, R.ready, R.list)).forEach(x => items.push(Object.assign({ sec: r.id }, x))); } catch (e) { /* a section that does not load is simply not searched */ }
        done++; progress && progress(done, secs.length);
      }
    };
    loading = Promise.all([worker(), worker(), worker()]).then(() => {
      try { sessionStorage.setItem(KEY, JSON.stringify({ lang, v: C.resources.length, items })); } catch (e) {}
      return items;
    });
    return loading;
  }
  return { load };
})();
