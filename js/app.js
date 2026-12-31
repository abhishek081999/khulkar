// Screens and navigation.
const main = $("#main");
const NAV = [["", "Today", "today"], ["learn", "Grammar", "learn"], ["phrases", "Sentences", "phrases"], ["speak", "Speak", "mic"], ["soft", "Soft skills", "people"], ["courage", "Confidence", "himmat"]];
const passed = id => S.lessons[id] >= 60;
const nextLesson = () => K.grammar.find(l => !passed(l.id));
const baseList = K.words.flatMap(c => c.list), allWords = [...baseList, ...K.common.filter(w => !baseWords.has(lower(w.en)))];
const allSaid = K.phrases.flatMap(c => c.list);
const dueWords = () => [...S.mine, ...allWords].filter(w => S.cards[w.en] && S.cards[w.en][1] <= dayNum());
const groupOf = id => K.groups.find(g => g[0] === id);
const inGroup = id => K.phrases.filter(c => c.group === id);
const count = (o, pre) => Object.keys(o).filter(k => k.startsWith(pre)).length;
const page = (html, tab) => { main.innerHTML = html; if (tab !== undefined) main.dataset.tab = tab; drawTiles(main); signal.paint(); };
// A row of small lights: how many of n are done.
const dots = (d, n) => `<div class="dots" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i${i < d ? ' class="lit"' : ""}></i>`).join("")}</div>`;
const head = (en, about, back) => `${back ? `<a class="backlink" href="${back[0]}">${ICON.back}${back[1]}</a>` : ""}<h1>${esc(en)}</h1>${about ? `<p class="lead">${about}</p>` : ""}`;
const row = (href, en, about, { left = "", right = "" } = {}) => `<li><a class="item" href="${href}">${left}<span class="item-t"><b>${esc(en)}</b>${about ? `<span>${esc(about)}</span>` : ""}</span>${right ? `<span class="item-r">${right}</span>` : ""}</a></li>`;
const tick = on => on ? `<span class="ok">${ICON.check}<span class="sr">Done</span></span>` : "";
const line = (x, slow) => `<li><div><span class="en">${esc(x.en)}</span>${x.note ? `<small>${esc(x.note)}</small>` : ""}${x.hi ? `<small class="hi" lang="hi">${esc(x.hi)}</small>` : ""}</div>${sayBtn(x.en)}${slow ? sayBtn(x.en, 1) : ""}</li>`;
const lines = (list, slow) => `<ul class="lines">${list.map(x => line(typeof x === "string" ? { en: x } : x, slow)).join("")}</ul>`;

/* ---------- Today ---------- */
function todayPlan() {
  const d = dayNum(), auto = !groupOf(S.focus), g = auto ? K.groups[d % K.groups.length] : groupOf(S.focus);
  const at = auto ? Math.floor(d / K.groups.length) : d, cats = inGroup(g[0]), talks = K.talks.filter(t => t.group === g[0]);
  return { g, cat: cats[at % cats.length], talk: talks.length ? talks[at % talks.length] : null, topic: d % K.topics.length };
}
function vToday() {
  const t = today(), l = nextLesson(), p = todayPlan(), n = streak();
  const talk = p.g[0] === "stage" ? [`#/speech/${K.speeches[dayNum() % K.speeches.length].id}`, "Read a speech aloud", K.speeches[dayNum() % K.speeches.length].en]
    : !groupOf(S.focus) ? [`#/life/${todayLife().n}`, "Have a conversation", todayLife().en]
    : p.talk && dayNum() % 2 ? [`#/talk/${p.talk.id}`, "Have a conversation", p.talk.en] : [`#/minute/${p.topic}`, "Talk for one minute", K.topics[p.topic].en];
  const tasks = [
    ["lesson", l ? `#/lesson/${l.id}` : "#/play/mixed", l ? "Learn one structure" : "Mixed grammar test", l ? l.en : "You have finished every lesson"],
    ["build", "#/play/build", "Build 8 sentences", "Put real sentences in order"],
    ["words", "#/cards", "Remember 10 words", "New ones and ones you forgot"],
    ["speak", `#/repeat/${p.cat.id}/8`, "Say 8 sentences aloud", p.cat.en],
    ["courage", ...talk]
  ];
  const next = tasks.find(x => !t[x[0]]), done = tasks.filter(x => t[x[0]]).length;
  page(`<section class="hero"><div class="hero-show">${shawlBox()}<p class="shawl-note">${shawlText()}</p></div>
    <div><h1>${done === 5 ? "Done for today." : done ? `${5 - done} more to go.` : n ? `${n} ${n === 1 ? "day" : "days"} in a row. Keep going.` : "Speak freely."}</h1>
    <p class="lead">${done === 5 ? "Come back tomorrow, or keep talking." : isNew() ? "All the main grammar structures, and real sentences for work, friends, love and the stage. Five short practices a day, about 25 minutes." : "Five short practices. Do as many as you can."}</p>
    ${next ? `<a class="btn" href="${next[1]}">${done ? "Next" : "Start"}</a>` : `<a class="btn" href="#/speak">Keep speaking</a>`}</div></section>
    <h2>Today's practice</h2>
    <ol class="path">${tasks.map(([k, href, en, about], i) => row(href, en, about, { left: tile(i + 1, t[k]), right: tick(t[k]) }).replace("<li>", `<li class="${t[k] ? "did" : next && next[0] === k ? "next" : ""}">`)).join("")}</ol>
    ${slipsDue().length ? `<h2>Fix your mistakes</h2><ul class="list">${row("#/slips", "My mistakes", `${slipsDue().length} ready to review today`, { left: tile(43, 0) })}</ul>` : ""}
    <h2>Before you speak</h2><ul class="list">${row("#/voice/routine", "Warm up your voice", `${routineMins()} minutes for a deeper, clearer sound`, { left: tile(8, t.voice), right: tick(t.voice) })}</ul>
    <h2>Soft skill of the day</h2><ul class="list">${softToday()}</ul>
    <label class="field focus-pick">What do you want to focus on?<select id="focus"><option value="auto">Something new every day (today: ${esc(p.g[1])})</option>${K.groups.map(g => `<option value="${g[0]}"${S.focus === g[0] ? " selected" : ""}>${esc(g[1])}</option>`).join("")}</select></label>`, "");
  drawShawl($("#shawl"), true);
  $("#focus").onchange = e => { S.focus = e.target.value; save(); vToday(); $("#focus").focus({ preventScroll: true }); };
}

const softToday = () => { const s = nextSkill(), c = nextScene(); return s ? row(`#/soft/${s.id}`, s.en, s.about, { left: tile(14, 0) }) : c ? row(`#/scene/${c.id}`, c.en, "A hard conversation", { left: tile(15, 0) }) : row("#/missions", "Real-life missions", "Use your skills with real people", { left: tile(18, 1) }); };

