# QuickDrop 검색 접근

정리일: 2026-10-06. 사용자는 별도 비용 없이 검색으로 서비스를 찾는 방식을 선택했습니다. 도메인이나 광고를 구매하지 않고 **https://dropgo.up.railway.app/** 을 유지합니다.

2026-10-09: 손으로 입력할 짧은 접속 링크 **https://da.gd/qd20** 을 등록했습니다. 신규 링크 안내가 표시되면 원래 홈페이지 주소를 눌러 접속합니다. [사용 방법](./README.md#짧은-주소로-바로-사용하기), [발급·접속 확인](./SHORT_LINK.md). 검색 canonical·사이트맵은 기존 홈페이지 주소를 계속 사용합니다. 짧은 링크 발급과 검색 결과 노출은 별개입니다.

## 준비한 구성

- 한국어 제목 `퀵드롭 QuickDrop | QR로 PC·휴대폰 파일 전송`, 검색 설명과 Open Graph 정보를 추가했습니다.
- canonical은 홈페이지 주소를 가리키며, HTML에는 JavaScript 실행 전에도 읽을 수 있는 서비스 설명과 JavaScript 필요 안내가 있습니다.
- `public/sitemap.xml`에는 홈페이지 한 개만 담았습니다. 임시 `/join/{roomId}` 주소와 전송 자료는 검색엔진에 제출하지 않습니다.
- `public/robots.txt`는 홈페이지 수집을 허용하고 `/api/`, `/ws`를 제외합니다. `/join/`은 robots.txt로 차단하지 않아 검색로봇이 HTTP `X-Robots-Tag: noindex, nofollow, noarchive`를 읽을 수 있습니다.
- 임시 참가 링크와 API/WS에는 위 검색 제외 응답 헤더를 적용했습니다. 검색 제외는 접근 인증을 대신하지 않으며 QR/연결 코드를 아는 사람의 참가 방식은 그대로입니다.

검색용 변경의 운영 반영을 확인했습니다. **2026-10-06 네이버 IndexNow에 홈페이지를 알렸고 HTTP 200 응답을 받았습니다.** 이는 요청 접수 성공이며, 실제 검색 결과 노출을 확인한 것은 아닙니다. 색인 등록, 노출 시점이나 검색 순위를 보장하지 않습니다. 네이버도 IndexNow의 목적을 변경 알림으로 설명하며 색인을 보장하지 않는다고 안내합니다. [네이버 공식 소개](https://searchadvisor.naver.com/guide/indexnow-about)

## 네이버에 홈페이지 변경 알리기

네이버는 IndexNow를 지원합니다. `scripts/search-submit.mjs`는 배포된 소유 증명 파일의 내용과 홈페이지 접근 가능 여부를 확인한 뒤 공식 단일 URL GET 방식으로 홈페이지 한 개를 알립니다. 첫 POST 요청은 HTTP 422였고, 같은 홈페이지와 키를 사용한 공식 단일 URL GET 요청이 HTTP 200으로 성공하여 이 방식으로 정리했습니다.

```sh
npm run search:submit -- https://<your-service>.onrender.com
```

먼저 `public/<IndexNow-key>.txt`가 같은 공개 서버에 배포되어 있어야 합니다. 이 파일은 의도적으로 공개하는 사이트 소유 증명이며 Render·GitHub·Google 계정의 로그인 토큰이 아닙니다. 계정 인증정보나 Room URL을 제출하지 않습니다.

결과는 Git에서 제외된 `.quickdrop/search-submission.json`에 저장합니다. HTTP `200`은 요청 수신 성공, `202`는 수신 후 키 확인 대기입니다. 둘 다 검색 결과 노출을 확인한 상태가 아닙니다. [네이버 요청 형식과 응답 코드](https://searchadvisor.naver.com/guide/indexnow-request)

## Google 확인은 선택 사항

소유자가 Google Search Console에 실제 운영 주소(`https://<your-service>.onrender.com/`)를 **URL 접두어 속성**으로 추가하고 제공받은 HTML 파일 또는 메타 태그로 소유권을 확인할 수 있습니다. 제공된 실제 검증값을 사용해야 하며 현재 저장소에는 임의의 Google/Naver 계정 검증 태그를 넣지 않았습니다. [Google 소유권 확인 안내](https://support.google.com/webmasters/answer/9008080?hl=en)

소유권 확인 후 홈페이지 URL 검사에서 색인 생성을 요청하거나 `https://<your-service>.onrender.com/sitemap.xml`을 제출할 수 있습니다. Google 계정 연결·소유권 확인·수동 색인 요청은 아직 수행하지 않았습니다. 요청해도 즉시 검색에 나타나는 것은 아닙니다. [Google 재크롤링 요청 안내](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=ko)

## 주소가 바뀌면

운영 서버는 `PUBLIC_URL`(또는 Render의 `RENDER_EXTERNAL_URL`)에 맞춰 `index.html`의 canonical·Open Graph URL, `robots.txt`의 Sitemap URL, `sitemap.xml`의 `<loc>`을 런타임에 자동으로 치환해 제공합니다. 주소가 바뀌면 새 주소에 소유 증명 파일이 정상 배포되었는지 확인한 뒤 `npm run search:submit -- https://새주소`로 검색엔진에 다시 알립니다.
