// Listen to a story and retell it, and the mock job interview. Both use the recorder with a clock below.
K.stories = [];
for (const line of K.storyText.split("\n").filter(Boolean)) {
  const k = line[0], t = line.slice(2), now = K.stories[K.stories.length - 1], cut = t.split(" | ");
  if (k === "@") K.stories.push({ n: K.stories.length + 1, level: +cut[0], en: cut[1], lines: [], quiz: [] });
  else if (k === "-") now.lines.push(t);
  else if (k === "w") now.words = cut.map(x => x.split(" = "));
  else if (k === "q") now.quiz.push([cut[0], cut[1], cut[2].split(" / ")]);
  else if (k === "k") now.points = cut;
  else if (k === "r") now.retell = t;
  else if (k === "t") now.turn = t;
}
delete K.storyText;
const sentences = t => t.split(/(?<=[.?!]["”]?) (?=["“A-Z])/);
const mins = s => `${Math.floor(s / 60)}<i>:</i>${String(s % 60).padStart(2, "0")}`;

// A record button with a clock that counts up. onTake gets the recording (or null) and the seconds.
function takeBox(el, { start = "Start speaking", stopText = "Finish", hint, onTake }) {
  el.innerHTML = `<div class="minute take"><p class="clock" role="timer">${mins(0)}</p><canvas class="signal" aria-hidden="true"></canvas><p class="msg" aria-live="polite">${esc(hint)}</p>
    <div class="row"><button type="button" class="btn mic">${ICON.mic}<span>${start}</span></button></div></div>`;
  signal.paint();
  const mic = $(".mic", el), clock = $(".clock", el), msg = $(".msg", el); let timer = null, end = null, busy = false, t0 = 0;
  const secs = () => Math.round((Date.now() - t0) / 1000);
  const halt = async () => { clearInterval(timer); timer = null; const e = end; end = null; return e ? e() : null; };
  onLeave.push(halt);
  mic.onclick = async () => {
    if (busy) return;
    if (timer) {
      busy = true; const s = secs(), url = await halt(); busy = false; if (!el.isConnected) return url && URL.revokeObjectURL(url);
      mic.classList.remove("on"); mic.classList.add("quiet"); mic.innerHTML = `${ICON.mic}<span>Record again</span>`; msg.textContent = hint; return onTake(url, s);
    }
    busy = true; if (TTS) speechSynthesis.cancel(); let sound = false;
    try { if (CAN_RECORD) { end = await startRecording(); sound = true; } } catch (e) { /* no mic: the clock still runs */ }
    busy = false; if (!el.isConnected) return halt();
    t0 = Date.now(); clock.innerHTML = mins(0); mic.classList.remove("quiet"); mic.classList.add("on"); mic.innerHTML = `${ICON.stop}<span>${stopText}</span>`;
    msg.textContent = sound ? "Recording. Speak now." : "The mic is off, so there is no recording. Speak aloud anyway.";
    timer = setInterval(() => { clock.innerHTML = mins(secs()); if (secs() >= 300) mic.click(); }, 250);
  };
}