/* ---------- Grammar ---------- */
function vLearn() {
  const done = K.grammar.filter(l => passed(l.id)).length;
  page(`${head("Grammar", `${K.grammar.length} lessons cover all the main structures of English. ${done ? `You have finished ${done}.` : "Do one a day and you will finish in about nine weeks."}`)}
    <h2>Grammar for speaking</h2><ul class="list">${row("#/points", `${K.points.length} grammar points for speaking`, nextPoint() ? `Next: ${nextPoint().en}` : "You have finished them all", { left: tile(5, 1), right: `${count(S.said, "point-")}/${K.points.length}` })}</ul>
    <h2>Rules at a glance</h2><ul class="list">${row("#/cheat", "Cheat sheets", "Handwritten notes, with all the shortcuts on one page", { left: tile(1, 1) })}${row("#/tenses", "The 12 tenses", "Choose a person and a verb, and see every tense", { left: tile(3, 1) })}${row("#/rules", "Rules and formulas", `${K.sheets.length + 4} short pages, from question words to punctuation`, { left: tile(4, 1) })}${row("#/phrasal", "Phrasal verbs", "put off, look after, run out of", { left: tile(6, 1) })}</ul>
    <h2>Practise anytime</h2><ul class="list two">
    ${row("#/play/tenses", "Tense practice", "12 questions, one for each tense")}
    ${row("#/play/build", "Sentence builder", "Put the words in order")}
    ${row("#/play/mixed", "Mixed test", "15 questions from your lessons")}
    ${row("#/slips", "My mistakes", slipList().length ? `${slipList().length} saved, ${slipsDue().length} ready today` : "Your wrong answers are saved here")}
    ${row("#/mistakes", "Common mistakes", `${K.mistakes.length} mistakes Indian speakers make`)}
    ${row("#/verbs", "Verb forms", "go, went, gone")}</ul>
    ${K.levels.map(v => { const ls = K.grammar.filter(l => l.level === v.n), d = ls.filter(l => passed(l.id)).length; return `<h2 id="level-${v.n}">${v.en}</h2><p class="prose">${v.about} <span class="mute">${d} of ${ls.length} done</span></p>${dots(d, ls.length)}
      <ul class="list">${ls.map(l => row(`#/lesson/${l.id}`, l.en, l.about, { left: tile(K.grammar.indexOf(l), passed(l.id)), right: S.lessons[l.id] != null ? `${S.lessons[l.id]}%` : "" })).join("")}
      ${row(`#/play/level/${v.n}`, "Level test", "20 questions. Get 80% to pass.", { left: tile(v.n * 7 + 3, S.tests[v.n] >= 80), right: S.tests[v.n] != null ? `${S.tests[v.n]}%` : "" })}</ul>`; }).join("")}`, "learn");
}
function vLesson(id) {
  const i = K.grammar.findIndex(l => l.id === id), l = K.grammar[i]; if (!l) return vLearn();
  const n = K.grammar[i + 1];
  page(`${head(l.en, esc(l.about), ["#/learn", "Grammar"])}
    <p class="prose">${esc(l.intro)}</p>
    <h2>Patterns</h2><dl class="rules">${l.rules.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>${K.tenses.some(t => t.id === l.id) ? `<p class="after"><a class="btn quiet" href="#/tenses/${l.id}">See it in the tense chart</a></p>` : ""}
    <h2>Listen and say</h2>${lines(l.ex, 1)}
    <p class="after"><a class="btn quiet" href="#/repeat/lesson-${l.id}">Say these with the mic</a></p>
    <h2>Watch out</h2><ul class="fixes">${l.wrong.map(fix).join("")}</ul>
    <h2>Use it for your own life</h2><p class="prose">${esc(l.tasks[0])}</p><div id="own"></div>
    <div class="row sticky"><a class="btn" href="#/play/lesson/${l.id}">Start practice</a>${n ? `<a class="btn quiet" href="#/lesson/${n.id}">Next lesson</a>` : ""}</div>`, "learn");
  recordBox($("#own"));
}
const fix = ([w, r, why]) => `<li><p class="was"><span class="sr">Wrong: </span><s>${esc(w)}</s></p><p class="now"><span class="sr">Right: </span><span>${esc(r)}</span>${sayBtn(r)}</p><p class="why">${esc(why)}</p></li>`;

function vPlay(kind, id) {
  main.dataset.tab = "learn";
  if (["skill", "softpart", "tones", "softtest"].includes(kind)) { main.dataset.tab = "soft"; return playSoft(kind, id); }
  if (kind === "slips") { main.dataset.tab = ""; return playSlips(); }
  if (kind === "manner") { main.dataset.tab = "soft"; return playManner(id); }
  const plain = task => pct => { complete(task); return { text: pct < 60 ? "One more round will make it stick." : "" }; };
  if (kind === "lesson") {
    const i = K.grammar.findIndex(l => l.id === id), l = K.grammar[i]; if (!l) return vLearn();
    return play({ title: l.en, back: `#/lesson/${id}`, questions: [...shuffle(Q.lesson(l)), ...shuffle(Q.build(l.ex, l.level)).slice(0, 3), ...shuffle(Q.fixes(l)).slice(0, 2)],
      onDone: pct => {
        const was = passed(id); S.lessons[id] = Math.max(S.lessons[id] || 0, pct); save();
        if (pct < 60) return { text: "You need 60% to finish this lesson. Read it once more and try again.", next: `#/lesson/${id}`, nextText: "Read the lesson again" };
        complete("lesson", !was); const n = K.grammar[i + 1], end = !n || n.level !== l.level;
        return { text: was ? "" : "Lesson finished.", next: end ? `#/play/level/${l.level}` : `#/lesson/${n.id}`, nextText: end ? `Take the Level ${l.level} test` : `Next: ${n.en}`, also: [`#/repeat/lesson-${id}`, "Say the examples aloud"] };
      } });
  }
  if (kind === "level" && K.levels.some(v => v.n === +id)) return play({ title: `Level ${id} test`, back: "#/learn", questions: Q.level(+id), onDone: pct => {
    const was = S.tests[id] >= 80; S.tests[id] = Math.max(S.tests[id] || 0, pct); save(); complete("lesson", pct >= 80 && !was);
    return pct >= 80 ? { text: `You passed Level ${id}.`, next: "#/learn", nextText: "Back to Grammar" } : { text: "You need 80% to pass. Look again at the lessons you missed.", next: "#/learn", nextText: "Back to Grammar" };
  } });
  if (kind === "build") {
    const l = nextLesson(), at = l ? K.grammar.indexOf(l) : K.grammar.length, set = K.phrases.find(c => c.id === id);
    const real = shuffle(Q.build((set ? set.list : inGroup(todayPlan().g[0]).flatMap(c => c.list)))).slice(0, set ? 10 : 4);
    const gram = set ? [] : shuffle(K.grammar.slice(Math.max(0, at - 6), Math.max(4, at + 1)).flatMap(l => Q.build(l.ex, l.level))).slice(0, 4);
    if (set) main.dataset.tab = "phrases";
    return play({ title: "Sentence builder", back: set ? `#/phrases/${id}` : "#/learn", questions: shuffle([...real, ...gram]), onDone: plain("build") });
  }
  const simple = { tenses: [Q.tenses, "#/tenses", "Tense practice"], verbs: [Q.verbs, "#/verbs", "Verb forms"], mistakes: [Q.mistakes, "#/mistakes", "Common mistakes"], idioms: [Q.idioms, "#/idioms", "Idioms"], upgrades: [Q.upgrades, "#/upgrades", "Stronger words"] }[kind];
  if (simple) return play({ title: simple[2], back: simple[1], questions: kind === "tenses" ? Q.tenses() : shuffle(simple[0]()).slice(0, 10), onDone: plain(kind === "idioms" || kind === "upgrades" ? "words" : "build") });
  if (kind === "life" && K.life[+id - 1]) return play({ title: K.life[+id - 1].en, back: `#/life/${+id}`, questions: Q.life(K.life[+id - 1]), onDone: plain("build") });
  const point = kind === "point" && K.points[+id - 1];
  if (point) return play({ title: point.en, back: `#/points/${point.n}`, questions: Q.point(point), onDone: pct => {
    if (pct < 60) return { text: "Read the page once more and try again.", next: `#/points/${point.n}`, nextText: "Read it again" };
    S.said[point.id] = (S.said[point.id] || 0) + 1; save(); complete("build"); const n = nextPoint();
    return { text: "Now say the examples aloud. That is how grammar becomes speech.", next: n ? `#/points/${n.n}` : "#/points", nextText: n ? `Next: ${n.en}` : "See all the points", also: [`#/repeat/${point.id}`, "Say the examples aloud"] };
  } });
  if (kind === "points" && K.pointParts[+id - 1]) return play({ title: K.pointParts[+id - 1], back: "#/points", questions: Q.pointPart(+id - 1), onDone: plain("build") });
  if (kind === "phrasal") return play({ title: "Phrasal verbs", back: "#/phrasal", questions: Q.phrasal(), onDone: plain("words") });
  const note = kind === "cheat" && NOTES.find(n => n.id === id && !n.deck);
  if (note) return play({ title: note.en, back: `#/cheat/${id}`, questions: Q.cheat(id), onDone: plain("build") });
  if (kind === "parts") return play({ title: "Parts of speech", back: "#/parts", questions: Q.parts(), onDone: plain("build") });
  if (kind === "deck" && deckOf(id)) return play({ title: deckOf(id).en, back: `#/deck/${id}`, questions: Q.deck(deckOf(id)), onDone: plain("words") });
  const sheet = kind === "sheet" && K.sheets.find(x => x.id === id && x.rows.some(r => r[3]));
  if (sheet) return play({ title: sheet.en, back: `#/rules/${id}`, questions: shuffle(Q.sheet(sheet)), onDone: plain("build") });
  if (kind === "sounds") { const s = K.sounds.find(x => x.id === id); if (s) return play({ title: s.en, back: "#/sounds/pairs", questions: Q.pairs(s), onDone: plain("speak") }); }
  const part = kind === "sound" && soundPart(id);
  if (part && part.quiz) return play({ title: part.en, back: `#/sounds/${id}`, questions: part.quiz(), onDone: pct => { if (pct >= 60) { S.said[`sounds-${id}`] = 1; save(); } const n = PARTS44[PARTS44.indexOf(part) + 1]; return { ...plain("speak")(pct), ...(pct >= 60 && n ? { next: `#/sounds/${n.id}`, nextText: `Next: ${n.en}` } : {}) }; } });
  if (kind === "common" && +id >= 1 && +id <= STEPS && Number.isInteger(+id)) return play({ title: stepName(+id), back: `#/common/${id}`, questions: Q.words(stepList(+id)), onDone: pct => ({ ...plain("words")(pct), also: [`#/cards/common-${id}`, "Learn 10 words"] }) });
  if (kind === "story" && K.stories[+id - 1]) return play({ title: K.stories[+id - 1].en, back: `#/story/${+id}`, questions: Q.story(K.stories[+id - 1]), onDone: () => ({ text: "Now tell the story in your own words.", next: `#/story/${+id}/tell`, nextText: "Retell it", also: [`#/story/${+id}`, "Listen again"] }) });
  if (kind === "pairs") return play({ title: "Words that go together", back: "#/pairs", questions: Q.wordPairs(allPairs), onDone: plain("words") });
  if (kind === "close") return play({ title: "Words with close meanings", back: "#/close", questions: Q.close(), onDone: plain("words") });
  if (kind === "vocab" && setOf(id)) return play({ title: setOf(id).en, back: `#/vocab/${id}`, questions: Q.set(setOf(id)), onDone: plain("words") });
  play({ title: "Mixed test", back: "#/learn", questions: Q.mixed(), onDone: plain(nextLesson() ? "build" : "lesson") });
}

