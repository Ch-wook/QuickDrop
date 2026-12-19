# QuickDrop

웹사이트 열기 → QR 스캔 → 연결 → 보내기.

앱 설치, 계정, 로그인 없이 두 브라우저 사이에서 텍스트·링크·이미지·파일을 양방향 전송하는 MVP입니다. PC, 휴대폰, 태블릿은 모두 동등한 Peer입니다. 자료를 자기 기기로 옮기기 위해 메신저나 클라우드에 업로드할 필요가 없습니다.

## 짧은 주소로 바로 사용하기

**접속 링크: [da.gd/quickdrop](https://da.gd/quickdrop)** — `da.gd/` 뒤에 서비스 이름 `quickdrop`을 그대로 입력합니다. 숫자는 없습니다.

브라우저 **주소창**에 아래 주소를 입력하고 Enter를 누르세요. 모두 소문자입니다.

```text
da.gd/quickdrop
```

2026-10-12에 실제 등록하고 모바일 크기의 브라우저에서 접속을 확인한 링크입니다. 별도 도메인 구매나 가입 없이 사용할 수 있습니다. QuickDrop 홈페이지 **https://dropgo.up.railway.app/** 로 연결됩니다. 이전 `da.gd/qd20` 주소도 같은 서비스를 가리킵니다.

새로 만든 링크에는 da.gd의 보안 안내 화면이 나타날 수 있습니다. **`https://dropgo.up.railway.app/` 주소를 눌러** QuickDrop으로 이동하세요. 접속 후 주소창에 원래 서비스 주소가 표시되며, 전송 기록도 기존 주소의 같은 브라우저에 이어서 저장됩니다. 한 번 열고 북마크나 홈 화면 바로가기로 저장하면 다음부터 입력 없이 열 수 있습니다.

### PC·휴대폰 또는 PC·PC 연결

1. 첫 번째 기기에서 `da.gd/quickdrop`으로 QuickDrop을 엽니다.
2. 휴대폰은 첫 기기 화면의 **QR 코드**를 스캔해 연결합니다. PC끼리 연결할 때는 두 번째 PC에서도 짧은 주소를 열고 첫 PC의 **6자리 연결 코드**를 입력합니다.
3. 양쪽에 **연결됨** 표시가 나타나면 자료를 보냅니다. 텍스트·링크는 입력 후 ‘보내기’, 파일은 ‘파일 첨부’ 또는 드래그·드롭으로 전송합니다. 파일당 최대 **200MB**를 지원합니다(실제 제한은 200MiB = 209,715,200바이트).
4. 받은 파일 하나는 옆의 다운로드 버튼으로 저장합니다. 여러 개는 파일 앞의 **체크박스**를 선택한 뒤 **‘선택 다운로드’**, 모두 받으려면 **‘전체 다운로드’**를 누릅니다. 선택한 파일이 **ZIP 하나**로 내려받아집니다. 자동으로 저장되지 않으면 **‘ZIP 다시 저장’**을 누르세요. 전송하는 동안 양쪽 기기의 페이지를 열어두세요.
5. **‘이전 대화방’**에서 상대별 이름과 전송 내역을 확인합니다. 다른 기기와 연결했다가 같은 브라우저끼리 다시 연결해도 해당 상대의 기록을 불러옵니다. 방 이름은 입력 후 ‘이름 저장’을 누릅니다.

기록은 브라우저에 방당 최대 300개, 받은 파일 내용은 전체 방을 합쳐 200MiB까지 보관합니다. 사이트 데이터 삭제·시크릿 모드 종료·브라우저 저장 공간 정리로 기록이 사라질 수 있으니 중요한 파일은 다운로드하세요. 자세한 대화방 동작은 [HISTORY_ROOMS.md](./HISTORY_ROOMS.md)에 있습니다.

ZIP 다운로드는 **현재 보고 있는 대화방의 전송이 완료된 받은 파일** 중 내용이 남아 있는 파일에 적용됩니다. 이전 대화방에서도 재연결 없이 사용할 수 있습니다. 같은 파일명은 ZIP 안에서 `사진 (2).jpg`처럼 구분하므로 덮어쓰지 않습니다. ZIP 준비 진행률과 취소 버튼을 제공하며, 파일을 서버에 업로드하지 않습니다. [여러 파일 다운로드 안내](./BULK_DOWNLOADS.md)

### 짧은 주소가 열리지 않을 때

- 원래 주소 [dropgo.up.railway.app](https://dropgo.up.railway.app/)으로 바로 접속합니다.
- 현재 안내 주소는 **`da.gd/quickdrop`**입니다. `is.gd/qd200` 등록은 실패했으며 사용할 링크가 아닙니다.
- 단축 주소는 홈페이지를 여는 입구입니다. 상대 연결에는 QuickDrop 화면의 QR·6자리 코드를 사용합니다. 짧은 주소를 다시 발급하거나 기존 Room의 비밀 참가 링크를 등록할 필요가 없습니다.

발급·접속 확인과 운영 시 주의할 사항은 [SHORT_LINK.md](./SHORT_LINK.md)에 정리했습니다. 개발 환경 실행 방법은 아래 ‘실행’을 참고하세요.

**전체 프로젝트 정리:** [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md). 서비스 기능, 기술·폴더 구성, 선택·전체 다운로드, 200MiB 제한, 최적화, 운영·검색 설정, 검증 결과와 남은 작업을 한 문서에서 볼 수 있습니다.

## 실행

전체 프로젝트 요약은 [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md), 구현 현황과 남은 작업은 [PROJECT_STATUS.md](./PROJECT_STATUS.md), 파일·API 구성은 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md), 검사 결과는 [VALIDATION.md](./VALIDATION.md)를 참고하세요.

서비스 주소: **https://dropgo.up.railway.app**. 2026-10-13 받은 파일의 선택·전체 ZIP 다운로드를 배포하고 공개 사이트의 파일 전송·ZIP 저장을 확인했습니다. 상대별 대화방과 이전 파일 다운로드도 지원합니다. 기존에 열린 페이지는 **두 기기에서 한 번 새로고침**하세요. 배포 기록은 [DEPLOYMENT.md](./DEPLOYMENT.md), 다운로드 방법은 [BULK_DOWNLOADS.md](./BULK_DOWNLOADS.md), 연결과 보관 범위는 [RELIABILITY.md](./RELIABILITY.md), 검사 환경·결과는 [VALIDATION.md](./VALIDATION.md)에 있습니다.

상대별 ‘이전 대화방’ 목록과 이름 저장을 추가했습니다. 다른 기기와 연결했다가 돌아와도 같은 브라우저 조합의 기록을 이어가며 연결 전에도 기록을 열어볼 수 있습니다. [사용 방법·보관 범위](./HISTORY_ROOMS.md), [전체 프로젝트 정리](./PROJECT_OVERVIEW.md)

별도 도메인 구매 없이 검색으로 찾아오는 방식을 준비했습니다. 한국어 검색 정보, 사이트맵, 네이버 제출 방법과 실제 제출 상태는 [SEARCH.md](./SEARCH.md)를 참고하세요. 검색 결과 노출이나 순위가 보장되는 것은 아닙니다.

Node.js **22.12 이상**(개발 검증: Node 24)을 설치한 뒤:

```sh
npm install
npm run dev
```

<http://localhost:3000>을 엽니다. HTTP, 프런트엔드, WebSocket을 하나의 명령과 포트로 실행합니다. 첫 브라우저가 자동으로 Room과 6자리 코드를 만듭니다. localhost에서는 휴대폰용 QR 대신 로컬 접속 안내를 표시합니다. 같은 컴퓨터에서는 시크릿 창에서 연결 링크를 열거나 코드를 입력해 확인할 수 있습니다. QR은 두 기기에서 사용할 HTTPS 주소로 접속하면 나타납니다.

```sh
# 선택 사항: 환경 설정 파일을 복사하고 수정
cp .env.example .env
# PowerShell에서는 Copy-Item .env.example .env

# 프로덕션 빌드와 실행
npm run build
npm start
```

### 실제 휴대폰에서 연결

휴대폰의 `localhost`는 휴대폰 자신을 뜻합니다. PC의 localhost QR을 휴대폰에서 열 수는 없습니다. **두 기기에서 접근 가능한 HTTPS 주소**를 사용하세요.

가장 빠른 개발 확인 방법:

```sh
npm run dev:mobile
```

production 빌드 후 공식 cloudflared를 SHA-256 검증하여 준비하고, 서버와 임시 HTTPS 터널을 함께 실행합니다. 출력된 HTTPS 주소를 **PC에서 먼저 연 뒤 그 화면의 QR을 휴대폰으로 스캔**하세요. `http://127.0.0.1:3001`도 현재 HTTPS 주소로 이동합니다. PC/프로세스를 종료하면 접속이 끊기고 재실행마다 주소가 바뀝니다. 상시 배포를 대신하는 기능은 아닙니다. 다운로드 파일과 터널 주소/로그는 Git에 포함되지 않습니다.

임시 접속 상태 확인:

임시 주소가 열리지 않으면 다른 터미널에서 `npm run mobile:status`를 실행하세요. 로컬 서버 중지, 오래된 주소, 공개 DNS/네트워크 오류를 구분합니다. `ready`인 경우에만 현재 주소를 출력합니다. 실행 중에는 30초마다 접속 상태를 확인하고 실패/복구 시 터미널에 알립니다.

고정된 HTTPS 서비스를 구성하는 순서:

1. 서버 앞에 HTTPS reverse proxy를 설정하거나, 본인이 신뢰하는 HTTPS 개발 터널을 연결합니다.
2. `.env`에 `PUBLIC_URL=https://접근가능한주소`를 설정하고 서버를 다시 실행합니다.
3. PC도 그 HTTPS 주소로 접속합니다. PC 화면의 QR을 휴대폰 카메라로 스캔합니다.
4. 양쪽에 연결 완료가 표시되면 어느 쪽에서든 보낼 수 있습니다.

프록시는 `/ws`의 WebSocket Upgrade를 전달하고 idle timeout을 60초 이상으로 설정해야 합니다. 프록시가 하나일 때만 `TRUST_PROXY=1`을 설정하고, 앱 포트는 프록시에서만 접근하도록 제한하세요. 개발 서버의 외부 hostname 허용이 필요한 경우 `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=해당호스트`를 설정할 수 있습니다. 공개 배포에는 개발 서버 대신 production build를 사용하세요.

단순한 `http://192.168.x.x` 접속은 브라우저의 secure context 제한 때문에 지원하지 않습니다. HTTPS 또는 같은 컴퓨터의 localhost를 사용하세요.

## 구현한 기능

2026-10-12: 받은 파일 선택·전체 ZIP 다운로드, 진행률·취소·재저장 링크와 기억하기 쉬운 `da.gd/quickdrop` 접속 링크를 추가했습니다. [다운로드 안내](./BULK_DOWNLOADS.md)

2026-10-09: 정상 전송 연결을 유지하는 신호 서버 재접속, 양쪽 채널 자동 재협상, PC끼리 연결 검증, 같은 기기 조합의 기록·받은 파일 복원을 추가했습니다. 저장 방식·삭제·백그라운드 제한은 [RELIABILITY.md](./RELIABILITY.md)에 정리했습니다.

- 임시 Room 자동 생성, QR, 6자리 코드 fallback, 최대 2 Peer
- 참가 순서로 offer 생성자를 결정하는 WebRTC 연결
- TEXT/LINK 자동 판별, 텍스트 복사, HTTP(S) 링크 새 탭 열기
- 파일 선택, 다중 파일 대기열, 드래그 앤 드롭, 페이지 어디서나 `Ctrl/⌘+V` 이미지·파일·텍스트 붙여넣기
- JPEG/PNG/WebP 미리보기·클릭 확대 보기(라이트박스)와 모든 파일 형식의 Blob 다운로드
- 받은 파일 체크박스 선택·전체 ZIP 다운로드, 중복 파일명 보존, 준비 진행률·취소·재저장
- 전송 기록 자동 스크롤·새 자료 바로가기, 유형 필터(전체·파일·텍스트·링크) 및 키워드 검색
- 양방향 파일 청크 전송, 양쪽 진행률·전송 속도 표시, 수신 확인 ACK, 취소, 오류/타임아웃 처리
- 기기 조합별 IndexedDB 기록·받은 파일 복원, 기록 비우기와 Blob URL 해제
- 대기 Room TTL 남은 시간 카운트다운, 공백 포함 코드 붙여넣기 지원, 모바일 링크 공유, 백그라운드 탭 새 자료 알림
- 반응형 한국어 UI, 버튼/입력 label, 키보드 조작, 상태 안내, dialog focus 복귀
- localhost/HTTP QR 방지, 휴대폰용 임시 HTTPS 실행, PUBLIC_URL canonical redirect

어디서나 붙여넣은 텍스트와 URL은 입력창에 들어가고 사용자가 보내기를 누릅니다. 파일 선택·드롭·파일 붙여넣기는 연결된 Peer에게 즉시 전송합니다. 기본은 Enter 줄바꿈·Ctrl/⌘+Enter 전송이며, 입력창의 **Enter 전송** 옵션을 켜면 Enter로 바로 보내고 Shift+Enter로 줄바꿈할 수 있습니다.

## 기술과 아키텍처

- **TypeScript + React + Vite**: 작은 반응형 UI와 브라우저 타입, 빠른 개발/정적 빌드
- **Node.js + Express + ws**: 정적 파일, Room API와 WebSocket을 단일 프로세스로 제공
- **네이티브 WebRTC RTCDataChannel**: 양방향 암호화된 실시간 데이터 전송
- **Zod**: 클라이언트/서버 공통 메시지 타입과 런타임 검증
- **fflate**: 필요할 때만 불러오는 브라우저 ZIP 생성; 파일 내용은 서버에 보내지 않음
- **Vitest + Playwright**: 단위·통합 테스트와 실제 브라우저 E2E
- 서버 DB, 계정 시스템, 클라우드 스토리지 없음; 기록은 브라우저 IndexedDB에 저장

```mermaid
flowchart LR
  A[Browser / Device A] <-->|JOIN · SDP · ICE| S[Node.js signaling server]
  S <-->|JOIN · SDP · ICE| B[Browser / Device B]
  A <-->|WebRTC DataChannel: text · links · files| B
```

서버는 Room 생성·참가·Peer discovery·SDP offer/answer·ICE 중계·Room 수명만 담당합니다. 내용 전송용 API나 업로드 엔드포인트가 없습니다. Room, 코드, 연결 상태도 서버 메모리에만 존재하며 서버 재시작 시 사라집니다. 서버는 자료나 SDP를 파일에 기록하지 않습니다.

STUN은 연결 경로 탐색을 돕습니다. **TURN이 없으면 다른 통신사, 기업 방화벽, 일부 NAT 환경에서는 연결에 실패할 수 있습니다.** TURN을 설정하면 직접 연결이 어려울 때 암호화된 WebRTC 패킷이 TURN을 경유합니다. 이 경우 직접 네트워크 경로는 아니지만 자료를 저장하는 업로드 서비스는 아닙니다. HTTP signaling 서버로 내용을 우회 전송하는 fallback은 없습니다.

## 폴더 구조

전체 파일별 역할, 연결 흐름, API, 실행 모드와 배포 구성은 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)에 정리했습니다.