/* ---------- stories ---------- */
const storyDone = s => !!S.said[`story-${s.n}`];
const nextStory = () => K.stories.find(s => !storyDone(s));
const STORY_LEVELS = ["", "Short and easy", "A little longer", "Longer, with richer English"];
Q.story = s => s.quiz.map(([q, a, wrong]) => ({ type: "mcq", help: s.en, q, a, wrong, why: "", say: "" }));
function vStories() {
  const next = nextStory();
  page(`${head("Listen and retell", "Hear a short story, and then tell it in your own words. This teaches you to speak without a script and without translating.", ["#/speak", "Speak"])}
    <p class="after"><a class="btn" href="#/story/${(next || K.stories[0]).n}">${next ? "Next" : "Start again"}: ${esc((next || K.stories[0]).en)}</a></p>
    ${[1, 2, 3].map(l => `<h2>${STORY_LEVELS[l]}</h2><ul class="list two">${K.stories.filter(s => s.level === l).map(s => row(`#/story/${s.n}`, `${s.n}. ${s.en}`, `${s.lines.length} sentences`, { right: tick(storyDone(s)) })).join("")}</ul>`).join("")}`, "speak");
}
function vStory(id, part) {
  const s = K.stories[+id - 1]; if (!s) return vStories();
  if (part === "tell") return vRetell(s);
  page(`${head(s.en, "Listen first, without reading. You don't need to understand every word.", ["#/stories", "Listen and retell"])}
    <div class="row"><button class="btn" id="play" type="button"></button><button class="btn quiet" id="slow" type="button" aria-pressed="false">Slower</button><button class="btn quiet" id="show" type="button" aria-expanded="false">Show the text</button></div>
    <p class="mute after" id="at" aria-live="off">${s.lines.length} sentences</p><progress class="listen" id="bar" max="${s.lines.length}" value="0" aria-label="How much you have heard"></progress>
    <div id="text" hidden><ul class="lines">${s.lines.map(x => `<li><div><span class="en">${esc(x)}</span></div>${sayBtn(x)}</li>`).join("")}</ul></div>
    <h2>Words that help</h2><dl class="rules">${s.words.map(([w, m]) => `<div><dt>${esc(w)}</dt><dd>${esc(m)}</dd></div>`).join("")}</dl>
    <div class="row sticky"><a class="btn" href="#/story/${s.n}/tell">Retell it</a><a class="btn quiet" href="#/play/story/${s.n}">3 questions</a></div>`, "speak");
  let at = 0, on = false, slow = false, run = 0; const btn = $("#play"), items = $$("#text li");
  const draw = () => {
    if (!btn.isConnected) return;
    btn.innerHTML = on ? `${ICON.stop}Pause` : `${ICON.play}${at ? "Continue" : "Play the story"}`; $("#bar").value = at;
    $("#at").textContent = on || at ? `Sentence ${Math.min(at + 1, s.lines.length)} of ${s.lines.length}` : `${s.lines.length} sentences`;
    items.forEach((li, i) => li.classList.toggle("now-playing", on && i === at));
  };
  const step = my => { if (!on || my !== run || !btn.isConnected) return; draw(); say(s.lines[at], { slow, done: () => { if (!on || my !== run) return; if (++at >= s.lines.length) { on = false; at = 0; draw(); if (btn.isConnected) { $("#bar").value = s.lines.length; $("#at").textContent = "That's the end. Listen again, or retell it now."; } } else setTimeout(() => step(my), 450); } }); };
  const stop = () => { on = false; run++; if (TTS) speechSynthesis.cancel(); };
  btn.onclick = () => { if (on) stop(); else { on = true; step(++run); } draw(); };
  $("#slow").onclick = e => { slow = !slow; e.currentTarget.setAttribute("aria-pressed", slow); if (on) step(++run); };
  $("#show").onclick = e => { const t = $("#text"); t.hidden = !t.hidden; e.currentTarget.textContent = t.hidden ? "Show the text" : "Hide the text"; e.currentTarget.setAttribute("aria-expanded", !t.hidden); };
  items.forEach(li => li.addEventListener("click", e => { if (on && e.target.closest("[data-say]")) { stop(); draw(); } }, true));
  onLeave.push(() => { on = false; run++; }); draw();
}
function vRetell(s) {
  const next = K.stories[s.n];
  page(`${head(`Retell: ${s.en}`, "Use your own words. Simple sentences are fine, and you may change small details.", [`#/story/${s.n}`, "Listen to the story"])}
    <div class="row small"><button class="btn quiet" id="hint" type="button" aria-expanded="true">Hide the points</button></div>
    <ol class="steps" id="pts">${s.points.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
    <p class="tip">To join your sentences: First, ... Then, ... After that, ... Suddenly, ... In the end, ...</p>
    <div id="take"></div><div id="out"></div>`, "speak");
  $("#hint").onclick = e => { const p = $("#pts"); p.hidden = !p.hidden; e.currentTarget.textContent = p.hidden ? "Show the points" : "Hide the points"; e.currentTarget.setAttribute("aria-expanded", !p.hidden); };
  takeBox($("#take"), { start: "Start telling", stopText: "I have finished", hint: `Try to speak for about ${["", "30 seconds", "45 seconds", "1 minute"][s.level]}. If you get stuck, go to the next point.`, onTake: (url, secs) => {
    const won = secs >= 10; if (won) { S.said[`story-${s.n}`] = 1; complete("courage"); }
    $("#out").innerHTML = `<h2>${won ? "Listen to yourself" : "That was very short"}</h2>${won ? "" : `<p class="prose">Use the points above and say one sentence for each. Then record again.</p>`}
      ${url ? `<audio controls src="${url}"></audio><p class="mute">Your recording is only on this page. It disappears when you leave.</p>` : ""}
      <h3>Which parts did you tell?</h3><div class="ticks">${s.points.map(p => `<label class="checkline"><input type="checkbox"><span>${esc(p)}</span></label>`).join("")}</div>
      <h3>One way to retell it</h3>${lines(sentences(s.retell))}
      <h2>Do it once more</h2><p class="prose">Hide the points and tell it again. The second time is always smoother.</p>
      <h2>Your own story</h2><p class="prose">${esc(s.turn)}</p><div id="own"></div>
      <p class="after">${next ? `<a class="btn" href="#/story/${next.n}">Next: ${esc(next.en)}</a>` : `<a class="btn" href="#/stories">See all stories</a>`}</p>`;
    recordBox($("#own")); $("#out").scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
  } });
}

/* ---------- mock job interview ---------- */
const jobOf = id => K.interviews.find(x => x.id === id);
const pickAsks = (j, n) => n === 5 ? [K.ask.open[0], ...shuffle(K.ask.you).slice(0, 1), ...shuffle(j.list).slice(0, 1), ...shuffle(K.ask.think).slice(0, 1), K.ask.last[0]]
  : [K.ask.open[0], ...shuffle(K.ask.you).slice(0, 2), ...shuffle(j.list).slice(0, 3), ...shuffle(K.ask.think).slice(0, 2), ...shuffle(K.ask.end).slice(0, 1), K.ask.last[0]];
const askCard = (x, extra = "") => `<h3>${esc(x.q)}</h3>${extra}<p class="tip">What they want to know: ${esc(x.want)}</p>`;
const sampleBox = x => `<details><summary>A good answer</summary>${lines(sentences(x.answer))}</details>`;
function vInterview(id, part) {
  const j = jobOf(id);
  if (!j) return page(`${head("Mock job interview", "The app asks and you answer aloud, one question after another. At the end, you hear all your answers.", ["#/speak", "Speak"])}
    <h2>Choose the job</h2><ul class="list two">${K.interviews.map(j => row(`#/interview/${j.id}`, j.en, j.about, { right: tick(S.said[`interview-${j.id}`]) })).join("")}</ul>
    <h2>Get ready first</h2><ul class="list two">${row("#/star", "My interview stories", "Build eight true stories of your own")}${row("#/phrases/interview", "Useful interview sentences", "Short and simple")}${row("#/phrases/answers", "Strong interview answers", "For professional jobs")}${row("#/talk/interviewtalk", "An interview conversation", "Play the person who wants the job")}${row("#/speech/self", "Introduce yourself", "A short speech to read aloud")}</ul>`, "speak");
  if (part === "answers") return page(`${head(`${j.en}: questions and answers`, "Don't learn these by heart. Take the shape, and put in your own facts.", [`#/interview/${id}`, j.en])}
    <p class="after"><a class="btn quiet" href="#/repeat/answers-${id}">Say the answers aloud</a></p>
    <div class="fears asks">${[["Questions about this job", j.list], ["The first question", K.ask.open], ["About you", K.ask.you], ["How you think and work", K.ask.think], ["Near the end", [...K.ask.end, ...K.ask.last]]].map(([h, l]) => `<h2>${h}</h2>${l.map(x => `<section>${askCard(x, "")}<p class="mute">Begin with: ${x.starts.map(esc).join(" ")}</p>${sampleBox(x)}</section>`).join("")}`).join("")}</div>
    <div class="row sticky"><a class="btn" href="#/interview/${id}/10">Start the interview</a></div>`, "speak");
  if (part === "5" || part === "10") return runInterview(j, +part);
  page(`${head(j.en, "Sit up straight, breathe out slowly, and imagine that the interviewer is in front of you.", ["#/interview", "Mock job interview"])}
    <div class="row"><a class="btn" href="#/interview/${id}/10">Full interview, 10 questions</a><a class="btn quiet" href="#/interview/${id}/5">Short, 5 questions</a></div>
    <h2>How it works</h2><ol class="steps"><li>The interviewer asks a question aloud.</li><li>Press Answer and speak. Between 30 and 60 seconds is good.</li><li>Press Finish, and go to the next question. No corrections until the end, just like a real interview.</li><li>At the end, hear your answers and compare them with good ones.</li></ol>
    <h2>Before you start</h2><ul class="list">${row(`#/interview/${id}/answers`, "Read the questions and good answers", "For this job and for every job")}${row("#/voice/belly", "Calm your breath", "One minute")}</ul>
    <h2>Three good habits</h2><dl class="rules"><div><dt>Take a moment</dt><dd>That's a good question. Let me think for a second.</dd></div><div><dt>If you didn't understand</dt><dd>I'm sorry, could you please repeat the question?</dd></div><div><dt>Give an example</dt><dd>For example, last year I...</dd></div></dl>`, "speak");
}
function runInterview(j, n) {
  const asks = pickAsks(j, n), takes = asks.map(() => null); let i = 0, hide = false;
  const back = `#/interview/${j.id}`;
  addEventListener("hashchange", () => takes.forEach(t => t && t.url && URL.revokeObjectURL(t.url)), { once: true });
  const ask = () => say((i ? "" : "Good morning. Thank you for coming. Please have a seat. ") + asks[i].q);
  const show = () => {
    leavePage(); scrollTo(0, 0); if (i >= n) return report();
    const x = asks[i];
    page(`<div class="play">${topBar(back, i, n)}<h1 class="sr">${esc(j.en)}: mock interview</h1><p class="q-help">The interviewer asks</p><p class="q" id="q">${esc(x.q)}</p>
      <div class="row small"><button class="btn quiet" id="again" type="button">${ICON.sound}Hear it again</button><button class="btn quiet" id="hide" type="button"></button><button class="btn quiet" id="help" type="button" aria-expanded="false">Help me start</button></div>
      <div id="starts" hidden>${lines(x.starts)}</div><div id="take"></div><div class="row"><button class="btn quiet" id="next" type="button">Skip this question</button></div></div>`, "speak");
    const paint = () => { $("#q").classList.toggle("unseen", hide); $("#q").textContent = hide ? "Listen to the question." : x.q; $("#hide").textContent = hide ? "Show the question" : "Hide the question"; };
    paint(); ask();
    $("#again").onclick = ask; $("#hide").onclick = () => { hide = !hide; paint(); };
    $("#help").onclick = e => { const s = $("#starts"); s.hidden = !s.hidden; e.currentTarget.setAttribute("aria-expanded", !s.hidden); };
    $("#next").onclick = () => { i++; show(); };
    takeBox($("#take"), { start: "Answer", hint: i === n - 1 ? "Ask your own question. 10 to 20 seconds is enough." : "Think for a moment, and then answer. 30 to 60 seconds is good.", onTake: (url, secs) => {
      if (takes[i] && takes[i].url) URL.revokeObjectURL(takes[i].url);
      takes[i] = { url, secs }; const b = $("#next"); b.textContent = i === n - 1 ? "Finish the interview" : "Next question"; b.classList.remove("quiet"); b.focus({ preventScroll: true });
    } });
  };
  const note = (t, last) => !t ? "You skipped this one." : `You spoke for ${t.secs} ${t.secs === 1 ? "second" : "seconds"}. ${last ? "" : t.secs < 15 ? "Add one example to make it stronger." : t.secs > 120 ? "That is long. Say the main point first, and stop earlier." : "Good length."}`;
  const report = () => {
    const done = takes.filter(Boolean).length, total = takes.reduce((a, t) => a + (t ? t.secs : 0), 0), full = done >= n / 2;
    if (full) { S.said[`interview-${j.id}`] = (S.said[`interview-${j.id}`] || 0) + 1; complete("courage"); }
    document.body.classList.remove("focus");
    page(`<div class="finish">${shawlBox()}<h1>${full ? "You finished the interview." : "The interview is over."}</h1>
      <p class="lead">You answered ${done} of ${n} questions${total ? ` and spoke English for ${total < 60 ? `${total} seconds` : `${Math.round(total / 60)} ${Math.round(total / 60) === 1 ? "minute" : "minutes"}`}` : ""}.${full ? "" : " Try again and answer at least half of them, even with one sentence."}</p>
      <div class="row"><button class="btn" id="re" type="button">New interview</button><a class="btn quiet" href="${back}/answers">Read good answers</a><a class="btn quiet" href="#/">Go to Today</a></div></div>
      <h2>Listen and compare</h2><p class="prose">For each answer, ask yourself: Did I answer the question? Did I give an example? Was my voice calm and clear?</p>
      <div class="fears asks">${asks.map((x, k) => `<section>${askCard(x, `${takes[k] && takes[k].url ? `<audio controls src="${takes[k].url}"></audio>` : ""}<p>${note(takes[k], k === n - 1)}</p>`)}${sampleBox(x)}</section>`).join("")}</div>
      <p class="prose">Your recordings are only on this page. They disappear when you leave.</p>`, "speak");
    drawShawl($("#shawl"), true); if (full) say("Thank you for coming today. We will call you soon.");
    $("#re").onclick = () => { takes.forEach(t => t && t.url && URL.revokeObjectURL(t.url)); route(); };
  };
  show();
}
