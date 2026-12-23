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

  function saveAttempt(sec, id, title, score, total) {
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

  // ---------- shared renderers ----------
  function methodHTML(key) {
    const m = D.methods[key]; if (!m) return "";
    return `<span class="m">🔎 How to find it: ${esc(m.name)}</span><div class="hint">${esc(m.desc)}</div>${ml(D.methodsML[key])}`;
  }
  function feedback(ok, ans, why, m) {
    return `<div class="verdict ${ok ? "ok" : "no"}">${ok ? "✓ Correct" : "✗ " + esc(ans)}</div>
      <div class="explain"><b>Why:</b> ${esc(why)}${methodHTML(m)}</div>`;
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
      $(".fb", el).innerHTML = feedback(ok, `Answer: ${L(q.a)}. ${q.o[q.a]}`, q.why, q.m);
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
      <h2 style="margin-top:18px">Practise</h2>
      <div class="grid">
        <a class="tile" style="--c:var(--read)" href="#/reading"><span class="ic">📖</span><b>Reading</b><small>Parts A, B, C · ${D.reading.partA.length + D.reading.partB.length + D.reading.partC.length} tasks</small></a>
        <a class="tile" style="--c:var(--listen)" href="#/listening"><span class="ic">🎧</span><b>Listening</b><small>${D.listening.partA.length + D.listening.partB.length + D.listening.partC.length} tasks · natural voices</small></a>
        <a class="tile" style="--c:var(--write)" href="#/writing"><span class="ic">✍️</span><b>Writing</b><small>${D.writing.cases.length} case notes + model letters</small></a>
        <a class="tile" style="--c:var(--speak)" href="#/speaking"><span class="ic">🗣️</span><b>Speaking</b><small>${D.speaking.cards.length} role plays + recorder</small></a>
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
      <p class="notice">All practice texts are original and written for language practice. They are not clinical guidelines.</p>`;
  }

  // ----- Reading -----
  function readingHome() {
    const c = COLORS.reading;
    app.innerHTML = head("Reading", "60 minutes · 42 questions", c, "Part A: 15 മിനിറ്റ്, 20 ചോദ്യം (വേഗത്തിൽ വിവരം കണ്ടെത്തൽ). Part B: 6 ചെറിയ texts. Part C: 2 നീണ്ട texts, 16 ചോദ്യം.") + `
      <a class="btn small" style="--c:var(--trick)" href="#/tricks">💡 Reading tricks first</a>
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
        $(".fb", el).innerHTML = feedback(ok, ans, q.why, q.m);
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
        $(".fb", el).innerHTML = feedback(ok, "Answer: " + it.a[0], it.why, it.m);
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
      <a class="btn small" style="--c:var(--trick)" href="#/tricks">💡 Writing tricks</a>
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
        <div id="modelBox" hidden><h3>Model letter</h3><div class="model">${esc(w.model)}</div><p class="hint">Model body: ${bodyWords(w.model)} words. Compare: which notes did the model leave out, and why?</p></div>
        <div class="card"><h3>Self-check</h3><div class="checklist">${D.writing.criteria.map(([t, d], i) => `<label><input type="checkbox" data-k="${i}"><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div></div>
      </div></div>`;
    const ta = $("#ta");
    ta.value = store.get(key, "");
    const upd = () => { const n = bodyWords(ta.value); const el = $("#wc"); el.textContent = n; el.className = "wc " + (n >= 170 && n <= 220 ? "good" : n > 230 ? "warn" : ""); store.set(key, ta.value); };
    ta.addEventListener("input", upd); upd();
    $("#model").onclick = () => { const b = $("#modelBox"); b.hidden = !b.hidden; $("#model").textContent = b.hidden ? "👁 Show model letter" : "Hide model letter"; };
    $("#done").onclick = () => { const d = store.get("writingDone", []); if (!d.includes(id)) d.push(id); store.set("writingDone", d); $("#done").textContent = "✓ Saved"; };
    $("#copy").onclick = () => navigator.clipboard && navigator.clipboard.writeText(ta.value).then(() => $("#copy").textContent = "Copied");
    $("#exam").onclick = () => {
      ta.disabled = true; $("#exam").disabled = true;
      Timer.start(300, "Reading time – read only", () => {
        ta.disabled = false; ta.focus();
        Timer.start(2400, "Writing time", () => { ta.disabled = true; alert("Time is up! Now compare with the model letter."); });
      });
    };
  }
  function bodyWords(t) {
    let body = t;
    const s = t.search(/^dear\b.*$/im);
    if (s >= 0) { body = t.slice(s).replace(/^.*\n/, ""); const e = body.search(/^yours\s+(sincerely|faithfully)/im); if (e >= 0) body = body.slice(0, e); body = body.replace(/^re:.*$/im, ""); }
    return (body.match(/[A-Za-z0-9][\w'’./-]*/g) || []).length;
  }

  // ----- Speaking -----
  function speakingHome() {
    const c = COLORS.speaking, done = store.get("speakingDone", []);
    app.innerHTML = head("Speaking", "Two role plays · 3 minutes to prepare · 5 minutes each", c, "ഒറ്റയ്ക്ക് practice ചെയ്യാം: app രോഗിയുടെ വാക്കുകൾ ഉറക്കെ വായിക്കും. അല്ലെങ്കിൽ ഭർത്താവ്/സുഹൃത്ത് patient card വായിച്ച് രോഗിയായി അഭിനയിക്കാം.") + `
      <a class="btn small" style="--c:var(--trick)" href="#/tricks">💡 Speaking tricks</a>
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
    app.innerHTML = back("#/speaking", "Speaking") + head(esc(s.title), `${esc(s.profession)} · ${esc(s.setting)}`, c) + `
      <div class="rp-card rp-cand"><b>Candidate card</b><ul>${s.candidate.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      <div style="--c:${c}"><button class="btn" id="prep">⏱ 3-min preparation</button><button class="btn ghost" id="go">▶ Start 5-min role play</button></div>
      <div class="card" style="--c:${c}"><div class="row-between"><b>🎙 Record yourself</b><button class="btn small" id="rec">● Record</button></div><div id="recOut" class="hint">Record the whole role play, then listen back and tick the criteria below.</div></div>
      <div class="card" style="--c:${c}"><div class="row-between"><b>🧑 Patient (practise alone)</b><button class="btn small" id="next">▶ Next patient line</button></div>
        <p class="hint">Tap to hear the patient speak. Reply out loud as if in the exam.</p><div id="chat"></div></div>
      <details><summary>👥 Patient card (give to your practice partner)</summary><div class="rp-card rp-pat"><p>${esc(s.patient.brief)}</p><ol>${s.patient.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ol></div></details>
      <details><summary>🗨 Useful phrases</summary><div>${Object.entries(D.speaking.phrases).map(([k, v]) => `<h4>${k}</h4><ul>${v.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`).join("")}</div></details>
      <div class="card"><h3>After the role play: self-check</h3><div class="checklist">${[...D.speaking.criteria.linguistic, ...D.speaking.criteria.clinical].map(([t, d]) => `<label><input type="checkbox"><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div>
        <button class="btn small" style="--c:${c}" id="done">✓ Mark as practised</button></div>`;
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
    $("#done").onclick = () => { const d = store.get("speakingDone", []); if (!d.includes(id)) d.push(id); store.set("speakingDone", d); $("#done").textContent = "✓ Saved"; };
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
    [/^\/writing$/, writingHome], [/^\/writing\/(\w+)$/, writingCase], [/^\/speaking$/, speakingHome], [/^\/speaking\/(\w+)$/, speakingCard],
    [/^\/tricks$/, tricksPage], [/^\/words$/, wordsPage], [/^\/progress$/, progressPage], [/^\/install$/, installPage]
  ];
  function route() {
    Timer.stop(); TTS.stop(); Rec.stop(); Players.reset(); if (window._spAudio) window._spAudio.pause();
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
