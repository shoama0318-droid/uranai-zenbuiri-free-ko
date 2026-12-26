/* 운세 올인원 ― 콘의 점집 (free) service worker
   앱 본체 한 벌을 캐시해 오프라인에서도 열 수 있게 한다. 외부 통신은 하지 않는다.
   갱신할 때는 캐시 이름 버전을 올릴 것. */
"use strict";
const CACHE = "uranai-zenbuiri-ko-free-v1.1.0";
const ASSETS = ["./", "index.html", "manifest.webmanifest",
  "icon-192.png", "icon-512.png", "icon-maskable-512.png",
  "apple-touch-icon.png", "favicon-32.png"];
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.allSettled(ASSETS.map(a => cache.add(a))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(k => k.startsWith("uranai-zenbuiri-ko-") && k !== CACHE)
        .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      const network = fetch(req).then(res => {
        if (res && res.ok && new URL(req.url).origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit || (req.mode === "navigate"
        ? caches.match("index.html") : undefined));
      return hit || network;
    })
  );
});
