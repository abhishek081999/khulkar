// The 3,000 common words, word pairs, phrase sets, close meanings, your own words, and the pronunciation pages.
const lower = s => s.toLowerCase();
const baseWords = new Map(K.words.flatMap(c => c.list).map(w => [lower(w.en), w.en]));
K.common = K.topText.split("\n").filter(Boolean).map((l, i) => { const [en, mean, hi, ex] = l.split("|"); return { n: i + 1, en: baseWords.get(lower(en)) || en, mean, hi, ex }; });
delete K.topText;
const STEP = 50, STEPS = K.common.length / STEP;
const stepList = n => K.common.slice((n - 1) * STEP, n * STEP);
const stepName = n => `Words ${(n - 1) * STEP + 1} to ${n * STEP}`;
const stepSeen = n => stepList(n).filter(w => S.cards[w.en]).length;
const nextStep = () => { for (let n = 1; n <= STEPS; n++) if (stepSeen(n) < STEP) return n; return 0; };
const wordLine = w => `<li><div><span class="en">${esc(w.en)}</span><small>${esc(w.mean)}</small>${w.ex ? `<small class="eg">${esc(w.ex)}</small>` : ""}${w.hi ? `<small class="hi" lang="hi">${esc(w.hi)}</small>` : ""}</div>${sayBtn(w.ex ? `${w.en}. ${w.ex}` : w.en)}</li>`;
// The word list behind a set of flash cards.
const cardSet = id => {
  const c = K.words.find(c => c.id === id); if (c) return { list: c.list, back: `#/words/${id}` };
  if (id === "mine" && S.mine.length) return { list: S.mine, back: "#/mine", few: 1 };
  const n = +(/^common-(\d+)$/.exec(id || "") || [])[1]; return n >= 1 && n <= STEPS ? { list: stepList(n), back: `#/common/${n}`, few: 1 } : null;
};

