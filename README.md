# IRC Lab 웹사이트

국민대학교 지능형 로봇 제어 연구실(IRC Lab) 홈페이지입니다.
빌드 도구 없이 어느 웹 호스팅에나 그대로 올릴 수 있는 정적 사이트입니다.

## 페이지와 기능

| 파일 | 내용 |
|---|---|
| index.html | 홈: 전체 화면 배경 이미지 슬라이드, 실적 숫자, 연구분야 카드(움직이는 그림), 지도교수, 대표 과제, 최근 논문 카드, 최근 소식·최근 활동, 모집 안내 |
| people.html | 지도교수 프로필(사진·경력·학력·활동·수상), 구성원 카드(사진·그룹별 탭·이메일 복사), Past members(이름·기간) |
| research.html | 연구분야별 설명·움직이는 그림·세부 연구·대표 논문, 대표 과제, 연구 과제 표 |
| publications.html | 저널·학회·특허·소프트웨어 탭, 검색, 연도별 막대(누르면 해당 연도만), 인용문 복사(Cite) |
| projects.html | 진행 과제 표 + 기간 타임라인 (완료 과제 `projects-completed.html`는 표만) |
| teaching.html | 강의 |
| news.html | 소식 목록 (분류별 이모티콘·요약, 10개씩 페이지 넘김, 분류·검색) → 누르면 본문 페이지 (큰 이미지, 소제목·목록, 사진, 이전/다음 소식) |
| gallery.html | 사진 앨범 카드 목록 (표지 사진·제목·날짜·사진 수, 최근 날짜부터, 연도 필터·검색) → 카드를 누르면 그 앨범의 사진 페이지 → 사진을 누르면 크게 보기 (← → 키, 밀어서 넘기기) |
| contact.html | 연락처·캠퍼스 사진·지도 링크 |

공통
- 위쪽 메뉴는 떠 있는 캡슐 모양입니다. 홈에서는 배경 사진 위에 투명하게 있다가 스크롤하면 흰색으로 바뀝니다.
- 메뉴에 마우스를 올리면 하위 메뉴가 열리고, Search 버튼(또는 Ctrl+K / ⌘K, `/` 키)으로 사이트 전체를 검색합니다.
- 오른쪽 아래 맨 위로 버튼의 테두리가 스크롤 진행률을 보여 줍니다.
- 움직임을 줄이도록 설정한 컴퓨터에서는 슬라이드 자동 넘김과 애니메이션이 꺼집니다.

## 폴더 구조

```
assets/js/data.js     ← 모든 내용 (여기만 고치면 됩니다)
assets/js/site.js     화면 구성·슬라이드·검색·필터 코드
assets/css/style.css  디자인 (색상은 맨 위 --blue, --acc)
assets/img/logo/      연구실 로고(SVG: 색상·흰색, 글자 줄 포함·제외)와 국민대학교 로고
assets/img/hero/      홈 배경 슬라이드 이미지
assets/img/people/    교수·구성원 사진
assets/img/gallery/   갤러리 사진
assets/img/contact/   Contact 페이지 캠퍼스 사진
assets/img/news/      소식 대표 이미지·본문 사진
assets/files/         내려받기 파일 (교수 CV)
```

## 사진 넣기

| 사진 | 넣을 곳 | data.js |
|---|---|---|
| 홈 배경 슬라이드 | `assets/img/hero/` | `hero.slides`의 `src`. 가로 1920px 이상(16:9). 글자가 왼쪽에 올라가므로 주제가 오른쪽에 있는 사진이 좋습니다. 장수 제한 없음 |
| 지도교수 | `assets/img/people/` | `pi.photo` (세로 4:5 권장, 예: 800×1000) |
| 구성원 | `assets/img/people/` | 각 `members` 항목의 `photo` (세로 4:5, 600×750 권장. 다른 구성원 사진과 머리 크기·위치를 비슷하게 맞추면 보기 좋습니다) |
| 갤러리 | `assets/img/gallery/` | 각 `gallery` 항목의 `photos: ["...jpg", "...jpg"]` (첫 장이 앨범 카드 표지와 홈 '최근 활동' 표지가 됨. 사진이 없는 앨범의 표지 이모티콘은 `emoji: "🎤"`로 바꿀 수 있음). 설명·표지 위치를 정하려면 `{ src: "...jpg", caption: "설명", pos: "50% 30%" }` (pos = 표지에 보일 위치, 가로% 세로%). 긴 변 1800px 정도로 줄여서 올리기 |
| 소식 대표 이미지 | `assets/img/news/` | 각 `news` 항목의 `image`. 본문 맨 위에 크게 나오며, 가로 사진이든 포스터·상장 같은 세로 이미지든 그대로 쓸 수 있습니다. 목록에는 사진 대신 분류별 이모티콘이 나옵니다(`emoji: "🏆"`로 바꿀 수 있음). 본문 아래 사진은 `photos: [...]` |

