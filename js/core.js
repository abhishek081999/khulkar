// Shared helpers: saved progress, the shawl pattern, speaking, listening.
window.K = window.K || {};

/* ---------- small helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- saved progress ---------- */
const KEY = "khulkar.v1";
const blank = () => ({ days: {}, bands: 1, seen: 0, lessons: {}, cards: {}, ladder: {}, said: {}, tests: {}, vx: {}, best: {}, mine: [], soft: { first: null, now: null, day: "", did: {}, star: {} }, slips: {}, fixed: 0, focus: "auto", hindi: false, v: 2, theme: "dark", rate: 0.9, voice: "", hide: false });
let S = blank();
// Soft skills: ratings from the skill check, missions done and the learner's own stories. Anything unexpected is left out.
const softSave = d => {
  const obj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {}, pick = (o, ok) => Object.fromEntries(Object.entries(obj(o)).filter(([, v]) => ok(v)));
  const rates = o => { const r = pick(o, v => Number.isInteger(v) && v >= 1 && v <= 5); return Object.keys(r).length ? r : null; }; d = obj(d);
  return { first: rates(d.first), now: rates(d.now), day: typeof d.day === "string" ? d.day : "", did: pick(d.did, v => v === 1), star: pick(d.star, v => Array.isArray(v) && v.length === 4 && v.every(t => typeof t === "string")) };
};
// Saved mistakes: only complete questions of a known type are kept.
const slipSave = d => {
  const str = x => typeof x === "string", text = x => str(x) ? x : "", list = x => Array.isArray(x) && x.every(str) ? x : [], out = {};
  for (const [k, x] of Object.entries(d && typeof d === "object" && !Array.isArray(d) ? d : {})) {
    if (!x || !Number.isInteger(x.due) || ![0, 1, 2].includes(x.box)) continue;
    const base = { type: x.type, why: text(x.why), you: text(x.you), from: text(x.from), back: /^#\//.test(text(x.back)) ? x.back : "#/", box: x.box, due: x.due };
    if (x.type === "build" && text(x.en)) out[k] = { ...base, en: x.en, note: text(x.note), hi: text(x.hi), extra: list(x.extra) };
    else if (x.type === "fix" && text(x.bad) && text(x.a)) out[k] = { ...base, bad: x.bad, a: x.a };
    else if (x.type === "listen" && text(x.play) && text(x.a) && list(x.wrong).length) out[k] = { ...base, play: x.play, a: x.a, wrong: x.wrong };
    else if (x.type === "mcq" && text(x.a) && list(x.wrong).length) out[k] = { ...base, q: text(x.q), help: text(x.help), a: x.a, wrong: x.wrong, say: text(x.say), showA: !!x.showA };
  }
  return out;
};
// Saves from before the night design had "same as device" as the default, so they move to night. A chosen colour stays.
const fromSave = d => { const s = Object.assign(blank(), d); if (!Array.isArray(s.mine)) s.mine = []; s.mine = s.mine.filter(w => w && typeof w.en === "string" && typeof w.mean === "string").map(w => ({ en: w.en, mean: w.mean, ex: typeof w.ex === "string" ? w.ex : "" })); s.soft = softSave(d.soft); s.slips = slipSave(d.slips); s.fixed = Number.isInteger(d.fixed) && d.fixed > 0 ? d.fixed : 0; if (!d.v) { s.v = 2; if (s.theme === "auto") s.theme = "dark"; } return s; };
try { S = fromSave(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* damaged save: start clean */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Your progress can't be saved. Try turning off private mode."); } };

const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dayNum = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const today = () => S.days[dayKey()] || {};
function streak() {
  const d = new Date(); let n = 0;
  if (!S.days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (S.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
// Marks one of today's five tasks done. Returns true when a new band is earned.
function complete(task, always) {
  const k = dayKey(), first = !(S.days[k] || {})[task];
  (S.days[k] = S.days[k] || {})[task] = 1;
  const won = first || !!always;
  if (won) S.bands++;
  save();
  return won;
}

let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("on");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 3200);
}

/* ---------- the shawl ---------- */
// Each motif is 7 threads wide and repeats down the cloth. It returns a colour slot 0-3.
const MOTIFS = [
  (x, y) => { const d = Math.abs(x - 3) + Math.abs(y % 14 - 7); return d <= 1 ? 3 : d <= 3 ? 1 : d === 5 || d === 6 ? 2 : 0; },
  (x, y) => { const t = Math.abs(y % 14 - 7); return x === t || x === t - 1 ? 1 : x === t - 3 || x === t + 3 ? 2 : 0; },
  (x, y) => { const d = Math.abs(x - 3) + Math.abs(y % 7 - 3); return d === 0 ? 3 : d === 2 ? 1 : d >= 5 ? 2 : 0; },
  (x, y) => { const t = Math.abs(y % 14 - 7); return x < 7 - t ? (x % 3 === 0 ? 1 : x % 3 === 1 ? 2 : 3) : 0; },
  (x, y) => x === 0 || x === 6 ? 1 : x === 3 ? (y % 2 ? 3 : 0) : (x + y) % 7 < 2 ? 2 : 0,
  (x, y) => { const t = Math.abs(y % 14 - 7), a = Math.abs(x - 3); return a <= t - 3 ? 1 : a === t - 1 ? 3 : t === 0 && a < 2 ? 2 : 0; }
];
// Each yarn is a ground colour and three colours of light.
const YARN = [
  ["#6a1236", "#ff5c78", "#ffbe3d", "#ffffff"], ["#17573d", "#ffbe3d", "#ffffff", "#ff5c78"],
  ["#4f1f4a", "#ffffff", "#ffbe3d", "#7be495"], ["#74400f", "#ffbe3d", "#ffffff", "#7be495"],
  ["#40291f", "#ff8f45", "#ff5c78", "#ffffff"], ["#33602b", "#ffffff", "#ff8f45", "#ff5c78"]
];
const motifOf = i => MOTIFS[(i * 5 + Math.floor(i / 6)) % 6], yarnOf = i => YARN[(i + Math.floor(i / 6) * 2) % 6];
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

// The shawl is 25 bands of light: five rows of five, each band 14 lights wide and 7 high.
const PER_SHAWL = 25, ACROSS = 5, BW = 14, BH = 8, COLS = ACROSS * BW, ROWS = ACROSS * BH - 1;
let UNLIT = "", PLAN = ""; // set by look() from the chosen colours
function fitCanvas(cv, w, h) {
  const r = Math.min(3, devicePixelRatio || 1), W = Math.round(w * r), H = Math.round(h * r);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext("2d"); c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, h); return c;
}
const dot = (c, x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

// Draws the current shawl. With animate=true a wave of light crosses it and switches on newly earned bands.
// A touch sends a ripple through the lights.
function drawShawl(cv, animate) {
  if (cv.redraw) return cv.redraw();
  const from = Math.max(0, Math.floor((S.bands - 1) / PER_SHAWL)) * PER_SHAWL, had = animate && !calm() ? S.seen : S.bands;
  const waves = [], SPEED = .055, LIFE = 2100; let raf = 0;
  const paint = now => {
    raf = 0; const w = cv.clientWidth; if (!w || !cv.isConnected) return;
    const cell = w / COLS, c = fitCanvas(cv, w, cell * ROWS);
    while (waves.length && now - waves[0].t > LIFE) waves.shift();
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const i = from + Math.floor(y / BH) * ACROSS + Math.floor(x / BW), seam = y % BH === 7, slot = seam ? 0 : motifOf(i)(y % BH, x % BW);
      let push = 0, reached = !waves.some(v => v.reveal);
      for (const v of waves) {
        const age = now - v.t, d = Math.hypot(x - v.x, y - v.y) - age * SPEED;
        push += v.power * Math.exp(-d * d / 14) * (1 - age / LIFE); if (v.reveal && d < 0) reached = true;
      }
      const lit = !seam && i < S.bands && (i < had || reached);
      const size = (lit ? (slot ? .4 : .3) : slot ? .24 : .15) + Math.max(-.1, Math.min(.12, push * .2));
      dot(c, (x + .5) * cell, (y + .5) * cell, size * cell, lit ? yarnOf(i)[slot] : slot || push > .35 ? PLAN : UNLIT);
    }
    if (waves.length) raf = requestAnimationFrame(paint);
  };
  const wave = (x, y, power, reveal) => { if (calm()) return; waves.push({ x, y, power, reveal, t: performance.now() }); if (waves.length > 6) waves.shift(); if (!raf) raf = requestAnimationFrame(paint); };
  cv.redraw = () => { if (!raf) paint(performance.now()); };
  let last = [-99, -99];
  const touch = (e, gap, power) => { const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * COLS, y = (e.clientY - b.top) / b.height * ROWS; if (Math.hypot(x - last[0], y - last[1]) < gap) return; last = [x, y]; wave(x, y, power); };
  cv.onpointerdown = e => { last = [-99, -99]; touch(e, 0, 1); };
  cv.onpointermove = e => { if (e.pointerType === "mouse") touch(e, 9, .55); };
  const ro = new ResizeObserver(() => cv.isConnected ? cv.redraw() : ro.disconnect()); ro.observe(cv);
  if (animate) wave(-4, ROWS / 2, .9, true);
  cv.redraw();
  if (S.seen !== S.bands) { S.seen = S.bands; save(); }
}

/* ---------- the voice signal ---------- */
// Rows of lights that move with speech: marigold when the app speaks, rose when you do.
// The app's words, the words Chrome hears and the mic level while recording all push it.
const signal = (() => {
  const CELL = 8, INK = { app: "#ffbe3d", you: "#ff8f9f" }; let who = "", id = 0, level = 0, hist = [], raf = 0, lastCol = 0, lastHit = 0, meter = null;
  const paint = () => $$("canvas.signal").forEach(cv => {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    const c = fitCanvas(cv, w, h), cols = Math.floor(w / CELL), rows = Math.floor(h / CELL) - (Math.floor(h / CELL) % 2 ? 0 : 1), mid = (rows - 1) / 2, ox = (w - cols * CELL) / 2, oy = (h - rows * CELL) / 2;
    for (let x = 0; x < cols; x++) {
      const past = hist[hist.length - cols + x], tall = past ? past[0] * mid : -1;
      for (let y = 0; y < rows; y++) { const far = Math.abs(y - mid), on = past && past[0] > .04 && far <= tall; dot(c, ox + (x + .5) * CELL, oy + (y + .5) * CELL, CELL * (on ? .4 - .12 * far / (mid || 1) : far ? .13 : .2), on ? INK[past[1]] : far ? UNLIT : PLAN); }
    }
  });
  const run = now => {
    raf = 0;
    if (now - lastCol > 45) {
      lastCol = now;
      if (meter) level = Math.max(level * .6, meter());
      else if (who === "app" && now - lastHit > 420) { level = .45 + Math.random() * .4; lastHit = now; } // some voices don't report each word
      else if (who === "you") level = Math.max(level, .1);
      hist.push([Math.min(1, level * (.7 + .3 * Math.abs(Math.sin(now / 90)))), who || "app"]); level *= who ? .84 : .5; if (hist.length > 240) hist.shift();
      paint();
    }
    if (who || hist.some(h => h[0] > .04)) raf = requestAnimationFrame(run); else { hist = []; paint(); }
  };
  return {
    paint,
    on(name, read) { who = name; meter = read || null; lastHit = performance.now(); level = .3; if (calm()) { hist = Array.from({ length: 240 }, () => [.25, name]); paint(); } else if (!raf) raf = requestAnimationFrame(run); return ++id; },
    hit(n, v = 1) { if (n === id && who) { level = v; lastHit = performance.now(); } },
    clear() { who = ""; meter = null; id++; level = 0; hist = []; },
    off(n) { if (n !== id) return; who = ""; meter = null; if (calm()) { hist = []; paint(); } }
  };
})();
const isNew = () => !Object.keys(S.days).length;
const shawlText = () => {
  if (isNew()) return "This is your Kullu shawl, made of light. The first band is a gift. Each practice lights another.";
  const n = Math.floor((S.bands - 1) / PER_SHAWL) + 1, b = (S.bands - 1) % PER_SHAWL + 1;
  return b === PER_SHAWL ? `Shawl ${n} is complete. Your next practice starts a new one.` : `Shawl ${n}: ${b} of ${PER_SHAWL} bands lit.`;
};
function drawTiles(root = document) {
  $$("canvas[data-tile]", root).forEach(cv => {
    const i = +cv.dataset.tile, on = cv.dataset.done === "1", c = cv.getContext("2d"), m = motifOf(i);
    const p = on ? yarnOf(i) : [css("--t0"), css("--t1"), css("--t1"), css("--t2")];
    for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) { c.fillStyle = p[m(x < 7 ? x : 13 - x, y)]; c.fillRect(x, y, 1, 1); }
  });
}
const tile = (i, done) => `<canvas class="tile" data-tile="${i}" data-done="${done ? 1 : 0}" width="14" height="14" aria-hidden="true"></canvas>`;

/* ---------- speaking (text to speech) ---------- */
const TTS = "speechSynthesis" in window;
const voices = () => TTS ? speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)) : [];
if (TTS) speechSynthesis.onvoiceschanged = () => document.dispatchEvent(new Event("voices"));
function pickVoice() {
  const v = voices();
  return v.find(x => x.voiceURI === S.voice) || v.find(x => /en[-_]IN/i.test(x.lang)) || v.find(x => /en[-_]GB/i.test(x.lang)) || v[0];
}
function say(text, { slow = false, done } = {}) {
  if (!TTS) { toast("This browser can't read aloud. Open the app in Chrome."); done && done(); return; }
  speechSynthesis.cancel();
  const clean = text.replace(/\.\.\./g, " ").trim();
  const u = new SpeechSynthesisUtterance(clean), v = pickVoice();
  if (v) u.voice = v;
  u.lang = v ? v.lang : "en-IN";
  u.rate = slow ? 0.55 : S.rate;
  let over = false; const sig = signal.on("app"); u.onboundary = () => signal.hit(sig, .75 + Math.random() * .25);
  const end = () => { if (!over) { over = true; clearTimeout(guard); signal.off(sig); done && done(); } };
  const guard = setTimeout(end, 2500 + clean.length * 160); // some phones never fire onend
  u.onend = end; u.onerror = end;
  K.utter = u; // keep a reference so Chrome does not drop it early
  speechSynthesis.speak(u);
}

