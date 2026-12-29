/* Service worker: hanya berkas tampilan. Data dari server tidak pernah disimpan di sini. */
const V = 'lsp-my88gaei', ASET = ["./css/app.css","./css/cetak.css","./css/huruf.css","./fonts/carlito-b.woff2","./fonts/carlito-i.woff2","./fonts/carlito-r.woff2","./fonts/inter.woff2","./fonts/jakarta.woff2","./fonts/tinos-b.woff2","./fonts/tinos-i.woff2","./fonts/tinos-r.woff2","./img/cover.jpg","./img/icon-192.png","./img/icon-512.png","./img/kop.png","./img/logo.png","./index.html","./js/aplikasi.js","./js/cetak.js","./js/demo.js","./js/ekspor-pdf.js","./js/h-asesi.js","./js/h-asesor.js","./js/h-dashboard.js","./js/h-dokumen.js","./js/h-sistem.js","./js/h-siswa.js","./js/h-studio.js","./js/h-tambahan.js","./js/h-uji.js","./js/ikon.js","./js/impor-skema.js","./js/inti.js","./js/mulai.js","./js/pratinjau.js","./js/publik.js","./js/studio-dokumen.js","./manifest.json","./vendor/baca-excel.js","./vendor/qrcode.js","./vendor/tulis-excel.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(ASET.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V && x.startsWith('lsp-')).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/js/config.js')) {
    /* Halaman dibuka seketika dari simpanan, lalu diperbarui di latar untuk pembukaan berikutnya */
    const k = e.request.mode === 'navigate' ? './index.html' : './js/config.js', baru = fetch(e.request).then((r) => { if (r.ok && !r.redirected) { const s = r.clone(); return caches.open(V).then((c) => c.put(k, s)).then(() => r); } return r; });
    e.waitUntil(baru.catch(() => { })); e.respondWith(caches.open(V).then((c) => c.match(k)).then((r) => r || baru)); return;
  }
  /* Ikon mengikuti logo yang dipasang di aplikasi */
  if (/\/img\/icon-(192|512)\.png$/.test(u.pathname)) { const ik = './img/' + u.pathname.split('/').pop(); e.respondWith(caches.open('ikon-lsp').then((c) => c.match(ik)).then((r) => r || caches.match(ik)).then((r) => r || fetch(e.request))); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((x) => { if (x.ok && /\/(wilayah|fonts)\//.test(u.pathname)) { const s = x.clone(); caches.open(V).then((c) => c.put(e.request, s)); } return x; })));
});
