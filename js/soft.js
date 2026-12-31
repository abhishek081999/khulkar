// Soft skills: the skills, the skill check, hard conversations, tones, interview stories and real-life missions.
K.softParts = [];
K.soft = [];
for (const line of K.softText.split("\n").filter(Boolean)) {
  const k = line[0], t = line.slice(2), now = K.soft[K.soft.length - 1], cut = t.split(" | ");
  if (k === "#") K.softParts.push({ en: cut[0], about: cut[1] });
  else if (k === "@") K.soft.push({ n: K.soft.length + 1, id: cut[0], part: K.softParts.length - 1, en: cut[1], about: cut[2], steps: [], say: [], swap: [], quiz: [], links: [] });
  else if (k === "i") now.intro = t;
  else if (k === "s") now.steps.push(cut);
  else if (k === "+") now.say.push({ en: cut[0], note: cut[1] });
  else if (k === "x") now.swap.push(cut);
  else if (k === "q") now.quiz.push([cut[0], cut[1], cut[2].split(" / "), cut[3]]);
  else if (k === "m") now.mission = t;
  else if (k === "t") now.task = t;
  else if (k === "r") now.rate = t;
  else if (k === "l") now.links.push(cut);
}
delete K.softText;
K.scenes = [];
for (const line of K.sceneText.split("\n").filter(Boolean)) {
  const k = line[0], t = line.slice(2), now = K.scenes[K.scenes.length - 1], cut = t.split(" | ");
  if (k === "@") K.scenes.push({ id: cut[0], en: cut[1], who: cut[2], skill: cut[3], turns: [], ends: [] });
  else if (k === "i") now.about = t;
  else if (k === "g") now.goal = t;
  else if (k === ">") now.turns.push({ line: t, picks: [] });
  else if (k === "a") now.turns[now.turns.length - 1].picks.push({ en: cut[0], trust: "-=+".indexOf(cut[1][0]) - 1, goal: "-=+".indexOf(cut[1][1]) - 1, back: cut[2], why: cut[3] });
  else if (k === "e") now.ends.push(t);
}
delete K.sceneText;

const skillOf = id => K.soft.find(s => s.id === id), sceneOf = id => K.scenes.find(s => s.id === id);
const skillDone = s => !!S.said[`soft-${s.id}`], sceneBest = s => S.best[`scene-${s.id}`];
const softSaid = K.soft.flatMap(s => [...s.steps.map(x => x[2]), ...s.say.map(x => x.en)].map(en => ({ en, note: s.en })));
// The next skill: the weakest one from the skill check, or simply the next in order.
const nextSkill = () => { const r = S.soft.now, left = K.soft.filter(s => !skillDone(s)); return r ? left.sort((a, b) => (r[a.id] || 3) - (r[b.id] || 3))[0] : left[0]; };
const nextScene = () => K.scenes.find(s => !(sceneBest(s) >= 80));
const bestPick = t => t.picks.reduce((a, b) => b.trust + b.goal > a.trust + a.goal ? b : a);
const isSpoken = t => t[0] !== "(";
const softBack = ["#/soft", "Soft skills"];

