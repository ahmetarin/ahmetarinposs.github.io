/* ═══════════════════════════════════════════════════════════
   Arın Lirası (AL) — Service Worker
   Strateji:
     • Sayfa (navigation) → network-first  (güncelleme hemen gelsin)
     • Diğer her şey      → cache-first    (hız + çevrimdışı)
   NOT: index.html'i güncellediğinde aşağıdaki CACHE sürümünü
        artır (v1 → v2) ki eski önbellek temizlensin.
   ═══════════════════════════════════════════════════════════ */

const CACHE = 'al-pos-v8';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/00-config.js',
  './js/01-core.js',
  './js/02-ui.js',
  './js/03-nfc.js',
  './js/04-pos.js',
  './js/05-cards.js',
  './js/06-history.js',
  './js/07-panel.js',
  './js/08-credit.js',
  './js/09-session.js',
  './js/10-qr.js',
  './js/11-init.js',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
  './favicon.ico',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'
];

// Kurulum: dosyaları önbelleğe al
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(ASSETS.map(u => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

// Aktivasyon: eski sürüm önbelleklerini sil
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// İstekleri karşıla
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // Sayfa istekleri: önce ağ, olmazsa önbellek
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Diğerleri: önce önbellek, yoksa ağdan çek ve sakla
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
    })
  );
});
