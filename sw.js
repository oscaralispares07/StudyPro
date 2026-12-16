// Service worker: hace la app instalable y usable sin conexión.
const CACHE = 'campus-ade-cdbf3e398e';
const PRECACHE = ["./", "index.html", "manifest.webmanifest", "css/app.css", "css/video.css", "js/ai.js", "js/app.js", "js/data.js", "js/lesson-core.js", "js/lib.js", "js/logic.js", "js/md.js", "js/store.js", "js/ui.js", "js/v-docs.js", "js/v-home.js", "js/v-plan.js", "js/v-study.js", "js/v-subject.js", "js/video.js", "lessons/conta-10.js", "lessons/conta-11.js", "lessons/conta-13.js", "lessons/conta-14.js", "lessons/conta-15.js", "lessons/conta-16.js", "lessons/conta-6.js", "lessons/conta-9.js", "lessons/eee-1.js", "lessons/eee-2.js", "lessons/eee-3.js", "lessons/eee-4.js", "lessons/eee-5.js", "lessons/esta-1.js", "lessons/esta-2.js", "lessons/esta-3.js", "lessons/esta-4.js", "lessons/esta-5.js", "lessons/esta-6.js", "lessons/esta-7.js", "lessons/index.js", "lessons/macro-1.js", "lessons/macro-2.js", "lessons/macro-3.js", "lessons/macro-4.js", "lessons/macro-5.js", "lessons/macro-6.js", "lessons/mates-1.js", "lessons/mates-2.js", "lessons/mates-3.js", "lessons/mates-4.js", "lessons/sp-1.js", "lessons/sp-10.js", "lessons/sp-11.js", "lessons/sp-12.js", "lessons/sp-2.js", "lessons/sp-3.js", "lessons/sp-4.js", "lessons/sp-5.js", "lessons/sp-6.js", "lessons/sp-7.js", "lessons/sp-8.js", "lessons/sp-9.js", "notes/conta.md", "notes/eee.md", "notes/esta.md", "notes/macro.md", "notes/mates.md", "notes/sp.md", "icons/apple-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "vendor/katex/katex.min.js", "vendor/katex/katex.min.css", "vendor/marked.min.js", "vendor/purify.min.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const own = u.origin === location.origin, fonts = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!own && !fonts) return;
  e.respondWith(caches.match(r, { ignoreSearch: own }).then(hit => {
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; });
    if (hit) { net.catch(() => {}); return hit; }
    return net.catch(() => r.mode === 'navigate' ? caches.match('./') : Response.error());
  }));
});
