// The 100 daily-life conversations: reading the text above into data, then the pages and practice.
K.lifeParts = [];
K.life = [];
for (const line of K.lifeText.split("\n")) {
  const k = line[0], t = line.slice(2).trim(), now = K.life[K.life.length - 1];
  if (k === "#") K.lifeParts.push(t);
  else if (k === "@") { const [en, a] = t.split(" | "); K.life.push({ n: K.life.length + 1, id: `life-${K.life.length + 1}`, part: K.lifeParts.length - 1, en, a, lines: [], more: [] }); }
  else if (k === "A" || k === "B") now.lines.push({ who: k, en: t.replace(/^ /, "") });
  else if (k === "+") { const [en, note] = t.split(" | "); now.more.push({ en, note }); }
  else if (k === "~") { const [frame, words] = t.split(" = "); now.swap = { frame, words: words.split(" / ") }; }
  else if (k === "?") now.tip = t;
}
delete K.lifeText;
const lifeOf = id => K.life.find(t => t.id === id);
const swapSaid = s => s.words.map(w => cap(fill(s.frame, w)));
const lifeSaid = K.life.flatMap(t => [...t.lines.map(l => ({ en: l.en, note: t.en })), ...t.more.map(m => ({ en: m.en, note: m.note || t.en }))]);
const nextLife = () => K.life.find(t => !S.said["talk-" + t.id]) || K.life[dayNum() % K.life.length];
// On Today: the next one, or the one just finished.
const todayLife = () => today().courage && [...K.life].reverse().find(t => S.said["talk-" + t.id]) || nextLife();

function vLife(n) {
  const t = K.life[+n - 1];
  if (!t) {
    const next = nextLife(), done = K.life.filter(t => S.said["talk-" + t.id]).length;
    const item = t => row(`#/life/${t.n}`, `${t.n}. ${t.en}`, "", { right: tick(S.said["talk-" + t.id]) });
    page(`${head("100 daily conversations", `Real conversations for home, friends, shops, travel, health, study and work. Do one a day. ${done ? `You have done ${done}.` : ""}`, ["#/speak", "Speak"])}
      <p class="after"><a class="btn" href="#/life/${next.n}">${done ? "Next" : "Start"}: ${esc(next.en)}</a></p>
      <label class="field">Find a conversation or sentence<input id="find" type="search" autocomplete="off" placeholder="doctor, refund, late"></label><div id="res"></div>
      <div id="cats">${K.lifeParts.map((p, i) => `<h2>${esc(p)}</h2><ul class="list two">${K.life.filter(t => t.part === i).map(item).join("")}</ul>`).join("")}</div>`, "speak");
    $("#find").oninput = e => {
      const s = e.target.value.trim().toLowerCase(), has = x => x.toLowerCase().includes(s); $("#cats").hidden = !!s;
      const talks = s ? K.life.filter(t => has(t.en)) : [], said = s ? lifeSaid.filter(x => has(x.en)).slice(0, 30) : [];
      $("#res").innerHTML = !s ? "" : talks.length || said.length ? `${talks.length ? `<ul class="list after">${talks.map(item).join("")}</ul>` : ""}${said.length ? lines(said) : ""}` : `<p class="empty">Nothing found. Try one word, such as "ticket" or "sorry".</p>`;
    };
    return;
  }
  const after = K.life[t.n], first = t.lines[0].who === "B" ? "You start this one." : "";
  page(`${head(t.en, `You are talking to: ${esc(t.a)}. ${first}`, ["#/life", "100 daily conversations"])}
    <div class="row"><a class="btn" href="#/talk/${t.id}">Practise with your voice</a><button class="btn quiet" id="all" type="button">${ICON.play}Play all</button></div>
    <h2>The conversation</h2><ol class="chat read">${t.lines.map(l => `<li class="${l.who === "B" ? "mine" : "theirs"}"><b class="sr">${l.who === "B" ? "You" : esc(t.a)}:</b><span>${esc(l.en)}</span>${sayBtn(l.en)}</li>`).join("")}</ol>
    <h2>You can also say</h2>${lines(t.more)}
    <h2>Change one part</h2><p class="prose">Say the whole sentence each time.</p><p class="frame">${esc(t.swap.frame).replace("___", `<b class="blank"><span class="sr">blank</span></b>`)}</p>${lines(swapSaid(t.swap).map(en => ({ en })))}
    <h2>Good to know</h2><p class="prose">${esc(t.tip)}</p>
    <div class="row"><a class="btn quiet" href="#/repeat/${t.id}">Say all sentences aloud</a><a class="btn quiet" href="#/play/life/${t.n}">Take the quiz</a>${after ? `<a class="btn quiet" href="#/life/${after.n}">Next: ${esc(after.en)}</a>` : ""}</div>`, "speak");
  playAll($("#all"), $$(".chat.read li"));
}

// Best reply, missing words, and sentences to put in order, all from one conversation.
Q.life = t => {
  const long = l => l.en.split(" ").length > 4, replies = [];
  t.lines.forEach((l, i) => { const b = t.lines[i + 1]; if (l.who === "A" && b && b.who === "B" && long(b)) replies.push([l.en, b.en]); });
  const away = K.life.filter(x => x.part !== t.part).flatMap(x => x.lines.filter(l => l.who === "B" && long(l)).map(l => l.en));
  const all = [...t.lines.map(l => l.en), ...t.more.map(m => m.en)];
  return [...shuffle(replies).slice(0, 4).map(([q, a]) => ({ type: "mcq", help: `${t.a} says this. What is the best reply?`, q, a, wrong: others(away, a, 2), why: "", say: a, showA: 1 })),
    ...shuffle(t.more.filter(m => m.note && !/^(formal|friendly|British|American|for |a reply|when )/.test(m.note))).slice(0, 2).map(m => ({ type: "mcq", help: "What does this mean?", q: m.en, a: m.note, wrong: others([...new Set(K.life.filter(x => x !== t).flatMap(x => x.more).map(x => x.note).filter(x => x && !/^(formal|friendly|British|American|for |a reply|when )/.test(x)))], m.note, 2), why: "", say: m.en, showA: 1 })),
    ...shuffle(Q.build(all)).slice(0, 4)];
};
