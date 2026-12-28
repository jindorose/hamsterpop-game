/* HAMSTER POP service worker — 오프라인 캐시 + 업데이트 감지 */
const VERSION = "20261228-mochi-line-only";
const CACHE = "hamster-pop-" + VERSION;
const PRECACHE = [
  "./", "./index.html", "./style.css?v=20261228-mochi-line-only", "./game.js?v=20261228-mochi-line-only",
  "./graphics6.js?v=20261228-mochi-line-only",
  "./manifest.webmanifest",
  "./icons/icon.svg", // PNG 실파일은 커넥터 바이너리 제한으로 배포 불가 — manifest data URI PNG + svg precache로 SW 설치 보장 (HP-SFX)
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())); // 대기 없이 즉시 활성화 — 옛 SW가 옛 game.js를 계속 주는 문제 방지
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(async keys => {
        const keep = /\/(scene_\d+\.js|bgm\/[^/]+\.js)$/;
        const dest = await caches.open(CACHE);
        for (const k of keys.filter(k => k.startsWith("hamster-pop-") && k !== CACHE).reverse()) {
          let failed = false;
          try {
            const old = await caches.open(k);
            for (const req of await old.keys()) {
              try {
                if (keep.test(new URL(req.url).pathname) && !(await dest.match(req))) {
                  const hit = await old.match(req);
                  if (hit) await dest.put(req, hit); else failed = true;
                }
              } catch (e) { failed = true; }
            }
          } catch (e) { failed = true; }
          if (!failed) { try { await caches.delete(k); } catch (e) {} }
          // 마이그레이션 실패 시 옛 캐시를 남겨 장면/BGM을 잃지 않는다 (다음 활성화에서 재시도)
        }
      })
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
  const core = e.request.mode === "navigate" || /\/(game\.js|graphics6\.js|style\.css|index\.html)$/.test(url.pathname);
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
    caches.open(CACHE).then(c => c.match(e.request)).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
