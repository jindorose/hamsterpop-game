# HAMSTER POP PWA

웹앱(PWA) 패키지. 정적 호스팅에 이 폴더 내용을 그대로 올리면 된다.
HTTPS가 필요하고(서비스 워커/설치 조건), localhost는 예외로 동작한다.

## 구조

- `index.html` — 셸 + UI 마크업, 업데이트 배너, 서비스 워커 등록
- `style.css` / `game.js` — 스타일 / 엔진+UI 코드
- `scene_0.js` `scene_25.js` `scene_50.js` `scene_75.js` — 장면 데이터 25판씩,
  현재 판 구간만 먼저 받고 나머지는 유휴 시간에 미리 받는다
- `bgm/*.opus.ogg` — CC0 BGM 5곡, 재생할 때만 받아 캐시한다
- `manifest.webmanifest` / `icons/` — 설치 정보, 모찌 기본형 아이콘
- `sw.js` — 오프라인 캐시. 버전 해시가 바뀌면 새 버전 배너를 띄운다

초기 로딩: index+style+game+현재 구간 청크 약 510KB (gzip 약 228KB).
한 번 받으면 오프라인에서도 실행된다.

## 호스팅 선택지 (업로드/공개는 승인 후)

1. **GitHub Pages** — 기존 `jindorose/hamsterpop` 레포에 `pwa/` 내용을 올리고
   Settings → Pages에서 브랜치/폴더 지정. 무료, HTTPS 자동.
   주소 예: `https://jindorose.github.io/hamsterpop/`
2. **Netlify Drop / Vercel** — 폴더를 드래그해 올리면 즉시 HTTPS 주소 발급. 무료 티어.
3. **Cloudflare Pages** — 레포 연결 또는 직접 업로드. 무료, 빠름.

## 업데이트 방식

파일을 교체해 다시 올리면 된다. `game.js`/`index.html`이 바뀌면
`build_pwa.py` 재실행 시 `sw.js` 버전 해시가 바뀌어, 접속한 사용자에게
"새 버전이 있어요" 배너가 뜨고 누르면 교체 후 새로고침된다.

## 로컬 확인

```bash
cd pwa && python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

폰에서 설치: 호스팅 주소 접속 → 브라우저 메뉴 "홈 화면에 추가" / 설치 배너.