/* ---------- listening (speech recognition) ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
function stopListening() { if (rec) { const r = rec; rec = null; try { r.abort(); } catch (e) { } } }
const SR_ERRORS = {
  "not-allowed": "The mic is blocked. Tap the lock icon next to the address and allow the microphone.",
  "service-not-allowed": "Speech recognition is off in this browser. Open the app in Chrome.",
  "no-speech": "I didn't hear anything. Come closer and speak a little louder.",
  "audio-capture": "No microphone found. Connect one and try again.",
  "network": "Checking your speech needs internet. For now, listen, repeat and press Next."
};
function listen({ expected, onText, onDone, onError }) {
  stopListening(); if (TTS) speechSynthesis.cancel();
  const r = rec = new SR();
  r.lang = "en-IN"; r.interimResults = true; r.maxAlternatives = 4;
  let best = null, failed = false; const sig = signal.on("you");
  r.onresult = e => {
    signal.hit(sig);
    const last = e.results[e.results.length - 1];
    const lead = [...e.results].slice(0, -1).map(x => x[0].transcript).join(" ");
    const alts = [...last].map(a => (lead + " " + a.transcript).trim());
    onText && onText(alts[0]);
    best = alts.map(t => ({ text: t, ...compare(expected, t) })).sort((a, b) => b.score - a.score)[0];
  };
  r.onerror = e => { if (e.error === "aborted") return; failed = true; onError(SR_ERRORS[e.error] || "That didn't work. Try again."); };
  r.onspeechstart = () => signal.hit(sig);
  r.onend = () => { signal.off(sig); const cancelled = rec !== r; if (!cancelled) rec = null; if (failed) return; if (cancelled) return onError(""); best ? onDone(best) : onError(SR_ERRORS["no-speech"]); };
  try { r.start(); } catch (e) { signal.off(sig); onError("That didn't work. Try again."); }
  return () => { try { r.stop(); } catch (e) { } };
}

// Compare what was said with the sentence, word by word.
const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = ",,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety".split(",");
const numWords = n => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "") :
  n < 1000 ? ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : "") :
  n < 100000 ? numWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + numWords(n % 1000) : "") : String(n);
const SAME = { colour: "color", favourite: "favorite", neighbour: "neighbor", practise: "practice", travelled: "traveled", ok: "okay", cannot: "can not", rs: "rupees", etm: "atm" };
function norm(w) {
  w = w.toLowerCase().replace(/[’‘]/g, "'").replace(/(\d),(\d)/g, "$1$2").replace(/(\d+):00/, "$1 oclock").replace(/₹(\d+)/, "$1 rupees").replace(/o'clock/, "oclock");
  w = w.replace(/^can't$|^can't(?=\W)/, "can not").replace(/^won't/, "will not").replace(/n't\b/, " not").replace(/^let's/, "let us")
    .replace(/'re\b/, " are").replace(/'ll\b/, " will").replace(/'ve\b/, " have").replace(/'m\b/, " am").replace(/'d\b/, " would")
    .replace(/^(it|that|what|who|there|here|he|she|where|how)'s\b/, "$1 is");
  return w.replace(/-/g, " ").replace(/[^a-z0-9 ]/g, "").split(" ").filter(Boolean)
    .flatMap(x => (/^\d+$/.test(x) ? numWords(+x) : SAME[x] || x).split(" "));
}
function compare(expected, said) {
  const words = expected.split(/\s+/).filter(w => /[a-z0-9]/i.test(w));
  const a = [], own = [];
  words.forEach((w, i) => norm(w).forEach(x => { a.push(x); own.push(i); }));
  const b = said.split(/\s+/).flatMap(norm);
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ok = words.map(() => true);
  for (let i = 0, j = 0; i < a.length;) {
    if (j < b.length && a[i] === b[j] && L[i][j] === L[i + 1][j + 1] + 1) { i++; j++; }
    else if (j < b.length && L[i][j + 1] >= L[i + 1][j]) j++;
    else ok[own[i++]] = false;
  }
  return { words, ok, score: a.length ? L[0][0] / a.length : 0 };
}

/* ---------- recording your own voice ---------- */
const CAN_RECORD = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
// Reads how loud a mic stream is right now, from 0 to 1.
function levelOf(stream) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)(), an = ctx.createAnalyser(), buf = new Float32Array(1024);
    if (ctx.state === "suspended") ctx.resume();
    an.fftSize = 1024; ctx.createMediaStreamSource(stream).connect(an);
    return { read() { an.getFloatTimeDomainData(buf); let q = 0; for (const x of buf) q += x * x; return Math.min(1, Math.max(0, (20 * Math.log10(Math.sqrt(q / buf.length) || 1e-6) + 55) / 42)); }, close: () => ctx.close().catch(() => { }) };
  } catch (e) { return { read: () => .2, close() { } }; }
}
async function startRecording() {
  if (TTS) speechSynthesis.cancel();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mr = new MediaRecorder(stream), parts = [];
  mr.ondataavailable = e => e.data.size && parts.push(e.data);
  mr.start();
  const ear = levelOf(stream), sig = signal.on("you", ear.read);
  return () => new Promise(res => {
    const finish = () => { signal.off(sig); ear.close(); stream.getTracks().forEach(t => t.stop()); res(parts.length ? URL.createObjectURL(new Blob(parts, { type: mr.mimeType })) : null); };
    if (mr.state === "inactive") return finish();
    mr.onstop = finish; mr.stop();
  });
}

