# 운세 올인원 ― 콘의 점집 (무료판) GitHub Pages 공개용

이 폴더 내용을 그대로 GitHub 저장소 루트에 두면
GitHub Pages로 무료판을 공개할 수 있습니다. PWA 대응이라 스마트폰 홈 화면에 추가할 수 있고,
한 번 연 뒤에는 오프라인에서도 쓸 수 있습니다.

## 구성
- `index.html` … 무료판 본체 (오늘의 운세＋수비학·타로·운세제비＋3가지 점술 모아 보기)
- `manifest.webmanifest` … PWA 매니페스트 (이름·아이콘·표시 방식)
- `sw.js` … service worker (오프라인 캐시)
- `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` … 홈 화면 아이콘
- `apple-touch-icon.png` / `favicon-32.png` … iOS 아이콘／파비콘

## 공개 순서 (Shohei의 go 뒤에 실시)
1. GitHub에 공개용 저장소 만들기 (예: `uranai-zenbuiri-ko-free`, Public)
2. 이 폴더 내용을 저장소 루트에 push
3. 저장소 Settings → Pages에서 Source를 'Deploy from a branch',
   Branch를 `main` / `(root)`로 골라 저장
4. 몇 분 뒤 `https://<계정명>.github.io/uranai-zenbuiri-ko-free/` 에서 공개
5. 스마트폰으로 열어 홈 화면 추가와 오프라인 표시 확인

## 갱신 순서
- 본체를 갱신한 뒤 `index.html`을 바꾸고 `sw.js` 캐시 이름 버전을 올리기
- 무료판 범위를 바꿀 때는 원래 빌드(hidden_files/ko/build.py)에서 다시 만들기

## 주의
- 저장 데이터(프로필 등)는 사용자 브라우저 안에만 남고 밖으로 전송되지 않음
- 점술 결과를 오락으로 즐기라는 설명은 본체 안에 표시되어 있음
