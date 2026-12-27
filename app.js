/* OET Practice – single-page app, no build step. */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const app = $("#app");
  const D = window.OET;
  // Shuffle answer options into a fixed (seeded) order so the correct answer isn't always in the same place.
  function seeded(str) { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function shuffleQ(q, key) { const r = seeded(key), idx = q.o.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } q.o = idx.map(i => q.o[i]); q.a = idx.indexOf(q.a); }
  // The real Listening Part C has 3 options per question: drop the last wrong option where there are 4.
  D.listening.partC.forEach(t => t.questions.forEach(q => { while (q.o.length > 3) { const i = q.o.length - 1 === q.a ? q.o.length - 2 : q.o.length - 1; q.o.splice(i, 1); if (i < q.a) q.a--; } }));
  [D.reading.partB, D.listening.partB].forEach(list => list.forEach(b => shuffleQ(b, b.id)));
  [D.reading.partC, D.listening.partC].forEach(list => list.forEach(t => t.questions.forEach((q, i) => shuffleQ(q, t.id + ":" + i))));
  const SET = 6, sets = list => Array.from({ length: Math.ceil(list.length / SET) }, (_, i) => list.slice(i * SET, i * SET + SET));

  // ---------- storage ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("oet:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("oet:" + k, JSON.stringify(v)); } catch {} }
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s ?? "").toLowerCase().replace(/[–—]/g, "-").replace(/[.,;:!?'"()]/g, "").replace(/\s+/g, "").trim();
  const L = i => String.fromCharCode(65 + i);
  const COLORS = { reading: "var(--read)", listening: "var(--listen)", writing: "var(--write)", speaking: "var(--speak)", tricks: "var(--trick)", home: "var(--teal)" };

  // done = { itemId: times completed }, shared by practice pages and mock exams
  const setIds = id => { const m = /^(rb|lb)(\d+)$/.exec(id); return m && !id.includes("-") ? (m[1] === "rb" ? D.reading : D.listening).partB.slice((m[2] - 1) * SET, m[2] * SET).map(x => x.id) : [id]; };
  function doneMap() {
    let d = store.get("done", null);
    if (!d) { d = {}; const add = id => { d[id] = (d[id] || 0) + 1; }; store.get("attempts", []).forEach(a => { if (!/-[lr]$/.test(a.id)) setIds(a.id).forEach(add); }); store.get("writingDone", []).forEach(add); store.get("speakingDone", []).forEach(add); store.set("done", d); }
    return d;
  }
  function markDone(ids) { const d = doneMap(); ids.forEach(id => { d[id] = (d[id] || 0) + 1; }); store.set("done", d); }
  const POOLS = { la: ["Listening Part A", D.listening.partA, "--listen"], lb: ["Listening Part B", D.listening.partB, "--listen"], lc: ["Listening Part C", D.listening.partC, "--listen"], ra: ["Reading Part A", D.reading.partA, "--read"], rb: ["Reading Part B", D.reading.partB, "--read"], rc: ["Reading Part C", D.reading.partC, "--read"], w: ["Writing", D.writing.cases, "--write"], s: ["Speaking", D.speaking.cards, "--speak"] };
  const bar = (n, of, color, label) => { const p = of ? Math.round(100 * n / of) : 0; return `<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${esc(label)}"><i style="width:${p}%;background:${color}"></i></div>`; };
  function poolBars(keys) { const d = doneMap(); return `<div class="card">${keys.map(k => { const [n, l, c] = POOLS[k], x = l.filter(i => d[i.id]).length; return `<div class="pb-row"><div class="row-between"><span>${n}</span><small>${x} of ${l.length} done</small></div>${bar(x, l.length, `var(${c})`, n)}</div>`; }).join("")}</div>`; }
  function saveAttempt(sec, id, title, score, total) {
    if (!/-[lr]$/.test(id)) markDone(setIds(id));
    const a = store.get("attempts", []);
    a.unshift({ sec, id, title, score, total, t: Date.now() });
    store.set("attempts", a.slice(0, 300));
  }
  function best(id) {
    const a = store.get("attempts", []).filter(x => x.id === id);
    if (!a.length) return "";
    const b = a.reduce((m, x) => (x.score / x.total > m.score / m.total ? x : m));
    return `<span class="badge done">Best ${b.score}/${b.total}</span>`;
  }

  // ---------- Malayalam toggle ----------
  const mlBtn = $("#mlToggle");
  let showML = store.get("ml", true);
  function applyML() { document.body.classList.toggle("show-ml", showML); mlBtn.setAttribute("aria-pressed", String(showML)); }
  mlBtn.addEventListener("click", () => { showML = !showML; store.set("ml", showML); applyML(); });
  applyML();
  const ml = (t, always) => t ? `<div class="ml ${always ? "" : "opt-in"}">${t}</div>` : "";

  // ---------- beep ----------
  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.35].forEach(d => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(0.2, ctx.currentTime + d); o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + 0.2); });
    } catch {}
  }

  // ---------- timer ----------
  const Timer = {
    iv: null, end: 0, onEnd: null,
    start(sec, label, onEnd) {
      this.stop();
      this.end = Date.now() + sec * 1000; this.onEnd = onEnd;
      $("#timerLabel").textContent = label; $("#timerBar").hidden = false;
      this.tick(); this.iv = setInterval(() => this.tick(), 500);
    },
    tick() {
      const left = Math.max(0, Math.round((this.end - Date.now()) / 1000));
      $("#timerClock").textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
      $("#timerBar").classList.toggle("warn", left <= 60);
      if (left <= 0) { const cb = this.onEnd; this.stop(); beep(); cb && cb(); }
    },
    stop() { clearInterval(this.iv); this.iv = null; $("#timerBar").hidden = true; $("#timerBar").classList.remove("warn"); }
  };
  $("#timerStop").addEventListener("click", () => Timer.stop());

  // ---------- text to speech ----------
  const TTS = {
    ok: "speechSynthesis" in window, voices: [], rate: store.get("rate", 1), playing: false, q: [], i: 0,
    init() {
      if (!this.ok) return;
      const load = () => { this.voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); };
      load(); speechSynthesis.onvoiceschanged = load;
    },
    pick(g, n = 0) {
      const v = this.voices; if (!v.length) return null;
      const pref = v.filter(x => /en[-_](GB|AU|IE|NZ)/i.test(x.lang));
      const fem = /female|samantha|karen|serena|moira|kate|susan|hazel|libby|sonia|natasha|catherine|fiona|tessa|victoria|zira|aria|jenny|emma|amy|olivia/i;
      const mal = /\bmale|daniel|arthur|oliver|george|ryan|william|james|thomas|gordon|lee|david|mark|guy|brian|rishi|aaron/i;
      const test = x => g === "f" ? fem.test(x.name) : (mal.test(x.name) && !/female/i.test(x.name));
      let list = pref.filter(test);
      if (!list.length) list = v.filter(test);
      if (!list.length) list = pref.length ? pref : v;
      return list[n % list.length];
    },
    utter(text, g = "f", n = 0) {
      const u = new SpeechSynthesisUtterance(text);
      const voice = this.pick(g, n), fv = this.pick("f"), mv = this.pick("m");
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = "en-GB";
      u.rate = this.rate;
      if (!voice || fv === mv) u.pitch = g === "f" ? 1.25 : 0.75;
      return u;
    },
    play(lines, speakers, hooks = {}) {
      if (!this.ok) { alert("Sorry, this browser cannot play audio voices. Try Chrome or Safari."); return; }
      this.stop(); this.q = lines; this.sp = speakers || {}; this.i = 0; this.h = hooks; this.playing = true;
      setTimeout(() => this.next(), 120);
    },
    next() {
      if (!this.playing) return;
      if (this.i >= this.q.length) { this.playing = false; this.h.onEnd && this.h.onEnd(); return; }
      const [who, text] = this.q[this.i];
      const g = this.sp[who] || "f";
      const same = Object.keys(this.sp).filter(k => this.sp[k] === g).indexOf(who);
      const u = this.utter(text, g, Math.max(0, same));
      const idx = this.i;
      u.onend = u.onerror = () => { if (this.i === idx) { this.i++; setTimeout(() => this.next(), 380); } };
      this.h.onLine && this.h.onLine(idx);
      speechSynthesis.speak(u);
    },
    pause() { if (this.ok) speechSynthesis.pause(); },
    resume() { if (this.ok) speechSynthesis.resume(); },
    stop() { this.playing = false; if (this.ok) speechSynthesis.cancel(); },
    say(text, g = "f") { if (!this.ok) return; this.stop(); setTimeout(() => speechSynthesis.speak(this.utter(text, g)), 80); }
  };
  TTS.init();

  // ---------- recorder ----------
  const Rec = {
    mr: null, stream: null,
    async start(onStop) {
      if (!navigator.mediaDevices || !window.MediaRecorder) { alert("Recording isn't supported in this browser."); return false; }
      try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch { alert("Microphone permission was blocked. Allow microphone access to record."); return false; }
      const chunks = [];
      this.mr = new MediaRecorder(this.stream);
      this.mr.ondataavailable = e => e.data.size && chunks.push(e.data);
      this.mr.onstop = () => {
        this.stream.getTracks().forEach(t => t.stop());
        onStop(URL.createObjectURL(new Blob(chunks, { type: this.mr.mimeType || "audio/webm" })));
      };
      this.mr.start(); return true;
    },
    stop() { if (this.mr && this.mr.state !== "inactive") this.mr.stop(); }
  };

  // ---------- evidence: find the sentence in the text or audio that proves an answer ----------
  const EV = (() => {
    const flat = s => String(s).toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, " ").replace(/[–—-]/g, " ").replace(/[^a-z0-9%.\s\u00b2\u2082]/g, "").replace(/\.(?!\d)/g, " ").replace(/\s+/g, " ").trim();
    const ABB = /\b(a\.m|p\.m|e\.g|i\.e|Dr|Mr|Mrs|Ms|vs|C|approx)\.(?=\s|\))/g;
    const sent = t => split(String(t).replace(ABB, (m, w) => /[ap]\.m/.test(w) && 0 ? m : w.replace(".", "\u0001") + "\u0001")).map(x => x.replace(/\u0001/g, "."));
    const split = t => t.match(/[^.!?]+(?:[.!?](?=\d)[^.!?]*)*[.!?]*["'”’)]*\s*/g) || [t];
    const plain = h => String(h).replace(/<\/t[dh]>\s*<t[dh][^>]*>/g, " – ").replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    const htmlSegs = h => { const out = []; String(h).replace(/<(tr|li|p)[^>]*>([\s\S]*?)<\/\1>/g, (m, tag, x) => { if (tag === "tr" && !/<td/.test(x)) return; const t = plain(x); tag === "tr" ? out.push(t) : sent(t).forEach(z => out.push(z.trim())); }); return out.filter(Boolean); };
    const quotes = why => (String(why).match(/['‘]((?:[^'’]|['’](?=[a-z]))+)['’](?![a-z])/g) || []).map(x => x.slice(1, -1)).flatMap(x => x.split(/…|\.\.\./)).map(x => x.replace(/\[[^\]]*\]/g, " ").trim()).filter(x => flat(x).length > 2);
    const STOP = new Set("the a an of to and or is are be in on for with that it this as at by not from if they you your she he was were has have had but so do does what which who when how why text answer".split(" "));
    const words = s => new Set(flat(s).split(" ").filter(w => w.length > 2 && !STOP.has(w)));
    function pick(segs, why, answers, question) {
      const qs = quotes(why), W = words(why), Q = words((answers[0] || "") + " " + (question || ""));
      let best = null;
      segs.forEach((g, i) => {
        const f = " " + flat(g.t) + " "; let s = 0; const hits = [];
        qs.forEach(q => { const z = flat(q); if (z && f.includes(z)) { s += 6 + Math.min(z.length, 60) / 4; hits.push(q); } });
        answers.forEach(a => { const z = flat(a); if (z && f.includes(" " + z + " ")) { s += 3; if (!hits.length) hits.push(a); } });
        const T = words(g.t); W.forEach(w => { if (T.has(w)) s += 0.5; }); Q.forEach(w => { if (T.has(w)) s += 0.6; });
        if (!best || s > best.s) best = { ...g, i, s, hits, strong: hits.some(h => qs.includes(h)) };
      });
      return best;
    }
    const scriptSegs = script => script.flatMap(([w, t], l) => { const z = sent(t).map(x => x.trim()).filter(Boolean); return z.map((x, j) => ({ t: x, who: w, line: l, z, j })); });
    // joins neighbours that also hold a quoted piece, so corrections ("…but now…") stay together
    function spread(b, why, script) {
      if (!b || !b.z) return b; const qs = quotes(why).map(flat); let a = b.j, c = b.j;
      const has = x => qs.some(q => q.length > 3 && flat(x).includes(q));
      for (let k = 0; k < b.z.length; k++) if (has(b.z[k]) && Math.abs(k - b.j) <= 2) { a = Math.min(a, k); c = Math.max(c, k); }
      if (b.z[b.j].length < 28 && a > 0) a--;
      let t = b.z.slice(a, c + 1).join(" "), n = script && script[b.line + 1];
      if (/\?$/.test(t) && c === b.z.length - 1 && n && n[0] !== b.who) t += ` → ${n[0]}: ` + sent(n[1]).slice(0, 2).join("").trim();
      return { ...b, t };
    }
    return { quotes, flat, words,
      ra(set, q) { const L = q.type === "match" ? q.a : (/Text ([A-D])/.exec(q.why) || [])[1]; const T = set.texts.filter(t => !L || t.label === L); const segs = T.flatMap(t => htmlSegs(t.html).map(x => ({ t: x, label: t.label }))); return pick(segs, q.why, q.type === "match" ? [] : q.a, q.q); },
      rb(q) { return pick(sent(q.text).map(x => ({ t: x.trim() })), q.why, [q.o[q.a]], q.q); },
      rc(set, q) { return pick(set.paras.flatMap((p, i) => sent(p).map(x => ({ t: x.trim(), para: i + 1 }))), q.why, [q.o[q.a]], q.q); },
      audio(script, q, ans) { return spread(pick(scriptSegs(script), q.why, ans, q.q || q.pre + " " + q.post), q.why, script); } };
  })();
  // sentences chosen by hand where the automatic search is not good enough ("" = there is nothing to quote)
  const EVX = { "rc6:3": "A working parent who would otherwise lose half a day to travel and waiting can speak to a clinician in a lunch break.", "rc16:3": "", "rc16:7": "Most want to be listened to, treated with respect and given clear information.", "rc20:1": "", "lc18:2": "", "rb94": "Staff must not bring in or leave items such as plastic bags, cables or belts in patient areas.", "lc3:0": "Well, the simple answer is demand. We were turning people away by nine in the morning.", "lb80": "In about one in twenty cases, though, we have to convert to an open operation – a bigger cut – if it's not safe to continue with keyhole.", "lc26:2": "We went the other way. We got rid of it.", "rc5:2": "A patient described at handover as 'another drunk' may have the smell of alcohol investigated while a head injury goes unnoticed." };
  // question -> where it comes from
  const SRC = new Map();
  D.reading.partA.forEach(s => s.questions.forEach((q, i) => SRC.set(q, { k: "ra", s, id: s.id + ":" + i })));
  D.reading.partB.forEach(q => SRC.set(q, { k: "rb", id: q.id })); D.listening.partB.forEach(q => SRC.set(q, { k: "lb", s: q, id: q.id }));
  D.reading.partC.forEach(s => s.questions.forEach((q, i) => SRC.set(q, { k: "rc", s, i, id: s.id + ":" + i })));
  D.listening.partC.forEach(s => s.questions.forEach((q, i) => SRC.set(q, { k: "lc", s, i, id: s.id + ":" + i })));
  D.listening.partA.forEach(s => s.notes.flatMap(b => b.items).forEach((q, i) => SRC.set(q, { k: "la", s, i, id: s.id + ":" + i })));
  function evidence(q) {
    const c = SRC.get(q); if (!c) return null;
    const e = c.k === "ra" ? EV.ra(c.s, q) : c.k === "rb" ? EV.rb(q) : c.k === "rc" ? EV.rc(c.s, q) : EV.audio(c.s.script, q, q.o ? [q.o[q.a]] : q.a);
    const h = D.how[c.id]; if (h && h.e) { const w = h.e.match(/→ ([A-Z][a-z]+):/); return { ...e, t: h.e, hits: [], who: w ? w[1] : e.who }; }
    if (c.id in EVX) return EVX[c.id] ? { ...e, t: EVX[c.id], hits: [], para: c.id === "rc6:3" ? 2 : c.id === "rc16:7" ? 6 : e.para, who: e && e.who } : null;
    return e;
  }
  // highlight the quoted words (or the answer) inside the sentence
  function mark(t, hits) {
    const h = hits.map(x => x.replace(/^[\s.,;:]+|[\s.,;:?!]+$/g, "")).filter(x => x.length > 0).sort((a, b) => b.length - a.length)[0]; let out = esc(t); if (!h) return out;
    const re = new RegExp(esc(h).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[–—-]/g, "[–—-]").replace(/\s+/g, "[\\s,.…]+"), "i"); return out.replace(re, m => `<mark>${m}</mark>`);
  }
  // Part A proof: answer in yellow, the words that match the question in green
  function mark2(t, ans, cues) {
    const low = t.toLowerCase(), R = [], add = (w, k) => { if (!w || (k && w.length < 4)) return; let i = -1; const b = x => !x || !/[a-z0-9]/i.test(x);
      while ((i = low.indexOf(w.toLowerCase(), i + 1)) >= 0) if (b(t[i - 1]) && b(t[i + w.length]) && !R.some(r => i < r[1] && i + w.length > r[0])) { R.push([i, i + w.length, k]); return; } };
    add(ans, 0); cues.forEach(w => add(w, 1)); R.sort((a, b) => a[0] - b[0]); let o = "", p = 0;
    R.forEach(([a, z, k]) => { o += esc(t.slice(p, a)) + `<mark${k ? ' class="cue"' : ""}>${esc(t.slice(a, z))}</mark>`; p = z; }); return o + esc(t.slice(p));
  }
  function howCome(q, c, e, word, line, isGap) {
    const h = D.how[c.id], b = x => `<b>“${esc(x)}”</b>`, au = c.k === "la", inQ = isGap ? (au ? "notes" : "sentence") : "question", who = e.who || "speaker";
    const says = au ? `the ${esc(who.toLowerCase())} says` : `Text ${e.label} says`, saysML = au ? `Audio-യിൽ ${WHO[who] || esc(who)} പറയുന്നത്` : `Text ${e.label}-ൽ എഴുതിയിരിക്കുന്നത്`, inML = { notes: "Notes-ൽ", sentence: "ചോദ്യത്തിലെ വാക്യത്തിൽ", question: "ചോദ്യത്തിൽ" }[inQ];
    const same2 = (x, y) => (" " + norm(y) + " ").includes(" " + norm(x) + " "), en = [], m = [], P = h.w ? [[h.w, h.w]] : h.p;
    P.forEach(([x, y], i) => { const same = same2(x, y), asked = au && e.t.includes("→") && e.t.indexOf(y) >= 0 && e.t.indexOf(y) < e.t.indexOf("→");
      en.push(same ? `The ${inQ} ${inQ === "notes" ? "say" : "says"} ${b(x)}. You ${au ? "hear" : "see"} the same word${/ /.test(x) ? "s" : ""} in ${au ? "the audio" : "Text " + e.label}.` : `The ${inQ} ${inQ === "notes" ? "say" : "says"} ${b(x)}. ${asked ? "In the question before the answer you hear" : says[0].toUpperCase() + says.slice(1)} ${b(y)}.`);
      m.push(same ? `${inML} ${b(x)} എന്നുണ്ട്. ${au ? "Audio-യിലും" : `Text ${e.label}-ലും`} അതേ ${/ /.test(x) ? "വാക്കുകൾ" : "വാക്ക്"} ${au ? "കേൾക്കാം" : "കാണാം"}.` : `${inML} ${b(x)} എന്നുണ്ട്. ${asked ? "Audio-യിൽ അതിനു മുമ്പുള്ള ചോദ്യത്തിൽ കേൾക്കുന്നത്" : saysML} ${b(y)} എന്നാണ്.`); });
    if (P.some(([x, y]) => !same2(x, y))) { en.push("They are about the same thing, so this is the right place."); m.push("രണ്ടും ഒരേ കാര്യത്തെ കുറിച്ചാണ്. അതുകൊണ്ട് ഉത്തരം ഇവിടെയാണ്."); }
    else if (P.length) { en.push("So this is the right place."); m.push("അതുകൊണ്ട് ഉത്തരം ഇവിടെയാണ്."); }
    if (q.type === "match") { en.push(`This information is in Text ${q.a}, so the answer is <b>${q.a}</b>.`); m.push(`ഈ വിവരം Text ${q.a}-ൽ ആണ്. അതുകൊണ്ട് ഉത്തരം <b>${q.a}</b>.`); }
    else if (h.s) { en.push(`For the answer, ${says} ${b(h.s)}. ${isGap ? "In the gap" : "In short"}, write ${b(word)}.`); m.push(`ഉത്തരത്തിന് ${saysML} ${b(h.s)} എന്നാണ്. അത് ${b(word)} എന്ന് എഴുതുക.`); }
    else { en.push(`${isGap ? "The word that fits the gap" : "The answer"} is ${b(word)}. It is in the same sentence.`); m.push(`${isGap ? "Gap-ൽ ചേരുന്നത്" : "ഉത്തരം"} അതേ വാക്യത്തിലുള്ള ${b(word)} ആണ്.`); }
    if (h.t) { en.push(`⚠️ Trap: you also ${au ? "hear" : "see"} ${b(h.t)}. That is about something else, so do not write it.`); m.push(`⚠️ Trap: ${b(h.t)} എന്നും ${au ? "കേൾക്കും" : "കാണും"}. അത് വേറെ കാര്യമാണ്, അത് എഴുതരുത്.`); }
    const list = a => a.map(x => `<div>${x}</div>`).join(""), thin = /^(Text [A-D][.:]?\s*)?('.*')?\.?$/.test(q.why.trim());
    return [list(en) + (thin ? "" : `<div class="hint">Note: ${esc(q.why)}</div>`) + (isGap ? `<div>Full sentence: <i>${esc(line).replace(/_{3,}/, `<b>${esc(word)}</b>`)}</i></div>` : ""), list(m)];
  }
  const TIP = {
    signpost: ["The speaker or writer corrects or stresses something here. The last, stressed version is the answer.", "ഇവിടെ തിരുത്തി അല്ലെങ്കിൽ ഊന്നി പറയുന്നു. ആദ്യം പറഞ്ഞതല്ല, അവസാനം പറഞ്ഞതാണ് ഉത്തരം."],
    distractor: ["You also hear or see another possible answer. That one is a trap.", "മറ്റൊരു ഉത്തരവും ഇവിടെ കാണും അല്ലെങ്കിൽ കേൾക്കും. അത് trap ആണ്."],
    paraphrase: ["The question uses different words, but the meaning is the same.", "ചോദ്യത്തിൽ വാക്കുകൾ വേറെയാണ്, പക്ഷേ അർത്ഥം ഒന്നുതന്നെ."],
    exact: ["Copy the word exactly. Spelling counts.", "വാക്ക് അതേപടി എഴുതുക. Spelling ശരിയായിരിക്കണം."],
    scanNum: ["Look for the number and its unit, then check what the number is about.", "Number-ഉം unit-ഉം കണ്ടുപിടിക്കുക. ആ number എന്തിനെ കുറിച്ചാണ് എന്ന് ഉറപ്പാക്കുക."],
    predict: ["Before you listen, decide what kind of word fits the gap. Then it is easier to catch.", "കേൾക്കുന്നതിനു മുമ്പ് gap-ൽ ഏത് തരം വാക്ക് വേണം എന്ന് ഊഹിക്കുക. അപ്പോൾ പിടിക്കാൻ എളുപ്പം."],
    keyword: ["Find the key word of the question. The answer is next to it.", "ചോദ്യത്തിലെ പ്രധാന വാക്ക് കണ്ടുപിടിക്കുക. ഉത്തരം അതിനടുത്ത് ഉണ്ടാകും."],
    skim: ["You do not need every detail. Ask what this text is for.", "എല്ലാ വിശദാംശവും വായിക്കണ്ട. ഈ text എന്തിനുള്ളതാണ് എന്ന് നോക്കുക."]
  };
  const WHO = { Patient: "രോഗി", Mother: "അമ്മ", Father: "അച്ഛൻ", Daughter: "മകൾ" };
  function explain(q) {
    const c = SRC.get(q), e = evidence(q), gap = !q.o && q.type !== "match", plain = x => String(x).replace(/[.]$/, "");
    const where = !e ? ["Check the whole part again. The point is what is missing.", "മുഴുവൻ ഭാഗവും നോക്കുക. ഇവിടെ എന്താണ് ഇല്ലാത്തത് എന്നതാണ് ചോദ്യം."] : c.k === "ra" ? [`Text ${e.label}: ${c.s.texts.find(t => t.label === e.label).title}`, `Text ${e.label}-ൽ നോക്കുക.`] : c.k === "rb" ? ["In this sentence of the text", "Text-ലെ ഈ വാക്യം നോക്കുക."] : c.k === "rc" ? [`Paragraph ${e.para}`, `Paragraph ${e.para}-ൽ നോക്കുക.`] : [`${e.who} says this in the audio`, `Audio-യിൽ ${WHO[e.who] || e.who} ഇങ്ങനെ പറയുന്നു.`];
    const m = D.whyMLB[c.id] || (c.i != null && D.whyML[c.s.id] ? D.whyML[c.s.id][c.i] : ""), tip = TIP[q.m] || ["", ""];
    const thin = /^(Text [A-D][.:]?\s*)?('.*')?\.?$/.test(q.why.trim()), quote = (q.why.match(/'.*'/) || [""])[0];
    // show and highlight the answer exactly as it stands in the sentence
    let word = gap ? plain(q.a[0]) : "", hits = e ? e.hits : [];
    if (gap && e) { const f = q.a.map(a => e.t.match(new RegExp("(?<![A-Za-z0-9])" + plain(a).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z0-9])", "i"))).find(Boolean); if (f) { hits = [f[0]]; if (norm(f[0]) === norm(word)) word = f[0]; } }
    const line = gap ? (q.q || `${q.pre || ""} ______ ${q.post || ""}`).trim() : "", isGap = /_{3,}/.test(line);
    const intro = !thin ? esc(q.why) + " " : quote && q.o ? `The ${c.k[0] === "l" ? "speaker says" : "text says"} <i>${esc(quote)}</i>. ` : "";
    const A = c.k === "la" || c.k === "ra", H = A ? D.how[c.id] : null;
    const [enWhy, mlWhy] = A ? howCome(q, c, e, word, line, isGap) : [`${intro}${thin ? "The answer says the same thing in other words" : "So the answer is"}: <b>“${esc(plain(q.o[q.a]))}”</b>.`, `${esc(m)} അതുകൊണ്ട് ഉത്തരം <b>“${esc(plain(q.o[q.a]))}”</b>.`];
    const proof = !e ? "" : A ? mark2(e.t, gap ? H.s || word : "", (H.w ? [H.w] : H.p.map(x => x[1]))) : mark(e.t, hits);
    const both = (en, mal) => `<div>${en}</div>${ml(mal)}`;
    return `<div class="steps"><div class="step"><b>1. Where to look</b>${both(esc(where[0]), where[1])}</div>
      ${e ? `<div class="step"><b>2. The proof</b><blockquote>${proof}</blockquote></div>` : ""}
      <div class="step"><b>${e ? 3 : 2}. ${A ? "How the answer comes" : "Why this is the answer"}</b>${both(enWhy, mlWhy)}</div>
      <details class="step"><summary>${e ? 4 : 3}. Trick for next time</summary><div>${tip[0] && q.o ? both(tip[0], tip[1]) : ""}${methodHTML(q.m)}</div></details></div>`;
  }
  // ---------- shared renderers ----------
  function methodHTML(key) {
    const m = D.methods[key]; if (!m) return "";
    return `<span class="m">🔎 How to find it: ${esc(m.name)}</span><div class="hint">${esc(m.desc)}</div>${ml(D.methodsML[key])}`;
  }
  function feedback(ok, ans, q) {
    return `<div class="verdict ${ok ? "ok" : "no"}">${ok ? "✓ Correct" : "✗ " + esc(ans)}</div>
      <div class="explain">${explain(q)}</div>`;
  }
  function mcqHTML(q, i, name, num) {
    return `<div class="q" data-i="${i}"><div><span class="qn">${num ?? i + 1}.</span>${esc(q.q)}</div>
      <div class="opts">${q.o.map((o, j) => `<label class="opt"><input type="radio" name="${name}${i}" value="${j}"><span><b>${L(j)}.</b> ${esc(o)}</span></label>`).join("")}</div><div class="fb"></div></div>`;
  }
  function bindSelect(root) {
    root.addEventListener("change", e => {
      if (e.target.type !== "radio") return;
      $$(`input[name="${e.target.name}"]`, root).forEach(r => r.closest(".opt").classList.toggle("sel", r.checked));
    });
  }
  function gradeMCQ(root, qs, name) {
    let s = 0;
    qs.forEach((q, i) => {
      const el = $(`.q[data-i="${i}"]`, root);
      const pick = $("input:checked", el), v = pick ? +pick.value : -1, ok = v === q.a;
      if (ok) s++;
      el.classList.add(ok ? "ok" : "no");
      $$(".opt", el).forEach((lab, j) => { if (j === q.a) lab.classList.add("right"); else if (j === v) lab.classList.add("wrong"); });
      $$("input", el).forEach(x => x.disabled = true);
      $(".fb", el).innerHTML = feedback(ok, `Answer: ${L(q.a)}. ${q.o[q.a]}`, q);
    });
    return s;
  }
  function scoreCard(s, total, color) {
    const pct = Math.round(100 * s / total);
    const msg = pct >= 75 ? "Excellent – exam-ready level on this set!" : pct >= 60 ? "Good. Read the explanations for the ones you missed." : "Keep going. Read every explanation, then try again tomorrow.";
    const mlmsg = pct >= 75 ? "വളരെ നല്ലത്!" : pct >= 60 ? "നല്ലത്. തെറ്റിയവയുടെ explanation വായിക്കുക." : "വിഷമിക്കേണ്ട. ഓരോ explanation-ഉം വായിച്ച് നാളെ വീണ്ടും ശ്രമിക്കുക.";
    return `<div class="card score" style="--c:${color}"><div class="big">${s}/${total}</div><div>${pct}% · ${msg}</div>${ml(mlmsg)}
      <div style="margin-top:10px"><button class="btn small" onclick="location.reload()">↻ Try again</button><a class="btn small ghost" href="#/tricks">💡 Tricks</a></div></div>`;
  }
  const head = (title, sub, color, mlText) => `<div class="section-head" style="--c:${color}"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}${ml(mlText)}</div>`;
  const back = (href, label) => `<a href="${href}" class="hint" style="text-decoration:none">← ${label}</a>`;

  // ---------- pages ----------
  function home() {
    const a = store.get("attempts", []);
    const cnt = s => a.filter(x => x.sec === s).length;
    const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    app.innerHTML = `
      <section class="hero"><h1>Pass OET with confidence</h1><p>Practise all four sub-tests. Every answer explains <b>how</b> to find it.</p>${ml("എല്ലാ ചോദ്യങ്ങൾക്കും ഉത്തരം എങ്ങനെ കണ്ടെത്താം എന്ന വിശദീകരണം ഉണ്ട്. മുകളിലെ 'മലയാളം' button ഉപയോഗിച്ച് മലയാളം സഹായം on/off ചെയ്യാം.")}</section>
      ${installed ? "" : `<div class="card row-between"><div><b>Install this app</b><div class="hint">Works offline, opens like a normal app.</div></div><a class="btn small" href="#/install">⬇ How to install</a></div>`}
      <div class="stats">
        <div class="stat"><b>${cnt("reading")}</b><small>Reading</small></div>
        <div class="stat"><b>${cnt("listening")}</b><small>Listening</small></div>
        <div class="stat"><b>${store.get("writingDone", []).length}</b><small>Letters</small></div>
        <div class="stat"><b>${store.get("speakingDone", []).length}</b><small>Role plays</small></div>
      </div>
      <a class="tile" style="--c:#8a2f5b;margin-top:12px" href="#/exam"><b>🎓 Mock exams</b><small>All sections mixed, timed like the real test · ${MOCKS} random exams + quick mix</small></a>
      <h2 style="margin-top:18px">Practise</h2>
      <div class="grid">
        <a class="tile" style="--c:var(--read)" href="#/reading"><span class="ic">📖</span><b>Reading</b><small>Parts A, B, C · ${D.reading.partA.length + D.reading.partB.length + D.reading.partC.length} tasks</small></a>
        <a class="tile" style="--c:var(--listen)" href="#/listening"><span class="ic">🎧</span><b>Listening</b><small>${D.listening.partA.length + D.listening.partB.length + D.listening.partC.length} tasks · natural voices</small></a>
        <a class="tile" style="--c:var(--write)" href="#/writing"><span class="ic">✍️</span><b>Writing</b><small>${D.writing.cases.length} case notes + model letters</small></a>
        <a class="tile" style="--c:var(--speak)" href="#/speaking"><span class="ic">🗣️</span><b>Speaking</b><small>${D.speaking.cards.length} role plays + sample conversations</small></a>
        <a class="tile" style="--c:var(--trick)" href="#/tricks"><span class="ic">💡</span><b>Tricks & memory</b><small>How to crack each part</small></a>
        <a class="tile" style="--c:#7a3f8f" href="#/words"><span class="ic">🔤</span><b>Tough words</b><small>${D.vocab.reduce((n, g) => n + g.w.length, 0)} words · മലയാളം</small></a>
        <a class="tile" style="--c:var(--ink2)" href="#/progress"><span class="ic">📊</span><b>Progress</b><small>Your scores</small></a>
      </div>
      <div class="card"><h3>The test at a glance</h3>
        <table style="width:100%;font-size:.9rem;border-collapse:collapse">
          <tr><td><b>Listening</b></td><td>~40 min · 42 questions · 3 parts</td></tr>
          <tr><td><b>Reading</b></td><td>60 min · 42 questions · 3 parts</td></tr>
          <tr><td><b>Writing</b></td><td>45 min · 1 letter (5 min reading + 40 min writing)</td></tr>
          <tr><td><b>Speaking</b></td><td>~20 min · 2 role plays</td></tr>
        </table>
        <p class="hint">Grade B = 350 out of 500. As a rough guide, teachers often say about 30 of 42 correct in Reading or Listening is near Grade B, but OET does not publish an official conversion.</p>
        ${ml("Grade B = 500-ൽ 350. Reading / Listening-ൽ 42-ൽ ഏകദേശം 30 ശരിയായാൽ Grade B-ക്ക് അടുത്ത് എന്നാണ് പൊതുവെ പറയുന്നത് (official conversion അല്ല).")}
      </div>
      <p class="notice">All practice texts are original and written for language practice. They are not clinical guidelines.</p><div class="love"><img src="/icons/logo.png" alt="BM logo"></div>`;
  }

  // ----- Reading -----
  function readingHome() {
    const c = COLORS.reading;
    app.innerHTML = head("Reading", "60 minutes · 42 questions", c, "Part A: 15 മിനിറ്റ്, 20 ചോദ്യം (വേഗത്തിൽ വിവരം കണ്ടെത്തൽ). Part B: 6 ചെറിയ texts. Part C: 2 നീണ്ട texts, 16 ചോദ്യം.") + `
      <a class="btn small" style="--c:var(--trick)" href="#/tricks">💡 Reading tricks first</a>
      ${poolBars(["ra", "rb", "rc"])}
      <h2>Part A · Expeditious reading (15 min)</h2><p class="hint">4 short texts, 20 questions: matching, short answers, sentence completion.</p>
      <div class="list" style="--c:${c}">${D.reading.partA.map(s => `<a class="item" href="#/reading/a/${s.id}"><div><b>${esc(s.title)}</b><div class="meta">${s.topic} · 20 questions</div></div>${best(s.id) || '<span class="badge">Start</span>'}</a>`).join("")}</div>
      <h2>Part B · Workplace texts</h2><p class="hint">Short policies, memos and emails. One 3-option question each.</p>
      <div class="list" style="--c:${c}">${sets(D.reading.partB).map((g, i) => `<a class="item" href="#/reading/b/${i + 1}"><div><b>Part B · Set ${i + 1}</b><div class="meta">${g.map(b => b.topic).join(" · ")}</div></div>${best("rb" + (i + 1)) || '<span class="badge">Start</span>'}</a>`).join("")}</div>
      <h2>Part C · Long texts</h2><p class="hint">Articles with 8 four-option questions: detail, opinion, reference, vocabulary.</p>
      <div class="list" style="--c:${c}">${D.reading.partC.map(s => `<a class="item" href="#/reading/c/${s.id}"><div><b>${esc(s.title)}</b><div class="meta">${s.topic} · 8 questions</div></div>${best(s.id) || '<span class="badge">Start</span>'}</a>`).join("")}</div>`;
  }

  function readingA(id) {
    const s = D.reading.partA.find(x => x.id === id); if (!s) return notFound();
    const c = COLORS.reading; app.classList.add("wide");
    app.innerHTML = back("#/reading", "Reading") + head(`Part A: ${esc(s.title)}`, "Look at the four texts A–D. Answer the questions. Timed: 15 minutes.", c, "Texts മുഴുവൻ വായിക്കേണ്ട! ആദ്യം titles മാത്രം നോക്കുക, പിന്നെ ചോദ്യം വായിച്ച് ശരിയായ text-ലേക്ക് പോവുക.") + `
      <div id="startBar"><button class="btn" style="--c:${c}" id="startT">⏱ Start 15-min timer</button><span class="hint">or just start answering</span></div>
      <div id="res"></div>
      <div class="split" style="--c:${c}">
        <div class="sticky"><div class="tabs">${s.texts.map((t, i) => `<button data-t="${i}" class="${i ? "" : "on"}">Text ${t.label}</button>`).join("")}</div>
          <div class="text-panel" id="tp"></div></div>
        <div id="qs">
          <h3>Questions 1–7</h3><p class="hint">Which text (A, B, C or D) contains the information?</p>
          ${s.questions.filter(q => q.type === "match").map(q => `<div class="q" data-n="${q.n}"><div><span class="qn">${q.n}.</span>${esc(q.q)}</div><div class="opts row">${["A", "B", "C", "D"].map(l => `<label class="opt"><input type="radio" name="a${q.n}" value="${l}">${l}</label>`).join("")}</div><div class="fb"></div></div>`).join("")}
          <h3>Questions 8–14</h3><p class="hint">Answer with a word, short phrase or number from the texts.</p>
          ${s.questions.filter(q => q.type === "short").map(gapQ).join("")}
          <h3>Questions 15–20</h3><p class="hint">Complete each sentence with a word or short phrase from the texts.</p>
          ${s.questions.filter(q => q.type === "complete").map(gapQ).join("")}
          <button class="btn" style="--c:${c}" id="check">✓ Check answers</button>
        </div>
      </div>`;
    function gapQ(q) { return `<div class="q" data-n="${q.n}"><div><span class="qn">${q.n}.</span>${esc(q.q)}</div><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer ${q.n}"><div class="fb"></div></div>`; }
    const tp = $("#tp");
    const show = i => { tp.innerHTML = `<h3>Text ${s.texts[i].label}: ${esc(s.texts[i].title)}</h3>${s.texts[i].html}`; $$(".tabs button").forEach((b, j) => b.classList.toggle("on", j === i)); };
    show(0);
    $$(".tabs button").forEach(b => b.onclick = () => show(+b.dataset.t));
    bindSelect(app);
    $("#startT").onclick = () => { Timer.start(s.minutes * 60, "Part A", () => grade()); $("#startBar").hidden = true; };
    $("#check").onclick = grade;
    function grade() {
      Timer.stop(); let sc = 0;
      s.questions.forEach(q => {
        const el = $(`[data-n="${q.n}"]`, app); let ok, ans;
        if (q.type === "match") {
          const p = $("input:checked", el), v = p ? p.value : "";
          ok = v === q.a; ans = "Answer: " + q.a;
          $$(".opt", el).forEach(l => { const lv = $("input", l).value; if (lv === q.a) l.classList.add("right"); else if (lv === v) l.classList.add("wrong"); });
        } else {
          const v = $("input", el).value; ok = v.trim() !== "" && q.a.some(a => norm(a) === norm(v)); ans = "Answer: " + q.a[0];
        }
        if (ok) sc++;
        el.classList.add(ok ? "ok" : "no"); $$("input", el).forEach(x => x.disabled = true);
        $(".fb", el).innerHTML = feedback(ok, ans, q);
      });
      $("#check").disabled = true;
      saveAttempt("reading", s.id, "Reading A: " + s.title, sc, s.questions.length);
      $("#res").innerHTML = scoreCard(sc, s.questions.length, c);
      $("#res").scrollIntoView({ behavior: "smooth" });
    }
  }

  function readingB(n) {
    const c = COLORS.reading, B = sets(D.reading.partB)[n - 1]; if (!B) return notFound();
    app.innerHTML = back("#/reading", "Reading") + head(`Part B · Set ${n}`, `${B.length} short texts. Choose the answer that best fits. Aim for under 2 minutes each.`, c, "ഓരോ text-ഉം എന്തിനാണ് എഴുതിയത് എന്ന് ചിന്തിക്കുക. 'unless', 'except', 'however' എന്നീ വാക്കുകൾ ശ്രദ്ധിക്കുക.") + `
      <div id="startBar"><button class="btn" style="--c:${c}" id="startT">⏱ Start ${B.length * 2}-min timer</button></div><div id="res"></div>
      <div id="qs" style="--c:${c}">${B.map((b, i) => `<div class="card"><span class="badge">${esc(b.topic)}</span><h3 style="margin-top:6px">${i + 1}. ${esc(b.title)}</h3><div class="text-panel">${esc(b.text)}</div>${mcqHTML(b, i, "b", "Q")}</div>`).join("")}
      <button class="btn" style="--c:${c}" id="check">✓ Check answers</button></div>`;
    bindSelect(app);
    $("#startT").onclick = () => { Timer.start(B.length * 120, "Part B", grade); $("#startBar").hidden = true; };
    $("#check").onclick = grade;
    function grade() {
      Timer.stop(); const sc = gradeMCQ($("#qs"), B, "b"); $("#check").disabled = true;
      saveAttempt("reading", "rb" + n, "Reading B: set " + n, sc, B.length);
      $("#res").innerHTML = scoreCard(sc, B.length, c); $("#res").scrollIntoView({ behavior: "smooth" });
    }
  }

  function readingC(id) {
    const s = D.reading.partC.find(x => x.id === id); if (!s) return notFound();
    const c = COLORS.reading; app.classList.add("wide");
    app.innerHTML = back("#/reading", "Reading") + head(`Part C: ${esc(s.title)}`, "Read the text and answer questions 1–8. Questions follow the order of the paragraphs.", c, "ചോദ്യങ്ങൾ paragraph-ന്റെ ക്രമത്തിലാണ്. ആദ്യം ചോദ്യം വായിക്കുക, പിന്നെ ആ paragraph മാത്രം ശ്രദ്ധയോടെ വായിക്കുക.") + `
      <div id="startBar"><button class="btn" style="--c:${c}" id="startT">⏱ Start ${s.minutes}-min timer</button></div><div id="res"></div>
      <div class="split" style="--c:${c}"><div class="sticky text-panel">${s.paras.map((p, i) => `<div class="para"><span class="pn">¶${i + 1}</span>${esc(p)}</div>`).join("")}</div>
      <div id="qs">${s.questions.map((q, i) => mcqHTML(q, i, "c")).join("")}<button class="btn" style="--c:${c}" id="check">✓ Check answers</button></div></div>`;
    bindSelect(app);
    $("#startT").onclick = () => { Timer.start(s.minutes * 60, "Part C", grade); $("#startBar").hidden = true; };
    $("#check").onclick = grade;
    function grade() {
      Timer.stop(); const sc = gradeMCQ($("#qs"), s.questions, "c"); $("#check").disabled = true;
      saveAttempt("reading", s.id, "Reading C: " + s.title, sc, s.questions.length);
      $("#res").innerHTML = scoreCard(sc, s.questions.length, c); $("#res").scrollIntoView({ behavior: "smooth" });
    }
  }

  // ----- Listening -----
  function playerHTML(id) {
    return `<div class="player" id="${id}"><button class="btn small play" style="--c:var(--listen)">▶ Play</button><button class="btn small ghost stop" style="--c:var(--listen)">■ Stop</button>
      <label class="hint">Speed <select class="rate">${[0.75, 0.85, 1, 1.1, 1.25].map(r => `<option value="${r}" ${r == TTS.rate ? "selected" : ""}>${r}×</option>`).join("")}</select></label>
      <label class="hint"><input type="checkbox" class="exam"> Exam mode (play once)</label><span class="wave"><i></i><i></i><i></i><i></i></span>
      <span class="voice-tag badge" hidden>🎙 Natural voice</span>
      <input type="range" class="seek" min="0" max="1000" value="0" aria-label="Seek" style="flex-basis:100%;accent-color:var(--listen)"><span class="time hint"></span></div>`;
  }
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  function bindPlayer(el, script, speakers, transcriptEl, audioId) {
    const A = D.audio && D.audio[audioId];
    if (A) return bindAudio(el, A, transcriptEl);
    let played = false;
    $(".seek", el).hidden = true;
    const playBtn = $(".play", el);
    $(".rate", el).onchange = e => { TTS.rate = +e.target.value; store.set("rate", TTS.rate); };
    playBtn.onclick = () => {
      if ($(".exam", el).checked && played) { alert("Exam mode: you can only hear the audio once. Untick exam mode to replay."); return; }
      played = true; el.classList.add("playing");
      TTS.play(script, speakers, {
        onLine: i => { if (transcriptEl && !transcriptEl.hidden) $$("p", transcriptEl).forEach((p, j) => p.classList.toggle("now", j === i)); },
        onEnd: () => el.classList.remove("playing")
      });
    };
    $(".stop", el).onclick = () => { TTS.stop(); el.classList.remove("playing"); };
  }
  // Recorded natural-voice audio. Loaded as a blob so it is cached for offline use.
  function bindAudio(el, A, transcriptEl) {
    if (el._st) { el._st.tr = transcriptEl; el._st.bindTr(); return; }
    const st = el._st = { tr: transcriptEl, audio: new Audio(), loaded: false, started: false };
    const au = st.audio, playBtn = $(".play", el), seek = $(".seek", el), time = $(".time", el), exam = $(".exam", el);
    $(".voice-tag", el).hidden = false;
    time.textContent = `0:00 / ${fmt(A.dur)}`;
    Players.add(au);
    $(".rate", el).onchange = e => { TTS.rate = +e.target.value; store.set("rate", TTS.rate); au.playbackRate = TTS.rate; };
    exam.onchange = () => { seek.disabled = exam.checked; };
    async function load() {
      if (st.loaded) return;
      playBtn.textContent = "… Loading";
      try { const r = await fetch(A.src); if (!r.ok) throw 0; au.src = URL.createObjectURL(await r.blob()); }
      catch { au.src = A.src; }
      st.loaded = true;
    }
    playBtn.onclick = async () => {
      if (!au.paused) { if (exam.checked) return; au.pause(); return; }
      if (exam.checked && st.started && (au.ended || au.currentTime === 0)) { alert("Exam mode: you can only hear the audio once. Untick exam mode to replay."); return; }
      if (exam.checked && st.started) { alert("Exam mode: no pausing or replaying. Untick exam mode to practise freely."); return; }
      Players.pauseAll(au); TTS.stop();
      await load(); au.playbackRate = TTS.rate;
      try { await au.play(); st.started = true; } catch { playBtn.textContent = "▶ Play"; }
    };
    au.onplay = () => { el.classList.add("playing"); playBtn.textContent = "❚❚ Pause"; };
    au.onpause = () => { el.classList.remove("playing"); playBtn.textContent = au.ended ? "↻ Replay" : "▶ Play"; };
    au.ontimeupdate = () => {
      const cur = au.currentTime; time.textContent = `${fmt(cur)} / ${fmt(A.dur)}`;
      if (!seek.matches(":active")) seek.value = Math.round(1000 * cur / A.dur);
      if (st.tr && !st.tr.hidden) { let i = 0; A.t.forEach((t, j) => { if (cur >= t) i = j; }); $$("p", st.tr).forEach((p, j) => p.classList.toggle("now", j === i)); }
    };
    seek.oninput = async () => { await load(); au.currentTime = seek.value / 1000 * A.dur; };
    $(".stop", el).onclick = () => { if (exam.checked && st.started) return; au.pause(); au.currentTime = 0; };
    st.bindTr = () => { if (st.tr) $$("p", st.tr).forEach((p, j) => { p.style.cursor = "pointer"; p.title = "Play from here"; p.onclick = async () => { if (exam.checked && !$("#check:disabled")) return; Players.pauseAll(au); await load(); au.currentTime = A.t[j]; au.play(); }; }); };
    st.bindTr();
  }
  const Players = {
    list: new Set(),
    add(a) { this.list.add(a); },
    pauseAll(except) { this.list.forEach(a => { if (a !== except) a.pause(); }); },
    reset() { this.list.forEach(a => a.pause()); this.list.clear(); }
  };
  const transcriptHTML = script => `<details class="tr-wrap"><summary>📄 Transcript</summary><div class="transcript">${script.map(([w, t]) => `<p><b>${esc(w)}:</b> ${esc(t)}</p>`).join("")}</div></details>`;

  function listeningHome() {
    const c = COLORS.listening;
    app.innerHTML = head("Listening", "About 40 minutes · 42 questions · audio plays once in the real test", c, "Audio-യിൽ British, American accents ഉള്ള natural voices ആണ്. രോഗികൾ 'um', 'er' പറയുകയും സ്വയം തിരുത്തുകയും ചെയ്യും — real exam പോലെ. ആദ്യം 0.85× speed-ൽ തുടങ്ങുക, പിന്നെ 1×, അവസാനം 1.1× ലേക്ക് മാറുക.") + `
      <a class="btn small" style="--c:var(--trick)" href="#/tricks">💡 Listening tricks first</a>
      <div class="card"><b>🎙 Natural voices</b><p class="hint" style="margin:.3em 0 0">AI-generated voices in British and American accents, with many different speakers. Speakers hesitate, say "um" and correct themselves, as in the real test. Train at 0.85×, then 1×, then 1.1× so the real exam feels slow.</p></div>
      ${poolBars(["la", "lb", "lc"])}
      <h2>Part A · Consultations</h2><p class="hint">Complete the case notes while you listen.</p>
      <div class="list" style="--c:${c}">${D.listening.partA.map(s => `<a class="item" href="#/listening/a/${s.id}"><div><b>${esc(s.title)}</b><div class="meta">12 gaps</div></div>${best(s.id) || '<span class="badge">Start</span>'}</a>`).join("")}</div>
      <h2>Part B · Workplace extracts</h2><p class="hint">Short extracts: handovers, briefings, phone calls.</p>
      <div class="list" style="--c:${c}">${sets(D.listening.partB).map((g, i) => `<a class="item" href="#/listening/b/${i + 1}"><div><b>Part B · Set ${i + 1}</b><div class="meta">6 extracts · 1 question each</div></div>${best("lb" + (i + 1)) || '<span class="badge">Start</span>'}</a>`).join("")}</div>
      <h2>Part C · Interviews & presentations</h2>
      <div class="list" style="--c:${c}">${D.listening.partC.map(s => `<a class="item" href="#/listening/c/${s.id}"><div><b>${esc(s.title)}</b><div class="meta">6 questions</div></div>${best(s.id) || '<span class="badge">Start</span>'}</a>`).join("")}</div>`;
  }

  function listeningA(id) {
    const s = D.listening.partA.find(x => x.id === id); if (!s) return notFound();
    const c = COLORS.listening; let n = 0;
    app.innerHTML = back("#/listening", "Listening") + head(`Part A: ${esc(s.title)}`, esc(s.intro), c, "Play അമർത്തുന്നതിന് മുമ്പ് 30 സെക്കൻഡ് notes വായിച്ച് ഓരോ gap-ലും ഏത് തരം വാക്ക് വരും എന്ന് ഊഹിക്കുക.") + `
      <div id="res"></div>${playerHTML("pl")}
      <div class="card notes-block" style="--c:${c}"><h3>Case notes</h3>
      ${s.notes.map(b => `<h4>${esc(b.h)}</h4>${b.items.map(it => { n++; return `<div class="gap" data-n="${n}"><span class="qn" style="color:${c};font-weight:700">${n}.</span> ${esc(it.pre)} <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap ${n}"> ${esc(it.post)}<div class="fb" style="flex-basis:100%"></div></div>`; }).join("")}`).join("")}
      <button class="btn" style="--c:${c}" id="check">✓ Check answers</button></div>
      <div id="trans" hidden>${transcriptHTML(s.script)}</div>`;
    bindPlayer($("#pl"), s.script, s.speakers, null, s.id);
    $("#check").onclick = () => {
      TTS.stop(); let sc = 0, k = 0;
      s.notes.forEach(b => b.items.forEach(it => {
        k++; const el = $(`.gap[data-n="${k}"]`, app), v = $("input", el).value;
        const ok = v.trim() !== "" && it.a.some(a => norm(a) === norm(v)); if (ok) sc++;
        el.classList.add(ok ? "ok" : "no"); $("input", el).disabled = true;
        $(".fb", el).innerHTML = feedback(ok, "Answer: " + it.a[0], it);
      }));
      $("#check").disabled = true; $("#trans").hidden = false;
      bindPlayer($("#pl"), s.script, s.speakers, $(".transcript"), s.id);
      saveAttempt("listening", s.id, "Listening A: " + s.title, sc, k);
      $("#res").innerHTML = scoreCard(sc, k, c); $("#res").scrollIntoView({ behavior: "smooth" });
    };
  }

  function listeningB(n) {
    const c = COLORS.listening, B = sets(D.listening.partB)[n - 1]; if (!B) return notFound();
    app.innerHTML = back("#/listening", "Listening") + head(`Part B · Set ${n}`, "Play each extract, then choose the best answer.", c, "ഓരോ audio-ക്കും മുമ്പുള്ള context വരി വായിക്കുക: ആര്, ആരോട്, എന്തിന്?") + `
      <div id="res"></div><div id="qs" style="--c:${c}">${B.map((b, i) => `<div class="card"><b>Extract ${i + 1}.</b> <span class="hint">${esc(b.context)}</span><div style="margin:8px 0">${playerHTML("p" + i)}</div>${mcqHTML(b, i, "lb", "Q")}<div class="trx" hidden>${transcriptHTML(b.script)}</div></div>`).join("")}
      <button class="btn" style="--c:${c}" id="check">✓ Check answers</button></div>`;
    B.forEach((b, i) => bindPlayer($("#p" + i), b.script, b.speakers, null, b.id));
    bindSelect(app);
    $("#check").onclick = () => {
      TTS.stop(); const sc = gradeMCQ($("#qs"), B, "lb"); $("#check").disabled = true;
      $$(".trx").forEach(x => x.hidden = false);
      saveAttempt("listening", "lb" + n, "Listening B: set " + n, sc, B.length);
      $("#res").innerHTML = scoreCard(sc, B.length, c); $("#res").scrollIntoView({ behavior: "smooth" });
    };
  }

  function listeningC(id) {
    const s = D.listening.partC.find(x => x.id === id); if (!s) return notFound();
    const c = COLORS.listening;
    app.innerHTML = back("#/listening", "Listening") + head(`Part C: ${esc(s.title)}`, esc(s.intro), c, "Speaker-ന്റെ അഭിപ്രായം ശ്രദ്ധിക്കുക: 'I think…', 'the bigger issue is…', 'in my experience…'.") + `
      <div id="res"></div>${playerHTML("pl")}<p class="hint">Read the 6 questions first (you get 90 seconds in the real test).</p>
      <div id="qs" style="--c:${c}">${s.questions.map((q, i) => mcqHTML(q, i, "lc")).join("")}<button class="btn" style="--c:${c}" id="check">✓ Check answers</button></div>
      <div id="trans" hidden>${transcriptHTML(s.script)}</div>`;
    bindPlayer($("#pl"), s.script, s.speakers, null, s.id); bindSelect(app);
    $("#check").onclick = () => {
      TTS.stop(); const sc = gradeMCQ($("#qs"), s.questions, "lc"); $("#check").disabled = true; $("#trans").hidden = false;
      bindPlayer($("#pl"), s.script, s.speakers, $(".transcript"), s.id);
      saveAttempt("listening", s.id, "Listening C: " + s.title, sc, s.questions.length);
      $("#res").innerHTML = scoreCard(sc, s.questions.length, c); $("#res").scrollIntoView({ behavior: "smooth" });
    };
  }

  // ----- Writing -----
  function writingHome() {
    const c = COLORS.writing, done = store.get("writingDone", []);
    app.innerHTML = head("Writing", "45 minutes · one letter (referral, discharge or transfer) · about 180–200 words", c, "ആദ്യത്തെ 5 മിനിറ്റ് വായിക്കാൻ മാത്രം. പിന്നെ 40 മിനിറ്റ് എഴുതാൻ. Model letter-മായി നിങ്ങളുടെ letter താരതമ്യം ചെയ്യുക.") + `
      <a class="btn small" style="--c:var(--trick)" href="#/tricks">💡 Writing tricks</a>${poolBars(["w"])}
      <div class="list" style="--c:${c}">${D.writing.cases.map(w => `<a class="item" href="#/writing/${w.id}"><div><b>${esc(w.type)}: ${esc(w.topic)}</b><div class="meta">${esc(w.profession)}</div></div>${done.includes(w.id) ? '<span class="badge done">Written</span>' : '<span class="badge">Start</span>'}</a>`).join("")}</div>
      <div class="card"><h3>The 6 criteria examiners use</h3><div class="checklist">${D.writing.criteria.map(([t, d]) => `<label><span>•</span><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div></div>`;
  }

  function writingCase(id) {
    const w = D.writing.cases.find(x => x.id === id); if (!w) return notFound();
    const c = COLORS.writing; app.classList.add("wide");
    const key = "draft:" + id;
    app.innerHTML = back("#/writing", "Writing") + head(`${esc(w.type)}: ${esc(w.topic)}`, esc(w.profession), c) + `
      <div class="card" style="--c:${c}"><b>Task</b><p>${esc(w.task)}</p><p class="hint">In your answer: expand the notes into full sentences; do not use note form. The body of the letter should be about 180–200 words.</p></div>
      <div class="split" style="--c:${c}"><div class="sticky"><h3>Case notes</h3><div class="casenotes">${w.notes}</div></div>
      <div><div class="row-between"><div><button class="btn" id="exam" style="--c:${c}">⏱ Exam timer (5 + 40 min)</button></div><span class="hint">Body words: <span class="wc" id="wc">0</span></span></div>
        <textarea id="ta" placeholder="Name of recipient&#10;Address&#10;&#10;Date&#10;&#10;Dear …,&#10;&#10;Re: …&#10;&#10;I am writing to …"></textarea>
        <div><button class="btn small" id="model" style="--c:${c}">👁 Show model letter</button><button class="btn small ghost" id="done" style="--c:${c}">✓ Mark as written</button><button class="btn small ghost" id="copy" style="--c:${c}">Copy</button></div>
        <div id="modelBox" hidden><h3>Model letter</h3><div class="model">${esc(w.model)}</div><p class="hint">Model body: ${bodyWords(w.model)} words. Compare: which notes did the model leave out, and why?</p>${whyLetter()}</div>
        <div class="card"><h3>Self-check</h3><div class="checklist">${D.writing.criteria.map(([t, d], i) => `<label><input type="checkbox" data-k="${i}"><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div></div>
      </div></div>`;
    const ta = $("#ta");
    ta.value = store.get(key, "");
    const upd = () => { const n = bodyWords(ta.value); const el = $("#wc"); el.textContent = n; el.className = "wc " + (n >= 170 && n <= 220 ? "good" : n > 230 ? "warn" : ""); store.set(key, ta.value); };
    ta.addEventListener("input", upd); upd();
    $("#model").onclick = () => { const b = $("#modelBox"); b.hidden = !b.hidden; $("#model").textContent = b.hidden ? "👁 Show model letter" : "Hide model letter"; };
    $("#done").onclick = () => { const d = store.get("writingDone", []); if (!d.includes(id)) { d.push(id); markDone([id]); } store.set("writingDone", d); $("#done").textContent = "✓ Saved"; };
    $("#copy").onclick = () => navigator.clipboard && navigator.clipboard.writeText(ta.value).then(() => $("#copy").textContent = "Copied");
    $("#exam").onclick = () => {
      ta.disabled = true; $("#exam").disabled = true;
      Timer.start(300, "Reading time – read only", () => {
        ta.disabled = false; ta.focus();
        Timer.start(2400, "Writing time", () => { ta.disabled = true; alert("Time is up! Now compare with the model letter."); });
      });
    };
  }
  function whyLetter() {
    const P = [["The first sentences say why the letter was written.", "ആദ്യ വാക്യങ്ങളിൽ തന്നെ എന്തിനാണ് എഴുതുന്നത് എന്ന് പറയുന്നു. വായിക്കുന്ന ആൾക്ക് കാര്യം ഉടനെ മനസ്സിലാകും."], ["Only the notes that this reader needs are used. Old or unrelated facts are left out.", "ഈ വായനക്കാരന് വേണ്ട വിവരം മാത്രം എടുത്തു. പഴയതും ബന്ധമില്ലാത്തതും ഒഴിവാക്കി."], ["Facts about one topic stay together in one paragraph.", "ഒരു വിഷയം ഒരു paragraph-ൽ. വായിക്കാൻ എളുപ്പം."], ["Short notes became full sentences, with no slang and no short forms such as “don't”.", "ചുരുക്കെഴുത്ത് മുഴുവൻ വാക്യങ്ങളാക്കി. “don't” അല്ല, “do not”."], ["The letter says clearly what the reader should do next.", "ഇനി എന്ത് ചെയ്യണം എന്ന് വ്യക്തമായി ആവശ്യപ്പെടുന്നു."]];
    return `<details><summary>💡 Why is this a good letter?</summary><div>${P.map(([en, m], i) => `<div class="step"><b>${i + 1}.</b> ${en}${ml(m)}</div>`).join("")}</div></details>`;
  }
  function bodyWords(t) {
    let body = t;
    const s = t.search(/^dear\b.*$/im);
    if (s >= 0) { body = t.slice(s).replace(/^.*\n/, ""); const e = body.search(/^yours\s+(sincerely|faithfully)/im); if (e >= 0) body = body.slice(0, e); body = body.replace(/^re:.*$/im, ""); }
    return (body.match(/[A-Za-z0-9][\w'’./-]*/g) || []).length;
  }

  // ----- Speaking -----
  const spTabs = (a, b, on) => `<div class="tabs" style="--c:var(--speak)">${[a, b].map(([t, h], i) => `<button class="${i === on ? "on" : ""}" onclick="location.hash='${h}'">${t}</button>`).join("")}</div>`;
  const homeTabs = on => spTabs(["🗣️ Role plays", "#/speaking"], ["🎧 Sample conversations", "#/speaking/samples"], on);
  const cardTabs = (id, on) => spTabs(["🗣️ Practise", "#/speaking/" + id], ["🎧 Sample conversation", `#/speaking/${id}/sample`], on);
  const practised = id => store.get("speakingDone", []).includes(id) || !!doneMap()[id];
  function samplesHome() {
    app.innerHTML = head("Speaking", "Hear how each role play can sound", COLORS.speaking, "ആദ്യം role play സ്വയം ചെയ്യുക. അതിനു ശേഷം sample conversation കേട്ട് താരതമ്യം ചെയ്യുക.") + homeTabs(1) + `
      <div class="list" style="--c:var(--speak)">${D.speaking.cards.map(s => `<a class="item" href="#/speaking/${s.id}/sample"><div><b>${esc(s.title)}</b><div class="meta">${esc(s.profession)} · ${D.audio["sp_" + s.id] ? fmt(D.audio["sp_" + s.id].dur) + " min" : esc(s.setting)}</div></div>${practised(s.id) ? '<span class="badge done">🎧 Listen</span>' : '<span class="badge">Practise first</span>'}</a>`).join("")}</div>`;
  }
  function samplePage(id) {
    const s = D.speaking.cards.find(x => x.id === id), pro = D.samples[id]; if (!s || !pro) return notFound();
    const c = COLORS.speaking, top = back("#/speaking/samples", "Sample conversations") + head(esc(s.title), `${esc(s.profession)} · ${esc(s.setting)}`, c) + cardTabs(id, 1);
    const open = () => {
      const lines = [], who = s.profession === "Medicine" ? "Doctor" : s.profession === "Nursing" ? "Nurse" : "You", other = /^(s4|s14|s20|s24|s30|s42|s44|s48)$/.test(id) ? "Relative" : "Patient";
      pro.forEach((l, i) => { const [k, t] = [l[0], l.slice(2)]; lines.push([who, t, k]); if (s.patient.lines[i]) lines.push([other, s.patient.lines[i]]); });
      app.innerHTML = top + playerHTML("pl") + `<p class="hint">Tap a line to play from there. The coloured labels show the skill that the examiner is looking for.</p>
        <div class="card"><div class="row-between"><b>Conversation</b><button class="chip" id="hideT">Hide text</button></div><div class="transcript convo" id="tr">${lines.map(([w, t, k]) => `<p class="${k ? "pro" : "pat"}">${k ? `<span class="badge skill-${k}">${D.sampleSkills[k][0]}</span> ` : ""}<b>${w}:</b> ${esc(t)}</p>`).join("")}</div></div>
        <details><summary>What do the labels mean?</summary><div>${Object.entries(D.sampleSkills).map(([k, [n, m, en]]) => `<p><span class="badge skill-${k}">${n}</span> ${en}</p>${ml(m)}`).join("")}</div></details>
        <div class="card"><b>Now try again</b><p class="hint">Do not learn the lines by heart. Take one or two phrases that you like, and do the role play again in your own words. This is one good example, not the only right answer.</p><a class="btn small" style="--c:${c}" href="#/speaking/${id}">🗣️ Practise again</a></div>`;
      $("#pl .exam").closest("label").remove(); $("#pl").insertAdjacentHTML("beforeend", '<input type="checkbox" class="exam" hidden>');
      bindPlayer($("#pl"), lines.map(l => [l[0], l[1]]), { [who]: s.g === "f" ? "m" : "f", [other]: s.g || "f" }, $("#tr"), "sp_" + id);
      $("#hideT").onclick = () => { const h = $("#tr").hidden = !$("#tr").hidden; $("#hideT").textContent = h ? "Show text" : "Hide text"; };
    };
    if (practised(id)) return open();
    app.innerHTML = top + `<div class="card"><b>Try the role play first</b><p>You learn more if you speak first and then compare. When you finish, tap “Mark as practised” and come back here.</p>${ml("ആദ്യം സ്വയം സംസാരിച്ചു നോക്കുക. പിന്നെ sample കേട്ടാൽ കൂടുതൽ പഠിക്കാം.")}
      <div style="margin-top:8px;--c:${c}"><a class="btn small" href="#/speaking/${id}">🗣️ Practise now</a><button class="btn small ghost" id="any">🎧 Listen anyway</button></div></div>`;
    $("#any").onclick = open;
  }
  function speakingHome() {
    const c = COLORS.speaking, done = store.get("speakingDone", []);
    app.innerHTML = head("Speaking", "Two role plays · 3 minutes to prepare · 5 minutes each", c, "ഒറ്റയ്ക്ക് practice ചെയ്യാം: app രോഗിയുടെ വാക്കുകൾ ഉറക്കെ വായിക്കും. അല്ലെങ്കിൽ ഭർത്താവ്/സുഹൃത്ത് patient card വായിച്ച് രോഗിയായി അഭിനയിക്കാം.") + homeTabs(0) + `
      <a class="btn small" style="--c:var(--trick)" href="#/tricks">💡 Speaking tricks</a>${poolBars(["s"])}
      <div class="list" style="--c:${c}">${D.speaking.cards.map(s => `<a class="item" href="#/speaking/${s.id}"><div><b>${esc(s.title)}</b><div class="meta">${esc(s.profession)} · ${esc(s.setting)}</div></div>${done.includes(s.id) ? '<span class="badge done">Practised</span>' : '<span class="badge">Start</span>'}</a>`).join("")}</div>
      <details><summary>🗨 Useful phrases for every role play</summary><div>${Object.entries(D.speaking.phrases).map(([k, v]) => `<h4>${k}</h4><ul>${v.map(p => `<li>${esc(p)} <button class="chip" data-say="${esc(p)}">🔊</button></li>`).join("")}</ul>`).join("")}</div></details>
      <div class="card"><h3>How you're assessed</h3><b>Linguistic</b><div class="checklist">${D.speaking.criteria.linguistic.map(([t, d]) => `<label><span>•</span><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div>
      <b>Clinical communication</b><div class="checklist">${D.speaking.criteria.clinical.map(([t, d]) => `<label><span>•</span><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div></div>`;
    bindSay(app);
  }
  function bindSay(root) { root.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) TTS.say(b.dataset.say, b.dataset.g || "f"); }); }

  function speakingCard(id) {
    const s = D.speaking.cards.find(x => x.id === id); if (!s) return notFound();
    const c = COLORS.speaking; let li = 0; let recOn = false;
    app.innerHTML = back("#/speaking", "Speaking") + head(esc(s.title), `${esc(s.profession)} · ${esc(s.setting)}`, c) + cardTabs(id, 0) + `
      <div class="rp-card rp-cand"><b>Candidate card</b><ul>${s.candidate.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      <div style="--c:${c}"><button class="btn" id="prep">⏱ 3-min preparation</button><button class="btn ghost" id="go">▶ Start 5-min role play</button></div>
      <div class="card" style="--c:${c}"><div class="row-between"><b>🎙 Record yourself</b><button class="btn small" id="rec">● Record</button></div><div id="recOut" class="hint">Record the whole role play, then listen back and tick the criteria below.</div></div>
      <div class="card" style="--c:${c}"><div class="row-between"><b>🧑 Patient (practise alone)</b><button class="btn small" id="next">▶ Next patient line</button></div>
        <p class="hint">Tap to hear the patient speak. Reply out loud as if in the exam.</p><div id="chat"></div></div>
      <details><summary>👥 Patient card (give to your practice partner)</summary><div class="rp-card rp-pat"><p>${esc(s.patient.brief)}</p><ol>${s.patient.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ol></div></details>
      <details><summary>🗨 Useful phrases</summary><div>${Object.entries(D.speaking.phrases).map(([k, v]) => `<h4>${k}</h4><ul>${v.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`).join("")}</div></details>
      <div class="card"><h3>After the role play: self-check</h3><div class="checklist">${[...D.speaking.criteria.linguistic, ...D.speaking.criteria.clinical].map(([t, d]) => `<label><input type="checkbox"><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div>
        <button class="btn small" style="--c:${c}" id="done">✓ Mark as practised</button><a class="btn small ghost" style="--c:${c}" href="#/speaking/${id}/sample">🎧 Sample conversation</a></div>`;
    $("#prep").onclick = () => Timer.start(180, "Preparation", () => { TTS.say("Preparation time is over. Please begin the role play."); startRP(); });
    $("#go").onclick = startRP;
    function startRP() { Timer.start(300, "Role play", () => TTS.say("Thank you. That is the end of the role play.")); }
    $("#next").onclick = () => {
      if (li >= s.patient.lines.length) { $("#chat").insertAdjacentHTML("beforeend", `<p class="hint">End of patient lines. Close the conversation: summarise, check questions, safety-net.</p>`); $("#next").disabled = true; return; }
      const line = s.patient.lines[li++];
      $("#chat").insertAdjacentHTML("beforeend", `<div class="bubble">${esc(line)}</div>`);
      const src = D.audio && D.audio.speaking && D.audio.speaking[id] && D.audio.speaking[id][li - 1];
      if (src) { TTS.stop(); if (window._spAudio) window._spAudio.pause(); window._spAudio = new Audio(src); window._spAudio.play().catch(() => TTS.say(line, s.g || "f")); } else TTS.say(line, s.g || "f");
    };
    $("#rec").onclick = async () => {
      if (!recOn) {
        const ok = await Rec.start(url => { $("#recOut").innerHTML = `<audio controls src="${url}" style="width:100%"></audio><div class="hint">Listen for: clear sounds, pace, empathy, checking understanding.</div>`; });
        if (ok) { recOn = true; $("#rec").innerHTML = "■ Stop"; $("#recOut").innerHTML = `<span class="rec-dot"></span> Recording…`; }
      } else { Rec.stop(); recOn = false; $("#rec").innerHTML = "● Record"; }
    };
    $("#done").onclick = () => { const d = store.get("speakingDone", []); if (!d.includes(id)) { d.push(id); markDone([id]); } store.set("speakingDone", d); $("#done").textContent = "✓ Saved. Now listen to the sample"; };
  }

  // ----- Mock exams (mix of all sections) -----
  // Each exam is saved on its own: { key, title, steps, i, end, ans, letter, wid }. Recordings live in memory only.
  const EX = { rec: {} }, MOCKS = 50;
  const PROFS = [...new Set(D.writing.cases.map(w => w.profession))];
  { const old = store.get("exam", null); if (old && old.key) { if (!store.get("exam:" + old.key, null)) store.set("exam:" + old.key, old); try { localStorage.removeItem("oet:exam"); } catch {} } }
  const exGet = key => store.get("exam:" + key, null), exSet = x => store.set("exam:" + x.key, x);
  const byId = (list, id) => list.find(x => x.id === id);
  const stepIds = st => st.t === "rbc" ? [...st.b, ...st.c] : st.t === "sp" || !st.ids ? [] : st.ids;
  // Random choice that uses everything once before anything comes back. Unfinished exams keep their questions reserved.
  function picker(skipKey) {
    const use = { ...doneMap() }, add = id => { use[id] = (use[id] || 0) + 1; };
    ["quick", ...Array.from({ length: MOCKS }, (_, i) => "mock" + (i + 1))].forEach(k => { const x = k !== skipKey && exGet(k); if (x && x.i < x.steps.length) { x.steps.slice(x.i).flatMap(stepIds).forEach(add); if (x.wid && x.steps.slice(x.i).some(s => s.t === "ww")) add(x.wid); } });
    return (list, n) => list.map(x => ({ id: x.id, u: use[x.id] || 0, r: Math.random() })).sort((a, b) => a.u - b.u || a.r - b.r).slice(0, n).map(x => x.id);
  }
  function profPick(pick, list, prof, n) { const own = pick(list.filter(x => x.profession === prof), n); return own.length < n ? [...own, ...pick(list.filter(x => x.profession === "Nursing" && !own.includes(x.id)), n - own.length)] : own; }
  function buildFull(k, prof) {
    const pick = picker("mock" + k), la = pick(D.listening.partA, 2), lc = pick(D.listening.partC, 2), w = profPick(pick, D.writing.cases, prof, 1)[0], s = profPick(pick, D.speaking.cards, prof, 2);
    return { key: "mock" + k, title: "Mock exam " + k, wid: w, steps: [
      { t: "break", sec: "listening", d: "About 40 minutes · 42 questions. You hear everything once. Use headphones if you can." },
      { t: "la", ids: [la[0]], from: 1 }, { t: "la", ids: [la[1]], from: 13 }, { t: "lb", ids: pick(D.listening.partB, SET), from: 25 }, { t: "lc", ids: [lc[0]], from: 31 }, { t: "lc", ids: [lc[1]], from: 37 },
      { t: "break", sec: "reading", d: "60 minutes · 42 questions. Part A closes after 15 minutes and you cannot go back to it." },
      { t: "ra", ids: pick(D.reading.partA, 1), time: 900 }, { t: "rbc", b: pick(D.reading.partB, SET), c: pick(D.reading.partC, 2), time: 2700 },
      { t: "break", sec: "writing", d: "45 minutes. For the first 5 minutes you can only read the notes." },
      { t: "wr", time: 300 }, { t: "ww", time: 2400 },
      { t: "break", sec: "speaking", d: "Two role plays. 3 minutes to prepare and 5 minutes to speak for each one." },
      { t: "sp", ids: [s[0]], time: 180 }, { t: "st", ids: [s[0]], time: 300 }, { t: "sp", ids: [s[1]], time: 180 }, { t: "st", ids: [s[1]], time: 300 }
    ] };
  }
  function buildQuick(prof) {
    const pick = picker("quick"), s = profPick(pick, D.speaking.cards, prof, 1);
    return { key: "quick", title: "Quick mixed exam", steps: [
      { t: "break", sec: "listening", d: "One consultation, three short extracts and one talk. You hear everything once." },
      { t: "la", ids: pick(D.listening.partA, 1), from: 1 }, { t: "lb", ids: pick(D.listening.partB, 3), from: 13 }, { t: "lc", ids: pick(D.listening.partC, 1), from: 16 },
      { t: "break", sec: "reading", d: "Three workplace texts and one article in 20 minutes." },
      { t: "rbc", b: pick(D.reading.partB, 3), c: pick(D.reading.partC, 1), time: 1200 },
      { t: "break", sec: "speaking", d: "One role play. 3 minutes to prepare and 5 minutes to speak." },
      { t: "sp", ids: s, time: 180 }, { t: "st", ids: s, time: 300 }
    ] };
  }
  // Flat list of scored questions in a step: { k: answer key, q, kind }
  function exQs(st) {
    if (st.t === "la") return st.ids.flatMap(id => byId(D.listening.partA, id).notes.flatMap(b => b.items).map((q, i) => ({ k: `${id}:${i}`, q, kind: "gap" })));
    if (st.t === "ra") return byId(D.reading.partA, st.ids[0]).questions.map((q, i) => ({ k: `${st.ids[0]}:${i}`, q, kind: q.type === "match" ? "match" : "gap" }));
    const one = (list, id) => { const x = byId(list, id); return x.questions ? x.questions.map((q, i) => ({ k: `${id}:${i}`, q, kind: "mcq" })) : [{ k: `${id}:0`, q: x, kind: "mcq" }]; };
    if (st.t === "lb") return st.ids.flatMap(id => one(D.listening.partB, id));
    if (st.t === "lc") return st.ids.flatMap(id => one(D.listening.partC, id));
    if (st.t === "rbc") return [...st.b.flatMap(id => one(D.reading.partB, id)), ...st.c.flatMap(id => one(D.reading.partC, id))];
    return [];
  }
  const exOK = (x, v) => v == null || v === "" ? false : x.kind === "mcq" ? +v === x.q.a : x.kind === "match" ? v === x.q.a : x.q.a.some(a => norm(a) === norm(v));
  function exField(x, n, v) {
    const { k, q, kind } = x, qn = `<span class="qn">${n}.</span>`;
    const radio = (val, lab) => `<label class="opt ${String(v) === String(val) ? "sel" : ""}"><input type="radio" name="${k}" data-k="${k}" value="${val}" ${String(v) === String(val) ? "checked" : ""}>${lab}</label>`;
    if (kind === "mcq") return `<div class="q"><div>${qn}${esc(q.q)}</div><div class="opts">${q.o.map((o, j) => radio(j, `<span><b>${L(j)}.</b> ${esc(o)}</span>`)).join("")}</div></div>`;
    if (kind === "match") return `<div class="q"><div>${qn}${esc(q.q)}</div><div class="opts row">${["A", "B", "C", "D"].map(l => radio(l, l)).join("")}</div></div>`;
    const inp = `<input type="text" data-k="${k}" value="${esc(v || "")}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer ${n}">`;
    return q.q ? `<div class="q"><div>${qn}${esc(q.q)}</div>${inp}</div>` : `<div class="gap">${qn} ${esc(q.pre)} ${inp} ${esc(q.post)}</div>`;
  }

  function startExam(key, prof) {
    const x = key === "quick" ? buildQuick(prof) : buildFull(+key.slice(4), prof);
    exSet({ ...x, i: 0, end: 0, ans: {}, letter: "" }); const h = "#/exam/run/" + key; if (location.hash === h) route(); else location.hash = h;
  }
  function examHome() {
    const c = "#8a2f5b", prof = store.get("prof", "Nursing"), hist = store.get("examHist", []);
    const all = Array.from({ length: MOCKS }, (_, i) => "mock" + (i + 1)), fin = all.filter(k => hist.some(h => h.key === k)).length;
    const item = (key, name) => {
      const x = exGet(key), h = hist.find(y => y.key === key), open = x && x.i < x.steps.length, n = open ? x.i : h ? 1 : 0, of = open ? x.steps.length : 1;
      const sec = open ? (x.steps.slice(0, x.i + 1).reverse().find(s => s.t === "break") || {}).sec : "";
      const badge = open ? `<span class="badge">▶ ${Math.round(100 * n / of)}%</span>` : h ? `<span class="badge done">L ${h.l}/${h.lt} · R ${h.r}/${h.rt}</span>` : '<span class="badge">Start</span>';
      return `<a class="item xitem" href="#/exam/run/${key}" data-x="${key}"><span class="row-between"><b>${name}</b>${badge}</span>${bar(n, of, open || !h ? c : "var(--ok)", name)}${open ? `<span class="meta">Next: ${sec[0].toUpperCase() + sec.slice(1)}</span>` : ""}</a>`;
    };
    app.innerHTML = back("#/", "Home") + head("Mock exams", "All sections mixed, in the real exam order. Answers are shown only at the end.", c, "ഓരോ exam-ലും ചോദ്യങ്ങൾ random ആണ്. ചെയ്യാത്ത ചോദ്യങ്ങൾ ആദ്യം വരും. Audio ഒരു തവണ മാത്രം. ഉത്തരങ്ങൾ അവസാനം കാണാം.") + `
      <div class="card"><div class="row-between"><b>Exams finished</b><b>${fin} of ${MOCKS}</b></div>${bar(fin, MOCKS, c, "Exams finished")}</div>
      <div class="card"><label><b>Profession</b> <span class="hint">for Writing and Speaking</span><br><select id="prof" class="search">${PROFS.map(p => `<option ${p === prof ? "selected" : ""}>${esc(p)}</option>`).join("")}</select></label></div>
      <div class="list" style="--c:${c}"><h2>Quick mixed exam</h2><p class="hint">About 45 minutes, without Writing.</p>${item("quick", "🎲 Quick mix")}
      <h2>Full mock exams</h2><p class="hint">About 2 hours 45 minutes. Questions are chosen at random when you start, and new ones come first. You can take a break between sections and continue later.</p>${all.map((k, i) => item(k, "Mock exam " + (i + 1))).join("")}</div>
      <h2>Questions used so far</h2>${poolBars(Object.keys(POOLS))}`;
    $("#prof").onchange = e => store.set("prof", e.target.value);
    $$("[data-x]").forEach(a => a.onclick = e => { if (exGet(a.dataset.x)) return; e.preventDefault(); startExam(a.dataset.x, $("#prof").value); });
  }

  function examRun(key) {
    const X = exGet(key); if (!X) { location.hash = "#/exam"; return; }
    if (X.i >= X.steps.length) return examResult(X);
    const st = X.steps[X.i], c = { l: COLORS.listening, r: COLORS.reading, w: COLORS.writing, s: COLORS.speaking }[st.t === "break" ? st.sec[0] : st.t[0]];
    const next = () => { markDone(st.t === "ww" ? [X.wid] : stepIds(st)); X.i++; X.end = 0; exSet(X); if (location.hash === "#/exam/run/" + key) route(); };
    const show = (title, sub, body, btn) => {
      app.innerHTML = back("#/exam", esc(X.title)) + bar(X.i, X.steps.length, c, "Exam progress") + head(title, sub, c) + `<div id="xq" style="--c:${c}">${body}</div><div style="--c:${c};margin-top:12px"><button class="btn" id="xn">${btn}</button></div>`;
      $("#xq").addEventListener("input", e => { const k = e.target.dataset && e.target.dataset.k; if (k) { X.ans[k] = e.target.value; exSet(X); } });
      bindSelect($("#xq"));
      const qs = exQs(st);
      $("#xn").onclick = () => { const left = qs.filter(x => !X.ans[x.k] ).length; if (!left || confirm(`${left} question${left > 1 ? "s are" : " is"} not answered. Finish this part? You cannot come back.`)) next(); };
    };
    const fields = (list, n) => list.map((x, i) => exField(x, n + i, X.ans[x.k])).join("");
    const clock = label => {
      if (!X.end) { X.end = Date.now() + st.time * 1000; exSet(X); }
      const left = Math.round((X.end - Date.now()) / 1000);
      if (left <= 0) { setTimeout(next, 0); return; }
      Timer.start(left, label, next); $("#timerStop").hidden = true;
    };
    // Reading time, then audio, once, for each recording in turn
    const audio = list => {
      const box = document.createElement("div"); box.className = "player"; box.innerHTML = `<button class="btn small" id="xa" style="--c:var(--listen)">▶ Start listening</button><span id="xs" class="hint">Reading time comes first. The audio then plays once.</span>`;
      $("#xq").prepend(box);
      const msg = $("#xs"), go = $("#xa"), au = new Audio(), here = () => document.contains(msg); Players.add(au);
      const wait = (s, f) => new Promise(r => { const e = Date.now() + s * 1000; const t = () => { if (!here()) return; const l = Math.ceil((e - Date.now()) / 1000); if (l <= 0) return r(); msg.textContent = f(l); setTimeout(t, 250); }; t(); });
      const tap = txt => new Promise(r => { go.hidden = false; go.textContent = txt; go.onclick = () => { go.hidden = true; r(); }; });
      go.onclick = async () => {
        go.hidden = true;
        // a silent clip inside the tap lets phones play the later audio without another tap
        au.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; au.play().catch(() => {});
        for (let i = 0; i < list.length; i++) {
          const { id, secs } = list[i], name = list.length > 1 ? `Extract ${i + 1} of ${list.length} · ` : "", A = D.audio[id];
          const blob = fetch(A.src).then(r => r.ok ? r.blob() : null).catch(() => null);
          await wait(secs, l => `${name}Read the questions: ${l} s`);
          const b = await blob; if (!here()) return;
          au.src = b ? URL.createObjectURL(b) : A.src; msg.textContent = name + "🔊 Listen now";
          for (;;) {
            const res = await new Promise(r => { au.onended = () => r("ok"); au.onerror = () => r("bad"); au.play().catch(() => r("bad")); });
            if (!here()) return; if (res === "ok") break;
            msg.textContent = "The audio could not play. Check your internet connection."; await tap("▶ Try again"); msg.textContent = name + "🔊 Listen now";
            if (au.error) au.src = A.src;
          }
        }
        msg.textContent = "The audio has finished. Check your answers, then go on.";
      };
    };
    const card = s => `<div class="rp-card rp-cand"><b>${esc(s.setting)}</b><ul>${s.candidate.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`;

    if (st.t === "break") return show(st.sec[0].toUpperCase() + st.sec.slice(1), "", `<div class="card"><p>${esc(st.d)}</p><p class="hint">You can take a break here. The clock starts only when you go on.</p></div>`, "Start this section →");
    if (st.t === "la") { const s = byId(D.listening.partA, st.ids[0]); let n = st.from, i = 0;
      show("Listening Part A", esc(s.intro), `<div class="card notes-block">${s.notes.map(b => `<h4>${esc(b.h)}</h4>${b.items.map(q => { const k = `${s.id}:${i++}`; return exField({ k, q, kind: "gap" }, n++, X.ans[k]); }).join("")}`).join("")}</div>`, "Next →"); return audio([{ id: s.id, secs: 30 }]); }
    if (st.t === "lb") { show("Listening Part B", "Short workplace extracts", st.ids.map((id, i) => { const b = byId(D.listening.partB, id); return `<div class="card"><b>Extract ${i + 1}.</b> <span class="hint">${esc(b.context)}</span>${fields([{ k: id + ":0", q: b, kind: "mcq" }], st.from + i)}</div>`; }).join(""), "Next →"); return audio(st.ids.map(id => ({ id, secs: 15 }))); }
    if (st.t === "lc") { const s = byId(D.listening.partC, st.ids[0]); show("Listening Part C", esc(s.intro), fields(exQs(st), st.from), "Next →"); return audio([{ id: s.id, secs: 90 }]); }
    if (st.t === "ra") { const s = byId(D.reading.partA, st.ids[0]), q = exQs(st); app.classList.add("wide");
      show("Reading Part A", esc(s.title), `<div class="split"><div class="sticky"><div class="tabs">${s.texts.map((t, i) => `<button data-t="${i}">Text ${t.label}</button>`).join("")}</div><div class="text-panel" id="tp"></div></div><div><h3>Questions 1–7</h3><p class="hint">Which text (A, B, C or D) contains the information?</p>${fields(q.slice(0, 7), 1)}<h3>Questions 8–14</h3><p class="hint">Answer with a word, short phrase or number from the texts.</p>${fields(q.slice(7, 14), 8)}<h3>Questions 15–20</h3><p class="hint">Complete each sentence with a word or short phrase from the texts.</p>${fields(q.slice(14), 15)}</div></div>`, "Finish Part A →");
      const tab = i => { $("#tp").innerHTML = `<h3>Text ${s.texts[i].label}: ${esc(s.texts[i].title)}</h3>${s.texts[i].html}`; $$(".tabs button").forEach((b, j) => b.classList.toggle("on", j === i)); };
      $$(".tabs button").forEach(b => b.onclick = () => tab(+b.dataset.t)); tab(0); return clock("Reading Part A"); }
    if (st.t === "rbc") { let n = st.b.length === SET ? 21 : 1; app.classList.add("wide");
      const B = st.b.map(id => { const b = byId(D.reading.partB, id); return `<div class="card"><b>${esc(b.title)}</b><div class="text-panel">${esc(b.text)}</div>${fields([{ k: id + ":0", q: b, kind: "mcq" }], n++)}</div>`; }).join("");
      const C = st.c.map(id => { const s = byId(D.reading.partC, id), q = s.questions.map((q, i) => ({ k: `${id}:${i}`, q, kind: "mcq" })); const h = `<h2>Part C: ${esc(s.title)}</h2><div class="split"><div class="sticky text-panel">${s.paras.map((p, i) => `<div class="para"><span class="pn">¶${i + 1}</span>${esc(p)}</div>`).join("")}</div><div>${fields(q, n)}</div></div>`; n += q.length; return h; }).join("");
      show("Reading Parts B and C", "You can answer in any order.", `<h2>Part B</h2>${B}${C}`, "Finish Reading →"); return clock("Reading Parts B and C"); }
    if (st.t === "wr" || st.t === "ww") { const w = byId(D.writing.cases, X.wid), read = st.t === "wr"; app.classList.add("wide");
      show("Writing", esc(w.type), `<div class="card"><b>Task</b><p>${esc(w.task)}</p><p class="hint">Use full sentences. The body of the letter should be about 180–200 words.</p></div><div class="split"><div class="sticky"><div class="casenotes">${w.notes}</div></div><div>${read ? `<div class="card">Reading time. You cannot write yet.</div>` : `<div class="hint">Body words: <b id="wc"></b></div><textarea id="ta" spellcheck="false" aria-label="Your letter"></textarea>`}</div></div>`, read ? "Start writing now →" : "Finish Writing →");
      if (!read) { const ta = $("#ta"), up = () => { $("#wc").textContent = bodyWords(ta.value); }; ta.value = X.letter; ta.oninput = () => { X.letter = ta.value; exSet(X); up(); }; up(); }
      return clock(read ? "Reading time" : "Writing time"); }
    const s = byId(D.speaking.cards, st.ids[0]);
    if (st.t === "sp") { show("Speaking: prepare", esc(s.title), card(s), "Start the role play →"); return clock("Preparation"); }
    show("Speaking: role play", esc(s.title), card(s) + `<div class="card"><button class="btn small" id="xr">● Record</button><button class="btn small ghost" id="xl">▶ Next patient line</button><p class="hint">Tap for each patient line, or give the patient card to a partner.</p><div id="chat"></div></div><details><summary>👥 Patient card (for your partner)</summary><div class="rp-card rp-pat"><p>${esc(s.patient.brief)}</p><ol>${s.patient.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ol></div></details>`, "Finish role play →");
    let li = 0, on = false;
    $("#xl").onclick = () => { const line = s.patient.lines[li]; if (line == null) return; $("#chat").insertAdjacentHTML("beforeend", `<div class="bubble">${esc(line)}</div>`); if (window._spAudio) window._spAudio.pause(); const src = (D.audio.speaking[s.id] || [])[li]; li++; if (li >= s.patient.lines.length) $("#xl").disabled = true; if (src) { window._spAudio = new Audio(src); window._spAudio.play().catch(() => TTS.say(line, s.g || "f")); } else TTS.say(line, s.g || "f"); };
    $("#xr").onclick = async () => { if (on) { Rec.stop(); on = false; $("#xr").textContent = "✓ Recorded"; return; } if (await Rec.start(u => { EX.rec[s.id] = u; const p = $(`[data-rec="${s.id}"]`); if (p) p.innerHTML = `<audio controls src="${u}" style="width:100%"></audio>`; })) { on = true; $("#xr").textContent = "■ Stop recording"; } };
    clock("Role play");
  }

  function examResult(X) {
    const PART = { la: "Listening Part A", lb: "Listening Part B", lc: "Listening Part C", ra: "Reading Part A" };
    const tot = { l: [0, 0], r: [0, 0] }; let review = "", parts = {};
    const row = (x, n) => { const v = X.ans[x.k], ok = exOK(x, v), q = x.q, txt = q.q || `${q.pre} ____ ${q.post}`;
      const yours = v == null || v === "" ? "no answer" : x.kind === "mcq" ? q.o[+v] : v, ans = x.kind === "mcq" ? q.o[q.a] : x.kind === "match" ? "Text " + q.a : q.a[0];
      return `<div class="q ${ok ? "ok" : "no"}"><div><span class="qn">${n}.</span>${esc(txt)}</div><div class="hint">Your answer: ${esc(yours)}</div>${feedback(ok, "Answer: " + ans, q)}</div>`; };
    X.steps.forEach(st => { const qs = exQs(st); if (!qs.length) return;
      const g = st.t[0] === "l" ? "l" : "r", chunks = st.t === "rbc" ? [["Reading Part B", qs.slice(0, st.b.length), st.b.length === SET ? 21 : 1], ["Reading Part C", qs.slice(st.b.length), (st.b.length === SET ? 21 : 1) + st.b.length]] : [[PART[st.t], qs, st.from || 1]];
      chunks.forEach(([name, list, from]) => { const s = list.filter(x => exOK(x, X.ans[x.k])).length; tot[g][0] += s; tot[g][1] += list.length; const p = parts[name] = parts[name] || [0, 0]; p[0] += s; p[1] += list.length;
        const src = st.t === "la" ? D.listening.partA : st.t === "lb" ? D.listening.partB : D.listening.partC;
        review += `<details><summary>${name} · ${s}/${list.length}</summary><div>${list.map((x, i) => row(x, from + i)).join("")}${g === "l" ? st.ids.map(id => transcriptHTML(byId(src, id).script)).join("") : ""}</div></details>`; }); });
    if (!X.saved) {
      X.saved = true; exSet(X);
      saveAttempt("listening", X.key + "-l", X.title + ": Listening", tot.l[0], tot.l[1]); saveAttempt("reading", X.key + "-r", X.title + ": Reading", tot.r[0], tot.r[1]);
      const h = store.get("examHist", []); h.unshift({ key: X.key, l: tot.l[0], lt: tot.l[1], r: tot.r[0], rt: tot.r[1], t: Date.now() }); store.set("examHist", h.slice(0, 100));
    }
    const check = list => `<div class="checklist">${list.map(([t, d]) => `<label><input type="checkbox"><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div>`;
    const w = X.wid && byId(D.writing.cases, X.wid), sp = X.steps.filter(s => s.t === "st").map(s => byId(D.speaking.cards, s.ids[0]));
    const weak = Object.entries(parts).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
    app.innerHTML = back("#/exam", "Mock exams") + head(esc(X.title) + ": results", "", "#8a2f5b") + `
      <div class="stats" style="grid-template-columns:1fr 1fr"><div class="stat"><b>${tot.l[0]}/${tot.l[1]}</b><small>Listening</small></div><div class="stat"><b>${tot.r[0]}/${tot.r[1]}</b><small>Reading</small></div></div>
      <div class="card">${Object.entries(parts).map(([n, p]) => `<div class="row-between" style="padding:5px 0"><span>${n}</span><b>${p[0]}/${p[1]}</b></div>`).join("")}<p class="hint">Practise next: <b>${weak[0]}</b>. These are practice scores, not official OET grades.</p>${ml("ഏറ്റവും കുറഞ്ഞ score ഉള്ള part ആദ്യം practise ചെയ്യുക. ഇത് official OET grade അല്ല.")}</div>
      <button class="btn" id="again" style="--c:#8a2f5b">🎲 Take again with new questions</button>
      <h2>Check your answers</h2>${review}
      ${w ? `<h2>Writing</h2><p class="hint">The app cannot mark your letter. Compare it with the model, or ask a teacher.</p><details open><summary>Your letter · ${bodyWords(X.letter)} words</summary><div class="model">${esc(X.letter) || "No letter written."}</div></details><details><summary>Model letter</summary><div class="model">${esc(w.model)}</div>${whyLetter()}</details><details><summary>Self-check</summary><div>${check(D.writing.criteria)}</div></details>` : ""}
      <h2>Speaking</h2>${sp.map(s => `<div class="card"><b>${esc(s.title)}</b><div data-rec="${s.id}">${EX.rec[s.id] ? `<audio controls src="${EX.rec[s.id]}" style="width:100%"></audio>` : `<span class="hint">No recording. Recordings are lost when the app closes.</span>`}</div><a class="btn small ghost" style="--c:var(--speak)" href="#/speaking/${s.id}/sample">🎧 Sample conversation</a></div>`).join("")}<details><summary>Self-check</summary><div>${check([...D.speaking.criteria.linguistic, ...D.speaking.criteria.clinical])}</div></details>`;
    $("#again").onclick = () => { if (confirm("Start again with new questions? The answers on this page will be replaced. Your score stays in Progress.")) startExam(X.key, store.get("prof", "Nursing")); };
  }

  // ----- Tricks -----
  function tricksPage() {
    const c = COLORS.tricks;
    app.innerHTML = head("Tricks, tips & memory aids", "How to crack each part and find answers fast", c, "ഓരോ ഭാഗവും എങ്ങനെ എളുപ്പത്തിൽ ചെയ്യാം, ഉത്തരം എങ്ങനെ കണ്ടെത്താം — എല്ലാം ഇവിടെ.") + `
      <div class="tabs" style="--c:${c}">${["Methods", "Memory", ...D.tricks.map(t => t.sec)].map((t, i) => `<button data-k="${i}" class="${i ? "" : "on"}">${t}</button>`).join("")}</div><div id="tb"></div>`;
    const tb = $("#tb");
    const views = [
      () => `<p class="hint">Every answer in this app is labelled with one of these methods. Learn them, and you'll know where to look.</p>${Object.entries(D.methods).map(([k, m]) => `<details><summary>🔎 ${esc(m.name)}</summary><div>${esc(m.desc)}${ml(D.methodsML[k])}</div></details>`).join("")}`,
      () => D.memory.map(m => `<div class="card"><b>🧠 ${esc(m.t)}</b><p style="margin:.4em 0 0">${esc(m.en)}</p>${ml(m.ml)}</div>`).join(""),
      ...D.tricks.map(t => () => `<div class="tip-plan"><b>${t.icon} Time plan</b><p style="margin:.3em 0 0">${esc(t.plan.en)}</p>${ml(t.plan.ml)}</div>${t.tips.map((x, i) => `<details ${i < 2 ? "open" : ""}><summary>${i + 1}. ${esc(x.t)}</summary><div>${esc(x.en)}${ml(x.ml)}</div></details>`).join("")}`)
    ];
    const show = i => { tb.innerHTML = views[i](); $$(".tabs button").forEach((b, j) => b.classList.toggle("on", j === i)); };
    $$(".tabs button").forEach(b => b.onclick = () => show(+b.dataset.k));
    show(0);
  }

  // ----- Words -----
  function wordsPage() {
    const c = "#7a3f8f";
    const all = D.vocab.flatMap(g => g.w.map(w => ({ g: g.g, w })));
    let grp = "All", mode = "list", fi = 0, flipped = false, order = [];
    app.innerHTML = head("Tough words", `${all.length} words with English and Malayalam meanings`, c, "ഓരോ വാക്കിന്റെയും ഉച്ചാരണം കേൾക്കാൻ 🔊 അമർത്തുക. Flashcards mode-ൽ സ്വയം പരീക്ഷിക്കാം.") + `
      <div class="tabs" style="--c:${c}" id="gt">${["All", ...D.vocab.map(g => g.g)].map(g => `<button data-g="${esc(g)}" class="${g === "All" ? "on" : ""}">${esc(g)}</button>`).join("")}</div>
      <div class="row-between"><input class="search" id="q" placeholder="Search a word…" style="flex:1"><button class="btn small" style="--c:${c}" id="mode">🃏 Flashcards</button></div>
      <div id="wl"></div>`;
    const wl = $("#wl");
    const items = () => all.filter(x => (grp === "All" || x.g === grp) && (!$("#q").value || (x.w.join(" ").toLowerCase().includes($("#q").value.toLowerCase()))));
    function render() {
      const list = items();
      if (mode === "list") {
        wl.innerHTML = list.map(({ w }) => `<div class="vocab-row"><span class="w">${esc(w[0])}</span><span class="en">${esc(w[1])}</span><span class="mlw">${esc(w[2])}</span><button data-say="${esc(w[0].replace(/\(.*?\)/g, ""))}" aria-label="Pronounce">🔊</button></div>`).join("") || `<p class="hint">No words found.</p>`;
      } else {
        if (!order.length) order = list.map((_, i) => i).sort(() => Math.random() - 0.5);
        const x = list[order[fi % order.length]]; if (!x) { wl.innerHTML = ""; return; }
        wl.innerHTML = `<div class="flash" id="fc"><div class="fw">${esc(x.w[0])}</div>${flipped ? `<div style="margin-top:10px">${esc(x.w[1])}</div><div class="fm">${esc(x.w[2])}</div>` : `<div class="hint" style="margin-top:10px">Tap to see the meaning</div>`}</div>
          <div style="text-align:center;margin-top:10px"><button class="btn small ghost" style="--c:${c}" id="say">🔊 Say it</button><button class="btn small" style="--c:${c}" id="nx">Next →</button><div class="hint">${(fi % order.length) + 1} / ${order.length}</div></div>`;
        $("#fc").onclick = () => { flipped = !flipped; render(); };
        $("#nx").onclick = () => { fi++; flipped = false; render(); };
        $("#say").onclick = () => TTS.say(x.w[0].replace(/\(.*?\)/g, ""));
      }
    }
    $$("#gt button").forEach(b => b.onclick = () => { grp = b.dataset.g; order = []; fi = 0; $$("#gt button").forEach(x => x.classList.toggle("on", x === b)); render(); });
    $("#q").oninput = () => { order = []; fi = 0; render(); };
    $("#mode").onclick = () => { mode = mode === "list" ? "flash" : "list"; order = []; fi = 0; flipped = false; $("#mode").textContent = mode === "list" ? "🃏 Flashcards" : "📋 List"; render(); };
    bindSay(app); render();
  }

  // ----- Progress -----
  function progressPage() {
    const a = store.get("attempts", []);
    const avg = sec => { const x = a.filter(t => t.sec === sec); if (!x.length) return "–"; return Math.round(100 * x.reduce((s, t) => s + t.score / t.total, 0) / x.length) + "%"; };
    app.innerHTML = head("Your progress", "Saved on this device only", COLORS.home) + `
      <div class="stats"><div class="stat"><b>${avg("reading")}</b><small>Reading avg</small></div><div class="stat"><b>${avg("listening")}</b><small>Listening avg</small></div>
      <div class="stat"><b>${store.get("writingDone", []).length}</b><small>Letters</small></div><div class="stat"><b>${store.get("speakingDone", []).length}</b><small>Role plays</small></div></div>
      <h2>How much you have done</h2>${poolBars(Object.keys(POOLS))}<h2>Scores</h2>
      <div class="card">${a.length ? a.slice(0, 50).map(t => `<div class="row-between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(t.title)}<br><small class="hint">${new Date(t.t).toLocaleString()}</small></span><b>${t.score}/${t.total}</b></div>`).join("") : `<p class="hint">No attempts yet. Start with Reading Part A!</p>`}</div>
      <button class="btn ghost small" id="reset" style="--c:var(--bad)">Reset all progress</button>`;
    $("#reset").onclick = () => { if (confirm("Delete all saved scores and drafts on this device?")) { Object.keys(localStorage).filter(k => k.startsWith("oet:")).forEach(k => localStorage.removeItem(k)); progressPage(); } };
  }

  // ----- Install -----
  let deferredPrompt = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const installBtn = $("#installBtn");
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; installBtn.hidden = false; });
  window.addEventListener("appinstalled", () => { installBtn.hidden = true; deferredPrompt = null; });
  if (isIOS && !standalone()) installBtn.hidden = false;
  installBtn.onclick = async () => {
    if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; installBtn.hidden = true; }
    else location.hash = "#/install";
  };
  function installPage() {
    app.innerHTML = head("Install the app", "Use it like a normal app – even offline", COLORS.home, "ഈ app phone-ൽ install ചെയ്താൽ internet ഇല്ലാതെയും ഉപയോഗിക്കാം.") + `
      ${deferredPrompt ? `<button class="btn" id="inst">⬇ Install now</button>` : ""}
      <div class="card"><h3>🤖 Android (Chrome)</h3><ol><li>Tap the <b>⋮</b> menu (top right).</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Tap <b>Install</b>.</li></ol>${ml("Chrome-ൽ മുകളിൽ വലതുവശത്തെ ⋮ അമർത്തുക → 'Install app' / 'Add to Home screen' → Install.", true)}</div>
      <div class="card"><h3>🍎 iPhone / iPad (Safari)</h3><ol><li>Tap the <b>Share</b> button (square with arrow).</li><li>Scroll and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>${ml("Safari-യിൽ Share button അമർത്തുക → 'Add to Home Screen' → Add.", true)}</div>
      <div class="card"><h3>💻 Computer (Chrome / Edge)</h3><p>Click the install icon in the address bar, or the <b>⬇ Install</b> button at the top of this page.</p></div>
      <p class="hint">Tip: open each Listening page once while online so its voices are ready. Practice content works offline after the first visit.</p>`;
    const b = $("#inst"); if (b) b.onclick = () => installBtn.click();
  }

  function notFound() { app.innerHTML = `<div class="card"><h2>Page not found</h2><a href="#/">Go home</a></div>`; }

  // ---------- router ----------
  const routes = [
    [/^\/$/, home], [/^\/reading$/, readingHome], [/^\/reading\/a\/(\w+)$/, readingA], [/^\/reading\/b\/(\d+)$/, n => readingB(+n)], [/^\/reading\/c\/(\w+)$/, readingC],
    [/^\/listening$/, listeningHome], [/^\/listening\/a\/(\w+)$/, listeningA], [/^\/listening\/b\/(\d+)$/, n => listeningB(+n)], [/^\/listening\/c\/(\w+)$/, listeningC],
    [/^\/writing$/, writingHome], [/^\/writing\/(\w+)$/, writingCase], [/^\/speaking$/, speakingHome], [/^\/speaking\/samples$/, samplesHome], [/^\/speaking\/(\w+)$/, speakingCard], [/^\/speaking\/(\w+)\/sample$/, samplePage],
    [/^\/tricks$/, tricksPage], [/^\/words$/, wordsPage], [/^\/progress$/, progressPage], [/^\/install$/, installPage], [/^\/exam$/, examHome], [/^\/exam\/run\/(\w+)$/, examRun], [/^\/exam\/run$/, examHome]
  ];
  function route() {
    Timer.stop(); $("#timerStop").hidden = false; TTS.stop(); Rec.stop(); Players.reset(); if (window._spAudio) window._spAudio.pause();
    const path = (location.hash.slice(1) || "/").replace(/\/$/, "") || "/";
    app.className = "";
    const r = routes.find(([re]) => re.test(path));
    if (r) r[1](...(path.match(r[0]).slice(1))); else notFound();
    const sec = path.split("/")[1] || "home";
    $$(".tabbar a").forEach(a => a.classList.toggle("active", a.dataset.tab === sec));
    window.scrollTo(0, 0); app.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
})();