/* ---------- icons ---------- */
const svg = p => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">${p}</svg>`;
const ICON = {
  sound: svg('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9c1.3 1.7 1.3 4.3 0 6"/>'),
  slow: svg('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  stop: svg('<rect x="6" y="6" width="12" height="12"/>'),
  check: svg('<path d="M5 12l5 5L19 7"/>'),
  cross: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  back: svg('<path d="M14 5l-7 7 7 7"/>'),
  today: svg('<path d="M4 11l8-7 8 7v9H4z"/>'),
  learn: svg('<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>'),
  phrases: svg('<path d="M4 5h16v11H11l-5 4v-4H4z"/>'),
  play: svg('<path d="M7 5l12 7-12 7z"/>'),
  people: svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2c2.2.9 3.5 3 3.5 5.8"/>'),
  himmat: svg('<path d="M3 19l6-11 4 6 2-3 6 8z"/>')
};
const sayBtn = (t, slow) => `<button class="say" type="button" data-say="${esc(t)}"${slow ? ' data-slow="1"' : ""} aria-label="${slow ? "Hear it slowly" : "Hear it"}: ${esc(t)}">${slow ? ICON.slow : ICON.sound}</button>`;
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]");
  if (b) { e.preventDefault(); stopListening(); b.classList.add("playing"); say(b.dataset.say, { slow: !!b.dataset.slow, done: () => b.classList.remove("playing") }); }
});

/* ---------- page cleanup ---------- */
const onLeave = [];
function leavePage() { while (onLeave.length) onLeave.pop()(); stopListening(); if (TTS) speechSynthesis.cancel(); signal.clear(); }
