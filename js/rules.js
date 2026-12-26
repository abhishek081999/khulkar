// Rules at a glance: the twelve-tense chart, helping verbs and formula sheets.
const tenseNow = { verb: "play", who: "I", kind: "pos", open: {} };
const KINDS = [["pos", "Positive"], ["neg", "Negative"], ["ask", "Question"]];
const isOne = p => p === "He" || p === "She" || p === "It";
const beOf = p => p === "I" ? "am" : isOne(p) ? "is" : "are", wasOf = p => p === "I" || isOne(p) ? "was" : "were", haveOf = p => isOne(p) ? "has" : "have", doOf = p => isOne(p) ? "does" : "do";
const addS = v => /(s|sh|ch|x|o)$/.test(v) ? v + "es" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v + "s";
const formsOf = v => K.verbs.find(x => x.f[0] === v).f;

// Builds one sentence as [kind of word, text] pairs. s: subject, h: helping verb, v: main verb, o: the rest.
function tenseParts(t, who, kind, verb) {
  const f = formsOf(verb), [, obj, dur] = K.tenseVerbs.find(x => x[0] === verb);
  let aux = (t.aux || []).map(a => ({ be: t.aux.length === 1 ? beOf(who) : "be", have: t.aux[0] === "have" ? haveOf(who) : "have", was: wasOf(who) })[a] || a), v = f[t.form];
  if (!t.aux) {
    if (kind === "pos") v = t.time === "Past" ? f[1] : isOne(who) ? addS(f[0]) : f[0];
    else { aux = [t.time === "Past" ? "did" : doOf(who)]; v = f[0]; }
  }
  const tail = t.tail.replace(/^for/, kind === "neg" ? "for long" : `for ${dur}`), rest = aux.slice(1).join(" "), end = ["o", [obj, tail].filter(Boolean).join(" ")];
  const out = kind === "ask" ? [["h", cap(aux[0])], ["s", who === "I" ? who : who.toLowerCase()], ["h", rest], ["v", v], end]
    : kind === "neg" ? [["s", who], ["h", aux[0]], ["s", "not"], ["h", rest], ["v", v], end] : [["s", who], ["h", aux.join(" ")], ["v", v], end];
  return out.filter(p => p[1]);
}
const tenseText = (...a) => tenseParts(...a).map(p => p[1]).join(" ") + (a[2] === "ask" ? "?" : ".");
// The same sentence the way people say it: I'm, she's, don't, won't.
function spoken(text) {
  const s = text.replace(/^I am not\b/, "I'm not").replace(/\bwill not\b/, "won't").replace(/\b(is|are|was|were|have|has|had|do|does|did) not\b/, "$1n't");
  if (s !== text) return s;
  return text.replace(/^I am\b/, "I'm").replace(/^(You|We|They) are\b/, "$1're").replace(/^(He|She|It) (is|has)\b/, "$1's").replace(/^(I|You|We|They) have\b/, "$1've").replace(/^(I|You|He|She|We|They) had\b/, "$1'd").replace(/^(I|You|He|She|It|We|They) will\b/, "$1'll");
}
const paintParts = ps => ps.map(([k, x]) => k === "h" ? `<span class="w-help">${esc(x)}</span>` : k === "v" ? `<span class="w-verb">${esc(x)}</span>` : esc(x)).join(" ");
const formula = f => esc(f).replace(/\{([^}]*)\}/g, '<span class="w-help">$1</span>').replace(/\[([^\]]*)\]/g, '<span class="w-verb">$1</span>');
const plainFormula = f => f.replace(/[{}[\]]/g, "");
const timeline = t => `<div class="when" aria-hidden="true">${Array.from({ length: 15 }, (_, i) => `<i class="${[t.lit.includes(i) && "lit", i === t.ref && "ref", i === 7 && "here"].filter(Boolean).join(" ")}"></i>`).join("")}</div>`;
const WORDKEY = `<p class="wordkey"><span class="w-help">Helping verb</span><span class="w-verb">Main verb</span></p>`;

