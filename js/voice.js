// Voice training: live meter, guided timers and saved recordings. Everything stays on the device.

/* ---------- live meter ---------- */
// Finds the pitch of a short piece of sound, in Hz. Returns 0 when there is no clear note.
function findPitch(buf, rate) {
  const lo = Math.floor(rate / 500), hi = Math.floor(rate / 60), n = buf.length - hi;
  let energy = 0; for (let i = 0; i < n; i++) energy += buf[i] * buf[i];
  if (n <= 0 || energy / n < 1e-6) return 0;
  const c = new Float32Array(hi + 1); let top = 0;
  for (let lag = lo; lag <= hi; lag++) {
    let sum = 0, e2 = 0;
    for (let i = 0; i < n; i++) { sum += buf[i] * buf[i + lag]; e2 += buf[i + lag] * buf[i + lag]; }
    c[lag] = sum / Math.sqrt(energy * e2 || 1); if (c[lag] > top) top = c[lag];
  }
  if (top < .8) return 0;
  // The first strong peak is the real note. Later peaks are its echoes, an octave or more too low.
  for (let lag = lo + 1; lag < hi; lag++) if (c[lag] > top * .9 && c[lag] >= c[lag - 1] && c[lag] >= c[lag + 1]) {
    const a = c[lag - 1], b = c[lag], d = c[lag + 1], shift = (a - d) / (2 * (a - 2 * b + d) || 1);
    return rate / (lag + shift);
  }
  return 0;
}
const median = a => { a = [...a].sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : 0; };

// Opens the mic and calls onTick about 16 times a second. Returns a function that closes it.
async function openMeter(onTick) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: false, echoCancellation: false, autoGainControl: false } });
  const AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
  if (ctx.state === "suspended") ctx.resume();
  const an = ctx.createAnalyser(); an.fftSize = 4096; ctx.createMediaStreamSource(stream).connect(an);
  const buf = new Float32Array(an.fftSize), pitches = [], recent = []; let floor = 0, warm = 0, start = 0, lastLoud = 0, best = 0, peak = 0;
  const id = setInterval(() => {
    an.getFloatTimeDomainData(buf);
    const part = buf.subarray(buf.length - 1024); let sq = 0; for (const x of part) sq += x * x;
    const rms = Math.sqrt(sq / part.length), now = performance.now();
    if (warm < 5) { warm++; floor = Math.max(floor, Math.min(rms, .01)); } // learn how loud the room is
    const on = rms > Math.max(.006, floor * 2.2);
    if (on) { if (!start) start = now; lastLoud = now; } else if (start && now - lastLoud > 300) start = 0;
    const hold = start ? (lastLoud - start) / 1000 : 0; best = Math.max(best, hold); peak = Math.max(peak, rms);
    const pitch = on ? findPitch(buf, ctx.sampleRate) : 0;
    if (pitch) { pitches.push(pitch); recent.push(pitch); if (recent.length > 7) recent.shift(); } else if (!on) recent.length = 0;
    onTick({ on, hold, best, pitch: recent.length > 2 ? Math.round(median(recent)) : 0, level: Math.min(1, Math.max(0, (20 * Math.log10(rms || 1e-6) + 55) / 45)) });
  }, 60);
  return () => { clearInterval(id); stream.getTracks().forEach(t => t.stop()); ctx.close(); const p = [...pitches].sort((a, b) => a - b); return { best, pitch: p.length > 10 ? Math.round(median(p)) : 0, low: p.length > 10 ? Math.round(p[Math.floor(p.length * .1)]) : 0, high: p.length > 10 ? Math.round(p[Math.floor(p.length * .9)]) : 0 }; };
}

