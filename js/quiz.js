// Practice engine. Question types:
//   { type:"mcq",    q, a, wrong:[], why, say, help }   pick the right answer (showA: show a, not say)
//   { type:"build",  en, extra, note, hi }              put the words in order
//   { type:"fix",    bad, a, why }                      type the corrected sentence
//   { type:"listen", play, a, wrong:[], why }           hear it, pick it
const fill = (q, a) => q.replace("___", a === "(nothing)" ? "" : a).replace(/\s+/g, " ").replace(/ ('(?:ll|s|re|ve|d|m)\b)/g, "$1").replace(/ ([.,?!])/g, "$1").trim();
const cap = s => s[0].toUpperCase() + s.slice(1);
const others = (list, x, n) => shuffle(list.filter(y => y !== x)).slice(0, n);
const Q = {
  lesson: l => l.quiz.map(([q, a, wrong, why]) => ({
    type: "mcq", q, a, wrong, why, help: /___/.test(q) ? "Choose the right words" : "Choose the right answer",
    say: /___/.test(q) ? cap(fill(q, a)).replace(/ \([^)]*\)/g, "") : / /.test(a) && /[.?!]$/.test(a) ? a : ""
  })),
  fixes: l => l.wrong.map(([bad, a, why]) => ({ type: "fix", bad, a, why })),
  build: (list, level = 1) => list.map(x => typeof x === "string" ? { en: x } : x).filter(x => { const n = x.en.split(" ").length; return n > 3 && n < 13 && !/\.\.\.|[.?!] /.test(x.en); })
    .map(x => ({ type: "build", en: x.en, note: x.note, hi: x.hi, extra: level > 1 ? ["am", "is", "are"].filter(w => !x.en.toLowerCase().split(/\W+/).includes(w)).slice(0, 1) : [] })),
  mistakes: () => K.mistakes.map(([bad, a, why]) => ({ type: "mcq", help: "Which sentence is correct?", q: "", a, wrong: [bad], why, say: a })),
  idioms: () => K.idioms.map(([i, mean, ex]) => ({ type: "mcq", help: "What does this mean?", q: i, a: mean, wrong: others(K.idioms.map(x => x[1]), mean, 2), why: ex, say: i })),
  upgrades: () => K.upgrades.map(([w, strong, ex]) => ({ type: "mcq", help: "Choose a stronger way to say it", q: w, a: strong, wrong: others(K.upgrades.map(x => x[1]), strong, 2), why: "", say: ex })),
  verbs: () => K.verbs.filter(v => v.f[1] !== v.f[0] && !v.f[1].includes("/")).map(v => {
    const third = Math.random() < .5 && v.f[2] !== v.f[1], a = third ? v.f[2] : v.f[1], b = v.f[0];
    const wrong = [...new Set([b, third ? v.f[1] : v.f[2], /e$/.test(b) ? b + "d" : b + "ed", v.f[3]])].filter(w => w !== a).slice(0, 3);
    return { type: "mcq", help: `The verb is "${b}"`, q: third ? "I have already ___." : "Yesterday I ___.", a, wrong, why: "", say: v.f.slice(0, 3).join(", ") };
  }),
  pairs: s => shuffle(s.pairs.flatMap(p => [[p[0], p[1]], [p[1], p[0]]])).map(([a, b]) => ({ type: "listen", play: a, a, wrong: [b], why: s.tip })),
  level(n) {
    const ls = K.grammar.filter(l => l.level === n);
    return shuffle([...shuffle(ls.flatMap(Q.lesson)).slice(0, 14), ...shuffle(ls.flatMap(Q.fixes)).slice(0, 3), ...shuffle(ls.flatMap(l => Q.build(l.ex, 2))).slice(0, 3)]);
  },
  mixed() {
    const known = K.grammar.filter(l => S.lessons[l.id] >= 60), pool = known.length >= 3 ? known : K.grammar.slice(0, 5);
    return shuffle([...shuffle(pool.flatMap(Q.lesson)).slice(0, 7), ...shuffle(pool.flatMap(Q.fixes)).slice(0, 2), ...shuffle(pool.flatMap(l => Q.build(l.ex, l.level))).slice(0, 4), ...shuffle(Q.mistakes()).slice(0, 2)]);
  }
};
const shawlBox = () => `<canvas class="shawl" id="shawl" role="img" aria-label="${esc(shawlText())}"></canvas>`;
const topBar = (back, i, n) => `<div class="play-top"><a class="icon" href="${back}" aria-label="Close">${ICON.back}</a><progress max="${n}" value="${i}" aria-label="Progress"></progress><span class="count">${Math.min(i + 1, n)} / ${n}</span></div>`;

function play({ title, questions, back, onDone }) {
  const main = $("#main"); let i = 0, right = 0, you = ""; let missed = [];
  if (!questions.length) { location.hash = back; return; }

  const frame = body => { main.innerHTML = `<div class="play">${topBar(back, i, questions.length)}<h1 class="sr">${esc(title)}</h1>${body}<div class="verdict" id="verdict" aria-live="polite"></div></div>`; signal.paint(); };
  const go = () => { ++i < questions.length ? show() : finish(); };
  function verdict(ok, answer, why, speak, canArgue) {
    if (ok) right++; else missed.push(answer);
    const undo = noteSlip(questions[i], ok, you, { title, back });
    const v = $("#verdict"); v.className = "verdict on " + (ok ? "good" : "bad");
    v.innerHTML = `<p class="v-title">${ok ? "Correct" : "Not yet"}</p><p class="v-answer">${esc(answer)}${speak ? sayBtn(speak) : ""}</p>${why ? `<p>${esc(why)}</p>` : ""}<div class="row"><button class="btn" id="next" type="button">Continue</button>${canArgue && !ok ? `<button class="btn quiet" id="mine" type="button">My answer is right too</button>` : ""}</div>`;
    if (speak) say(speak);
    $("#next").onclick = go;
    if ($("#mine")) $("#mine").onclick = () => { right++; missed.pop(); undo(); noteSlip(questions[i], true, you, { title, back }); go(); };
    $("#next").focus({ preventScroll: true });
    v.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }
  function show() {
    const q = questions[i];
    scrollTo(0, 0);
    if (q.type === "build") return showBuild(q);
    if (q.type === "fix") return showFix(q);
    const opts = shuffle([q.a, ...q.wrong]);
    frame((q.type === "listen"
      ? `<p class="q-help">Which word do you hear?</p><button class="btn big-say" type="button" data-say="${esc(q.play)}">${ICON.sound}Hear it again</button>`
      : `<p class="q-help">${esc(q.help)}</p>${q.q ? `<p class="q">${esc(q.q)}</p>` : `<div class="gap"></div>`}`)
      + `<canvas class="signal" aria-hidden="true"></canvas><div class="opts">${opts.map(o => `<button type="button" class="opt">${esc(o)}</button>`).join("")}</div>`);
    if (q.type === "listen") setTimeout(() => say(q.play), 250);
    $$(".opt").forEach((b, n) => b.onclick = () => {
      const ok = opts[n] === q.a; you = opts[n];
      $$(".opt").forEach((x, m) => { x.disabled = true; if (opts[m] === q.a) x.classList.add("right"); else if (m === n) x.classList.add("wrong"); });
      verdict(ok, q.say && q.type === "mcq" && !q.showA ? q.say : q.a, q.why, q.type === "listen" ? q.play : q.say);
    });
  }
  function showFix(q) {
    frame(`<p class="q-help">Correct this sentence</p><p class="q bad-s">${esc(q.bad)}</p>
      <form id="form"><label class="field">Your sentence<input id="typed" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false"></label><p class="tip">Hint: ${esc(q.why)}</p><button class="btn" type="submit">Check</button></form>`);
    $("#typed").focus({ preventScroll: true });
    $("#form").onsubmit = e => {
      e.preventDefault(); const t = $("#typed").value.trim(); if (!t) return $("#typed").focus();
      const flat = s => s.split(/\s+/).flatMap(norm).join(" ");
      you = t; $("#typed").disabled = true; $("#form button").remove();
      verdict(flat(t) === flat(q.a), q.a, "", q.a, true);
    };
  }
  function showBuild(q) {
    const words = q.en.replace(/[.?!]$/, "").split(" ");
    let bank = shuffle([...words, ...q.extra]);
    if (bank.join(" ") === words.join(" ")) bank.reverse();
    const picked = [];
    frame(`<p class="q-help">Put the words in order</p>${q.note ? `<p class="tip">Meaning: ${esc(q.note)}</p>` : ""}${q.hi ? `<p class="hi" lang="hi">${esc(q.hi)}</p>` : ""}
      <div class="line" id="line" aria-label="Your sentence"></div><canvas class="signal" aria-hidden="true"></canvas><div class="bank" id="bank"></div>
      <div class="row"><button class="btn" id="check" type="button" disabled>Check</button><button class="btn quiet" type="button" data-say="${esc(q.en)}">${ICON.sound}Hear it</button></div>`);
    const draw = () => {
      $("#line").innerHTML = picked.map((n, p) => `<button type="button" class="word" data-p="${p}">${esc(bank[n])}</button>`).join("") || "&nbsp;";
      $("#bank").innerHTML = bank.map((w, n) => `<button type="button" class="word" data-n="${n}"${picked.includes(n) ? " disabled" : ""}>${esc(w)}</button>`).join("");
      $("#check").disabled = !picked.length;
      $$("[data-n]").forEach(b => b.onclick = () => { picked.push(+b.dataset.n); draw(); refocus(); });
      $$("[data-p]").forEach(b => b.onclick = () => { picked.splice(+b.dataset.p, 1); draw(); refocus(); });
    };
    const refocus = () => ($("#bank .word:not(:disabled)") || $("#check")).focus({ preventScroll: true });
    draw();
    $("#check").onclick = () => {
      you = picked.map(n => bank[n]).join(" "); const ok = you === words.join(" ");
      $$(".word").forEach(b => b.disabled = true); $("#check").parentElement.remove();
      $("#line").classList.add(ok ? "right" : "wrong");
      verdict(ok, q.en, ok ? "" : "Say it aloud once before you continue.", q.en);
    };
  }
  function finish() {
    const pct = Math.round(right / questions.length * 100), r = onDone(pct) || {};
    main.innerHTML = `<div class="finish">${shawlBox()}<h1>${pct >= 80 ? "Well done." : pct >= 60 ? "Good work." : "Good try."}</h1>
      <p class="lead">You got ${right} of ${questions.length} right. ${r.text || ""}</p>
      ${missed.length ? `<h2>Read these aloud once</h2><ul class="lines">${[...new Set(missed)].map(m => `<li><div><span class="en">${esc(m)}</span></div>${sayBtn(m)}</li>`).join("")}</ul><p class="mute after">These are saved in <a href="#/slips">My mistakes</a> and come back tomorrow.</p>` : ""}
      <div class="row"><a class="btn" href="${r.next || "#/"}">${esc(r.nextText || "Go to Today")}</a>${r.also ? `<a class="btn quiet" href="${r.also[0]}">${r.also[1]}</a>` : ""}<button class="btn quiet" id="again" type="button">Practise again</button></div></div>`;
    drawShawl($("#shawl"), true);
    $("#again").onclick = () => { i = 0; right = 0; missed = []; questions = shuffle(questions); show(); };
    scrollTo(0, 0); main.focus({ preventScroll: true });
  }
  show();
}
