// Offline cache for OET Practice. Bump VERSION when files change.
const VERSION = "oet-v45";
const CORE = ["/", "/index.html", "/styles.css", "/app.js", "/manifest.webmanifest",
  "/data/methods.js", "/data/reading.js", "/data/reading2.js", "/data/reading3.js", "/data/listening.js", "/data/listening2.js", "/data/writing.js",
  "/data/speaking.js", "/data/tricks.js", "/data/vocab.js", "/data/reading4.js", "/data/listening3.js", "/data/reading5.js", "/data/listening4.js", "/data/reading6.js", "/data/reading7.js", "/data/listening5.js", "/data/listening6.js", "/data/listening7.js", "/data/listening8.js", "/data/listening9.js", "/data/listening10.js", "/data/reading8.js", "/data/reading9.js", "/data/reading10.js", "/data/writing2.js", "/data/speaking2.js", "/data/listening11.js", "/data/listening12.js", "/data/listening13.js", "/data/listening14.js", "/data/listening15.js", "/data/listening16.js", "/data/listening17.js", "/data/listening18.js", "/data/speaking3.js", "/data/reading11.js", "/data/reading12.js", "/data/writing3.js", "/data/writing4.js", "/data/reading13.js", "/data/samples.js", "/data/why_ml.js", "/data/how.js", "/data/audio.js",
  "/icons/logo.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first for our own files (so updates arrive), cache fallback offline.
// Fonts: cache first.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("/index.html"))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
    })));
  }
});
