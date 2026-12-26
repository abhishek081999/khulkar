// Cheat sheets as handwritten notes: one page with everything, eight grammar pages and a page for every word group.
const plainEx = x => x.replace(/\*/g, "");
const spokenEx = x => plainEx(x).replace(/ \([^)]*\)/g, "").replace(/^[a-z ]+: /, "");
const isSentence = x => /^[A-Z].*[.?!]$/.test(spokenEx(x));
const star = x => esc(x).replace(/\*([^*]+)\*/g, "<b>$1</b>");
const DOODLE = {
  book: "M4 7c5-2 9-1 12 2 3-3 7-4 12-2v18c-5-2-9-1-12 2-3-3-7-4-12-2zM16 9v17M7 12l5 1M7 17l5 1M20 13l5-1M20 18l5-1",
  clock: "M16 6a11 11 0 1 0 .5 0M16 11v6l5 3M8 4 4 8M24 4l4 4M9 26l-2 3M23 26l2 3", pencil: "M5 27l2-7L22 5l5 5-15 15zM19 8l5 5M7 20l5 5",
  swap: "M5 11h20M20 6l6 5-6 5M27 21H7M12 16l-6 5 6 5", pin: "M16 29c-6-8-9-12-9-16a9 9 0 0 1 18 0c0 4-3 8-9 16zM16 10a3.4 3.4 0 1 0 .2 0",
  check: "M6 7l18-1 1 19-19 1zM10 16l5 5L28 5", person: "M18 4a3 3 0 1 0 .2 0M17 11l-6 5M17 11l-3 9 6 3-2 7M14 20l-3 5-6 1M17 12l4 5 5-1",
  ask: "M10 11c0-9 13-8 12 0-1 5-6 5-6 11M16 27v1", bulb: "M12 23c0-4-5-6-5-12a9 9 0 0 1 18 0c0 6-5 8-5 12zM12 26h8M14 29h4M13 13l3 3 3-3M16 16v7",
  link: "M14 19a5 5 0 0 1 0-7l4-5a5 5 0 0 1 8 7l-3 3M18 13a5 5 0 0 1 0 7l-4 5a5 5 0 0 1-8-7l3-3", star: "M16 4l3.5 8.5 9 .5-7 6 2.5 9-8-5-8 5 2.5-9-7-6 9-.5z", chat: "M4 7c8-3 17-3 24 0v13c-5 2-10 3-14 2l-7 6 1-7-4-1zM10 12h12M10 16h8"
};
const doodle = n => `<svg class="doodle" viewBox="0 0 32 32" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${DOODLE[n]}"/></svg>`;
const ex = x => isSentence(x) ? `<li><button type="button" class="n-ex" data-say="${esc(spokenEx(x))}">${star(x)}</button></li>` : `<li><span class="n-ex">${star(x)}</span></li>`;
const wrongEx = x => `<li class="n-bad"><span class="sr">Wrong: </span><s>${esc(x)}</s></li>`;
const term = (t, mean) => `<h3><span>${esc(t)}</span>${mean ? `<em>${esc(mean)}</em>` : ""}</h3>`;
const trick = t => `<p class="n-trick"><mark>${esc(t)}</mark></p>`;
const fline = f => `<p class="formula">${formula(f)}</p>`;