- 사진이 없거나 경로가 틀리면 이름 첫 글자가 대신 표시됩니다.
- 슬라이드의 `pos: "68% 50%"`는 휴대폰처럼 좁은 화면에서 보여 줄 위치, `interval`은 넘어가는 간격(ms)입니다.
- 같은 사진을 Research 페이지에도 쓸 수 있습니다: 각 연구분야의 `photos` 에 `{ src, caption, pos }` 를 적으면 분야 설명 아래에 나오고, 누르면 크게 볼 수 있습니다.
- 움직이는 사진(움짤)은 `assets/video/` 에 MP4로 넣고 `{ src: "첫 장면.jpg", video: "assets/video/xxx.mp4", caption, pos }` 로 적습니다. 화면에 보일 때만 반복 재생되고, 오른쪽 위 버튼으로 멈출 수 있으며, '동작 줄이기' 설정을 켠 방문자에게는 `src` 사진이 보입니다. GIF는 용량이 커서 MP4로 바꿔 쓰는 것이 좋습니다: `ffmpeg -i in.gif -an -c:v libx264 -crf 22 -pix_fmt yuv420p -movflags +faststart out.mp4` (첫 장면: `ffmpeg -i in.gif -frames:v 1 out.jpg`)
- 파일 이름은 영문·숫자·하이픈만 쓰는 것이 안전합니다 (예: `jongseok-an.jpg`). 용량은 한 장에 500KB 이하로 줄여 주세요.

## 내용 수정하기 (data.js)

| 하고 싶은 일 | data.js에서 수정할 곳 |
|---|---|
| 새 학생 추가 | `members` 배열에 한 줄 추가 (`group` 이름이 같으면 같은 탭으로 묶임, `office` 칸도 쓸 수 있음) |
| Past members 추가 | `members`에서 지우고 `past`에 `{ nameEn: "Gildong Hong", nameKo: "홍길동", period: "2025.03 – 2027.02" }` → 끝난 연도별로 묶여 최근 순으로 표시 |
| 논문 추가 | `journals` 맨 위에 추가 (IF·JCR 예: `q: "Q1", f: "3.9", fy: 2025, jcr: "23.6"` → "Q1 · 2025 IF 3.9 · JCR Rank 23.6%") → 번호·연도·홈 숫자·홈 논문 카드·검색 자동 반영. `area`를 적으면 해당 연구분야의 대표 논문 후보가 됨 |
| CV 교체 | 새 PDF를 `assets/files/`에 날짜가 들어간 새 이름으로 넣고 `meta.links.cv` 경로를 바꾸기. 주민등록번호·생년월일 등 공개하면 안 되는 개인정보가 없는지 확인하고 올리기 |
| 학회 논문 추가 | `conferences.international` / `conferences.domestic` 맨 위 (국내 예: `{ t, a: "안종석*, 하창완", v: "학술대회명", loc: "장소", y: 2026, m: 11, kind: "poster" }`, 쪽수가 있으면 `pg: "55–56"`, 장소를 모르면 `loc: ""`). 두 목록은 연도별 한 타임라인으로 합쳐지고 International / Domestic 표시가 붙습니다 |
| 특허 추가 | `patents` (`s: "reg"` 등록, `s: "app"` 출원) |
| 프로그램 등록 추가 | `software` 맨 위에 `{ t: "프로그램 이름", no: "C-2027-012345", date: "2027.03.02" }` → 등록번호의 연도별로 묶이고 개수도 자동 반영 (`date`는 없어도 됨) |
| 소식 추가 | `news` 맨 위에 `{ date: "2027-01-15", cat: "수상", title: "...", image: "assets/img/news/...jpg", summary: "목록 요약", body: ["문단 1", "## 소제목", ["목록 1", "목록 2"], "문단 2"] }` → 10개가 넘으면 다음 페이지가 자동으로 생김 (`meta.newsPerPage`로 개수 변경). 목록 항목을 `"[1] ..."`처럼 번호로 시작하면 번호 목록이 되고, 기사 링크는 `links: [{ text: "중앙일보 기사", url: "https://..." }]` 로 여러 개 달 수 있습니다 |
| 갤러리 추가 | `gallery`에 `{ id: "영문-id", cat: "학회", title, date: "2026.12.10", place, text, photos: [...] }` 추가 (적는 순서와 상관없이 날짜가 최근인 앨범부터 표시). 같은 날짜·같은 행사 사진은 새 앨범을 만들지 말고 기존 앨범의 `photos`에 추가. 같은 행사 소식에 `album: "영문-id"`를 적으면 서로 연결 |
| 과제 추가·종료 | `projects.ongoing` / `projects.completed`. 종료일이 지나거나 `completed`로 옮기면 Completed 페이지(`projects-completed.html`)에 나옵니다 |
| 사사 문구 | 각 과제에 `ack: { ko: "이 성과는 …", en: "This work was supported by …" }` → 표에 Acknowledgment 버튼이 생기고 국·영문을 각각 복사할 수 있습니다 |

