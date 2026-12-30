const CACHE = 'gudangku-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
const CDN = ["https://cdn.tailwindcss.com", "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap", "https://unpkg.com/lucide@latest", "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(async c => {
        await c.addAll(FILES);
        await Promise.all(CDN.map(u => fetch(u, { mode: 'no-cors' }).then(r => c.put(u, r)).catch(() => {})));
    }));
    self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Ambil dari internet dulu agar selalu terbaru; pakai simpanan saat offline
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
    e.respondWith(fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
    }).catch(() => caches.match(e.request)));
});