const noteBox = b => `<section class="n-box">${term(b.h)}${b.rule ? trick(b.rule) : ""}${(b.f || []).map(fline).join("")}<ul>${b.ok.map(ex).join("")}${(b.no || []).map(wrongEx).join("")}</ul></section>`;
const noteTenses = list => `<ul class="n-voices">${list.map(([name, f, e, pf, pe]) => `<li>${term(name)}<div><small>Active</small>${fline(f)}<ul>${ex(e)}</ul></div><div><small>Passive</small>${pf ? `${fline(pf)}<ul>${ex(pe)}</ul>` : "<p>not used</p>"}</div></li>`).join("")}</ul>`;
const noteLines = lines => lines.map(l => { const [k, t] = [l[0], l.slice(2)]; return k === ">" ? term(...t.split(" | ")) : k === "!" ? trick(`trick: ${t}`) : k === "=" ? fline(t) : `<ul>${k === "x" ? wrongEx(t) : ex(t)}</ul>`; }).join("");
const oneBody = () => `<div class="n-cols">${K.oneSheet.map((s, i) => `<section class="n-part"><h2>${i + 1}. <span>${esc(s.h)}</span>${doodle(s.icon)}</h2>${s.tenses ? `<div class="n-table">${s.tenses.map(([t, ...r]) => `<div><h3><span>${t}</span></h3>${r.map(([n, f]) => `<p><small>${n}</small>${formula(f)}</p>`).join("")}</div>`).join("")}</div>` : ""}${noteLines(s.lines)}</section>`).join("")}</div>`;
const deckBody = d => `<div class="n-cols">${d.list.map(x => `<section class="n-box">${term(x.term, x.mean)}<ul>${ex(x.ex.replace(/\[([^\]]*)\]/g, "*$1*"))}</ul></section>`).join("")}</div>`;

// Every page of notes: id, title, about, drawing, page body, practice link, speaking link, what to open for more.
const NOTES = [
  { id: "one", en: "English grammar on one page", about: "Every shortcut together", icon: "star", body: oneBody, more: ["#/rules", "Rules and formulas"] },
  ...K.cheats.map((c, i) => ({ id: String(i + 1), en: c.en, about: c.about, icon: c.icon, silent: c.silent, more: c.more, body: () => `${c.tenses ? noteTenses(c.tenses) : ""}<div class="n-cols">${c.boxes.map(noteBox).join("")}</div>` })),
  ...K.decks.map(d => ({ id: d.id, en: deckName(d), about: d.about, icon: d.id === "ask" ? "ask" : d.id === "prep" ? "link" : "chat", deck: 1, body: () => deckBody(d), more: [`#/deck/${d.id}`, "Open as a list"] }))
];
const paper = (n, tag = "h1") => `<article class="note" data-note="${n.id}"><${tag} class="n-title">${doodle(n.icon)}<span>${esc(n.en)}</span></${tag}>${n.body()}<p class="n-end"><mark>${n.deck ? "Say each sentence aloud three times." : "Read it, cover it, then say it from memory."}</mark></p></article>`;