// Draws the last few seconds as lights. Pitch: a line that rises and falls. Loudness: columns.
// Breath: lights fill from the left, and the rose column marks your best so far.
function drawTrace(cv, kind, past) {
  const w = cv.clientWidth, h = cv.clientHeight, CELL = 8; if (!w) return;
  const c = fitCanvas(cv, w, h), cols = Math.floor(w / CELL), rows = Math.floor(h / CELL), ox = (w - cols * CELL) / 2, now = past[past.length - 1];
  const full = Math.max(30, (S.best.hold || 0) * 1.2), best = S.best.hold ? Math.floor(S.best.hold / full * cols) : -1;
  for (let x = 0; x < cols; x++) {
    const m = past[past.length - cols + x], at = m && m.pitch ? Math.round((1 - Math.min(1, Math.max(0, Math.log2(m.pitch / 70) / Math.log2(400 / 70)))) * (rows - 1)) : -9;
    for (let y = 0; y < rows; y++) {
      const on = kind === "pitch" ? y === at : kind === "loud" ? m && m.on && rows - y <= m.level * rows : now.hold > 0 && x <= now.hold / full * cols;
      dot(c, ox + (x + .5) * CELL, (y + .5) * CELL, CELL * (on ? .42 : kind === "pitch" && Math.abs(y - at) === 1 ? .28 : .13), on ? "#ffbe3d" : kind === "hold" && x === best ? "#ff8f9f" : UNLIT);
    }
  }
}

/* ---------- one guided exercise ---------- */
const exSteps = x => `<ol class="steps">${x.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`;
const METER = { pitch: "How low or high your voice is", hold: "Seconds on this breath", loud: "How strong your voice is" };
function guide(el, x, onEnd) {
  el.innerHTML = `<div class="guide"><p class="clock" id="vclock" role="timer"></p><progress id="vbar" max="${x.secs}" value="0" aria-label="Time"></progress>
    ${x.phases ? `<div class="puff" id="puff"></div>` : ""}<p id="vmsg" aria-live="polite">${x.phases ? "Follow the circle." : x.meter ? "Press Start and allow the mic to see your voice live." : "Press Start and follow the steps."}</p>
    ${x.meter ? `<div class="meter" id="meter" hidden><p class="q-help">${METER[x.meter]}</p><p class="reading" id="reading">0</p>${x.meter === "pitch" ? `<p class="ends">Higher</p>` : ""}<canvas class="trace" id="trace" aria-hidden="true"></canvas>${x.meter === "pitch" ? `<p class="ends">Lower</p>` : ""}</div>` : ""}
    <div class="row"><button class="btn" id="vgo" type="button">Start</button></div><div id="vout"></div></div>`;
  const clock = s => { $("#vclock").innerHTML = `${Math.floor(s / 60)}<i>:</i>${String(s % 60).padStart(2, "0")}`; $("#vbar").value = x.secs - s; };
  let timer = null, close = null, busy = false, past = []; clock(x.secs);
  const off = () => { clearInterval(timer); timer = null; const c = close; close = null; return c ? c() : null; };
  onLeave.push(off);
  const tick = m => {
    const r = $("#reading"); if (!r) return; past.push(m); if (past.length > 200) past.shift(); drawTrace($("#trace"), x.meter, past);
    if (x.meter === "hold") { r.textContent = m.hold.toFixed(1); }
    else if (x.meter === "loud") { r.textContent = m.level > .7 ? "Strong" : m.level > .45 ? "Good" : m.on ? "Soft" : "Quiet"; }
    else if (m.pitch) { r.textContent = m.pitch + " Hz"; }
    else if (!m.on) r.textContent = "Quiet";
  };
  const result = r => {
    if (!r) return "";
    if (x.meter === "hold" && r.best > 1) { const was = S.best.hold || 0; if (r.best > was) S.best.hold = +r.best.toFixed(1); return `Your longest breath was ${r.best.toFixed(1)} seconds. ${was && r.best > was ? "That is a new personal best." : `Personal best: ${S.best.hold} seconds.`}`; }
    if (x.meter === "pitch" && r.pitch) return x.id === "siren" || x.id === "trill" || x.id === "straw" ? `You moved between about ${r.low} and ${r.high} Hz.` : `Your voice was around ${r.pitch} Hz. A lower number is a deeper note. Compare it only with your own voice.`;
    return x.meter ? "I couldn't hear you clearly. Hold the phone closer next time." : "";
  };
  const halt = () => { off(); if (!$("#vgo")) return; $("#vgo").textContent = "Start"; clock(x.secs); $("#vmsg").textContent = "Stopped. Start again when you are ready."; if ($("#meter")) $("#meter").hidden = true; if ($("#puff")) $("#puff").className = "puff"; };
  $("#vgo").onclick = async () => {
    if (busy) return; if (timer) return halt();
    if (TTS) speechSynthesis.cancel(); stopListening(); $("#vout").textContent = "";
    if (x.meter) {
      busy = true;
      try { if (!CAN_RECORD) throw 0; const c = await openMeter(tick); if (!$("#vgo") || !el.isConnected) { c(); return; } close = c; $("#meter").hidden = false; }
      catch (e) { toast("Running without the mic. You can still do the exercise."); }
      busy = false; if (!el.isConnected) return off();
    }
    const t0 = Date.now(); let phase = -1; past = []; $("#vgo").textContent = "Stop"; $("#vmsg").textContent = "Go.";
    const loop = () => {
      const past = (Date.now() - t0) / 1000, left = Math.max(0, Math.ceil(x.secs - past)); clock(left);
      if (x.phases) {
        const len = x.phases.reduce((a, p) => a + p[1], 0); let at = past % len, k = 0; while (at >= x.phases[k][1]) at -= x.phases[k++][1];
        if (k !== phase) { phase = k; $("#vmsg").textContent = x.phases[k][0]; $("#puff").className = "puff " + (k ? "out" : "in"); }
      } else { const k = Math.min(x.steps.length - 1, Math.floor(past / x.secs * x.steps.length)); if (k !== phase) { phase = k; $("#vmsg").textContent = x.steps[k]; } }
      if (left) return;
      const r = result(off()); S.vx[x.id] = (S.vx[x.id] || 0) + 1; save();
      $("#vgo").textContent = "Do it again"; $("#vgo").classList.add("quiet"); $("#vmsg").textContent = "Done. Relax and take a normal breath."; $("#vout").textContent = r;
      if ($("#meter")) $("#meter").hidden = true; if ($("#puff")) $("#puff").className = "puff";
      onEnd && onEnd();
    };
    timer = setInterval(loop, 200); loop();
  };
}