function vTenses(at) {
  const N = tenseNow;
  page(`${head("The 12 tenses", "Choose a person and a verb. Every sentence changes with you.", ["#/rules", "Rules and formulas"])}
    <div class="pick"><div class="seg" role="group" aria-label="Person">${K.people.map(p => `<button type="button" data-who="${p}">${p}</button>`).join("")}</div>
      <div class="pick-2"><div class="seg" role="group" aria-label="Kind of sentence">${KINDS.map(k => `<button type="button" data-kind="${k[0]}">${k[1]}</button>`).join("")}</div>
      <select id="tverb" aria-label="Verb">${K.tenseVerbs.map(v => `<option${v[0] === N.verb ? " selected" : ""}>${v[0]}</option>`).join("")}</select></div></div>
    ${WORDKEY}
    <div class="tgrid" id="tgrid"></div>
    <p class="tip">On each line of lights, the ring is now. Bright lights show when the action happens, and a rose light is the other moment you are talking about.</p>
    <div class="row"><a class="btn" href="#/play/tenses">Practise the 12 tenses</a><a class="btn quiet" href="#/repeat/tenses">Say these aloud</a></div>
    <h2>Verb forms in the formulas</h2><dl class="rules" id="vforms"></dl><p class="after"><a class="btn quiet" href="#/verbs">See ${K.verbs.length} verbs</a></p>
    <h2>Helping verbs for each person</h2><div class="scroll"><table class="grid"><thead><tr><th rowspan="2" scope="col">Person</th><th colspan="3" scope="colgroup">Present</th><th colspan="3" scope="colgroup">Past</th></tr><tr>${["be", "have", "do", "be", "have", "do"].map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead>
      <tbody>${K.people.map(p => `<tr><th scope="row">${p}</th>${[beOf(p), haveOf(p), doOf(p), wasOf(p), "had", "did"].map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="prose">For the future, use will with every person.</p>
    <h2>Easy rules to remember</h2><ul class="list tips">${K.tenseTips.map(t => `<li><b>${esc(t[0])}</b><span>${esc(t[1])}</span></li>`).join("")}</ul>`, "learn");
  const draw = () => {
    $$("[data-who]").forEach(b => b.setAttribute("aria-pressed", b.dataset.who === N.who)); $$("[data-kind]").forEach(b => b.setAttribute("aria-pressed", b.dataset.kind === N.kind));
    $("#tgrid").innerHTML = K.tenses.map((t, i) => {
      const text = tenseText(t, N.who, N.kind, N.verb), short = spoken(text);
      return `${i % 4 ? "" : `<h2>${t.time}</h2>`}<section class="tense" id="t-${t.id}"><h3>${t.en}</h3><p class="mute">${t.use}</p>${timeline(t)}
        <div class="t-say"><p>${paintParts(tenseParts(t, N.who, N.kind, N.verb))}${N.kind === "ask" ? "?" : "."}${short === text ? "" : `<small>Spoken: ${esc(short)}</small>`}</p>${sayBtn(short)}</div>
        <p class="formula">${formula(t[N.kind])}</p>
        <details data-t="${t.id}"${N.open[t.id] ? " open" : ""}><summary>All persons</summary><ul>${K.people.map(p => `<li>${paintParts(tenseParts(t, p, N.kind, N.verb).slice(0, -1))}</li>`).join("")}</ul><a href="#/lesson/${t.lesson || t.id}">Open the full lesson</a></details></section>`;
    }).join("");
    $$("[data-t]").forEach(d => d.ontoggle = () => { N.open[d.dataset.t] = d.open; });
    const f = formsOf(N.verb);
    $("#vforms").innerHTML = [["V1, the base form", f[0]], ["V2, the past form", f[1]], ["V3, the past participle", f[2]], ["V1+ing", f[3]], ["V1+s/es, for he, she and it", addS(f[0])]].map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("");
  };
  $$("[data-who]").forEach(b => b.onclick = () => { N.who = b.dataset.who; draw(); });
  $$("[data-kind]").forEach(b => b.onclick = () => { N.kind = b.dataset.kind; draw(); });
  $("#tverb").onchange = e => { N.verb = e.target.value; draw(); };
  draw();
  if (at && $("#t-" + CSS.escape(at))) requestAnimationFrame(() => $("#t-" + CSS.escape(at))?.scrollIntoView({ block: "center" }));
}
function vRules(id) {
  const s = K.sheets.find(x => x.id === id);
  if (!s) {
    const sheets = g => K.sheets.filter(x => x.group === g).map(x => row(`#/rules/${x.id}`, x.en, x.about)).join("");
    return page(`${head("Rules and formulas", "The main rules of English in short, each with an example. Look here when you forget something.", ["#/learn", "Grammar"])}
      <h2>Verbs</h2><ul class="list two">${row("#/tenses", "The 12 tenses", "Every person, every verb form, with formulas")}${sheets("Verbs")}${row("#/phrasal", "Phrasal verbs", "put off, look after, run out of")}</ul>
      <h2>Words</h2><ul class="list two">${row("#/parts", "Parts of speech", "Noun, verb, adjective and the other five")}${row("#/deck/ask", "Question words", deckOf("ask").about)}${row("#/deck/prep", "Words and their prepositions", deckOf("prep").about)}${sheets("Words")}</ul>
      <h2>Quick tricks</h2><ul class="list two">${sheets("Quick tricks")}</ul>
      <h2>Building sentences</h2><ul class="list two">${sheets("Building sentences")}</ul>`, "learn");
  }
  const quiz = s.rows.some(r => r[3]);
  page(`${head(s.en, esc(s.about) + ".", ["#/rules", "Rules and formulas"])}${s.rows.some(r => /[{[]/.test(r[1])) ? WORDKEY : ""}
    <ul class="sheet">${s.rows.map(r => `<li><div><h2>${esc(r[0])}</h2><p class="formula">${formula(r[1])}</p><p class="en">${esc(r[2])}</p>${r[3] ? `<p class="was"><span class="sr">Wrong: </span><s>${esc(r[3])}</s></p>` : ""}</div>${sayBtn(r[2])}</li>`).join("")}</ul>${s.note ? `<p class="prose">${esc(s.note)}</p>` : ""}
    <div class="row">${quiz ? `<a class="btn" href="#/play/sheet/${s.id}">Practise</a>` : ""}${s.silent ? "" : `<a class="btn quiet" href="#/repeat/rules-${s.id}">Say these aloud</a>`}${s.silent ? "" : `<a class="btn${quiz ? " quiet" : ""}" href="#/lesson/${s.lesson}">Open the full lesson</a>`}</div>`, "learn");
}

// Twelve questions, one for each tense, mixing four kinds.
Q.tenses = () => {
  const people = K.people.filter(p => p !== "It"), any = a => a[Math.floor(Math.random() * a.length)], verbOf = (t, who, verb) => tenseParts(t, who, "pos", verb).slice(1, -1).map(p => p[1]).join(" ");
  return shuffle(K.tenses.map((t, i) => [t, i])).map(([t, i], n) => {
    const who = any(people), verb = any(K.tenseVerbs)[0], text = tenseText(t, who, "pos", verb), near = K.tenses.filter((x, k) => k !== i && (x.time === t.time || k % 4 === i % 4)), why = `${t.en}: ${plainFormula(t.pos)}`;
    if (n % 4 === 1) return { type: "mcq", help: "Which tense is this?", q: text, a: t.en, wrong: shuffle(near).slice(0, 3).map(x => x.en), why: `${t.use}. ${plainFormula(t.pos)}`, say: text, showA: 1 };
    if (n % 4 === 2) return { type: "mcq", help: "Choose the right formula", q: t.en, a: plainFormula(t.pos), wrong: shuffle(near).slice(0, 2).map(x => plainFormula(x.pos)), why: text, say: text, showA: 1 };
    if (n % 4 === 3) return { type: "build", en: tenseText(t, who, "ask", verb), note: "", extra: [] };
    const a = verbOf(t, who, verb), slip = verbOf(t, isOne(who) ? "They" : "He", verb);
    const wrong = [...new Set([slip, ...shuffle(near).map(x => verbOf(x, who, verb))])].filter(x => x !== a).slice(0, 3);
    return { type: "mcq", help: `${t.en} of "${verb}"`, q: text.replace(` ${a}`, " ___"), a, wrong, why, say: text };
  });
};
