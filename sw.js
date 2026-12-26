/* HAMSTER POP service worker — 오프라인 캐시 + 업데이트 감지 */
const VERSION = "20261226-special-mochi";
const CACHE = "hamster-pop-" + VERSION;
const PRECACHE = [
  "./", "./index.html", "./style.css?v=20261226-special-mochi", "./game.js?v=20261226-special-mochi",
  "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())); // 대기 없이 즉시 활성화 — 옛 SW가 옛 game.js를 계속 주는 문제 방지
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("hamster-pop-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("message", e => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // 페이지 이동 + 핵심 파일(game.js/style.css): 네트워크 우선.
  // index만 새것이고 game.js가 옛 캐시면 곡 버튼 6번부터 클릭이 안 되는
  // 버전 불일치가 생긴다 (2026-12-25 실기기 보고). 실패 시 캐시로 오프라인 실행.
  const core = e.request.mode === "navigate" || /\/(game\.js|style\.css|index\.html)$/.test(url.pathname);
  if (core) {
    e.respondWith(
      fetch(e.request)
        .then(r => { if (!r.ok) throw new Error("http " + r.status); const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request.mode === "navigate" ? "./index.html" : e.request, c))); return r; })
        .catch(() => caches.open(CACHE).then(c => c.match(e.request.mode === "navigate" ? "./index.html" : e.request)))
    );
    return;
  }
  // 장면 청크/BGM/정적 자산: 캐시 우선, 없으면 네트워크 후 캐시 (지연 로딩 + 오프라인 재사용)
  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