/* ---------- saved recordings: first and latest ---------- */
const tapes = {
  open: () => new Promise((ok, no) => { const r = indexedDB.open("khulkar", 1); r.onupgradeneeded = () => r.result.createObjectStore("tapes"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }),
  async run(mode, fn) { const db = await tapes.open(); try { return await new Promise((ok, no) => { const t = db.transaction("tapes", mode), q = fn(t.objectStore("tapes")); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }); } finally { db.close(); } },
  get: k => tapes.run("readonly", s => s.get(k)), put: (k, v) => tapes.run("readwrite", s => s.put(v, k)), clear: () => tapes.run("readwrite", s => s.clear())
};
async function tapeBox(el) {
  let first, last; try { [first, last] = await Promise.all([tapes.get("first"), tapes.get("last")]); } catch (e) { /* storage blocked: recording still plays once */ }
  if (!el.isConnected) return;
  const urls = [], show = (name, t) => { if (!t) return ""; const u = URL.createObjectURL(t.blob); urls.push(u); return `<p class="after"><b>${name}</b>, ${esc(new Date(t.at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }))}</p><audio controls src="${u}"></audio>`; };
  el.innerHTML = `<blockquote class="passage">${esc(K.voicePassage)}</blockquote><div class="row"><button type="button" class="btn mic">${ICON.mic}<span>${first ? "Record again" : "Record my first reading"}</span></button>${sayBtn(K.voicePassage)}${first ? `<button type="button" class="btn quiet" id="untape">Delete recordings</button>` : ""}</div><p class="heard" aria-live="polite"></p>${show("First recording", first)}${show("Latest recording", last)}`;
  onLeave.push(() => urls.forEach(u => URL.revokeObjectURL(u)));
  const mic = $(".mic", el), note = $(".heard", el); let end = null, busy = false;
  onLeave.push(() => { if (end) { end(); end = null; } });
  mic.onclick = async () => {
    if (busy) return; busy = true;
    if (!end) {
      try { if (!CAN_RECORD) throw 0; end = await startRecording(); } catch (e) { note.textContent = SR_ERRORS["not-allowed"]; busy = false; return; }
      busy = false; if (!el.isConnected) { end(); end = null; return; }
      mic.classList.add("on"); mic.innerHTML = `${ICON.stop}<span>Stop</span>`; note.textContent = "Recording. Read the text above."; return;
    }
    const url = await end(); end = null; busy = false; if (!url || !el.isConnected) return;
    const t = { blob: await (await fetch(url)).blob(), at: Date.now() };
    try { await tapes.put(first ? "last" : "first", t); tapeBox(el); } catch (e) { mic.classList.remove("on"); mic.innerHTML = `${ICON.mic}<span>Record again</span>`; note.innerHTML = `<audio controls src="${url}"></audio>This browser can't save recordings, so listen now.`; }
  };
  if ($("#untape")) $("#untape").onclick = async () => { if (confirm("Delete both recordings? This can't be undone.")) { await tapes.clear(); tapeBox(el); } };
}

/* ---------- screens ---------- */
const exOf = id => K.voice.find(v => v.id === id);
const routineMins = () => Math.round(K.voiceRoutine.reduce((a, id) => a + exOf(id).secs, 0) / 60);
function vVoice(id) {
  if (id === "routine") return vRoutine();
  const x = exOf(id);
  if (x) {
    const n = K.voice[(K.voice.indexOf(x) + 1) % K.voice.length];
    page(`${head(x.en, esc(x.why), ["#/voice", "Voice training"])}${exSteps(x)}
      ${x.lines ? `<h2>Lines to say</h2>${lines(x.lines)}` : ""}<div id="guide"></div>
      <p class="after"><a class="btn quiet" href="#/voice/${n.id}">Next: ${esc(n.en)}</a></p>`, "speak");
    return guide($("#guide"), x);
  }
  page(`${head("Voice training", "Build a voice that is deeper, clearer and stronger. Do the short routine daily, and work on one goal at a time.", ["#/speak", "Speak"])}
    <p class="after"><a class="btn" href="#/voice/routine">Start the ${routineMins()}-minute routine</a></p>
    ${S.best.hold ? `<p class="after">Longest breath so far: <b>${esc(S.best.hold)} seconds</b></p>` : ""}
    ${K.voiceGoals.map(([g, en, about]) => `<h2>${en}</h2><p class="prose">${about}</p><ul class="list">${K.voice.filter(v => v.goal === g).map(v => row(`#/voice/${v.id}`, v.en, v.why, { right: tick(S.vx[v.id]) })).join("")}</ul>`).join("")}
    <h2>Hear your voice change</h2><p class="prose">Read this text today, then once a week in the same place. The app keeps your first and your latest reading on this device so that you can compare them.</p><div id="tape"></div>
    <h2>Good to know</h2><div class="fears">${K.voiceCare.map(t => `<details><summary>${esc(t[0])}</summary><p>${esc(t[1])}</p></details>`).join("")}</div>`, "speak");
  tapeBox($("#tape"));
}
function vRoutine() {
  const list = K.voiceRoutine.map(exOf); let i = 0;
  const show = () => {
    leavePage(); scrollTo(0, 0);
    if (i >= list.length) {
      complete("voice");
      page(`<div class="finish">${shawlBox()}<h1>Your voice is warm.</h1><p class="lead">This is the best moment to speak. Use your new sound right away.</p>
        <div class="row"><a class="btn" href="#/minute/${todayPlan().topic}">Talk for one minute</a><a class="btn quiet" href="#/voice">Voice training</a></div></div>`, "speak");
      return drawShawl($("#shawl"), true);
    }
    const x = list[i];
    page(`<div class="play">${topBar("#/voice", i, list.length)}<h1 class="mid">${esc(x.en)}</h1>${exSteps(x)}${x.lines ? lines(x.lines.slice(0, 3)) : ""}<div id="guide"></div><button class="btn quiet" id="next" type="button">Skip</button></div>`, "speak");
    guide($("#guide"), x, () => { const n = $("#next"); n.textContent = "Next exercise"; n.classList.remove("quiet"); n.focus({ preventScroll: true }); });
    $("#next").onclick = () => { i++; show(); };
  };
  show();
}
