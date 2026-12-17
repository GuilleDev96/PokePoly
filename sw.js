// Caché de imágenes y del SDK de Firebase para que la app cargue rápido y gaste menos datos.
// Imágenes: se sirven de caché al instante y se actualizan por detrás. El código (html/js) nunca se cachea aquí.
const C = "pp-cache-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const img = u.origin === location.origin && /\.(webp|png|jpe?g|gif|svg)$/i.test(u.pathname);
  const sdk = u.hostname === "www.gstatic.com" && u.pathname.includes("/firebasejs/");
  if (!img && !sdk) return;
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone()); return res }).catch(() => hit);
    return hit || net;
  }));
});
