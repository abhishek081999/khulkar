// Etiquette: reading the text into data, then the pages and practice. It belongs to Soft skills.
K.mannerParts = [];
K.manners = [];
for (const line of K.mannerText.split("\n").filter(Boolean)) {
  const k = line[0], t = line.slice(2), now = K.manners[K.manners.length - 1], cut = t.split(" | ");
  if (k === "#") K.mannerParts.push(t);
  else if (k === "@") K.manners.push({ n: K.manners.length + 1, id: cut[0], part: K.mannerParts.length - 1, en: cut[1], about: cut[2], yes: [], no: [], say: [], quiz: [] });
  else if (k === "d") now.yes.push(t);
  else if (k === "n") now.no.push(t);
  else if (k === "+") now.say.push({ en: cut[0], note: cut[1] });
  else if (k === "q") now.quiz.push([cut[0], cut[1], cut[2].split(" / "), cut[3]]);
  else if (k === "?") now.tip = t;
}
delete K.mannerText;
const mannerOf = id => K.manners.find(m => m.id === id), mannerDone = m => !!S.said[`manner-${m.id}`];
const nextManner = () => K.manners.find(m => !mannerDone(m));
const mannerSaid = K.manners.flatMap(m => m.say.map(x => ({ en: x.en, note: x.note || m.en })));

Q.mannerCase = m => m.quiz.map(([q, a, wrong, why]) => ({ type: "mcq", help: m.en, q, a, wrong, why, say: "" }));
Q.mannerSort = m => { const no = shuffle(m.no); return shuffle(m.yes).slice(0, 2).map((a, i) => ({ type: "mcq", help: m.en, q: "Which one is good manners?", a, wrong: no.slice(i * 2, i * 2 + 2), why: "", say: "" })); };
Q.manner = m => [...shuffle(Q.mannerCase(m)), ...Q.mannerSort(m), ...shuffle(Q.build(m.say)).slice(0, 2)];
Q.polite = () => { const i = 1 + Math.floor(Math.random() * (K.polite.length - 1)); return { type: "mcq", help: "How polite should you be?", q: "Which one is the most polite?", a: K.polite[i][0], wrong: shuffle(K.polite.slice(0, i)).slice(0, 2).map(x => x[0]), why: K.polite[i][1], say: K.polite[i][0] }; };
Q.mannerTest = () => shuffle([...shuffle(K.manners.flatMap(Q.mannerCase)).slice(0, 10), ...shuffle(K.manners).slice(0, 4).map(m => Q.mannerSort(m)[0]), Q.polite()]);
function playManner(id) {
  const m = mannerOf(id);
  if (m) return play({ title: m.en, back: `#/etiquette/${id}`, questions: Q.manner(m), onDone: pct => {
    if (pct < 60) return { text: "You need 60% to finish this page. Read it once more and try again.", next: `#/etiquette/${id}`, nextText: "Read it again" };
    S.said[`manner-${id}`] = (S.said[`manner-${id}`] || 0) + 1; save(); complete("build"); const n = nextManner();
    return { next: n ? `#/etiquette/${n.id}` : "#/play/manner", nextText: n ? `Next: ${n.en}` : "Take the etiquette test", also: [`#/repeat/polite-${id}`, "Say the sentences aloud"] };
  } });
  play({ title: "Etiquette test", back: "#/etiquette", questions: Q.mannerTest(), onDone: pct => {
    const was = S.best["manner-test"] >= 80; S.best["manner-test"] = Math.max(S.best["manner-test"] || 0, pct); save(); complete("build", pct >= 80 && !was);
    return { text: pct >= 80 ? "You passed the etiquette test." : "You need 80% to pass. Look again at the places you missed.", next: "#/etiquette", nextText: "Back to Etiquette" };
  } });
}
function vEtiquette(id) {
  const m = mannerOf(id), test = S.best["manner-test"];
  if (!m) {
    const next = nextManner(), done = K.manners.filter(mannerDone).length, dinner = sceneOf("dinner");
    return page(`${head("Etiquette", `Good manners for ${K.manners.length} places, from a first hello to a dinner abroad. ${done ? `You have finished ${done}.` : "Each page takes about five minutes."}`, softBack)}
      <p class="after"><a class="btn" href="${next ? `#/etiquette/${next.id}` : "#/play/manner"}">${next ? `${done ? "Next" : "Start"}: ${esc(next.en)}` : "Take the etiquette test"}</a></p>
      ${K.mannerParts.map((p, i) => { const l = K.manners.filter(m => m.part === i); return `<h2>${esc(p)}</h2><ul class="list two">${l.map(m => row(`#/etiquette/${m.id}`, m.en, m.about, { right: tick(mannerDone(m)) })).join("")}</ul>`; }).join("")}
      <h2>How polite should you be?</h2><p class="prose">One request in six ways. It becomes more polite from top to bottom.</p>
      <ol class="method">${K.polite.map(([en, when]) => `<li><div><b>${esc(en)}</b><span>${esc(when)}</span></div>${sayBtn(en)}</li>`).join("")}</ol>
      <h2>Try it</h2><ul class="list">${row("#/scene/dinner", dinner.en, "A hard conversation. Your choices change the ending.", { left: tile(40, sceneBest(dinner) >= 80), right: sceneBest(dinner) != null ? `${esc(sceneBest(dinner))}%` : "" })}
      ${row("#/play/manner", "Etiquette test", "15 questions from all the places. Get 80% to pass.", { left: tile(41, test >= 80), right: test != null ? `${esc(test)}%` : "" })}</ul>`, "soft");
  }
  const after = K.manners[m.n], list = (l, ok) => `<ul class="checks ${ok ? "dos" : "donts"}">${l.map(x => `<li>${ok ? ICON.check : ICON.cross}<span>${esc(x)}</span></li>`).join("")}</ul>`;
  page(`${head(m.en, esc(m.about), ["#/etiquette", "Etiquette"])}
    <div class="two manners"><section><h2>Do</h2>${list(m.yes, 1)}</section><section><h2>Don't</h2>${list(m.no)}</section></div>
    <h2>Polite sentences</h2>${lines(m.say, 1)}
    <p class="after"><a class="btn quiet" href="#/repeat/polite-${m.id}">Say these with the mic</a></p>
    <h2>Good to know</h2><p class="prose">${esc(m.tip)}</p>
    <div class="row sticky"><a class="btn" href="#/play/manner/${m.id}">Start practice</a>${after ? `<a class="btn quiet" href="#/etiquette/${after.id}">Next page</a>` : ""}</div>`, "soft");
}
