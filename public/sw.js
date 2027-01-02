/* Keeps a copy of the site in the visitor's browser, so it still opens when the server is busy, failing or unreachable.
   Pages always come from the server first. To switch this off for everyone, replace the whole file with:
   self.addEventListener("install", () => self.skipWaiting());
   self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.map((n) => caches.delete(n)))).then(() => self.registration.unregister()))); */
const BOX = "site-v1", SHELL = "/", KEEP = 140;

// Save the page together with every file it names, and only then make it the copy to fall back on.
async function store(res) {
  const box = await caches.open(BOX), html = await res.clone().text();
  const files = [...new Set(html.match(/\/assets\/[\w.-]+\.(?:js|css|woff2)/g) || [])];
  const old = await box.match(SHELL);
  if (old && (await old.text()) === html) return;
  await Promise.all(files.map(async (f) => { if (!(await box.match(f))) { const r = await fetch(f); if (!r.ok) throw new Error(f); await box.put(f, r); } }));
  await box.put(SHELL, res);
  const keys = await box.keys(), extra = keys.filter((k) => new URL(k.url).pathname.startsWith("/assets/") && !files.includes(new URL(k.url).pathname));
  await Promise.all(extra.slice(0, Math.max(0, keys.length - KEEP)).map((k) => box.delete(k)));
}

self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(fetch(SHELL, { cache: "no-cache" }).then((r) => { if (r.ok) return store(r); throw new Error("busy"); })); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== BOX).map((n) => caches.delete(n)))).then(() => self.clients.claim())));

const busy = (r) => r.status === 429 || r.status >= 500;
async function page(e) {
  const box = await caches.open(BOX), saved = () => box.match(SHELL);
  const net = fetch(e.request).then((r) => {
    if (r.ok && !r.redirected && (r.headers.get("content-type") || "").includes("text/html")) { const copy = r.clone(); e.waitUntil(store(copy).catch(() => {})); }
    return r;
  });
  net.catch(() => {});
  const late = new Promise((r) => setTimeout(r, 4000)).then(saved); // a server this slow counts as struggling
  try {
    const first = await Promise.race([net, late.then((c) => c || net)]);
    return busy(first) ? (await saved()) || first : first;
  } catch (err) { const c = await saved(); if (c) return c; throw err; }
}
async function asset(req) { // the name changes with the content, so a saved copy is always right
  const box = await caches.open(BOX), hit = await box.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok) box.put(req, r.clone()).catch(() => {});
  return r;
}
async function picture(e) { // show the saved one now, refresh it for next time
  const box = await caches.open(BOX), hit = await box.match(e.request);
  const net = fetch(e.request).then((r) => { if (r.ok) box.put(e.request, r.clone()).catch(() => {}); return r; });
  if (!hit) return net;
  e.waitUntil(net.catch(() => {}));
  return hit;
}
self.addEventListener("fetch", (e) => {
  const { request: q } = e, u = new URL(q.url);
  if (q.method !== "GET" || u.origin !== location.origin) return;
  if (q.mode === "navigate") { if (!/\.\w+$/.test(u.pathname)) e.respondWith(page(e)); }
  else if (u.pathname.startsWith("/assets/")) e.respondWith(asset(q));
  else if (/^\/(logos|favicon_io)\/|^\/(favicon\.svg|arslan\.webp)$/.test(u.pathname)) e.respondWith(picture(e));
});