문자열은 큰따옴표 안에, 항목 끝에는 쉼표. 수정 후 화면이 비면 쉼표·따옴표 빠진 곳을 확인하세요.

### 고친 뒤 내 컴퓨터에서 미리 보기

각 페이지에는 보안 설정(Content-Security-Policy)이 들어 있어서, HTML 파일을 더블클릭해 열면 일부 브라우저에서 내용이 나오지 않을 수 있습니다. 이 폴더에서 아래 명령을 실행한 뒤 브라우저에서 `http://localhost:8000` 을 여세요.

```
python -m http.server 8000
```

- 외부 사이트의 글꼴·지도·동영상을 새로 쓰려면 모든 HTML 파일의 `Content-Security-Policy` 줄에 그 주소를 추가해야 합니다. `https://` 주소의 사진은 이미 허용되어 있습니다.

## 배포하기 (GitHub Pages, 무료)

1. GitHub에서 새 저장소를 만듭니다. 예) `irclab`
2. 이 폴더의 파일 전체를 업로드합니다 (`index.html`이 맨 위에 오도록, `assets` 폴더 포함).
3. **Settings → Pages**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 저장합니다.
4. 1~2분 뒤 `https://<계정명>.github.io/irclab/` 주소로 열립니다.
5. 학교 도메인 `irclab.kookmin.ac.kr`은 2026년 12월에 승인·연결되었습니다 (학교 DNS의 CNAME → `soon111719-cmyk.github.io`, 저장소 맨 위 `CNAME` 파일). `CNAME` 파일을 지우거나 바꾸면 도메인 연결이 끊기니 그대로 두세요.
6. 수정한 파일을 다시 올리면 1~2분 뒤 사이트에 반영됩니다. 방문자의 브라우저는 CSS·JS 파일을 최대 10분 동안 저장해 두므로, `data.js`·`site.js`·`style.css`를 고쳤다면 모든 HTML 파일에 있는 `?v=20261224-1` 같은 버전 표시를 새 값(예: 그날 날짜 `?v=20270115`)으로 한꺼번에 바꿔서 올려 주세요. 그래야 이전에 사이트를 본 사람에게도 새 내용이 바로 보입니다 (편집기의 '폴더 전체에서 바꾸기'를 쓰면 편합니다).

## 배포 전후에 바꿀 옵션 (data.js → meta)

- `showReviewTags: false` → "확인 필요" 표시와 Past members 예시 안내를 숨김 (Past members가 비어 있으면 그 칸도 숨겨짐)
- `embedMap: true` → Contact 페이지에 구글 지도 표시
- `rooms: [{ ko, en, place }]` → Contact 페이지의 교수연구실·학생연구실·실험실 위치
- `campusPhoto: { src, caption, pos }` → Contact 페이지 연락처 아래 사진 (이 줄을 지우면 사진 없이 표시)
