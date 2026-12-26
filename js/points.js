// The 87 grammar points for daily speaking: reading the text into data, then the pages and practice.
K.pointParts = [];
K.points = [];
for (const line of K.pointText.split("\n")) {
  const k = line[0], t = line.slice(2).trim(), now = K.points[K.points.length - 1], cut = t.split(" | ");
  if (k === "#") K.pointParts.push(t);
  else if (k === "@") K.points.push({ n: K.points.length + 1, id: `point-${K.points.length + 1}`, part: K.pointParts.length - 1, en: cut[0], full: cut[1], forms: [], ex: [], wrong: [], quiz: [] });
  else if (k === "i") now.intro = t;
  else if (k === "f") now.forms.push({ en: cut[1], note: cut[2] ? `${cut[0]}, ${cut[2]}` : cut[0] });
  else if (k === "+") now.ex.push({ en: cut[0], note: cut[1] });
  else if (k === "x") now.wrong.push(cut);
  else if (k === "q") now.quiz.push([cut[0], cut[1], cut[2].split(" / "), cut[3]]);
  else if (k === "t") now.task = t;
}
delete K.pointText;
// The order to learn them in: the most useful ones first, then the rest.
const POINT_FIRST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13, 15, 18, 19, 20, 25, 28];
const pointOrder = [...POINT_FIRST, ...K.points.map(p => p.n).filter(n => !POINT_FIRST.includes(n))].map(n => K.points[n - 1]);
const pointDone = p => !!S.said[p.id];
const nextPoint = () => pointOrder.find(p => !pointDone(p));
const pointSaid = K.points.flatMap(p => [...p.forms, ...p.ex].map(x => ({ en: x.en, note: p.en })));
Q.point = p => [...shuffle(Q.lesson(p)), ...shuffle(Q.build([...p.forms, ...p.ex].map(x => x.en))).slice(0, 3), ...shuffle(Q.fixes(p)).slice(0, 2)];
Q.pointPart = i => { const ps = K.points.filter(p => p.part === i); return shuffle([...shuffle(ps.flatMap(Q.lesson)).slice(0, 8), ...shuffle(ps.flatMap(Q.fixes)).slice(0, 2), ...shuffle(ps.flatMap(p => Q.build(p.ex.map(x => x.en)))).slice(0, 2)]); };

function vPoints(n) {
  const p = K.points[+n - 1];
  if (!p) {
    const next = nextPoint(), done = K.points.filter(pointDone).length;
    const item = p => row(`#/points/${p.n}`, `${p.n}. ${p.en}`, p.forms[0].en, { right: tick(pointDone(p)) });
    page(`${head(`${K.points.length} grammar points for speaking`, `Almost all the grammar you need for daily conversation, with one short page for each point. ${done ? `You have finished ${done}.` : ""}`, ["#/learn", "Grammar"])}
      <p class="after"><a class="btn" href="#/points/${(next || K.points[0]).n}">${!next ? "Start again" : done ? "Next" : "Start"}: ${esc((next || K.points[0]).en)}</a></p>
      <p class="prose">This button follows an easy order: first the 17 points you need every day, then all the others.</p>
      <h2>Speak about today</h2><p class="prose">Do this once a day. Finish the three sentences aloud, and listen to yourself.</p>${lines(["Today I went to...", "I ate...", "I felt..."].map(en => ({ en })))}<div id="own"></div>
      ${K.pointParts.map((name, i) => `<h2>${esc(name)}</h2><ul class="list two">${K.points.filter(p => p.part === i).map(item).join("")}</ul><p class="after"><a class="btn quiet" href="#/play/points/${i + 1}">Practise this group</a></p>`).join("")}`, "learn");
    recordBox($("#own"));
    return;
  }
  const at = pointOrder.indexOf(p), after = pointOrder[at + 1], lesson = K.grammar.find(l => l.id === p.full), sheet = !lesson && K.sheets.find(s => s.id === p.full);
  page(`${head(p.en, "", ["#/points", `${K.points.length} grammar points`])}
    <p class="prose">${esc(p.intro)}</p>
    <h2>How to say it</h2>${lines(p.forms, 1)}
    <h2>More examples</h2>${lines(p.ex, 1)}
    <p class="after"><a class="btn quiet" href="#/repeat/${p.id}">Say these with the mic</a></p>
    <h2>Watch out</h2><ul class="fixes">${p.wrong.map(fix).join("")}</ul>
    <h2>Your turn to speak</h2><p class="prose">${esc(p.task)}</p><div id="own"></div>
    ${lesson || sheet ? `<h2>Want to know more?</h2><ul class="list">${lesson ? row(`#/lesson/${lesson.id}`, lesson.en, `The full lesson: ${lesson.about}`) : row(`#/rules/${sheet.id}`, sheet.en, "Rules and formulas")}</ul>` : ""}
    <div class="row sticky"><a class="btn" href="#/play/point/${p.n}">Start practice</a>${after ? `<a class="btn quiet" href="#/points/${after.n}">Next point</a>` : ""}</div>`, "learn");
  recordBox($("#own"));
}