function vCheat(id) {
  const at = NOTES.findIndex(n => n.id === id), n = NOTES[at], next = NOTES[at + 1];
  const printing = () => { $("#print").onclick = () => window.print(); };
  if (id === "all") {
    page(`<a class="backlink" href="#/cheat">${ICON.back}Cheat sheets</a><h1 class="noprint">All cheat sheets</h1><p class="lead">In the print window you can also choose Save as PDF, and keep them on your phone.</p>
      <p class="after noprint"><button class="btn" id="print" type="button">Print or save as PDF</button></p>${NOTES.map(n => paper(n, "h2")).join("")}`, "learn");
    return printing();
  }
  if (!n) {
    const cards = list => `<ul class="n-cards">${list.map(n => `<li><a href="#/cheat/${n.id}">${doodle(n.icon)}<b>${esc(n.en)}</b><span>${esc(n.about)}</span></a></li>`).join("")}</ul>`;
    return page(`${head("Cheat sheets", "Short handwritten notes to revise from. Read one a day for 10 minutes, then practise it.", ["#/learn", "Grammar"])}
      <h2>Grammar</h2>${cards(NOTES.filter(n => !n.deck))}<h2>Words and phrasal verbs</h2>${cards(NOTES.filter(n => n.deck))}
      <p class="after"><a class="btn quiet" href="#/cheat/all">See all and print</a></p>`, "learn");
  }
  page(`<a class="backlink" href="#/cheat">${ICON.back}Cheat sheets</a>${paper(n)}<p class="mute after noprint">Tap a sentence to hear it.</p>
    <div class="row"><a class="btn" href="#/play/${n.deck ? "deck" : "cheat"}/${n.id}">Practise</a>${n.silent ? "" : `<a class="btn quiet" href="#/repeat/${n.deck ? "deck" : "cheat"}-${n.id}">Say these aloud</a>`}<button class="btn quiet" id="print" type="button">Print or save as PDF</button></div>
    <ul class="list after noprint">${next ? row(`#/cheat/${next.id}`, `Next: ${next.en}`, next.about) : ""}${row(...[...n.more, "Learn more about this"])}</ul>`, "learn");
  printing();
}
// Full sentences only, without the label before a colon or the note in brackets.
const cheatSay = id => (id === "one" ? K.oneSheet.flatMap(s => s.lines.filter(l => l[0] === "-").map(l => [l.slice(2), s.h]))
  : K.cheats[id - 1].tenses ? K.cheats[id - 1].tenses.flatMap(t => [[t[2], t[0]], ...(t[4] ? [[t[4], `${t[0]}, passive`]] : [])])
  : K.cheats[id - 1].boxes.flatMap(b => b.ok.map(x => [x, b.h]))).filter(([x]) => isSentence(x)).map(([x, note]) => ({ en: spokenEx(x), note }));

Q.cheat = id => {
  if (id === "one") return shuffle([1, 2, 3, 4, 5, 6, 7, 8].flatMap(n => shuffle(Q.cheat(n)).slice(0, 2)));
  const n = +id, c = K.cheats[n - 1], words = s => s.toLowerCase().match(/[a-z']+/g), sheet = i => Q.sheet(K.sheets.find(s => s.id === i));
  // Each wrong example goes with the right example that shares the most words.
  const like = (x, w) => words(x).filter(t => w.includes(t)).length / words(x).length;
  const pairs = c.boxes.flatMap(b => (b.no || []).map(no => { const w = words(no), a = b.ok.map(plainEx).sort((x, y) => like(y, w) - like(x, w))[0]; return { type: "mcq", help: "Which sentence is correct?", q: "", a, wrong: [no], why: b.rule, say: a }; }));
  if (n === 1) return Q.parts();
  if (n === 2) {
    const both = c.tenses.filter(t => t[3]);
    return shuffle([...shuffle(both).slice(0, 5).map(t => ({ type: "mcq", help: "Make it passive", q: t[2], a: t[4], wrong: others(both.map(x => x[4]), t[4], 2), why: `${t[0]}: ${plainFormula(t[3])}`, say: t[4] })),
      ...shuffle(c.tenses).slice(0, 5).map(t => ({ type: "mcq", help: "Which tense is this?", q: t[2], a: t[0], wrong: others(c.tenses.map(x => x[0]), t[0], 2), why: plainFormula(t[1]), say: t[2], showA: 1 })), ...pairs]);
  }
  if (n === 7) {
    const prep = K.decks.find(d => d.id === "prep"), here = c.boxes.filter(b => /^Pairs/.test(b.h)).flatMap(b => b.ok.map(x => x.split(/[: ]/)[0]));
    return shuffle([...shuffle(K.ifGaps).slice(0, 4).map(([q, a, wrong, why]) => ({ type: "mcq", help: "Choose the right words", q, a, wrong, why, say: fill(q, a) })), ...pairs, ...shuffle(Q.deck({ ...prep, list: prep.list.filter(x => here.includes(x.term.split(" ")[0])) }, 99)).slice(0, 6)]);
  }
  const more = { 3: ["agree"], 4: ["connect"], 5: ["marks"], 6: ["whowhich", "balance"], 8: ["articles", "inonat"] }[n];
  return shuffle([...(n === 8 ? [] : pairs), ...shuffle(more.flatMap(sheet)).slice(0, n === 8 ? 12 : 12 - pairs.length)]);
};
