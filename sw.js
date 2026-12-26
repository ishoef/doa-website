/* Offline cache for the DOA site. Bump VERSION after every change so phones pick up the new files. */
const VERSION = 'doa-site-v80';
const FILES = ['./','index.html','manifest.webmanifest','css/site.css','js/data.js','js/config.js','js/content.js','js/auth.js','js/i18n.js','js/i18n2.js','js/core.js','js/learn.js','js/pages-main.js','js/pages-more.js','js/pages-account.js','js/pages-dept.js','js/pages-rewards.js','js/pages-absence.js','js/pages-extra.js','js/checkout.js','js/previews.js','js/assistant.js','img/posters/p-level2.jpg','img/posters/p-teacher.jpg','img/posters/p-admission.jpg','img/posters/p-group.jpg',
  'img/mark.png','img/mark-white.png','img/wordmark.png','img/icon-192.png','img/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin === location.origin) {
    // network first for our own files, cache as fallback (offline)
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); return res; })));
  }
});