/* ---------- Words ---------- */
function vWords(id) {
  const c = K.words.find(x => x.id === id);
  if (!c) return page(`${head("Words by topic", "The app remembers what you forget and shows it again on the right day.", ["#/phrases", "Sentences"])}
    <p class="after"><a class="btn" href="#/cards">Practise 10 words</a></p>
    <ul class="list two">${K.words.map(c => row(`#/words/${c.id}`, c.en, `${c.list.filter(w => S.cards[w.en]).length} of ${c.list.length} seen`)).join("")}</ul>`, "phrases");
  page(`${head(c.en, "", ["#/words", "Words"])}<p class="after"><a class="btn" href="#/cards/${c.id}">Practise these words</a></p>
    <ul class="lines">${c.list.map(w => `<li><div><span class="en">${esc(w.en)}</span><small>${esc(w.mean)}</small><small class="eg">${esc(w.ex)}</small>${w.hi ? `<small class="hi" lang="hi">${esc(w.hi)}</small>` : ""}</div>${sayBtn(w.en + ". " + w.ex)}</li>`).join("")}</ul>`, "phrases");
}
const GAPS = [0, 1, 3, 7, 16, 35]; // days until a word comes back
function vCards(id) {
  const set = cardSet(id);
  let queue = set ? (set.few ? [...shuffle(set.list.filter(w => S.cards[w.en] && S.cards[w.en][1] <= dayNum())), ...set.list.filter(w => !S.cards[w.en])].slice(0, 10) : shuffle(set.list)) : (() => { const due = shuffle(dueWords()).slice(0, 7), fresh = allWords.filter(w => !S.cards[w.en]); return [...due, ...fresh.slice(0, 10 - due.length)]; })();
  if (!queue.length) queue = shuffle(set ? set.list : allWords).slice(0, 10);
  const total = queue.length, again = new Set(); let done = 0;
  const show = () => {
    if (!queue.length) {
      complete("words");
      page(`<div class="finish">${shawlBox()}<h1>${total} words done.</h1>
        <p class="lead">${again.size ? `You will see these again tomorrow: ${[...again].map(esc).join(", ")}.` : "You knew them all. They will come back in a few days."}</p>
        <div class="row">${set && set.few ? `<button class="btn" id="more" type="button">10 more words</button>` : ""}<a class="btn${set && set.few ? " quiet" : ""}" href="#/">Go to Today</a><a class="btn quiet" href="${set ? set.back : "#/words"}">${set ? "See the list" : "All words"}</a></div></div>`, "phrases");
      if ($("#more")) $("#more").onclick = () => vCards(id);
      return drawShawl($("#shawl"), true);
    }
    const w = queue[0], box = (S.cards[w.en] || [0])[0], flip = box >= 2 && !again.has(w.en);
    page(`<div class="play">${topBar(set ? set.back : "#/words", done, total)}
      <h1 class="sr">Words</h1><p class="q-help">${flip ? "Which word means this?" : "What does it mean? Say it in your own words."}</p>
      <div class="card"><p class="${flip ? "q" : "card-w"}">${esc(flip ? w.mean : w.en)}</p>${flip ? "" : sayBtn(w.en)}</div>
      <div id="ans"><button class="btn" id="reveal" type="button">Show answer</button></div></div>`, "phrases");
    if (!flip) say(w.en);
    $("#reveal").onclick = () => {
      $("#ans").innerHTML = `<p class="card-a">${esc(flip ? w.en : w.mean)}</p>${w.hi ? `<p class="hi" lang="hi">${esc(w.hi)}</p>` : ""}${w.ex ? `<p class="card-ex">${esc(w.ex)}${sayBtn(w.ex)}</p>` : ""}
        <div class="row"><button class="btn" id="yes" type="button">I knew it</button><button class="btn quiet" id="no" type="button">I forgot</button></div>`;
      if (flip) say(w.en);
      $("#yes").onclick = () => { const b = again.has(w.en) ? 1 : Math.min(box + 1, 5); S.cards[w.en] = [b, dayNum() + GAPS[b]]; save(); queue.shift(); done++; show(); };
      $("#no").onclick = () => { S.cards[w.en] = [0, dayNum() + 1]; again.add(w.en); save(); queue.push(queue.shift()); show(); };
      $("#yes").focus({ preventScroll: true });
    };
    $("#reveal").focus({ preventScroll: true });
  };
  show();
}
function vVerbs() {
  page(`${head("Verb forms", "The first form is for every day, the second for the past, and the third goes with have, has and had. Tap a row to hear it.", ["#/learn", "Grammar"])}
    <p class="after"><a class="btn" href="#/play/verbs">Test yourself</a></p>
    <label class="field">Find a verb<input id="find" type="search" autocomplete="off" placeholder="go"></label><ul class="verbs" id="vl"></ul>`, "learn");
  const draw = () => {
    const s = $("#find").value.trim().toLowerCase(), list = K.verbs.filter(v => !s || v.f.join(" ").includes(s) || v.hi.includes(s));
    $("#vl").innerHTML = list.map(v => `<li><button type="button" data-say="${esc(v.f[0] === "read" ? "read, red, red" : v.f.slice(0, 3).join(", "))}"><span>${v.f[0]}</span><span>${v.f[1]}</span><span>${v.f[2]}</span><small class="hi" lang="hi">${esc(v.hi)}</small></button></li>`).join("") || `<li class="empty">That verb isn't in the list. Try its first form, for example "go".</li>`;
  };
  $("#find").oninput = draw; draw();
}
const vMistakes = () => page(`${head("Common mistakes", "Most of these come from translating word by word. Learn the right one as a whole sentence.", ["#/learn", "Grammar"])}
  <p class="after"><a class="btn" href="#/play/mistakes">Test yourself</a></p><ul class="fixes">${K.mistakes.map(fix).join("")}</ul>`, "learn");
const vIdioms = () => page(`${head("Idioms", "Use one or two in a conversation, not five. Understanding them matters more than using them.", ["#/phrases", "Sentences"])}
  <p class="after"><a class="btn" href="#/play/idioms">Test yourself</a></p><ul class="lines">${K.idioms.map(x => `<li><div><span class="en">${esc(x[0])}</span><small>${esc(x[1])}</small><small class="eg">${esc(x[2])}</small></div>${sayBtn(x[2])}</li>`).join("")}</ul>`, "phrases");
const vUpgrades = () => page(`${head("Stronger words", "Replace a plain word with an exact one and you sound more fluent at once.", ["#/phrases", "Sentences"])}
  <p class="after"><a class="btn" href="#/play/upgrades">Test yourself</a></p><ul class="lines">${K.upgrades.map(x => `<li><div><small>${esc(x[0])}</small><span class="en">${esc(x[1])}</span><small class="eg">${esc(x[2])}</small></div>${sayBtn(x[2])}</li>`).join("")}</ul>`, "phrases");

/* ---------- Speaking box: hear it, say it, see which words came through ---------- */
function tryBox(el, { en, hi, note, hideEn, onGood }) {
  el.classList.add("try");
  el.innerHTML = `<p class="try-en">${esc(en)}</p>${note ? `<p class="tip">${esc(note)}</p>` : ""}${hi ? `<p class="hi" lang="hi">${esc(hi)}</p>` : ""}
    ${el.id === "box" ? `<canvas class="signal" aria-hidden="true"></canvas>` : ""}<div class="row">${sayBtn(en)}${sayBtn(en, 1)}<button type="button" class="btn mic">${ICON.mic}<span>${SR ? "Speak" : "Record"}</span></button></div><div class="heard" aria-live="polite"></div>`;
  signal.paint();
  const text = $(".try-en", el), mic = $(".mic", el), heard = $(".heard", el); let stop = null;
  if (hideEn) { text.innerHTML = `<button type="button" class="reveal">Show the sentence</button>`; $(".reveal", text).onclick = () => { text.textContent = en; }; }
  const idle = () => { stop = null; mic.classList.remove("on"); mic.innerHTML = `${ICON.mic}<span>${SR ? "Speak again" : "Record again"}</span>`; };
  const live = t => { mic.classList.add("on"); mic.innerHTML = `${ICON.stop}<span>${t}</span>`; };
  mic.onclick = async () => {
    if (stop) return stop();
    if (!SR) return record(heard, { live, idle, set: f => stop = f });
    live("Listening"); heard.textContent = "Go ahead, I'm listening.";
    stop = listen({ expected: en,
      onText: t => heard.textContent = t,
      onDone: r => {
        idle(); if (!el.isConnected) return;
        let k = 0; text.innerHTML = en.split(/\s+/).map(w => /[a-z0-9]/i.test(w) ? `<span class="${r.ok[k++] ? "hit" : "miss"}">${esc(w)}</span>` : esc(w)).join(" ");
        const good = r.score >= .75;
        heard.innerHTML = `<b>${r.score === 1 ? "Perfectly clear." : good ? "Very good." : hideEn && r.score < .4 ? "Different words are fine if the meaning is the same." : r.score >= .4 ? "Close. Say the underlined words again." : "Listen slowly once, then try again."}</b><span>I heard: ${esc(r.text)}</span>`;
        if (good && onGood) onGood();
      },
      onError: m => { idle(); heard.textContent = m; } });
  };
}
// Records the learner and plays it back. Used for free speaking and where speech recognition is missing.
async function record(out, { live, idle, set }) {
  if (!CAN_RECORD) { out.textContent = "This browser can't use the mic. Say it aloud anyway, or open the app in Chrome."; return; }
  let end; try { end = await startRecording(); } catch (e) { out.textContent = SR_ERRORS["not-allowed"]; return; }
  if (!out.isConnected) return end();
  live("Stop"); out.textContent = "Recording. Press Stop when you finish.";
  const fin = async () => { set(null); const url = await end(); idle(); if (url && out.isConnected) out.innerHTML = `<audio controls src="${url}"></audio><span>Listen once. Pick one thing to do better, then record again.</span>`; };
  set(fin); onLeave.push(() => end());
}
function recordBox(el) {
  el.innerHTML = `<div class="try"><button type="button" class="btn quiet mic">${ICON.mic}<span>Record yourself</span></button><div class="heard" aria-live="polite"></div></div>`;
  const mic = $(".mic", el); let stop = null;
  mic.onclick = () => stop ? stop() : record($(".heard", el), { live: t => { mic.classList.add("on"); mic.innerHTML = `${ICON.stop}<span>${t}</span>`; }, idle: () => { mic.classList.remove("on"); mic.innerHTML = `${ICON.mic}<span>Record again</span>`; }, set: f => stop = f });
}
// Reads a list aloud, one line after another, and marks the current line.
function playAll(btn, items) {
  let i = -1, on = false; const label = btn.innerHTML;
  const mark = () => items.forEach((li, k) => li.classList.toggle("now-playing", on && k === i));
  const stop = () => { on = false; mark(); btn.innerHTML = label; if (TTS) speechSynthesis.cancel(); };
  const step = () => { if (!on || !btn.isConnected) return; if (++i >= items.length) return stop(); mark(); items[i].scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" }); const my = i; say(items[i].querySelector("[data-say]").dataset.say, { done: () => { if (on && my === i) setTimeout(step, 700); } }); };
  btn.onclick = () => { if (on) return stop(); on = true; i = -1; btn.innerHTML = `${ICON.stop}Stop`; step(); };
  items.forEach(li => li.addEventListener("click", e => { if (on && e.target.closest("[data-say]")) { on = false; mark(); btn.innerHTML = label; } }, true));
  onLeave.push(() => { on = false; });
}

/* ---------- Sentences ---------- */
function vPhrases(id) {
  const c = K.phrases.find(x => x.id === id);
  if (!c) {
    page(`${head("Sentences", `${allSaid.length} real sentences for ${K.phrases.length} situations. Learn them whole, then change one word to make them yours.`)}
      <label class="field">Find a sentence or word<input id="find" type="search" autocomplete="off" placeholder="meeting, sorry, price"></label><div id="res"></div>
      <div id="cats"><ul class="list after">${row("#/life", "100 daily conversations", `${lifeSaid.length} sentences for home, shops, travel, health, study and work`, { left: tile(7, 1), right: `${count(S.said, "talk-life-")}/100` })}</ul><ul class="list groups">${K.groups.map((g, i) => row(`#/group/${g[0]}`, g[1], g[2], { left: tile(i + 2, inGroup(g[0]).every(c => S.said[c.id])), right: `${inGroup(g[0]).filter(c => S.said[c.id]).length}/${inGroup(g[0]).length}` })).join("")}</ul>
      <h2>Vocabulary</h2><ul class="list">${row("#/common", "3,000 most common words", "In steps of 50, with meaning, example and sound", { left: tile(10, 1), right: `${K.common.filter(w => S.cards[w.en]).length}/${K.common.length}` })}</ul>
      <ul class="list two">${row("#/vocab/ready", "Ready-made phrases", "As far as I know, It depends, By the way")}${row("#/pairs", "Words that go together", "heavy rain, make a decision")}${row("#/phrasal", "Phrasal verbs", "put off, look after, run out of")}${row("#/idioms", "Idioms", "break the ice, call it a day")}${row("#/close", "Words with close meanings", "big, huge, enormous")}${row("#/upgrades", "Stronger words", "very tired becomes exhausted")}${row("#/vocab", "Words for your study or job", "Hotel, farming, computers, office and more")}${row("#/mine", "My own words", S.mine.length ? `${S.mine.length} added` : "Add the words you need")}${row("#/vocab/slang", "Slang and casual words", "To understand films and friends")}${row("#/words", "Words by topic", `${baseList.length} useful words`)}${row("#/deck/prep", "Words and their prepositions", "good at, depend on, interested in")}${row("#/verbs", "Verb forms", "go, went, gone")}</ul></div>`, "phrases");
    $("#find").oninput = e => {
      const s = e.target.value.trim().toLowerCase(); $("#cats").hidden = !!s;
      if (!s) return $("#res").innerHTML = "";
      const all = [...allSaid, ...lifeSaid, ...pointSaid, ...softSaid, ...mannerSaid, ...baseList.map(w => ({ en: w.en, note: w.mean, hi: w.hi })), ...vocabFind(), ...K.idioms.map(x => ({ en: x[0], note: x[1] })), ...K.decks.flatMap(d => d.list).map(x => ({ en: bare(x.ex), note: `${x.term}: ${x.mean}` })), ...K.grammar.flatMap(l => l.ex).map(en => ({ en }))];
      const hits = all.filter(x => [x.en, x.note, x.hi].join(" ").toLowerCase().includes(s)).slice(0, 40);
      $("#res").innerHTML = hits.length ? lines(hits) : `<p class="empty">Nothing found. Try a shorter word, such as "bus" or "late".</p>`;
    };
    return;
  }
  const g = groupOf(c.group);
  page(`${head(c.en, "", [`#/group/${c.group}`, g[1]])}
    <div class="row"><a class="btn" href="#/repeat/${c.id}">Say them aloud</a><button class="btn quiet" id="all" type="button">${ICON.play}Play all</button><a class="btn quiet" href="#/play/build/${c.id}">Build them</a></div>${lines(c.list, 1)}`, "phrases");
  playAll($("#all"), $$(".lines li"));
}
function vGroup(id) {
  const g = groupOf(id); if (!g) return vPhrases();
  const talks = K.talks.filter(t => t.group === id);
  page(`${head(g[1], esc(g[2]), ["#/phrases", "Sentences"])}
    ${id === "stage" ? `<p class="after"><a class="btn" href="#/stage">Open the public speaking course</a></p>` : ""}
    <h2>Situations</h2><ul class="list two">${inGroup(id).map(c => row(`#/phrases/${c.id}`, c.en, `${c.list.length} sentences`, { right: tick(S.said[c.id]) })).join("")}</ul>
    ${talks.length ? `<h2>Conversations</h2><ul class="list two">${talks.map(t => row(`#/talk/${t.id}`, t.en, `with ${t.a === "Your date" || t.a === "Your partner" ? t.a.toLowerCase() : t.a}`, { right: tick(S.said["talk-" + t.id]) })).join("")}</ul>` : ""}`, "phrases");
}

/* ---------- Speak ---------- */
function vSpeak() {
  const p = todayPlan();
  page(`${head("Speak", "Nobody is listening except you and your phone. Speak as many times as you like.")}
    <ul class="list">${row(`#/minute/${p.topic}`, "Talk about today's topic", K.topics[p.topic].en, { left: tile(5, today().courage) })}
    ${row("#/stories", "Listen and retell", `Next story: ${(nextStory() || K.stories[0]).en}`, { left: tile(12, count(S.said, "story-") === K.stories.length), right: `${count(S.said, "story-")}/${K.stories.length}` })}
    ${row("#/interview", "Mock job interview", "Answer one question after another, then hear yourself", { left: tile(13, count(S.said, "interview-") > 0) })}
    ${row("#/stage", "Public speaking", "Speeches to read, shapes to follow, tips for the stage", { left: tile(9, count(S.said, "speech-") === K.speeches.length) })}
    ${row("#/voice", "Voice training", "Deeper, clearer and stronger, with a live meter", { left: tile(11, count(S.vx, "") === K.voice.length) })}
    ${row("#/sounds", "Pronunciation", "44 sounds, strong words, joining words, weak sounds", { left: tile(4, 0) })}</ul>
    <h2>Conversations</h2><p class="prose">The app plays one person and you play the other.</p>
    <ul class="list">${row("#/life", "100 daily conversations", `Next: ${nextLife().en}`, { left: tile(7, 1), right: `${count(S.said, "talk-life-")}/100` })}</ul>
    ${K.groups.map(g => [g, K.talks.filter(t => t.group === g[0])]).filter(x => x[1].length).map(([g, ts]) => `<h3>${esc(g[1])}</h3><ul class="list two">${ts.map(t => row(`#/talk/${t.id}`, t.en, "", { right: tick(S.said["talk-" + t.id]) })).join("")}</ul>`).join("")}
    <h2>Topics to talk about</h2>${[[1, "Start here"], [2, "Tell a story"], [3, "Give your opinion"]].map(([n, h]) => `<h3>${h}</h3><ul class="list two">${K.topics.map((t, i) => t.level === n ? row(`#/minute/${i}`, t.en, "") : "").join("")}</ul>`).join("")}`, "speak");
}
function vStage() {
  page(`${head("Public speaking", "Read good speeches aloud first. Then use a simple shape to build your own.", ["#/speak", "Speak"])}
    <h2>Speeches to practise</h2><ul class="list">${K.speeches.map(s => row(`#/speech/${s.id}`, s.en, s.when, { right: tick(S.said["speech-" + s.id]) })).join("")}</ul>
    <h2>Shapes for any talk</h2><dl class="rules">${K.frames.map(f => `<div><dt><b>${esc(f[0])}</b><br>${esc(f[1])}</dt><dd>${f[2].map(esc).join("<br>")}</dd></div>`).join("")}</dl>
    <h2>Lines to use on stage</h2><ul class="list two">${inGroup("stage").map(c => row(`#/phrases/${c.id}`, c.en, `${c.list.length} sentences`, { right: tick(S.said[c.id]) })).join("")}</ul>
    <h2>On the stage</h2><div class="fears">${K.stageTips.map(t => `<details><summary>${esc(t[0])}</summary><p>${esc(t[1])}</p></details>`).join("")}</div>
    <h2>Now speak</h2><p class="prose">Choose a topic, choose a shape, and talk for two minutes without stopping.</p><p class="after"><a class="btn" href="#/minute/${dayNum() % K.topics.length}/120">Start a two-minute talk</a></p>`, "speak");
}
function vSpeech(id) {
  const s = K.speeches.find(x => x.id === id); if (!s) return vStage();
  page(`${head(s.en, esc(s.when), ["#/stage", "Public speaking"])}
    <div class="row"><a class="btn" href="#/repeat/speech-${id}">Practise line by line</a><button class="btn quiet" id="all" type="button">${ICON.play}Play the speech</button></div>
    ${lines(s.list)}
    <h2>Now read the whole speech aloud</h2><p class="prose">Stand up. Pause at the end of every line. Change the names and facts so that it becomes yours.</p><div id="own"></div>`, "speak");
  playAll($("#all"), $$(".lines li")); recordBox($("#own"));
}
function practiceSet(id) {
  const vs = vocabSet(id) || softSet(id); if (vs) return vs;
  const job = /^answers-/.test(id) && jobOf(id.slice(8)); if (job) return { en: `${job.en}: answers`, back: `#/interview/${job.id}/answers`, tab: "speak", fixed: true, list: [...K.ask.open, ...job.list].flatMap(x => sentences(x.answer).map(en => ({ en, note: x.q }))) };
  const pt = K.points.find(p => p.id === id);
  if (pt) return { en: pt.en, back: `#/points/${pt.n}`, tab: "learn", fixed: true, list: [...pt.forms, ...pt.ex] };
  const life = lifeOf(id);
  if (life) return { en: life.en, back: `#/life/${life.n}`, tab: "speak", fixed: true, list: [...life.lines.filter(l => l.who === "B").map(l => ({ en: l.en })), ...life.more, ...swapSaid(life.swap).map(en => ({ en }))] };
  if (id === "tenses") return { en: "The 12 tenses", back: "#/tenses", tab: "learn", fixed: true, list: K.tenses.map(t => ({ en: spoken(tenseText(t, tenseNow.who, tenseNow.kind, tenseNow.verb)), note: t.en })) };
  const ch = NOTES.find(n => !n.deck && !n.silent && "cheat-" + n.id === id);
  if (ch) return { en: ch.en, back: `#/cheat/${ch.id}`, tab: "learn", fixed: true, list: cheatSay(ch.id) };
  const dk = K.decks.find(x => "deck-" + x.id === id);
  if (dk) return { en: dk.en, back: `#/deck/${dk.id}`, tab: "learn", list: dk.list.map(x => ({ en: bare(x.ex), note: `${x.term}: ${x.mean}` })) };
  const sheet = K.sheets.find(x => "rules-" + x.id === id);
  if (sheet) return { en: sheet.en, back: `#/rules/${sheet.id}`, tab: "learn", fixed: true, list: sheet.rows.map(r => ({ en: r[2], note: r[0] })) };
  const [kind, x] = id.split(/-(.*)/);
  const l = kind === "lesson" && K.grammar.find(g => g.id === x); if (l) return { en: l.en, list: l.ex.map(en => ({ en })), back: `#/lesson/${x}`, tab: "learn" };
  const s = kind === "speech" && K.speeches.find(g => g.id === x); if (s) return { en: s.en, list: s.list, back: `#/speech/${x}`, tab: "speak", fixed: true };
  const c = K.phrases.find(c => c.id === id) || K.phrases[0]; return { en: c.en, list: c.list, back: `#/phrases/${c.id}`, tab: "phrases" };
}
function vRepeat(id, n) {
  const set = practiceSet(id); let list = n ? shuffle(set.list).slice(0, +n) : set.list, i = 0, blind = false;
  const show = () => {
    leavePage(); scrollTo(0, 0);
    if (i >= list.length) {
      S.said[id] = (S.said[id] || 0) + 1; complete(id.startsWith("speech-") ? "courage" : "speak");
      page(`<div class="finish">${shawlBox()}<h1>${list.length} sentences spoken.</h1><p class="lead">${blind ? "You said them without reading. That is real speaking." : "Now try again without reading. Listen, then say it from memory."}</p>
        <div class="row">${blind ? `<a class="btn" href="#/">Go to Today</a>` : `<button class="btn" id="hard" type="button">Try without reading</button><a class="btn quiet" href="#/">Go to Today</a>`}<a class="btn quiet" href="${set.back}">See the list</a></div></div>`, set.tab);
      drawShawl($("#shawl"), true);
      if ($("#hard")) $("#hard").onclick = () => { blind = true; i = 0; if (!set.fixed) list = shuffle(list); show(); };
      return;
    }
    const p = list[i];
    page(`<div class="play">${topBar(set.back, i, list.length)}<h1 class="sr">${esc(set.en)}</h1><p class="q-help">${blind ? "Listen, then say it without reading" : "Listen, then say it aloud"}</p>
      <div id="box" class="large"></div><button class="btn quiet" id="next" type="button">Next</button></div>`, set.tab);
    tryBox($("#box"), { ...p, hideEn: blind, onGood: () => $("#next") && $("#next").classList.remove("quiet") });
    say(p.en);
    $("#next").onclick = () => { i++; show(); };
  };
  show();
}
function vTalk(id) {
  const life = lifeOf(id), t = life || K.talks.find(x => x.id === id); if (!t) return vSpeak();
  const back = life ? `#/life/${life.n}` : "#/speak", after = life && K.life[life.n];
  let me = "B";
  const start = () => {
    leavePage();
    page(`${head(t.en, "", [back, life ? "Read the conversation" : "Speak"])}
      <div class="row small"><button class="btn quiet" id="swap" type="button">Switch roles</button><button class="btn quiet" id="cover" type="button" aria-pressed="${S.hide}">${S.hide ? "Show my lines" : "Hide my lines"}</button></div>
      <ol class="chat" id="chat"></ol><div id="now"></div>`, "speak");
    $("#swap").onclick = () => { me = me === "B" ? "A" : "B"; start(); };
    $("#cover").onclick = () => { S.hide = !S.hide; save(); start(); };
    let i = 0;
    const bubble = l => { const li = document.createElement("li"); li.className = l.who === me ? "mine" : "theirs"; li.innerHTML = `<b class="sr">${l.who === me ? "You" : me === "B" ? esc(t.a) : "The other person"}:</b><span>${esc(l.en)}</span>${l.hi ? `<small class="hi" lang="hi">${esc(l.hi)}</small>` : ""}${sayBtn(l.en)}`; $("#chat").append(li); li.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }); };
    const step = () => {
      const now = $("#now"); if (!now) return;
      if (i >= t.lines.length) {
        S.said["talk-" + id] = 1; complete("courage");
        now.innerHTML = `<div class="done"><h2>You had a full conversation in English.</h2><p>${S.hide ? "Now switch roles and take the other side." : "Next, hide your lines and answer in your own words."}</p><div class="row"><button class="btn" id="re" type="button">Do it again</button>${after ? `<a class="btn quiet" href="#/life/${after.n}">Next: ${esc(after.en)}</a>` : ""}<a class="btn quiet" href="${life ? "#/life" : "#/speak"}">More conversations</a></div></div>`;
        $("#re").onclick = start; now.scrollIntoView({ block: "nearest" }); return;
      }
      const l = t.lines[i++], at = i;
      if (l.who !== me) { now.innerHTML = `<canvas class="signal" aria-hidden="true"></canvas>`; bubble(l); const list = $("#chat"); say(l.en, { done: () => list.isConnected && at === i && step() }); return; }
      now.innerHTML = `<div class="turn"><p class="q-help">Your turn</p><div id="box"></div><button class="btn quiet" id="next" type="button">Next</button></div>`;
      tryBox($("#box"), { en: l.en, hi: l.hi, hideEn: S.hide, onGood: () => $("#next") && $("#next").classList.remove("quiet") });
      $("#next").onclick = () => { stopListening(); bubble(l); step(); };
      now.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
    };
    // Browsers only allow sound after a tap, so the learner starts the talk.
    $("#now").innerHTML = `<div class="turn"><p>${life ? `${me === "B" ? "You are talking to" : "You play"}: ${esc(t.a)}. ` : ""}${t.lines[0].who === me ? "This time you start." : `${life || me === "A" ? "The other person" : esc(t.a)} speaks first, then it's your turn.`} ${S.hide ? "Answer in your own words." : "Your line will appear on the screen."}</p><button class="btn" id="go" type="button">Start talking</button></div>`;
    $("#go").onclick = step;
  };
  start();
}
function vMinute(n, secs) {
  const len = K.topics.length, i = ((parseInt(n) || 0) % len + len) % len, t = K.topics[i]; let total = [60, 120, 180].includes(+secs) ? +secs : 60;
  page(`${head(t.en, "Keep talking until the clock stops. If you get stuck, pick up one of these openings.", ["#/speak", "Speak"])}
    ${lines(t.starts)}
    <div class="minute"><div class="row small" role="group" aria-label="Length">${[[60, "1 minute"], [120, "2 minutes"], [180, "3 minutes"]].map(x => `<button type="button" class="btn quiet" data-len="${x[0]}" aria-pressed="${x[0] === total}">${x[1]}</button>`).join("")}</div>
      <p class="clock" id="clock" role="timer"></p><progress id="bar" value="0" aria-label="Time"></progress><canvas class="signal" aria-hidden="true"></canvas>
      <p id="msg">Forget grammar for now. The only rule is: don't stop.</p><div class="row"><button class="btn" id="go" type="button">Start</button><a class="btn quiet" href="#/minute/${(i + 1) % len}/${total}">Another topic</a></div><div id="out"></div></div>`, "speak");
  let timer = null, end = null, busy = false, last = "";
  const clock = s => { $("#clock").innerHTML = `${Math.floor(s / 60)}<i>:</i>${String(s % 60).padStart(2, "0")}`; $("#bar").max = total; $("#bar").value = total - s; };
  const cheer = s => s === Math.round(total * .75) ? "Good. Add one more detail." : s === Math.round(total * .5) ? "Halfway. Give an example." : s === Math.round(total * .25) ? "Almost there. Bring it to an end." : "";
  const halt = async () => { clearInterval(timer); timer = null; const e = end; end = null; return e ? e() : null; };
  clock(total); onLeave.push(halt);
  $$("[data-len]").forEach(b => b.onclick = () => { if (timer || busy) return; total = +b.dataset.len; $$("[data-len]").forEach(x => x.setAttribute("aria-pressed", x === b)); clock(total); });
  $("#go").onclick = async () => {
    if (busy) return;
    if (timer) { await halt(); $("#go").textContent = "Start"; clock(total); $("#msg").textContent = "No problem. Start again when you are ready."; return; }
    busy = true; $("#out").innerHTML = ""; if (TTS) speechSynthesis.cancel();
    try { if (CAN_RECORD) end = await startRecording(); } catch (e) { toast("Running without the mic. You won't get a recording, but speak anyway."); }
    busy = false; if (!$("#clock")) return halt();
    const t0 = Date.now(); $("#go").textContent = "Stop"; $("#msg").textContent = "Go. Speak.";
    timer = setInterval(async () => {
      const left = Math.max(0, total - Math.floor((Date.now() - t0) / 1000)); clock(left);
      const c = cheer(left); if (c && c !== last) $("#msg").textContent = last = c;
      if (left) return;
      const url = await halt(), won = complete("courage"); if (!$("#go")) return;
      $("#go").textContent = "Start again"; $("#msg").textContent = `You spoke English for ${total / 60} ${total === 60 ? "minute" : "minutes"}.`;
      $("#out").innerHTML = `${url ? `<audio controls src="${url}"></audio>` : ""}<p>${url ? "Listen once and check:" : "Ask yourself:"}</p><ul class="bullets"><li>Did I finish my sentences?</li><li>Did I speak slowly enough?</li><li>Which word did I need and not find? Look it up now.</li></ul><p>Then talk about the same topic again. The second time is always better.</p><p class="after"><a class="btn quiet" href="#/">Go to Today</a></p>`;
      if (won) toast("A new band has been added to your shawl.");
    }, 250);
  };
}

/* ---------- Confidence ---------- */
function vCourage() {
  const n = K.ladder.findIndex((_, i) => !S.ladder[i]);
  page(`${head("Confidence", "You already understand English. What stops you is hesitation, and that goes away with small steps, not with thinking.")}
    <h2>Your steps</h2><p class="prose">Start at the top. When a step feels easy, tick it and take the next one.</p>
    <ol class="ladder">${K.ladder.map((s, i) => `<li class="${S.ladder[i] ? "did" : i === n ? "next" : ""}"><label><input type="checkbox" data-l="${i}"${S.ladder[i] ? " checked" : ""}><span>${esc(s)}</span></label></li>`).join("")}</ol>
    <h2>When you get stuck, say this</h2><p class="prose">Learn two of these by heart. Then getting stuck is no longer scary.</p>${lines(K.rescue)}
    <h2>What your mind says, and the truth</h2><div class="fears">${K.fears.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p><p class="fear-en">${esc(f[2])}${sayBtn(f[2])}</p></details>`).join("")}</div>
    <h2>Breathe before you speak</h2><p class="prose">One minute before an interview, a call or a meeting. In for four, out for six.</p>
    <div class="breathe"><div class="puff" id="puff"></div><p id="bmsg" aria-live="polite">Start when you are ready</p><button class="btn quiet" id="bgo" type="button">Start breathing</button></div>
    <h2>Think in English</h2><p class="prose">Describe what you are doing, in your head, in short sentences. Don't translate. Just say what is happening.</p>
    ${lines(["I'm opening the door.", "It's cold outside.", "I need to call my brother.", "The bus is late again.", "I should have brought my jacket.", "I'm going to make some tea."])}`, "courage");
  $$("[data-l]").forEach(b => b.onchange = () => {
    const i = b.dataset.l;
    if (b.checked) { S.ladder[i] = 1; toast(complete("courage") ? "That took courage. A new band has been added to your shawl." : "One more step done."); } else { delete S.ladder[i]; save(); }
    const nx = K.ladder.findIndex((_, k) => !S.ladder[k]);
    $$(".ladder li").forEach((li, k) => li.className = S.ladder[k] ? "did" : k === nx ? "next" : "");
  });
  let bt = null; const stopB = () => { clearTimeout(bt); bt = null; };
  onLeave.push(stopB);
  $("#bgo").onclick = () => {
    const puff = $("#puff"), msg = $("#bmsg"), go = $("#bgo");
    const rest = t => { stopB(); puff.className = "puff"; msg.textContent = t; go.textContent = "Start breathing"; };
    if (bt) return rest("That's fine. Come back whenever you like.");
    go.textContent = "Stop"; let k = 0;
    const run = () => { if (k >= 12) return rest("Now say your first sentence calmly."); const inn = k++ % 2 === 0; puff.className = "puff " + (inn ? "in" : "out"); msg.textContent = inn ? "Breathe in for four" : "Breathe out for six"; bt = setTimeout(run, inn ? 4000 : 6000); };
    run();
  };
}

/* ---------- My progress and settings ---------- */
function vMe() {
  const vs = voices(), cur = pickVoice();
  const road = [["Grammar points for speaking", count(S.said, "point-"), K.points.length], ["Grammar lessons", K.grammar.filter(l => passed(l.id)).length, K.grammar.length], ["Level tests passed", K.levels.filter(v => S.tests[v.n] >= 80).length, K.levels.length], ["Situations spoken aloud", K.phrases.filter(c => S.said[c.id]).length, K.phrases.length], ["Daily conversations", count(S.said, "talk-life-"), K.life.length], ["More conversations", count(S.said, "talk-") - count(S.said, "talk-life-"), K.talks.length], ["Stories retold", count(S.said, "story-"), K.stories.length], ["Mock interviews", count(S.said, "interview-"), K.interviews.length], ["Soft skills", K.soft.filter(skillDone).length, K.soft.length], ["Etiquette", K.manners.filter(mannerDone).length, K.manners.length], ["Hard conversations", K.scenes.filter(s => sceneBest(s) >= 80).length, K.scenes.length], ["Interview stories", count(S.said, "star-"), K.star.length], ["Real-life missions", count(S.soft.did, ""), K.soft.length], ["Speeches", count(S.said, "speech-"), K.speeches.length], ["Voice exercises", K.voice.filter(v => S.vx[v.id]).length, K.voice.length], ["Words seen", allWords.filter(w => S.cards[w.en]).length, allWords.length], ["Pronunciation", PARTS44.filter(p => p.quiz && S.said[`sounds-${p.id}`]).length, PARTS44.filter(p => p.quiz).length], ["Confidence steps", Object.keys(S.ladder).length, K.ladder.length], ...(S.fixed + slipList().length ? [["Mistakes fixed", S.fixed, S.fixed + slipList().length]] : [])];
  const opts = (list, on) => list.map(o => `<option value="${esc(o[0])}"${String(o[0]) === String(on) ? " selected" : ""}>${esc(o[1])}</option>`).join("");
  page(`${head("My progress", shawlText())}${shawlBox()}
    <p class="after">Days in a row: <b>${streak()}</b>. Days practised: <b>${Object.keys(S.days).length}</b>.</p>
    <h2>The road to mastery</h2><ul class="road">${road.map(([n, a, b]) => `<li><span>${n}</span><span class="count">${a} / ${b}</span><progress max="${b}" value="${a}" aria-label="${n}"></progress></li>`).join("")}</ul>
    <p class="prose">When all of these are full, you will have every structure and hundreds of ready sentences. To become truly fluent, also talk to real people every week.</p>
    <h2>Settings</h2><div class="form">
      <label class="field">Speaking speed<select id="rate">${opts([["0.7", "Slow"], ["0.9", "Relaxed"], ["1", "Normal"], ["1.15", "Fast"]], S.rate)}</select></label>
      <label class="field">Voice<select id="voice">${vs.length ? opts(vs.map(v => [v.voiceURI, `${v.name} (${v.lang})`]), cur && cur.voiceURI) : "<option>No English voice found on this device</option>"}</select></label>
      <label class="checkline"><input type="checkbox" id="hindi"${S.hindi ? " checked" : ""}><span>Show Hindi meanings<small>For words, verbs and everyday sentences. Off by default.</small></span></label></div>
    <p class="after"><a class="btn quiet" href="#/colours">Change colours</a></p>
    <h2>Backup</h2><p class="prose">Your progress is stored only in this browser. Save a file before you change phones or clear your browser.</p>
    <div class="row"><button class="btn quiet" id="exp" type="button">Save backup file</button><label class="btn quiet file">Load backup file<input id="imp" type="file" accept="application/json,.json"></label></div>
    <h2>Start over</h2><p class="prose">This deletes all your progress and voice recordings. It can't be undone.</p><p class="after"><button class="btn danger" id="wipe" type="button">Delete my progress</button></p>
    <h2>Privacy</h2><p class="prose">There is no account. When you press Speak, your browser turns your voice into text. In Chrome this is a Google service, so it needs internet. Recordings disappear when you leave the page, except the two readings in Voice training. Those are saved only on this device, and you can delete them there.</p>`, "-");
  drawShawl($("#shawl"));
  $("#rate").onchange = e => { S.rate = +e.target.value; save(); say("This is how fast I will speak."); };
  $("#voice").onchange = e => { S.voice = e.target.value; save(); say("Hello, this is my voice."); };
  $("#hindi").onchange = e => { S.hindi = e.target.checked; save(); look(); };
  $("#exp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = `khulkar-${dayKey()}.json`; a.click(); toast("Backup file saved."); };
  $("#imp").onchange = async e => {
    try {
      const d = JSON.parse(await e.target.files[0].text()), obj = x => x && typeof x === "object" && !Array.isArray(x);
      if (!obj(d) || !Number.isInteger(d.bands) || !["days", "lessons", "cards", "ladder"].every(k => obj(d[k])) || !["said", "tests", "vx", "best"].every(k => d[k] === undefined || obj(d[k]))) throw 0;
      if (![...Object.values(d.lessons), ...Object.values(d.tests || {}), ...Object.values(d.best || {})].every(x => typeof x === "number")) throw 0;
      S = fromSave(d); save(); look(); route(); toast("Your progress is back.");
    } catch (x) { toast("That isn't a Khulkar backup file. Choose another file."); }
  };
  $("#wipe").onclick = () => { if (confirm("Delete all your progress? This can't be undone.")) { S = blank(); save(); tapes.clear().catch(() => { }); look(); location.hash = "#/"; toast("Progress deleted."); } };
}
document.addEventListener("voices", () => { if (location.hash === "#/me" && $("#voice") && $("#voice").options.length !== voices().length) vMe(); });

/* ---------- colours ---------- */
// id, name, about, background, text, soft text, three colours. The full sets are in css/style.css.
const THEMES = [
  ["dark", "Forest", "Dark green and marigold", "#0a2f21", "#f6faef", "#b9d6c5", "#ffbe3d", "#a8efb8", "#ffab9b"],
  ["black", "Black", "Plain and calm at night", "#000", "#fff", "#b8b8b8", "#ffbe3d", "#93e8a8", "#ffa594"],
  ["wine", "Wine", "Dark red and apricot", "#2b0f1c", "#fff3ef", "#e0b6c2", "#ffb27a", "#bfeab4", "#ff9fb0"],
  ["light", "Snow", "Light, with green buttons", "#f3f7f1", "#12261b", "#4a6154", "#0f6a43", "#a14100", "#b02a1c"],
  ["blossom", "Blossom", "Light pink and apple red", "#fdf1f3", "#35101e", "#764858", "#b3143f", "#1a683d", "#a13a00"]
];
const daylight = matchMedia("(prefers-color-scheme: light)");
daylight.onchange = () => look();
function vColours() {
  page(`${head("Colours", "Pick the look you enjoy. It changes at once, and you can change it again any time.", ["#/me", "My progress"])}
    <fieldset class="themes" id="themes"><legend class="sr">Colours</legend>${THEMES.map(([id, name, about, bg, ink, mute, ...three]) => `<label style="background:${bg};color:${ink}"><input type="radio" name="theme" value="${id}"${S.theme === id ? " checked" : ""}><i>${three.map(c => `<u style="background:${c}"></u>`).join("")}</i><span><b>${name}</b><small style="color:${mute}">${about}</small></span></label>`).join("")}
      <label><input type="radio" name="theme" value="auto"${S.theme === "auto" ? " checked" : ""}><span><b>Same as my device</b><small class="mute">Snow by day, Forest when your device is dark</small></span></label></fieldset>
    <h2>How it looks</h2>${shawlBox()}`, "-");
  drawShawl($("#shawl"));
  $("#themes").onchange = e => { S.theme = e.target.value; save(); look(); };
}

/* ---------- navigation ---------- */
const look = () => { document.documentElement.classList.toggle("show-hindi", !!S.hindi); document.documentElement.dataset.theme = S.theme === "auto" ? daylight.matches ? "light" : "dark" : S.theme; $("meta[name=theme-color]").content = css("--bg"); UNLIT = css("--unlit"); PLAN = css("--plan"); drawTiles(); $$("canvas.shawl").forEach(cv => cv.redraw && cv.redraw()); signal.paint(); };
const ROUTES = { "": vToday, learn: vLearn, lesson: vLesson, play: vPlay, words: vWords, cards: vCards, verbs: vVerbs, tenses: vTenses, rules: vRules, deck: vDeck, phrasal: vPhrasal, parts: vParts, cheat: vCheat, life: vLife, points: vPoints, mistakes: vMistakes, slips: vSlips, idioms: vIdioms, upgrades: vUpgrades, sounds: vSounds, common: vCommon, pairs: vPairs, vocab: vVocab, close: vClose, mine: vMine, stories: vStories, story: vStory, interview: vInterview, phrases: vPhrases, group: vGroup, speak: vSpeak, stage: vStage, speech: vSpeech, repeat: vRepeat, talk: vTalk, minute: vMinute, voice: vVoice, soft: vSoft, softcheck: vSoftCheck, etiquette: vEtiquette, scene: vScene, tones: vTones, star: vStar, missions: vMissions, courage: vCourage, colours: vColours, me: vMe };
$("#nav").innerHTML = NAV.map(([h, en, ic]) => `<a href="#/${h}" data-nav="${h}">${ICON[ic]}<span>${en}</span></a>`).join("");
let first = true;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
function route() {
  leavePage();
  const [name = "", ...args] = location.hash.replace(/^#\/?/, "").split("/");
  main.dataset.tab = "";
  (Object.hasOwn(ROUTES, name) ? ROUTES[name] : vToday)(...args);
  document.body.classList.toggle("focus", ["play", "cards", "repeat"].includes(name) || (name === "voice" && args[0] === "routine") || (["scene", "softcheck"].includes(name) && args.at(-1) === "go") || (name === "interview" && /^\d+$/.test(args[1])));
  $$("[data-nav]").forEach(a => a.dataset.nav === main.dataset.tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const h = $("h1", main); document.title = (h && name ? h.textContent + " | " : "") + "Khulkar";
  scrollTo(0, 0); if (!first && !main.contains(document.activeElement)) main.focus({ preventScroll: true }); first = false;
}
addEventListener("hashchange", e => { if (location.hash === "#main") { history.replaceState(null, "", e.oldURL); main.focus(); return; } route(); });
addEventListener("resize", signal.paint);
look(); route();
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  const had = navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").catch(() => { });
  // A new version has arrived: reload once, but never in the middle of practice.
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !document.body.classList.contains("focus")) location.reload(); });
}
