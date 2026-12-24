const CACHE_NAME = "hdtn-exam-cache-v2";
const ASSETS = ["./", "./index.html", "./CANH_BAO_GIAN_LAN_GIANGNAM146.html"];
self.addEventListener("install", (e) => {
    e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).catch(() => {}));
    self.skipWaiting();
});
self.addEventListener("activate", (e) => {
    e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
    self.clients.claim();
});
self.addEventListener("fetch", (e) => {
    if (e.request.method !== "GET") return;
    if (new URL(e.request.url).hostname.includes("firebasedatabase.app")) return;
    e.respondWith(
        fetch(e.request).then((r) => {
            if (r && r.status === 200) {
                const copy = r.clone();
                caches.open(CACHE_NAME).then((c) => c.put(e.request, copy)).catch(() => {});
            }
            return r;
        }).catch(() => caches.match(e.request))
    );
});