/* ---------- questions ---------- */
Q.softCase = s => s.quiz.map(([q, a, wrong, why]) => ({ type: "mcq", help: s.en, q, a, wrong, why, say: "" }));
Q.softSwap = s => s.swap.map(([bad, a, why]) => ({ type: "mcq", help: "Which one works better?", q: "", a, wrong: [bad], why, say: a }));
Q.softStep = s => { const i = Math.floor(Math.random() * (s.steps.length - 1)), names = s.steps.map(x => x[0]); return { type: "mcq", help: `The steps for: ${s.en}`, q: `What comes after "${names[i]}"?`, a: names[i + 1], wrong: shuffle(names.filter((_, k) => k !== i && k !== i + 1)).slice(0, 2), why: s.steps[i + 1][1], say: "" }; };
Q.skill = s => [...shuffle(Q.softCase(s)), ...shuffle(Q.softSwap(s)).slice(0, 2), Q.softStep(s), ...shuffle(Q.build(s.say)).slice(0, 2)];
Q.softPart = n => { const l = K.soft.filter(s => s.part === n); return shuffle([...shuffle(l.flatMap(Q.softCase)).slice(0, 7), ...shuffle(l.flatMap(Q.softSwap)).slice(0, 3), ...shuffle(l).slice(0, 2).map(Q.softStep)]); };
Q.tones = () => K.tones.map(x => ({ type: "mcq", help: "What is firm and polite here?", q: x.q, a: x.good, wrong: [x.hard, x.soft], why: x.why, say: x.good }));
Q.softTest = () => shuffle([...shuffle(K.soft.flatMap(Q.softCase)).slice(0, 13), ...shuffle(Q.tones()).slice(0, 4), ...shuffle(K.soft.flatMap(Q.softSwap)).slice(0, 3)]);
function playSoft(kind, id) {
  const s = kind === "skill" && skillOf(id), task = () => complete("build");
  if (s) return play({ title: s.en, back: `#/soft/${id}`, questions: Q.skill(s), onDone: pct => {
    if (pct < 60) return { text: "You need 60% to finish this skill. Read the page once more and try again.", next: `#/soft/${id}`, nextText: "Read it again" };
    S.said[`soft-${id}`] = (S.said[`soft-${id}`] || 0) + 1; save(); task(); const n = nextSkill(), sc = K.scenes.find(x => x.skill === id);
    return { text: "Now use it in real life. Your mission is waiting on the skill page.", next: n ? `#/soft/${n.id}` : "#/soft", nextText: n ? `Next: ${n.en}` : "See all the skills", also: sc ? [`#/scene/${sc.id}`, "Try a hard conversation"] : [`#/repeat/skill-${id}`, "Say the sentences aloud"] };
  } });
  if (kind === "softpart" && K.softParts[+id - 1]) return play({ title: K.softParts[+id - 1].en, back: "#/soft", questions: Q.softPart(+id - 1), onDone: () => { task(); return { next: "#/soft", nextText: "Back to Soft skills" }; } });
  if (kind === "tones") return play({ title: "Say it in the right tone", back: "#/tones", questions: shuffle(Q.tones()).slice(0, 10), onDone: () => { task(); return { next: "#/repeat/tones/8", nextText: "Say 8 of them aloud", also: ["#/tones", "See the list"] }; } });
  if (kind === "softtest") return play({ title: "Soft skills test", back: "#/soft", questions: Q.softTest(), onDone: pct => {
    const was = S.best["soft-test"] >= 80; S.best["soft-test"] = Math.max(S.best["soft-test"] || 0, pct); save(); complete("build", pct >= 80 && !was);
    return { text: pct >= 80 ? "You passed the soft skills test." : "You need 80% to pass. Look again at the skills you missed.", next: "#/soft", nextText: "Back to Soft skills" };
  } });
  location.hash = "#/soft";
}
// Lists for "say it aloud". Used by practiceSet in app.js.
function softSet(id) {
  const s = /^skill-/.test(id) && skillOf(id.slice(6)); if (s) return { en: s.en, back: `#/soft/${s.id}`, tab: "soft", fixed: true, list: [...s.steps.map(x => ({ en: x[2], note: x[0] })), ...s.say] };
  const c = /^lines-/.test(id) && sceneOf(id.slice(6)); if (c) return { en: c.en, back: `#/scene/${c.id}`, tab: "soft", fixed: true, list: c.turns.map(t => ({ en: bestPick(t).en, note: `${c.who} says: ${t.line}` })) };
  const m = /^polite-/.test(id) && mannerOf(id.slice(7)); if (m) return { en: m.en, back: `#/etiquette/${m.id}`, tab: "soft", list: m.say };
  if (id === "tones") return { en: "Firm and polite", back: "#/tones", tab: "soft", list: K.tones.map(x => ({ en: x.good, note: x.q })) };
}

