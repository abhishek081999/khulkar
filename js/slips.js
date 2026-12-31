// My mistakes: every wrong quiz answer is saved and comes back after 1, 3 and 7 days. Three right answers in a row, and it is fixed.
const SLIP_GAPS = [1, 3, 7], SLIP_MAX = 300;
const slipKey = q => [q.type, q.type === "build" ? "" : q.q || q.bad || q.play || q.help, q.type === "build" ? q.en : q.a].join("|");
const slipList = () => Object.entries(S.slips).map(([key, x]) => ({ ...x, key }));
const slipsDue = () => slipList().filter(x => x.due <= dayNum());
const slipAnswer = x => x.type === "build" ? x.en : x.type === "mcq" && x.say && !x.showA ? x.say : x.a;

// Called after every answer in play(). Returns a function that takes the change back.
function noteSlip(q, ok, you, from) {
  const key = slipKey(q), old = S.slips[key], fixed = S.fixed;
  if (ok) {
    if (!q.review || !old || old.due > dayNum()) return () => { }; // only a review on its day counts
    const box = old.box + 1;
    if (box >= SLIP_GAPS.length) { delete S.slips[key]; S.fixed++; } else S.slips[key] = { ...old, box, due: dayNum() + SLIP_GAPS[box] };
  } else {
    const { review, key: _, ...plain } = q, src = q.review && old ? old : { from: from.title, back: from.back };
    delete S.slips[key]; // so that the newest is always last
    S.slips[key] = { ...plain, you, from: src.from, back: src.back, box: 0, due: dayNum() + SLIP_GAPS[0] };
    const keys = Object.keys(S.slips); keys.slice(0, Math.max(0, keys.length - SLIP_MAX)).forEach(k => delete S.slips[k]);
  }
  save();
  return () => { if (old) S.slips[key] = old; else delete S.slips[key]; S.fixed = fixed; save(); };
}
function playSlips() {
  const due = slipsDue(), list = shuffle(due.length ? due : slipList()).slice(0, 10), was = S.fixed;
  play({ title: "My mistakes", back: "#/slips", questions: list.map(x => ({ ...x, review: true })), onDone: pct => {
    complete("build"); const n = S.fixed - was, left = slipsDue().length, later = due.length && list.some(x => S.slips[x.key] && S.slips[x.key].box);
    return { text: `${n > 0 ? `${n} ${n === 1 ? "mistake is" : "mistakes are"} fixed for good. ` : ""}${later ? "The ones you got right come back in a few days. " : ""}${pct < 100 ? "The ones you missed come back tomorrow." : ""}`, next: left ? "#/slips" : "#/", nextText: left ? `${left} more to review` : "Go to Today", also: ["#/slips", "See my mistakes"] };
  } });
}
const slipWhen = x => { const n = x.due - dayNum(); return n <= 0 ? "Ready to review now" : n === 1 ? "Comes back tomorrow" : `Comes back in ${n} days`; };
let slipAll = false;
function vSlips() {
  const all = slipList().sort((a, b) => a.due - b.due), due = slipsDue().length;
  const places = {}; all.forEach(x => { (places[x.from] = places[x.from] || { n: 0, back: x.back }).n++; });
  const top = Object.entries(places).filter(p => p[1].n > 1).sort((a, b) => b[1].n - a[1].n).slice(0, 3);
  const about = "Every question you get wrong is saved here. It comes back after 1 day, then after 3 days, then after 7. Three right answers in a row, and it is fixed.";
  if (!all.length) return page(`${head("My mistakes", about, ["#/", "Today"])}
    <p class="empty">${S.fixed ? `You have fixed all your mistakes: ${S.fixed} so far. Keep practising to find new ones.` : "Nothing here yet. Do any practice in the app, and your wrong answers will appear here."}</p>
    <p class="after"><a class="btn" href="#/play/mixed">Take a mixed test</a></p>`, "");
  page(`${head("My mistakes", about, ["#/", "Today"])}
    <p class="after"><a class="btn${due ? "" : " quiet"}" href="#/play/slips">${due ? `Review ${Math.min(due, 10)} now` : "Practise early"}</a></p>
    <p class="mute after">${due ? `${due} ready today. ` : `Nothing to review today. ${slipWhen(all[0])}. If you practise early, the dates stay the same. `}${all.length} saved, ${S.fixed} fixed.</p>
    ${top.length ? `<h2>Where you slip most</h2><ul class="list">${top.map(([name, p]) => row(p.back, name, "Read it again", { right: `${p.n}` })).join("")}</ul>` : ""}
    <h2>Your mistakes</h2><ul class="fixes slips">${(slipAll ? all : all.slice(0, 20)).map(x => `<li><p class="mute">${esc(x.from)}</p>${x.type === "mcq" && (x.q || x.help) ? `<p>${esc(x.q || x.help)}</p>` : x.type === "listen" ? "<p>Which word do you hear?</p>" : x.type === "fix" ? `<p>Correct this: ${esc(x.bad)}</p>` : ""}
      <p class="was">You said: <s>${esc(x.you)}</s></p><p class="now"><span class="sr">Right: </span><span>${esc(slipAnswer(x))}</span>${sayBtn(x.play || slipAnswer(x))}</p>${x.why ? `<p class="why">${esc(x.why)}</p>` : ""}
      <div class="slip-end">${dots(x.box, 3)}<span class="mute">${slipWhen(x)}</span><button type="button" class="textbtn" data-slip="${esc(x.key)}">Remove<span class="sr"> ${esc(slipAnswer(x))}</span></button></div></li>`).join("")}</ul>
    ${!slipAll && all.length > 20 ? `<p class="after"><button type="button" class="btn quiet" id="more">Show all ${all.length}</button></p>` : ""}`, "");
  $$("[data-slip]").forEach(b => b.onclick = () => { delete S.slips[b.dataset.slip]; save(); const y = scrollY; vSlips(); scrollTo(0, y); main.focus({ preventScroll: true }); toast("Removed."); });
  if ($("#more")) $("#more").onclick = () => { slipAll = true; const y = scrollY; vSlips(); scrollTo(0, y); };
}