/* ---------- 3,000 common words ---------- */
function findWords(text) {
  const s = lower(text.trim()), rank = w => { const e = lower(w.en); return e === s ? 0 : e.startsWith(s) ? 1 : e.includes(s) ? 2 : `${w.mean} ${w.hi}`.toLowerCase().includes(s) ? 3 : 9; };
  return K.common.map(w => [rank(w), w]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 40).map(x => x[1]);
}
function vCommon(id) {
  const n = +id;
  if (!(n >= 1 && n <= STEPS && Number.isInteger(n))) {
    const seen = K.common.filter(w => S.cards[w.en]).length, next = nextStep();
    page(`${head("3,000 most common words", "Know these and you will understand most of what people say every day. The list begins with the words people use most.", ["#/phrases", "Sentences"])}
      <p class="after"><a class="btn" href="#/common/${next || 1}">${next ? `${seen ? "Continue" : "Start"}: ${lower(stepName(next))}` : "Go back to the first words"}</a></p>
      <p class="prose">You have practised ${seen} of ${K.common.length.toLocaleString("en")}. With 10 new words a day, you will finish in ten months. With 20 a day, in five.</p>
      <label class="field">Find a word or meaning<input id="find" type="search" autocomplete="off" placeholder="borrow, decide, angry"></label><div id="res"></div>
      <div id="cats">${[0, 1, 2, 3, 4, 5].map(b => `<h2>Words ${b * 500 + 1} to ${(b + 1) * 500}</h2><ul class="list two">${Array.from({ length: 10 }, (_, i) => b * 10 + i + 1).map(k => row(`#/common/${k}`, stepName(k), stepList(k).slice(0, 5).map(w => w.en).join(", "), { right: stepSeen(k) === STEP ? tick(1) : `${stepSeen(k)}/${STEP}` })).join("")}</ul>`).join("")}</div>`, "phrases");
    $("#find").oninput = e => {
      const on = !!e.target.value.trim(), hits = on ? findWords(e.target.value) : []; $("#cats").hidden = on;
      $("#res").innerHTML = !on ? "" : hits.length ? `<ul class="lines">${hits.map(wordLine).join("")}</ul>` : `<p class="empty">That word isn't in the list. Check the spelling, or try a shorter part of it.</p>`;
    };
    return;
  }
  page(`${head(stepName(n), "Read the meaning, hear the example, and then use the word in a sentence about your own life.", ["#/common", "3,000 most common words"])}
    <div class="row"><a class="btn" href="#/cards/common-${n}">Learn 10 words</a><a class="btn quiet" href="#/play/common/${n}">Test yourself</a><a class="btn quiet" href="#/repeat/common-${n}/10">Say 10 examples</a></div>
    <p class="mute">You have practised ${stepSeen(n)} of ${STEP}.</p>
    <ul class="lines">${stepList(n).map(wordLine).join("")}</ul>
    <div class="row sticky"><a class="btn" href="#/cards/common-${n}">Learn 10 words</a>${n < STEPS ? `<a class="btn quiet" href="#/common/${n + 1}">Next 50</a>` : ""}</div>`, "phrases");
}
// Words that sound the same never appear together in a listening question.
const SOUND_SAME = "to too two|there their|by buy bye|know no|here hear|for four|one won|write right|see sea|son sun|meet meat|week weak|whole hole|plane plain|mail male|wait weight|red read|new knew|would wood|piece peace|our hour are|be bee|i eye|not knot|night knight|sell cell|seen scene|role roll|board bored|break brake|wear where|its it's|your you're|than then|of off|an and|passed past|steel steal|principal principle|which witch|tail tale|root route|pair pear|sale sail|rose rows|mum mom|lead led|a an|in inn|aid aide|flower flour|weather whether|fair fare|course coarse|heal heel|threw through|some sum|him hymn|blue blew|allowed aloud|desert dessert|affect effect|accept except|cent sent scent|higher hire|die dye|key quay|bear bare|muscle mussel|soul sole|site sight|waste waist|core corps|manner manor|miner minor|tie thai|rain reign|male mail|cable able|men man|woman women|live leave|this these|sit seat|ship sheep|full fool".split("|").map(g => g.split(" "));
const FILLER = new Set("a an the to of in on at or and is are be it for with from by you your not very that what who which something someone somebody thing things person people used use make do have having being more most one some any as so than about like how".split(" "));
const wordsOf = s => lower(s).split(/[^\p{L}\p{M}']+/u).filter(x => x && !FILLER.has(x));
const share = (a, b) => { const set = new Set(wordsOf(a)); return wordsOf(b).some(x => set.has(x)); };
// Two words are too close to be offered as different answers.
const tooClose = (a, b) => a.en === b.en || share(a.mean, b.mean) || (a.hi && b.hi && share(a.hi, b.hi)) || share(a.en, b.mean) || share(b.en, a.mean);
const inEx = w => [...w.ex.matchAll(new RegExp(`(?<![\\w'])${w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w'])`, "gi"))];
Q.words = (list, count = 12, pool = list) => shuffle(list).slice(0, count).map((w, i) => {
  const far = shuffle(pool.filter(x => !tooClose(w, x))).slice(0, 2), at = w.ex ? inEx(w) : [];
  const same = SOUND_SAME.filter(g => g.includes(lower(w.en))).flat();
  if (i % 3 === 2 && w.en.length > 2) return { type: "listen", play: w.en, a: w.en, wrong: shuffle(pool.filter(x => x.en !== w.en && !same.includes(lower(x.en)))).slice(0, 2).map(x => x.en), why: w.mean };
  if (i % 3 === 1 && at.length === 1) {
    const m = at[0], up = /^[A-Z]/.test(m[0]) && !/^[A-Z]/.test(w.en), show = x => up ? cap(x) : x;
    return { type: "mcq", help: `Meaning: ${w.mean}`, q: w.ex.slice(0, m.index) + "___" + w.ex.slice(m.index + m[0].length), a: m[0], wrong: far.map(x => show(x.en)), why: "", say: w.ex };
  }
  return { type: "mcq", help: "What does it mean?", q: w.en, a: w.mean, wrong: far.map(x => x.mean), why: w.ex, say: w.en, showA: 1 };
}).filter(q => q.wrong.length);

/* ---------- your own words ---------- */
function vMine() {
  page(`${head("My own words", "Add the words you need for your studies, your job or your life. They join your flash cards.", ["#/phrases", "Sentences"])}
    <form id="add" class="form"><label class="field">Word or phrase<input id="mw" type="text" maxlength="60" autocomplete="off" autocapitalize="none" required></label>
      <label class="field">What it means<input id="mm" type="text" maxlength="140" autocomplete="off" required></label>
      <label class="field">Your own sentence with it (you can leave this empty)<input id="me" type="text" maxlength="200" autocomplete="off"></label>
      <div class="row"><button class="btn" type="submit">Add word</button></div></form>
    ${S.mine.length ? `<h2>Your ${S.mine.length === 1 ? "word" : S.mine.length + " words"}</h2><p class="after"><a class="btn quiet" href="#/cards/mine">Practise them</a></p>
      <ul class="lines">${S.mine.map((w, i) => `<li><div><span class="en">${esc(w.en)}</span><small>${esc(w.mean)}</small>${w.ex ? `<small class="eg">${esc(w.ex)}</small>` : ""}<button class="textbtn" type="button" data-drop="${i}">Remove ${esc(w.en)}</button></div>${sayBtn(w.ex ? `${w.en}. ${w.ex}` : w.en)}</li>`).join("")}</ul>` : `<p class="empty">No words yet. Next time you meet a new word at work or in a book, add it here.</p>`}`, "phrases");
  $("#add").onsubmit = e => {
    e.preventDefault(); const en = $("#mw").value.trim(), mean = $("#mm").value.trim(), ex = $("#me").value.trim();
    if (!en || !mean) return $(en ? "#mm" : "#mw").focus();
    S.mine = [{ en, mean, ex }, ...S.mine.filter(w => lower(w.en) !== lower(en))]; save(); vMine(); toast(`Added "${en}".`); $("#mw").focus();
  };
  $$("[data-drop]").forEach(b => b.onclick = () => { S.mine.splice(+b.dataset.drop, 1); save(); vMine(); toast("Word removed."); });
}

/* ---------- word pairs, phrase sets and close meanings ---------- */
const pairKey = x => x.key || x.term.replace(/^an? /, "");
const pairMark = x => { const k = pairKey(x), at = lower(x.ex).indexOf(k); return `${x.ex.slice(0, at)}[${x.ex.slice(at, at + k.length)}]${x.ex.slice(at + k.length)}`; };
const allPairs = K.pairSets.flatMap(s => s.list);
Q.wordPairs = list => shuffle(list).slice(0, 12).map(x => { const m = pairMark(x), a = m.match(/\[(\S+)/)[1]; return { type: "mcq", help: "Which word goes with it?", q: m.replace(`[${a}`, "___").replace("]", ""), a, wrong: x.wrong, why: `We say "${x.term}".`, say: x.ex }; });
const vPairs = () => page(`${head("Words that go together", "English has fixed pairs. We say heavy rain, and never strong rain. Learn the pair as one piece.", ["#/phrases", "Sentences"])}
  <div class="row"><a class="btn" href="#/play/pairs">Test yourself</a><a class="btn quiet" href="#/repeat/pairs/10">Say 10 aloud</a></div>
  ${K.pairSets.map(s => `<h2>${esc(cap(s.en))}</h2><ul class="lines">${s.list.map(x => `<li><div><span class="en">${esc(x.term)}</span><small class="eg">${markText(pairMark(x))}</small></div>${sayBtn(`${x.term.replace("someone", "me")}. ${x.ex}`)}</li>`).join("")}</ul>`).join("")}`, "phrases");

const setOf = id => K.sets.find(s => s.id === id);
// Items in one set that mean nearly the same.
const SET_SAME = [["To be honest", "To tell you the truth"], ["In my opinion", "From my point of view"], ["As far as I know", "If I'm not mistaken", "I'm not sure, but", "Correct me if I'm wrong"], ["What I mean is", "Let me put it this way"], ["By the way", "Speaking of", "That reminds me"], ["I see your point", "You have a point"], ["As soon as possible", "Take your time"], ["The thing is", "To tell you the truth"], ["cool", "awesome", "sick", "yummy"], ["no big deal", "no worries"], ["chill", "crash", "couch potato"], ["freak out", "screw up"], ["dude", "guys"], ["syllabus", "curriculum"], ["stock", "bulk"], ["binge", "hooked", "couch potato"]];
Q.set = s => shuffle(s.list).slice(0, 12).map(x => ({ type: "mcq", help: s.id === "ready" ? "When do you say it?" : "What does it mean?", q: x.term, a: x.mean, wrong: shuffle(s.list.filter(y => y !== x && !share(x.mean, y.mean) && !SET_SAME.some(g => g.includes(x.term) && g.includes(y.term)))).slice(0, 2).map(y => y.mean), why: x.ex, say: x.ex, showA: 1 }));
function vVocab(id) {
  const s = setOf(id);
  if (!s) return page(`${head("Words for your study or job", "Choose your field. These are the words people there use every day.", ["#/phrases", "Sentences"])}
    <ul class="list two">${K.sets.filter(s => s.job).map(s => row(`#/vocab/${s.id}`, s.en, s.about)).join("")}</ul>
    <h2>Is your field missing?</h2><p class="prose">Make your own list. Your words come back in the flash cards.</p><p class="after"><a class="btn quiet" href="#/mine">Add my own words</a></p>`, "phrases");
  page(`${head(s.en, esc(s.tip), s.job ? ["#/vocab", "Words for your study or job"] : ["#/phrases", "Sentences"])}
    <div class="row"><a class="btn" href="#/play/vocab/${s.id}">Test yourself</a><a class="btn quiet" href="#/repeat/set-${s.id}">Say them aloud</a></div>
    <ul class="lines">${s.list.map(x => `<li><div><span class="en">${esc(x.term)}</span><small>${esc(x.mean)}</small><small class="eg">${esc(x.ex)}</small></div>${sayBtn(x.ex)}</li>`).join("")}</ul>`, "phrases");
}
const closeHeads = [...new Set(K.close.map(x => x.word))];
const HEAD_SAME = [["good", "beautiful", "happy", "funny", "clever", "important"], ["bad", "sad", "angry", "scared", "strange", "difficult", "tired"], ["funny", "strange"], ["say", "ask", "need", "help", "look", "think"], ["clever", "fast"], ["start", "end"]];
Q.close = () => shuffle(K.close).slice(0, 12).map(x => ({ type: "mcq", help: "Which word is close in meaning?", q: x.term, a: x.word, wrong: shuffle(closeHeads.filter(h => h !== x.word && !HEAD_SAME.some(g => g.includes(h) && g.includes(x.word)))).slice(0, 2), why: `${cap(x.term)}: ${x.mean}`, say: x.ex, showA: 1 }));
const vClose = () => page(`${head("Words with close meanings", "Big, huge and enormous are close, but not the same. Use a new one today in place of the word you always use.", ["#/phrases", "Sentences"])}
  <div class="row"><a class="btn" href="#/play/close">Test yourself</a><a class="btn quiet" href="#/repeat/close/10">Say 10 aloud</a></div>
  ${closeHeads.map(h => `<h2>${esc(cap(h))}</h2><ul class="lines">${K.close.filter(x => x.word === h).map(x => `<li><div><span class="en">${esc(x.term)}</span><small>${esc(x.mean)}</small><small class="eg">${esc(x.ex)}</small></div>${sayBtn(x.ex)}</li>`).join("")}</ul>`).join("")}`, "phrases");

/* ---------- pronunciation ---------- */
const stressAll = [...K.stressWords.map(x => ({ en: x.replace(/-/g, "").toLowerCase(), parts: x }))];
const markStrong = x => ({ en: bare(x) });
const strongLine = x => `<li><div><span class="en">${markText(x)}</span></div>${sayBtn(bare(x))}${sayBtn(bare(x), 1)}</li>`;
const ruleList = list => `<dl class="rules">${list.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${markText(b)}</dd></div>`).join("")}</dl>`;
const vowels44 = K.sounds44.filter(s => s.group !== "Consonants" && s.sym !== "ə" && s.sym !== "ʊə");
const PARTS44 = [
  { id: "all", en: "The 44 sounds", about: "Every sound of English, with words to copy", lead: "English has 26 letters but 44 sounds. Tap a word, listen, and copy it.",
    body: () => [...new Set(K.sounds44.map(s => s.group))].map(g => `<h2>${g}</h2><ul class="sounds44">${K.sounds44.filter(s => s.group === g).map(s => `<li><b class="sym" lang="en-fonipa">${s.sym}</b><div><p>${esc(s.tip)}</p><div class="chips">${s.words.map(w => `<button type="button" class="word" data-say="${esc(w)}">${esc(w)}</button>`).join("")}</div></div></li>`).join("")}</ul>`).join(""),
    quiz: () => shuffle(vowels44).slice(0, 12).map(s => { const [k, a] = shuffle(s.words); return { type: "mcq", help: "Which word has the same vowel sound?", q: k, a, wrong: shuffle(vowels44.filter(v => v !== s)).slice(0, 2).map(v => shuffle(v.words)[0]), why: s.tip, say: `${k}, ${a}`, showA: 1 }; }) },
  { id: "pairs", en: "Difficult pairs", about: "v and w, s and sh, z and j", lead: "These sounds are easy to mix up. Learn to hear the difference first, and then say it.",
    body: () => K.sounds.map(s => `<section class="sound"><h2>${s.en}</h2><p class="prose">${esc(s.tip)}</p><div class="pairs">${s.pairs.map(p => `<div>${p.map(w => `<button type="button" class="word" data-say="${w}">${w}</button>`).join("")}</div>`).join("")}</div><div data-try="${esc(s.say)}"></div><a class="btn quiet" href="#/play/sounds/${s.id}">Listening test</a></section>`).join("") },
  { id: "silent", en: "Silent letters", about: "know, listen, island, Wednesday", lead: "One letter in each word is written but never spoken.",
    body: () => `${ruleList([["kn: no k", "knee, knife, know"], ["wr: no w", "write, wrong, wrist"], ["mb at the end: no b", "climb, comb, thumb"], ["lk, lf and lm: often no l", "walk, half, calm"], ["st in the middle: often no t", "listen, castle, whistle"]])}<ul class="lines two">${K.silent.map(([w, x]) => `<li><div><span class="en">${w}</span><small>${x} is silent</small></div>${sayBtn(w)}</li>`).join("")}</ul>`,
    quiz: () => shuffle(K.silent).slice(0, 12).map(([w, x]) => ({ type: "mcq", help: "Which letter is silent?", q: w, a: x, wrong: shuffle([...new Set(lower(w))].filter(c => c !== x && /[bcdfklmnprst]/.test(c))).slice(0, 2), why: `Say "${w}" without the ${x}.`, say: w, showA: 1 })).filter(q => q.wrong.length) },
  { id: "stress", en: "The strong part of a word", about: "ho-TEL, im-POR-tant, ba-NA-na", lead: "Every long word has one strong part, shown in capitals. Say it longer and louder. This helps people understand you more than anything else.",
    body: () => `${ruleList(K.stressRules)}<h2>Practise these</h2><ul class="lines two">${[...K.stress.map(([w, x]) => ({ en: w, parts: x })), ...stressAll].map(x => `<li><div><span class="en">${esc(x.en)}</span><small>${esc(x.parts)}</small></div>${sayBtn(x.en)}</li>`).join("")}</ul>`,
    quiz: () => shuffle(stressAll).slice(0, 12).map(x => { const p = lower(x.parts).split("-"), all = p.map((_, i) => p.map((y, j) => i === j ? y.toUpperCase() : y).join("-")); return { type: "mcq", help: "Which part is strong?", q: x.en, a: x.parts, wrong: shuffle(all.filter(y => y !== x.parts)).slice(0, 2), why: "", say: x.en, showA: 1 }; }) },
  { id: "strong", en: "Strong words in a sentence", about: "I WANT a CUP of TEA", lead: "English has a beat. The words with meaning are strong, and the small words are quick and light. The strong words are coloured here.", say: () => K.strongLines.map(markStrong),
    body: () => `${ruleList(K.strongRules)}<h2>Practise the beat</h2><p class="prose">Tap the table on each strong word while you speak.</p><ul class="lines">${K.strongLines.map(strongLine).join("")}</ul><h2>The question changes the strong word</h2><ul class="lines">${K.strongAsk.map(([q, a]) => `<li><div><small>${esc(q)}</small><span class="en">${markText(a)}</span></div>${sayBtn(bare(a))}</li>`).join("")}</ul><p class="after"><a class="btn quiet" href="#/voice/stress">Do the voice exercise</a></p>`,
    quiz: () => shuffle(K.strongAsk).map(([q, a]) => { const key = a.match(/\[([^\]]+)\]/)[1], rest = bare(a).replace(/[.,]/g, "").split(" ").filter(w => w !== key && !/^(no|is|a|the|i|he|are|to|on)$/i.test(w)); return { type: "mcq", help: `Someone asks: ${q}`, q: `${bare(a)} Which word is the strongest?`, a: key, wrong: shuffle([...new Set(rest)]).slice(0, 2), why: "It is the new information.", say: bare(a), showA: 1 }; }) },
  { id: "tune", en: "Voice up or down", about: "Are you ready? goes up. Sit down goes down.", lead: "The end of a sentence goes up or down, and that changes how people understand you.", say: () => K.tunes.map(([en, d]) => ({ en, note: `Voice ${d} at the end` })),
    body: () => `${ruleList(K.tuneRules)}<h2>Copy these</h2><ul class="lines two">${K.tunes.map(([s, d]) => `<li><div><span class="en">${esc(s)}</span><small>${d === "up" ? "goes up" : "goes down"}</small></div>${sayBtn(s)}</li>`).join("")}</ul><p class="after"><a class="btn quiet" href="#/voice/tone">Do the voice exercise</a></p>`,
    quiz: () => shuffle(K.tunes).slice(0, 12).map(([s, d]) => ({ type: "mcq", help: "Where does the voice go at the end?", q: s, a: cap(d), wrong: [d === "up" ? "Down" : "Up"], why: d === "up" ? "It is a yes / no question, or a surprise." : /\?/.test(s) ? "Questions with what, where, why and how go down." : "It is a fact or an order.", say: s, showA: 1 })) },
  { id: "join", en: "Joining words", about: "pick it up sounds like pi-ki-tup", lead: "In natural speech there is no gap between words. Join them, and you sound fluent and you understand films better.", say: () => K.joinRules.flatMap(r => r.list).map(([en, x]) => ({ en, note: `sounds like "${x}"` })),
    body: () => `${K.joinRules.map(r => `<h2>${esc(r.en)}</h2><p class="prose">${esc(r.about)}</p><ul class="lines two">${r.list.map(([a, b]) => `<li><div><span class="en">${esc(a)}</span><small>sounds like "${esc(b)}"</small></div>${sayBtn(a)}</li>`).join("")}</ul>`).join("")}
      <h2>Short forms in fast speech</h2><p class="prose">Learn to hear these. In formal speaking, say the full form.</p><ul class="lines">${K.linked.map(([a, b, ex]) => `<li><div><span class="en">${esc(a)}</span><small>sounds like "${esc(b)}"</small><small class="eg">${esc(ex)}</small></div>${sayBtn(ex)}</li>`).join("")}</ul>`,
    quiz: () => { const all = K.joinRules.flatMap(r => r.list); return shuffle(all).slice(0, 12).map(([a, b]) => ({ type: "mcq", help: "You hear this. What are the words?", q: b, a, wrong: others(all.map(x => x[0]), a, 2), why: "", say: a })); } },
  { id: "weak", en: "Weak sounds", about: "to becomes tuh, and becomes un", lead: "Small words are usually weak and quick. Say them strongly only at the end of a sentence, or when they carry the meaning.", say: () => K.weak.map(([w, , x, ex]) => ({ en: ex, note: `${w} sounds like "${x}"` })),
    body: () => `<ul class="lines">${K.weak.map(([w, s, x, ex, st]) => `<li><div><span class="en">${esc(w)}</span><small>Usually "${esc(x)}": ${esc(ex)}</small>${st ? `<small>Strong, "${esc(s)}": ${esc(st)}</small>` : ""}</div>${sayBtn(ex)}</li>`).join("")}</ul>`,
    quiz: () => shuffle(K.weak.filter(x => x[0] !== "but" && x[0] !== "from").flatMap(([w, s, x, ex, st]) => [[w, x, s, ex], ...(st ? [[w, s, x, st]] : [])])).slice(0, 12).map(([w, a, no, ex]) => ({ type: "mcq", help: `How do you say "${w}" here?`, q: ex, a, wrong: [no], why: "", say: ex, showA: 1 })) }
];
const soundPart = id => PARTS44.find(p => p.id === id);
function vSounds(id) {
  const p = soundPart(id), next = PARTS44[PARTS44.indexOf(p) + 1];
  if (!p) return page(`${head("Pronunciation", "You don't need a new accent. You need clear sounds, strong words and a natural beat.", ["#/speak", "Speak"])}
    <ul class="list">${PARTS44.map(p => row(`#/sounds/${p.id}`, p.en, p.about, { right: tick(S.said[`sounds-${p.id}`]) })).join("")}</ul>
    <h2>Your voice</h2><ul class="list">${row("#/voice", "Voice training", "Clear speech, speed, pauses, volume, breathing and feeling")}</ul>`, "speak");
  page(`${head(p.en, esc(p.lead), ["#/sounds", "Pronunciation"])}
    ${p.quiz || p.say ? `<div class="row">${p.quiz ? `<a class="btn" href="#/play/sound/${p.id}">Test yourself</a>` : ""}${p.say ? `<a class="btn quiet" href="#/repeat/sounds-${p.id}">Say them aloud</a>` : ""}</div>` : ""}
    ${p.body()}${next ? `<p class="after"><a class="btn quiet" href="#/sounds/${next.id}">Next: ${esc(next.en)}</a></p>` : ""}`, "speak");
  $$("[data-try]").forEach(el => tryBox(el, { en: el.dataset.try }));
}

/* ---------- links with the rest of the app ---------- */
const vocabSet = id => {
  const c = cardSet(id); if (/^common-/.test(id) && c) return { en: stepName(+id.slice(7)), back: c.back, tab: "phrases", list: c.list.map(w => ({ en: w.ex, note: `${w.en}: ${w.mean}` })) };
  if (id === "pairs") return { en: "Words that go together", back: "#/pairs", tab: "phrases", list: allPairs.map(x => ({ en: x.ex, note: x.term })) };
  if (id === "close") return { en: "Words with close meanings", back: "#/close", tab: "phrases", list: K.close.map(x => ({ en: x.ex, note: `${x.term}: ${x.mean}` })) };
  const s = /^set-/.test(id) && setOf(id.slice(4)); if (s) return { en: s.en, back: `#/vocab/${s.id}`, tab: "phrases", list: s.list.map(x => ({ en: x.ex, note: `${x.term}: ${x.mean}` })) };
  const p = /^sounds-/.test(id) && soundPart(id.slice(7)); if (p && p.say) return { en: p.en, back: `#/sounds/${p.id}`, tab: "speak", list: p.say() };
  return null;
};
const vocabFind = () => [...K.common.map(w => ({ en: w.en, note: w.mean, hi: w.hi })), ...K.sets.flatMap(s => s.list).map(x => ({ en: x.term, note: x.mean })), ...allPairs.map(x => ({ en: x.term, note: x.ex })), ...K.close.map(x => ({ en: x.term, note: `Close to ${x.word}: ${x.mean}` }))];