/* ---------- home and one skill ---------- */
const missionBox = s => `<label class="checkline"><input type="checkbox" data-did="${s.id}"${S.soft.did[s.id] ? " checked" : ""}><span>${esc(s.mission)}</span></label>`;
const wireMissions = () => $$("[data-did]").forEach(b => b.onchange = () => {
  if (b.checked) { S.soft.did[b.dataset.did] = 1; save(); toast(complete("courage") ? "You did it in real life. A new band has been added to your shawl." : "One more mission done."); }
  else { delete S.soft.did[b.dataset.did]; save(); }
});
function vSoft(id) {
  const s = skillOf(id); if (s) return vSkill(s);
  const n = nextSkill(), done = K.soft.filter(skillDone).length, sc = nextScene(), test = S.best["soft-test"], checked = !!S.soft.now;
  page(`${head("Soft skills", `${K.soft.length} skills for work and life: stay calm, listen, say no, solve problems, lead. ${done ? `You have finished ${done}.` : "Do one a day and you will finish in four weeks."}`)}
    <p class="after"><a class="btn" href="${n ? `#/soft/${n.id}` : "#/play/softtest"}">${n ? `${done ? "Next" : "Start"}: ${esc(n.en)}` : "Take the final test"}</a></p>
    <h2>Check yourself and practise</h2><ul class="list">
      ${row("#/softcheck", "Skill check", checked ? "See your results, or do it again" : `${K.soft.length} quick questions to find where to start`, { left: tile(14, checked), right: tick(checked) })}
      ${row("#/scene", "Hard conversations", sc ? `Next: ${sc.en}` : "You have handled them all", { left: tile(15, !sc), right: `${K.scenes.filter(x => sceneBest(x) >= 80).length}/${K.scenes.length}` })}
      ${row("#/tones", "The right tone", "Say it firmly and politely, not too hard and not too soft", { left: tile(16, 1) })}
      ${row("#/star", "My interview stories", "Build true stories that show your skills", { left: tile(17, count(S.said, "star-") === K.star.length), right: `${count(S.said, "star-")}/${K.star.length}` })}
      ${row("#/missions", "Real-life missions", "One small thing to do for each skill", { left: tile(18, count(S.soft.did, "") === K.soft.length), right: `${count(S.soft.did, "")}/${K.soft.length}` })}</ul>
    <h2>Etiquette</h2><p class="prose">What to do, what not to do and what to say, wherever you are.</p><ul class="list">
      ${row("#/etiquette", `Etiquette for ${K.manners.length} places`, nextManner() ? `Next: ${nextManner().en}` : "You have finished them all", { left: tile(42, !nextManner()), right: `${K.manners.filter(mannerDone).length}/${K.manners.length}` })}</ul>
    ${K.softParts.map((p, i) => { const l = K.soft.filter(s => s.part === i), d = l.filter(skillDone).length; return `<h2>${esc(p.en)}</h2><p class="prose">${esc(p.about)}. <span class="mute">${d} of ${l.length} done</span></p>${dots(d, l.length)}
      <ul class="list two">${l.map(s => row(`#/soft/${s.id}`, s.en, s.about, { right: tick(skillDone(s)) })).join("")}</ul><p class="after"><a class="btn quiet" href="#/play/softpart/${i + 1}">Practise this group</a></p>`; }).join("")}
    <h2>Final test</h2><ul class="list">${row("#/play/softtest", "Soft skills test", "20 situations from all the skills. Get 80% to pass.", { left: tile(19, test >= 80), right: test != null ? `${esc(test)}%` : "" })}</ul>`, "soft");
}
function vSkill(s) {
  const after = K.soft[s.n], scs = K.scenes.filter(x => x.skill === s.id);
  page(`${head(s.en, esc(s.about), softBack)}
    <p class="prose">${esc(s.intro)}</p>
    <h2>How to do it</h2><ol class="method">${s.steps.map(([name, how, say]) => `<li><div><b>${esc(name)}</b><span>${esc(how)}</span><q>${esc(say)}</q></div>${sayBtn(say)}</li>`).join("")}</ol>
    <h2>Sentences to use</h2>${lines(s.say, 1)}
    <p class="after"><a class="btn quiet" href="#/repeat/skill-${s.id}">Say these with the mic</a></p>
    <h2>Say it better</h2><ul class="fixes">${s.swap.map(fix).join("").replaceAll("Wrong: ", "Weak: ").replaceAll("Right: ", "Better: ")}</ul>
    <h2>Your turn to speak</h2><p class="prose">${esc(s.task)}</p><div id="own"></div>
    <h2>Your real-life mission</h2><p class="prose">Tick it when you have done it.</p>${missionBox(s)}
    <h2>Go further</h2><ul class="list">${scs.map(x => row(`#/scene/${x.id}`, x.en, "A hard conversation. Your choices change the ending.", { right: sceneBest(x) != null ? `${esc(sceneBest(x))}%` : "" })).join("")}${s.links.map(l => row(l[0], l[1], "")).join("")}</ul>
    <div class="row sticky"><a class="btn" href="#/play/skill/${s.id}">Start practice</a>${after ? `<a class="btn quiet" href="#/soft/${after.id}">Next skill</a>` : ""}</div>`, "soft");
  recordBox($("#own")); wireMissions();
}
function vMissions() {
  page(`${head("Real-life missions", "You learn soft skills with real people. Choose one mission, do it today, and tick it.", softBack)}
    ${K.softParts.map((p, i) => `<h2>${esc(p.en)}</h2><div class="ticks">${K.soft.filter(s => s.part === i).map(missionBox).join("")}</div>`).join("")}`, "soft");
  wireMissions();
}

/* ---------- the skill check ---------- */
const RATES = ["Almost never", "Not often", "Sometimes", "Often", "Almost always"];
const partScore = (r, i) => { const l = K.soft.filter(s => s.part === i).map(s => r[s.id]).filter(Boolean); return l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0; };
const softDay = () => { const d = new Date(S.soft.day + "T12:00"); return isNaN(d) ? "" : `Done on ${d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. `; };
function vSoftCheck(go) {
  const r = S.soft.now;
  if (go === "go") return runCheck();
  if (!r) return page(`${head("Skill check", "How often do you do these things now? There are no right answers, and nobody sees your results.", softBack)}
    <ol class="steps"><li>Read one sentence about yourself.</li><li>Choose how often it is true. Think of the last month, and not of your best day.</li><li>At the end, you see your strong sides and the three skills to start with.</li></ol>
    <p class="after"><a class="btn" href="#/softcheck/go">Start, about 4 minutes</a></p>`, "soft");
  const sorted = [...K.soft].filter(s => r[s.id]).sort((a, b) => r[a.id] - r[b.id]), was = S.soft.first, again = was && K.soft.some(s => was[s.id] !== r[s.id]);
  const start = [...sorted.filter(s => !skillDone(s)), ...sorted.filter(skillDone)].slice(0, 3), strong = [...sorted].reverse().filter(s => !start.includes(s)).slice(0, 3);
  page(`${head("Your skill check", `${softDay()}This is how you see yourself today.`, softBack)}
    <h2>Your seven areas</h2><ul class="areas">${K.softParts.map((p, i) => { const v = partScore(r, i), old = again ? partScore(was, i) : 0; return `<li><b>${esc(p.en)}</b><span class="count">${v.toFixed(1)} of 5</span>${dots(Math.round(v * 2), 10)}${again ? `<small>First time: ${old.toFixed(1)}</small>` : ""}</li>`; }).join("")}</ul>
    <h2>Start with these three</h2><ul class="list">${start.map(s => row(`#/soft/${s.id}`, s.en, `You said: ${RATES[r[s.id] - 1].toLowerCase()}`, { right: tick(skillDone(s)) })).join("")}</ul>
    <h2>What you do well</h2><ul class="list">${strong.map(s => row(`#/soft/${s.id}`, s.en, `You said: ${RATES[r[s.id] - 1].toLowerCase()}`)).join("")}</ul>
    <h2>Check it with a friend</h2><p class="prose">We often see ourselves wrongly. Ask someone who knows you well: "Which of these three do I really need?"</p>
    <p class="after"><a class="btn quiet" href="#/softcheck/go">Do the check again</a></p>`, "soft");
}
function runCheck() {
  const r = {}; let i = 0;
  const show = () => {
    scrollTo(0, 0);
    if (i >= K.soft.length) {
      S.soft.now = r; if (!S.soft.first) S.soft.first = { ...r }; S.soft.day = dayKey(); complete("build"); location.hash = "#/softcheck"; return;
    }
    const s = K.soft[i];
    page(`<div class="play">${topBar("#/softcheck", i, K.soft.length)}<h1 class="sr">Skill check</h1><p class="q-help">How often is this true for you?</p><p class="q">${esc(s.rate)}</p>
      <div class="opts">${RATES.map((t, k) => `<button type="button" class="opt" data-v="${k + 1}"${r[s.id] === k + 1 ? ' aria-pressed="true"' : ""}>${t}</button>`).join("")}</div>${i ? `<button type="button" class="textbtn" id="prev">Go back one</button>` : ""}</div>`, "soft");
    $$("[data-v]").forEach(b => b.onclick = () => { r[s.id] = +b.dataset.v; i++; show(); });
    if ($("#prev")) $("#prev").onclick = () => { i--; show(); };
    $(".opt").focus({ preventScroll: true });
  };
  show();
}

/* ---------- hard conversations ---------- */
const gauge = (trust, goal) => `<dl class="gauge">${[["Trust", trust], ["Your goal", goal]].map(([n, v]) => `<div><dt>${n}</dt><dd>${dots(v, 8)}<span class="sr">${v} of 8</span></dd></div>`).join("")}</dl>`;
const said = (who, t, name) => `<li class="${who}"><b class="sr">${esc(name)}:</b><span>${esc(t)}</span>${isSpoken(t) ? sayBtn(t) : ""}</li>`;
function vScene(id, go) {
  const s = sceneOf(id);
  if (!s) return page(`${head("Hard conversations", "You choose what to say, and the other person reacts. Win their trust and reach your goal.", softBack)}
    <ul class="list after">${K.scenes.map((s, i) => row(`#/scene/${s.id}`, s.en, `With ${s.who}`, { left: tile(i + 20, sceneBest(s) >= 80), right: sceneBest(s) != null ? `${esc(sceneBest(s))}%` : "" })).join("")}</ul>`, "soft");
  if (go === "go") return runScene(s);
  const k = skillOf(s.skill);
  page(`${head(s.en, `You are talking to: ${esc(s.who)}.`, ["#/scene", "Hard conversations"])}
    <h2>The situation</h2><p class="prose">${esc(s.about)}</p>
    <h2>Your goal</h2><p class="prose">${esc(s.goal)}</p>
    <h2>How it works</h2><ol class="steps"><li>Listen to the other person.</li><li>Choose one of three answers. Better still, say it aloud first.</li><li>Watch the lights for trust and for your goal. Both start in the middle.</li></ol>
    <p class="after"><a class="btn" href="#/scene/${s.id}/go">${sceneBest(s) != null ? "Try it again" : "Start the conversation"}</a></p>
    <h2>Get ready first</h2><ul class="list">${row(`#/soft/${k.id}`, k.en, "The skill you need here")}</ul>`, "soft");
}
function runScene(s) {
  let i = 0, trust = 4, goal = 4, before = ""; const log = [], n = s.turns.length;
  const show = () => {
    leavePage(); scrollTo(0, 0); if (i >= n) return report();
    const t = s.turns[i], picks = shuffle(t.picks);
    page(`<div class="play scene">${topBar(`#/scene/${s.id}`, i, n)}<h1 class="sr">${esc(s.en)}</h1><div id="gauge">${gauge(trust, goal)}</div>
      <ol class="chat" id="chat">${before ? said("theirs", before, s.who) : ""}${said("theirs", t.line, s.who)}</ol>
      <div id="now"><p class="q-help">What do you say?</p><div class="opts">${picks.map(p => `<button type="button" class="opt">${esc(p.en)}</button>`).join("")}</div></div></div>`, "soft");
    say(t.line);
    $$(".opt").forEach((b, k) => b.onclick = () => {
      const p = picks[k], sum = p.trust + p.goal; trust += p.trust; goal += p.goal; before = p.back; log.push(p);
      $("#gauge").innerHTML = gauge(trust, goal);
      $("#chat").insertAdjacentHTML("beforeend", said("mine", p.en, "You") + said("theirs", p.back, s.who));
      $("#now").innerHTML = `<div class="verdict on ${sum > 1 ? "good" : sum < 0 ? "bad" : "so"}" aria-live="polite"><p class="v-title">${sum > 1 ? "That helped" : sum < 0 ? "That hurt" : "It didn't change much"}</p><p>${esc(p.why)}</p><div class="row"><button class="btn" id="next" type="button">${i === n - 1 ? "See how it ends" : "Continue"}</button></div></div>`;
      const chat = $("#chat"), reply = () => chat.isConnected && say(p.back); isSpoken(p.en) ? say(p.en, { done: reply }) : reply();
      $("#next").onclick = () => { i++; show(); };
      $("#next").focus({ preventScroll: true }); $("#now").scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
    });
  };
  const report = () => {
    const pct = Math.round((trust + goal) / 16 * 100), lvl = pct >= 80 ? 0 : pct >= 50 ? 1 : 2, next = K.scenes[K.scenes.indexOf(s) + 1];
    S.best[`scene-${s.id}`] = Math.max(sceneBest(s) || 0, pct); complete("courage"); document.body.classList.remove("focus");
    page(`<div class="finish">${shawlBox()}<h1>${["You handled it well.", "It's okay, but not solved.", "That went wrong."][lvl]}</h1><p class="lead">${esc(s.ends[lvl])}</p>${gauge(trust, goal)}
      <div class="row"><button class="btn${lvl ? "" : " quiet"}" id="re" type="button">Try it again</button><a class="btn${lvl ? " quiet" : ""}" href="#/repeat/lines-${s.id}">Say the best answers aloud</a>${next ? `<a class="btn quiet" href="#/scene/${next.id}">Next: ${esc(next.en)}</a>` : ""}</div></div>
      <h2>Look back at your choices</h2><div class="asks">${s.turns.map((t, k) => { const p = log[k], b = bestPick(t); return `<section><p class="mute">${esc(s.who)}: ${esc(t.line)}</p><p><b>You: ${esc(p.en)}</b></p><p>${esc(p.why)}</p>${p.trust + p.goal < 2 ? `<p class="now"><span>${esc(b.en)}</span>${sayBtn(b.en)}</p><p class="why">${esc(b.why)}</p>` : ""}</section>`; }).join("")}</div>
      <h2>Now without choices</h2><p class="prose">Close your eyes, imagine the same talk, and say your side in your own words.</p><div id="own"></div>`, "soft");
    drawShawl($("#shawl"), true); recordBox($("#own")); $("#re").onclick = () => { document.body.classList.add("focus"); runScene(s); };
  };
  show();
}

/* ---------- the right tone ---------- */
const vTones = () => page(`${head("The right tone", "The same message can hurt, disappear or work. Aim for the middle: clear, firm and polite.", softBack)}
  <div class="row"><a class="btn" href="#/play/tones">Test yourself</a><a class="btn quiet" href="#/repeat/tones/8">Say 8 aloud</a></div>
  <h2>A shape that always works</h2><dl class="rules"><div><dt>The fact</dt><dd>Your car is blocking my gate.</dd></div><div><dt>What you want</dt><dd>Could you move it, please?</dd></div><div><dt>The reason, if it helps</dt><dd>I have to leave in ten minutes.</dd></div></dl>
  <h2>${K.tones.length} everyday situations</h2><div class="asks tones">${K.tones.map(x => `<section><h3>${esc(x.q)}</h3><p><small>Too hard</small>${esc(x.hard)}</p><p><small>Too soft</small>${esc(x.soft)}</p><p class="now"><span><small>Firm and polite</small>${esc(x.good)}</span>${sayBtn(x.good)}</p><p class="why">${esc(x.why)}</p></section>`).join("")}</div>`, "soft");

/* ---------- interview stories: situation, task, action, result ---------- */
const STAR = [["Situation", "Where and when was it?", 2], ["Task", "What did you have to do, and why was it hard?", 2], ["Action", "What did you do, step by step? This is the longest part.", 5], ["Result", "What changed? Use a number if you can.", 2]];
const wordsIn = t => (t.match(/[a-z0-9'’]+/gi) || []).length;
const starText = n => (S.soft.star[n] || ["", "", "", ""]).map(x => x.trim());
// Simple checks that a good interviewer would also make.
function starChecks(p) {
  const all = p.join(" "), n = wordsIn(all), I = (p[2].match(/\bI\b/g) || []).length, we = (p[2].match(/\bwe\b/gi) || []).length;
  return [
    [p.every(Boolean), "All four parts are there.", "Write at least one sentence in each part."],
    [!!p[2] && wordsIn(p[2]) >= Math.max(...[0, 1, 3].map(i => wordsIn(p[i]))), "The action is the longest part.", "Say more about what you did. The action should be the longest part."],
    [I > 0 && I >= we, "You say what you did yourself.", "Use \"I\" in the action. They want to know what you did, and not only what the team did."],
    [/\d|\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|half|twice|double|first)\b/i.test(p[3]), "The result has a number.", "Add a number to the result: how many, how much, how long?"],
    [n >= 50 && n <= 170, `${n} words, about ${Math.round(n / 2.2 / 5) * 5} seconds. That is a good length.`, n < 50 ? `${n} words so far. Aim for 50 to 170.` : `${n} words is long for one answer. Cut it to about 170.`]
  ];
}
function vStar(id) {
  const x = /^[1-8]$/.test(id) && K.star[id - 1], n = +id;
  if (!x) return page(`${head("My interview stories", "Interviewers ask for real examples. Prepare these eight stories once, and you can answer most of their questions.", softBack)}
    <h2>Every good story has four parts</h2><dl class="rules">${STAR.map(s => `<div><dt>${s[0]}</dt><dd>${esc(s[1])}</dd></div>`).join("")}</dl>
    <h2>Your stories</h2><ul class="list">${K.star.map((x, i) => { const f = starText(i + 1).filter(Boolean).length; return row(`#/star/${i + 1}`, x.en, f === 4 ? (S.said[`star-${i + 1}`] ? "Written and spoken" : "Written. Now say it aloud.") : f ? `${f} of 4 parts written` : x.q, { left: tile(i + 32, S.said[`star-${i + 1}`]), right: tick(S.said[`star-${i + 1}`]) }); }).join("")}</ul>
    <p class="prose">Your stories are saved only in this browser, and in your backup file.</p>`, "soft");
  const next = K.star[n];
  page(`${head(x.en, `They ask: "${esc(x.q)}"`, ["#/star", "My interview stories"])}
    <div class="fears"><details><summary>Read an example first</summary>${lines(x.eg.map((en, i) => ({ en, note: STAR[i][0] })))}</details></div>
    <h2>Write your story</h2><div class="form">${STAR.map((s, i) => `<label class="field">${s[0]}<small>${esc(s[1])}</small><textarea rows="${s[2]}" maxlength="800" data-star="${i}" placeholder="${esc(x.starts[i])}">${esc(starText(n)[i])}</textarea></label>`).join("")}</div>
    <h2>Is it strong?</h2><ul class="checks" id="checks" aria-live="polite"></ul>
    <h2>Say it aloud</h2><p class="prose">Look away from the text after the first sentence. You don't need the same words each time.</p>
    <div class="row small"><button class="btn quiet" id="hear" type="button">${ICON.sound}Hear my story</button></div><div id="take"></div><div id="out"></div>
    ${next ? `<p class="after"><a class="btn quiet" href="#/star/${n + 1}">Next: ${esc(next.en)}</a></p>` : ""}`, "soft");
  const draw = () => { $("#checks").innerHTML = starChecks(starText(n)).map(([ok, yes, no]) => `<li class="${ok ? "yes" : ""}">${ok ? ICON.check : "<i></i>"}<span>${esc(ok ? yes : no)}</span></li>`).join(""); $("#hear").disabled = !starText(n).some(Boolean); };
  $$("[data-star]").forEach(t => t.oninput = () => { S.soft.star[n] = $$("[data-star]").map(y => y.value); save(); draw(); });
  $("#hear").onclick = () => say(starText(n).filter(Boolean).join(" "));
  takeBox($("#take"), { start: "Tell my story", hint: "30 to 90 seconds is a good length.", onTake: (url, secs) => {
    const ok = secs >= 20; if (ok) { S.said[`star-${n}`] = (S.said[`star-${n}`] || 0) + 1; complete("courage"); }
    $("#out").innerHTML = `${url ? `<audio controls src="${url}"></audio>` : ""}<p>You spoke for ${secs} ${secs === 1 ? "second" : "seconds"}. ${!ok ? "That is short. Add what you did, step by step." : secs > 120 ? "That is long. Shorten the situation." : "Good. Was the result clear at the end?"}</p>`;
  } });
  draw();
}
