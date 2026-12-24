// Sube VERSION en cada cambio de la app: es el número que enseña la insignia de la cabecera.
const VERSION = 'casa-v8';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icono-fuente.svg', 'icono-192.png', 'icono-512.png', 'icono-maskable-512.png', 'icono-apple.png'];

// La app solo cambia de versión cuando el usuario pulsa «Actualizar». No basta con no llamar a skipWaiting(): el navegador
// activa solo el service worker que espera en cuanto se cierra la app. Por eso se apunta aquí la versión elegida y se sirve
// siempre la caché de esa, aunque ya haya otra más nueva descargada.
const MARCA = 'casa-elegida';
async function lee() { const r = await (await caches.open(MARCA)).match('elegida'); return r ? r.text() : null; }
async function elige(v) { await (await caches.open(MARCA)).put('elegida', new Response(v)); }
async function elegida() { const v = await lee(); return v && await caches.has(v) ? v : VERSION; }

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    await (await caches.open(VERSION)).addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    if (!await lee()) await elige(VERSION); // primera instalación
  })());
});

// Solo borra sus propias cachés: en GitHub Pages el origen se comparte con otras apps.
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const deja = [MARCA, VERSION, await elegida()];
    await Promise.all((await caches.keys()).filter(k => k.startsWith('casa-') && !deja.includes(k)).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Caché primero, y solo la de la versión elegida: lo publicado después no entra por aquí. La red queda para lo que falte.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const v = await elegida(), c = await caches.open(v), r = await c.match(req, { ignoreSearch: true });
    if (r) return r;
    try {
      const n = await fetch(req);
      if (n.ok && v === VERSION) await c.put(req, n.clone());
      return n;
    } catch (x) { return (req.mode === 'navigate' && await c.match('index.html')) || Response.error(); }
  })());
});

self.addEventListener('message', e => {
  const di = x => { if (e.ports[0]) e.ports[0].postMessage(x); };
  if (e.data === 'estado') e.waitUntil(elegida().then(v => di({ activa: v, lista: VERSION })));
  if (e.data === 'actualiza') e.waitUntil(elige(VERSION).then(() => self.skipWaiting()).then(() => di(true)));
});
