/* Offline működés: internettel mindig a friss fájl jön, nélküle a tárolt másolat. */
const TAR = 'ingas-v1';
const FAJLOK = ['./', 'index.html', 'adatok.js', 'tarolo.js', 'manifest.webmanifest', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(TAR).then(c => c.addAll(FAJLOK)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
    caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('ingas-') && n !== TAR).map(n => caches.delete(n)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
    e.respondWith((async () => {
        const tar = await caches.open(TAR);
        const megvan = await tar.match(e.request, { ignoreSearch: true });
        const halo = fetch(e.request, { cache: 'no-cache' }).then(v => { if (v.ok) tar.put(e.request, v.clone()); return v; });
        if (!megvan) return halo;
        e.waitUntil(halo.catch(() => {}));
        return Promise.race([halo.then(v => v.ok ? v : megvan).catch(() => megvan), new Promise(ok => setTimeout(() => ok(megvan), 3000))]);
    })());
});
