# QuickDrop 짧은 접속 링크

현재 안내 링크 등록·확인일: **2026-12-19**

| 항목 | 값 |
|---|---|
| 가장 짧은 주소 (추천) | **`spoo.me/qd`** |
| 기억하기 쉬운 보조 주소 | **`spoo.me/qdrop`**, **`spoo.me/quickdrop`** |
| HTTPS 링크 | **https://spoo.me/qd** |
| 이동 대상 | **https://quickdrop-ze31.onrender.com/** |
| 등록 비용 | 별도 도메인 구매·계정 가입·유료 결제 없이 발급 |
| 용도 | QuickDrop 홈페이지 접속 |

## 사용 방법

브라우저 주소창에 **`spoo.me/qd`** (또는 `spoo.me/qdrop`, `spoo.me/quickdrop`)를 입력합니다. 중간 경고 화면 없이 **HTTP 302**로 QuickDrop 홈페이지(**https://quickdrop-ze31.onrender.com/**)로 바로 이동합니다.

첫 기기의 QuickDrop 화면에서 QR을 휴대폰으로 스캔하거나, 다른 PC에서도 홈페이지를 열고 6자리 코드를 입력합니다. 자료 전송과 대화방 사용 방법은 [README.md](./README.md#짧은-주소로-바로-사용하기)에 있습니다.

짧은 주소로 접속해도 최종 페이지의 origin은 기존 Render 주소입니다. QR, WebSocket, canonical, 검색 사이트맵, 저장된 기기별 기록도 기존 주소를 계속 사용합니다. 단축 링크 서비스에는 공개 홈페이지 주소만 등록했으며 임시 Room 참가 주소·owner token·resume token·전송 자료를 제출하지 않았습니다.

## 발급과 확인

- 2026-12-19 `spoo.me` API로 `qd`, `qdrop`, `quickdrop` 별칭을 `https://quickdrop-ze31.onrender.com/`에 등록했습니다.
- 모바일 Safari User-Agent 기준 `http://spoo.me/qd`, `https://spoo.me/qd`, `https://spoo.me/qdrop`, `https://spoo.me/quickdrop` 모두 중간 페이지 없이 **HTTP 302 → HTTP 200**으로 QuickDrop 페이지가 열리는 것을 확인했습니다.
- 같은 날 `da.gd/qdrop`도 등록 응답은 받았으나 실제 GET 접속 시 404가 반환되어 안내 주소에서 제외했습니다.

### 이전 링크 등록 이력 (구 Railway 배포)

- 2026-10-12: `da.gd/quickdrop` → `https://dropgo.up.railway.app/` (Railway 이전 종료로 현재 미사용)
- 2026-10-09: `da.gd/qd20` → `https://dropgo.up.railway.app/` (`is.gd/qd200`, `da.gd/qd200` 등록 실패/404)

## 운영

- 짧은 주소가 열리지 않으면 원래 주소 https://quickdrop-ze31.onrender.com/ 를 직접 엽니다.
- 주소를 자주 입력하지 않으려면 **접속한 QuickDrop 페이지**를 북마크 또는 홈 화면 바로가기로 저장합니다.
- 새 운영 도메인으로 이전할 때는 먼저 새 주소의 정상 접속을 확인하고 단축 링크와 문서를 갱신합니다. 짧은 링크를 생성하기 위해 `PUBLIC_URL`을 단축 주소로 바꾸지 않습니다.
- 단축 서비스의 가용성은 별도 운영 범위입니다. 자동 만료가 없거나 영구히 동작한다고 약속하지 않으며 원래 주소도 함께 안내합니다.
