// Screens for question words, phrasal verbs, fixed prepositions, parts of speech, and practice for the rule sheets.
const bare = ex => ex.replace(/[[\]]/g, "");
const markText = ex => esc(ex).replace(/\[([^\]]*)\]/g, '<span class="w-verb">$1</span>');
const deckRows = list => `<ul class="sheet">${list.map(x => `<li><div><h2 class="term">${esc(x.term)}</h2><p class="mute">${esc(x.mean)}</p><p class="en">${markText(x.ex)}</p></div>${sayBtn(bare(x.ex))}</li>`).join("")}</ul>`;
const deckOf = id => K.decks.find(d => d.id === id);
const deckName = d => K.phrasal.includes(d) ? `Verbs with ${d.en}` : d.en;

function vDeck(id) {
  const d = deckOf(id); if (!d) return vPhrasal();
  const two = K.phrasal.includes(d), forOffice = !d.base && /^For/.test(d.en);
  page(`${head(two && !forOffice ? deckName(d) : d.en, two ? "Learn the whole piece. The small word changes the meaning." : esc(d.tip), two ? ["#/phrasal", "Phrasal verbs"] : ["#/rules", "Rules and formulas"])}
    <div class="row"><a class="btn" href="#/play/deck/${d.id}">Practise</a><a class="btn quiet" href="#/repeat/deck-${d.id}">Say these aloud</a></div>${deckRows(d.list)}`, "learn");
}
function vPhrasal() {
  const all = K.phrasal.flatMap(d => d.list);
  page(`${head("Phrasal verbs", `${all.length} two-word and three-word verbs. Native speakers use them all day, so they make your English sound natural.`, ["#/rules", "Rules and formulas"])}
    <p class="after"><a class="btn" href="#/play/phrasal">Practise a mix</a></p>
    <label class="field">Find a phrasal verb or meaning<input id="find" type="search" autocomplete="off" placeholder="put off, cancel, wear"></label><div id="res"></div>
    <div id="cats"><ul class="list two">${K.phrasal.map(d => row(`#/deck/${d.id}`, d.en, d.about, { right: d.list.length })).join("")}</ul></div>
    <h2>Where does the thing go?</h2><dl class="rules"><div><dt>Most can split</dt><dd>Turn off the light. Turn the light off.</dd></div><div><dt>With it, them, me: always split</dt><dd>Turn it off.</dd></div><div><dt>Some never split</dt><dd>Look after her. Run into him.</dd></div></dl>
    <p class="after"><a class="btn quiet" href="#/lesson/phrasalg">Open the full lesson</a></p>`, "learn");
  $("#find").oninput = e => {
    const s = e.target.value.trim().toLowerCase(); $("#cats").hidden = !!s;
    const hits = s ? all.filter(x => `${x.term} ${x.mean} ${bare(x.ex)}`.toLowerCase().includes(s)).slice(0, 40) : [];
    $("#res").innerHTML = !s ? "" : hits.length ? deckRows(hits) : `<p class="empty">Nothing found. Try one word, such as "give" or "cancel".</p>`;
  };
}
function vParts() {
  page(`${head("Parts of speech", "Every English word does one of eight jobs. Know the job, and you know where the word goes.", ["#/rules", "Rules and formulas"])}
    <div class="row"><a class="btn" href="#/play/parts">Practise</a></div>
    <ul class="sheet">${K.parts.map(p => `<li><div><h2 class="term">${p[0]}</h2><p>${esc(p[1])}</p><p class="mute">Test: ${esc(p[2])}</p><p class="mute">Examples: ${esc(p[3])}</p><p class="en">${markText(p[4])}</p></div>${sayBtn(bare(p[4]))}</li>`).join("")}</ul>
    <h2>Watch out</h2><ul class="list tips"><li><b>One word can do two jobs.</b><span>The test was hard. I will test you.</span></li><li><b>Many adverbs end in -ly, but not all.</b><span>fast, hard, well, soon, never</span></li><li><b>Some words with -ly are adjectives.</b><span>a friendly man, a lovely day, a lonely road</span></li></ul>
    <h2>Word families</h2><p class="prose">Learn one word and get four.</p>
    <ul class="families">${K.families.map(f => `<li>${["Noun", "Verb", "Adjective", "Adverb"].map((n, i) => f[i] ? `<span><small>${n}</small>${esc(f[i])}</span>` : "").join("")}</li>`).join("")}</ul>`, "learn");
}

/* ---------- practice ---------- */
Q.deck = (d, n = 10) => {
  const phr = K.phrasal.includes(d), pool = phr ? K.phrasal.flatMap(x => x.list) : d.list;
  return shuffle(d.list).slice(0, n).map((x, i) => {
    const marks = x.ex.match(/\[([^\]]+)\]/g), text = bare(x.ex), gap = x.ex.replace(/\[[^\]]+\]/, "___"), a = marks[0].slice(1, -1);
    const base = { type: "mcq", say: text };
    if (d.ask === "prep") return { ...base, help: "Choose the right small word", q: gap, a, wrong: others(["at", "of", "in", "on", "for", "to", "with", "from", "about", "by"].filter(w => !x.not.includes(w)), a, 3), why: `${x.term}: ${x.mean}` };
    if (!phr && marks.length === 1) return { ...base, help: `Ask about: ${x.mean}`, q: gap, a, wrong: others([...new Set(d.list.filter(y => (y.ex.match(/\[/g) || []).length === 1).map(y => bare(y.ex.match(/\[[^\]]+\]/)[0])))].filter(w => !CLOSE.some(g => g.includes(w) && g.includes(a))), a, 3), why: "" };
    if (d.base && marks.length === 1 && i % 2 === 0) { // the same verb form with other small words
      const [form, ...rest] = a.split(" "), small = others([...new Set(d.list.map(y => y.term.split(" ").slice(1).join(" ")))], rest.join(" "), 3);
      return { ...base, help: `Meaning: ${x.mean}`, q: gap, a, wrong: small.map(w => `${form} ${w}`), why: "" };
    }
    return { ...base, help: "What does it mean?", q: x.term, a: x.mean, wrong: others([...new Set(pool.filter(y => y.term !== x.term && y.mean !== x.mean).map(y => y.mean))], x.mean, 2), why: text, showA: 1 };
  });
};
// Question words that can both fit the same gap never appear together.
const CLOSE = [["How tall", "How high", "How big"], ["How long", "How far", "How soon"], ["What", "Which", "What kind of", "Whose", "What else"], ["Who", "Whom"], ["When", "What time", "How soon", "How often"], ["How come", "Why"], ["How", "Where", "When", "Why"], ["How fast", "How well", "How soon"], ["How much", "How many"].slice(0, 1), ["How deep", "How big", "How far"], ["How heavy", "How big"]];
Q.phrasal = () => shuffle(K.phrasal.flatMap(d => shuffle(Q.deck(d, 99)).slice(0, 2))).slice(0, 12);
Q.sheet = s => s.rows.filter(r => r[3]).map(r => ({ type: "mcq", help: "Which sentence is correct?", q: "", a: r[2], wrong: [r[3]], why: `${r[0]}: ${plainFormula(r[1])}`, say: r[2] }));
Q.parts = () => {
  const names = K.parts.map(p => p[0]), word = ex => ex.match(/\[([^\]]+)\]/)[1];
  return shuffle([...shuffle(K.partsTest).slice(0, 8).map(([ex, a]) => ({ type: "mcq", help: `What kind of word is "${word(ex)}" here?`, q: bare(ex), a, wrong: others(names, a, 3), why: K.parts.find(p => p[0] === a)[1] + ".", say: bare(ex), showA: 1 })),
    ...shuffle(K.families).slice(0, 5).map(f => ({ type: "mcq", help: "Choose the right form", q: f[4], a: f[f[5]], wrong: [...new Set(f.slice(0, 4))].filter(w => w && w !== f[f[5]]), why: `This place needs ${["a noun", "a verb", "an adjective", "an adverb"][f[5]]}.`, say: fill(f[4], f[f[5]]) }))]);
};