```text
client/
  App.tsx             연결 화면, 입력/붙여넣기/드롭, 세션 UI
  TransferCard.tsx     텍스트·파일·이미지·진행률 UI
  peer.ts             WebSocket signaling, WebRTC lifecycle
  transfers.ts        ACK, 파일 큐, backpressure, 취소/메모리 관리
  history.ts          기기 ID, IndexedDB 기록·파일·대화방 요약
  HistoryRooms.tsx     이전 대화방 목록과 이름 편집
  icons.tsx           SVG 아이콘
  styles.css          데스크톱·모바일 스타일
server/
  index.ts            개발 Vite / 프로덕션 정적 서버 부트스트랩
  app.ts              API, WebSocket, origin/요청 검증, heartbeat
  rooms.ts            Room 수명, 2 Peer 제한, rate limiter
  config.ts           환경 변수 검증
shared/protocol.ts    공통 타입, Zod schema, URL/파일명, 청크 조립
tests/                단위·통합 테스트, e2e/
public/               favicon
Dockerfile / compose.yaml / render.yaml / .env.example
```

## 연결·전송 프로토콜

서버 메시지: `JOIN`, `JOINED`, `PEER_JOINED`, `OFFER`, `ANSWER`, `ICE_CANDIDATE`, `PEER_LEFT`, `ROOM_EXPIRED`, `ERROR`. 최초 생성자는 별도의 192-bit owner token으로 첫 슬롯을 확보합니다. 이후 Peer가 연결되면 **현재 참가 순서의 첫 Peer**가 offer를 생성합니다. 양쪽 모두 같은 전송 코드를 사용합니다.

