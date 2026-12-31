// Keeps the app working without internet. Change the number in CACHE whenever you change any file.
const CACHE = "khulkar-19";
const FILES = ["./", "index.html", "css/style.css", "js/core.js", "js/quiz.js", "js/slips.js", "js/app.js", "js/data/grammar.js", "js/data/grammar2.js", "js/data/phrases.js", "js/data/sentences.js", "js/data/words.js", "js/data/speak.js", "js/data/voice.js", "js/voice.js", "js/data/rules.js", "js/rules.js", "js/data/more.js", "js/more.js", "js/data/cheat.js", "js/cheat.js", "js/data/life1.js", "js/data/life2.js", "js/life.js", "js/data/points1.js", "js/data/points2.js", "js/points.js", "js/data/common1.js", "js/data/common2.js", "js/data/common3.js", "js/data/accent.js", "js/data/sets.js", "js/vocab.js", "js/data/stories.js", "js/data/interview.js", "js/tell.js", "js/data/soft1.js", "js/data/soft2.js", "js/data/scenes.js", "js/soft.js", "js/data/manners.js", "js/manners.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("khulkar-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !(u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const saved = await c.match(e.request, { ignoreSearch: u.origin === location.origin });
    if (saved) return saved;
    const fresh = await fetch(e.request);
    if (fresh.ok) c.put(e.request, fresh.clone());
    return fresh;
  }));
});