DataChannel은 reliable/ordered 모드이며 다음 메시지를 교환합니다.

| 메시지 | 의미 |
|---|---|
| `TEXT`, `LINK` | UUID + 텍스트, HTTP(S)만 링크로 허용 |
| `FILE_START` | UUID + 정제할 파일명 + 크기 + MIME |
| `FILE_CHUNK` | 바이너리 프레임: UUID ASCII 36 bytes + uint32 big-endian 순서 4 bytes + payload |
| `FILE_END` | 전체 청크 송신 종료 |
| `TRANSFER_COMPLETE` | 수신자가 텍스트 수신 또는 파일 전체 조립을 확인 |
| `TRANSFER_CANCEL` | 양쪽 전송 취소 |
| `TRANSFER_ERROR` | 수신 제한/타임아웃 등 오류 |

파일은 최대 **256KiB**씩 묶어 읽고, 전송 payload는 **16KiB** 청크로 나눕니다. 각 청크의 40-byte 헤더를 포함해 브라우저 간 메시지 크기 차이를 보수적으로 처리합니다. `bufferedAmount`가 1MiB를 넘으면 기다리고 `bufferedamountlow` 이벤트와 종료/타임아웃을 확인합니다. 수신자는 순서·총 크기를 검사하고 완성된 Blob만 다운로드 가능하게 합니다. DataChannel의 암호화·무결성·reliable transport를 사용하며 별도 애플리케이션 파일 해시는 보내지 않습니다.

파일별/누적 수신 용량, 대기열 20개, 기록 300개, 활성 수신 파일 2개 제한으로 메모리 사용을 제한합니다. 완료된 수신 Blob은 브라우저 IndexedDB에도 보관되며 같은 상대와 재연결하면 복원됩니다. 대화방당 300개 기록, 받은 파일 합계 200MiB를 보관하며 새 기기를 연결해도 기존 방을 자동 삭제하지 않습니다. 이전 대화방에서 연결 없이 기록을 열고 이름을 저장합니다. 자세한 사용 방법은 [HISTORY_ROOMS.md](./HISTORY_ROOMS.md)에 있습니다. 세션 종료는 Blob URL을 해제하고 기록 비우기는 현재 상대의 보관 자료도 삭제합니다. 전송 중 기록 비우기는 완료/실패/취소 기록만 지웁니다. 타임아웃은 60초이며 전송 재개는 지원하지 않습니다.

관련 구현 기준: [MDN WebRTC data channels](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels), [Vite JavaScript API](https://vite.dev/guide/api-javascript).

## 환경 변수

`.env.example`에 예시가 있습니다. 실제 `.env`와 secret은 Git 및 Docker build context에서 제외합니다.

| 변수 | 기본값 | 설명 |
|---|---|---|
| `PORT` | `3000` | 로컬 서버 포트 / Compose 호스트 공개 포트 |
| `HOST` | `0.0.0.0` | 서버 listen 주소 |
| `PUBLIC_URL` | 현재 origin(Render에서는 `RENDER_EXTERNAL_URL` 자동 사용) | QR 주소 및 허용 origin, 배포 시 HTTPS origin |
| `ROOM_TTL` | `600000` | 2 Peer 미만 대기 Room 유효 시간(ms), Peer 퇴장 시 다시 시작 |
| `MAX_FILE_SIZE` | `209715200` | 파일당 200MiB, 상한 1GiB |
| `MAX_SESSION_BYTES` | `209715200` | 보관 중 수신 파일과 진행 중 수신 예약 용량 합계 200MiB |
| `STUN_URL` | `stun:stun.l.google.com:19302` | STUN URL, 빈 값이면 비활성 |
| `TURN_URL` | 없음 | 선택 TURN URL, 여러 개는 쉼표 구분 |
| `TURN_USERNAME` | 없음 | 선택 TURN 사용자 |
| `TURN_PASSWORD` | 없음 | 선택 TURN credential |
| `TURN_SECRET` | 없음 | coturn REST 인증용 공유 비밀키, 최소 32자; 서버에만 보관 |
| `TURN_CREDENTIAL_TTL` | `3600` | 임시 TURN 인증 유효 시간(초), 600~86400 |
| `TRUST_PROXY` | `0` | 신뢰할 reverse proxy hop 수, 정확히 설정 |
| `JOIN_RATE_LIMIT` | `10` | IP당 분당 JOIN 시도, 기본값 유지 권장 |

두 Peer가 연결된 Room은 활동 중 유지됩니다. 한 Peer만 남으면 대기 TTL이 다시 시작하고, 둘 다 떠나면 즉시 삭제합니다. 비정상 종료는 15초 간격 ping/pong으로 탐지합니다. Room 총수 최대 10,000개, WebSocket 최대 20,000개이며 API/연결/메시지 횟수도 제한합니다. 동일 IP를 공유하는 기기에도 JOIN 제한이 함께 적용됩니다.

## 테스트

```sh
npm run check
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
# 특정 엔진만
npm run test:e2e -- --project=chromium
```

E2E는 3100번 포트에 별도 서버를 시작하고, 두 개의 격리된 브라우저 컨텍스트를 연결합니다. STUN을 끄고 로컬 ICE로 실제 WebRTC를 검증합니다. 테스트에서만 JOIN rate limit을 올립니다. 운영 기본값은 10회/분입니다. 실패 시 `test-results/`에 screenshot/trace, 화면 검증 이미지는 `artifacts/`에 생성됩니다.

빌드 후 `E2E_PRODUCTION=1 npm run test:e2e`로 production 서버에서도 같은 검사를 수행할 수 있습니다. PowerShell에서는 `$env:E2E_PRODUCTION='1'` 설정 후 실행하고 끝나면 `Remove-Item Env:E2E_PRODUCTION`으로 해제합니다.

- Room 생성, 잘못된 참가, 2 Peer 제한, TTL/삭제
- Origin 검사, 실제 WebSocket offer/answer/ICE 전달, 세 번째 Peer 거부, rate limit
- 메시지/파일 metadata 검증, URL 판별, 파일명 정제, 바이너리 청크 순서와 조립
- ACK 전/후 상태, 취소, disconnect, 타임아웃, 용량 제한, Blob 내용
- 실제 DataChannel ping/pong, 양방향 텍스트, 링크 열기, 복사, 이미지/파일 전송 및 다운로드 byte 일치
- 드래그 앤 드롭, 이미지 paste, 코드 fallback, 연결 종료, 모바일 폭과 도움말 키보드 조작

검증 결과와 브라우저별 제한은 `VALIDATION.md`에 기록합니다. Playwright 엔진 검증은 실제 iPhone/Android 기기 검증을 대체하지 않습니다.

이 Windows 환경에서는 Chromium·Firefox 및 두 엔진 간 실제 전송을 검증했습니다. 설치된 Windows WebKit은 `RTCPeerConnection`을 제공하지 않아 해당 전송 테스트는 지원 여부를 확인한 뒤 skip하고, 오류 안내/모바일 UI만 검사합니다. Safari 전송은 macOS/실제 iPhone에서 추가 검증이 필요합니다.

## Docker

```sh
docker compose up --build -d
docker compose logs -f quickdrop
docker compose down
```

기본 주소는 <http://localhost:3000>입니다. 최종 이미지는 production dependencies와 빌드 결과만 포함하고, non-root 사용자·읽기 전용 파일시스템·healthcheck로 실행합니다. 볼륨이나 DB는 필요 없습니다. 실제 기기와 공개 배포에는 별도 HTTPS reverse proxy가 필요합니다. TURN은 외부 coturn/관리형 TURN을 `TURN_*` 변수로 연결하는 선택 구성입니다.

### Render 상시 배포

`render.yaml` Blueprint에 Docker 빌드(`Dockerfile`), `/api/health` 헬스체크, `singapore` 리전, `free` 플랜, `main` 브랜치 자동 배포 설정이 포함되어 있습니다.

1. [Render Dashboard](https://dashboard.render.com/)에서 **New → Blueprint**를 선택하고 GitHub 저장소(`Ch-wook/QuickDrop`)를 연결합니다.
2. `render.yaml` 설정을 확인하고 배포하면 Render가 HTTPS 주소(`https://<서비스>.onrender.com`)와 `PORT`, `RENDER_EXTERNAL_URL`을 자동 주입합니다.
3. 별도 커스텀 도메인을 연결할 때만 Render Environment에 `PUBLIC_URL=https://커스텀도메인`을 추가하세요.
4. Room은 서버 메모리에 저장되므로 인스턴스 수는 1개로 유지해야 합니다. Free 플랜은 일정 시간 유휴 상태일 때 절전(spin down)될 수 있습니다. 자세한 절차와 검증 명령은 [DEPLOYMENT.md](./DEPLOYMENT.md)와 [Render 공식 문서](https://render.com/docs/blueprint-spec)를 참고하세요.

## 브라우저 호환성과 제한

- 최신 Chrome/Edge/Firefox/Safari의 WebRTC, DataChannel, Blob, File API, HTTPS 환경을 대상으로 합니다.
- 기본 카메라로 QR을 스캔하므로 웹사이트가 카메라 권한을 요구하지 않습니다.
- 클립보드 파일/이미지 붙여넣기는 OS·브라우저가 clipboard files를 제공할 때 동작합니다. 파일 첨부는 항상 대안입니다.
- 다운로드는 사용자의 클릭으로 시작합니다. iOS에서는 브라우저가 제공하는 다운로드/파일 저장 UI를 사용합니다.
- **두 기기가 페이지를 계속 열어두어야 합니다.** 모바일 백그라운드/절전으로 브라우저가 중단되면 전송이 실패할 수 있습니다.
- 같은 브라우저 프로필끼리 재연결하면 저장된 기록을 복원합니다. 신호 서버의 일시적인 단절과 DataChannel 장애는 자동 복구합니다. 서버 재시작은 Room을 잃으므로 새 코드로 연결해야 합니다. 실패한 파일 전송은 다시 보내야 합니다.
- 현재 표시 중인 Blob은 메모리를 사용하고 IndexedDB에도 보관됩니다. 실사용 메모리는 지정 용량보다 클 수 있습니다. 모바일에서는 큰 제한값을 권장하지 않습니다.
- 단일 Node 프로세스의 메모리 Room입니다. 다중 replica, 서버 재시작을 넘는 무중단 재연결, 분산 rate limit은 구현하지 않았습니다.

## 보안 고려사항

- Room ID 192-bit 랜덤 + 6자리 fallback 코드, 대기 TTL, IP별 JOIN 제한 및 서버 자원 상한
- QR/URL/코드를 아는 사람은 다른 한 슬롯에 참가할 수 있습니다. 신뢰할 기기 사이에서만 코드를 공유하세요. 별도 사용자 인증·기기 승인·지문 확인은 없습니다.
- HTTP/WS 같은 origin 검사, 설정 가능한 정확한 proxy trust, 보안 헤더, production CSP, HTTPS일 때 WSS/HSTS
- 서버 signaling schema/payload 제한. 자료 내용은 signaling schema에서 거부합니다.
- React escaping, HTTP(S) 링크만 활성화, `noopener noreferrer`, 파일명 정제, 미리보기 MIME allowlist, 임의 HTML 렌더링/파일 자동 실행 없음
- 송수신 파일 크기 제한은 정상 클라이언트가 강제합니다. 다운로드한 파일의 내용이 안전하다는 보장은 없으며 바이러스 검사 기능은 없습니다.
- WebRTC는 Peer IP 정보를 교환할 수 있습니다. STUN/TURN 운영자는 연결 metadata를 볼 수 있습니다.
- 공개 TURN에는 `TURN_SECRET`으로 만료되는 coturn REST 인증정보를 발급할 수 있습니다. 서버 비밀키는 브라우저에 전달하지 않으며 `/api/config`는 캐시 금지·IP별 요청 제한을 적용합니다. 고정 `TURN_PASSWORD` 방식은 제한된 테스트 계정용입니다. 실제 TURN 서버 연결, 할당량 설정, 인증 만료/장시간 전송 검증은 별도 필요합니다. 상세 내용은 [배포 문서](./DEPLOYMENT.md)를 참고하세요.
- reverse proxy access log는 `/join/{roomId}` URL을 기록할 수 있으므로 공개 운영 시 해당 경로의 기록을 마스킹/제외하세요. 앱은 전송 내용을 기록하지 않습니다.

## 이후 개발 우선순위

1. 실제 iPhone Safari / Android Chrome 및 서로 다른 통신망 QA, TURN 연결 검증
2. 운영 TURN 인증 갱신과 장시간 검증, 연결 상대 확인 UX
3. 필요에 따라 전송 resume, 메모리 대신 디스크로 스트리밍 수신
4. 신뢰 기기 자동 참가, PWA, Share Target, Multiple Devices는 별도 확장
5. Offline Drop/Push는 명시적인 암호화·임시 보관 설계를 거친 별도 기능

기기 조합별 기록 보관과 연결 자동 복구는 후속 요청으로 추가했습니다. 신뢰 기기 자동 참가, PWA, Share Target, 3대 이상 연결, 오프라인 수신, push, 전송 중 청크 재개는 미구현입니다. 로그인/친구/메신저/클라우드 보관 기능은 없습니다.
