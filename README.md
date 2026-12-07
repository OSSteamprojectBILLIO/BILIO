# BILIO (빌리오) 

> 한동대 학생끼리 필요한 물건을 **빌리고 빌려주는** 웹 서비스
> 오픈소스 스튜디오 팀 프로젝트 · 팀 **빵빵이들**

시험 기간에 충전기·두통약이 급하게 필요하거나, 팀 모임에 쓸 체육 용품을 빌릴 곳이 없을 때
학생들끼리 바로 빌리고 빌려줄 수 있도록 오픈소스 분실물 찾기 서비스(Lost & Found)를 개조하고 있습니다.

---

## 배포 주소

| 구분 | 주소 |
|---|---|
| 서비스 (프론트엔드, Vercel) | https://bilio-ruddy.vercel.app |
| 서버 (백엔드, Railway) | https://bilio-production.up.railway.app |

`main` 브랜치에 PR이 Merge되면 Vercel(프론트)과 Railway(서버)가 자동으로 다시 배포됩니다.

---

## 원본 오픈소스

- 원본 저장소: [Shivani-pandey04/Lost-and-found](https://github.com/Shivani-pandey04/Lost-and-found)
- 라이선스: MIT License (원본 [LICENSE](./LICENSE) 파일 유지)
- 이 저장소는 원본을 Fork해서 수정하고 있습니다.

| 원본 기능 | BILIO에서 바뀐 내용 |
|---|---|
| Report Lost (분실물 등록) / Report Found (습득물 등록) | **글쓰기 하나**로 통합: 빌려주세요 / 빌려줄게요 / 나눔 중 선택 |
| Lost Items / Found Items 목록 두 개 | **물건 목록 하나** (예전 분실물 주소는 새 화면으로 이동) |
| Mark as Claimed (찾음 처리) | 대여 상태 관리 (모집 중 → 대여 중 → 반납 완료), Claim은 **글 내리기**로 |
| 영어 화면, 고정 폭 레이아웃 | 전체 한국어, Bootstrap 반응형 (휴대폰 · 태블릿 · PC) |

---

## 기술 스택

| 구분 | 사용 기술 |
|---|---|
| 프론트엔드 | React 19, Vite 7, React Router, Bootstrap 5, Pretendard · 주아체 글꼴 |
| 백엔드 | Node.js, Express 5, mysql2, JWT, bcryptjs |
| DB | MySQL (Railway) |
| 배포 | Vercel (프론트), Railway (서버 + DB) |
| Open API | 카카오 로컬 API (키워드로 장소 검색), 카카오 지도 API (상세 화면 지도) |

---

## 현재 기능

- **글쓰기**: 글 유형(빌려주세요 / 빌려줄게요 / 나눔), 종류(충전기·전자기기 / 상비약 / 체육용품 / 문구·학습 / 기타), 급해요 표시
  - 홈의 [빌려주세요] 버튼으로 들어오면 유형이 미리 선택됨, 로그인한 사람 이름이 미리 채워짐
  - 필수값 · 연락처 검사 (화면과 서버 모두)
- **물건 목록 · 검색 · 상세**: 같은 카드 모양으로 유형 · 종류 · 급해요 · 대여 상태 표시, 급해요 글은 빨간 테두리
- **목록 필터 (F3-2)**: 유형 · 종류 · 급해요만 · 모집 중만, 고른 조건은 주소(`?type=borrow&urgent=true`)에 남음
- **홈**: 서비스 소개, 종류별 바로 보기(누르면 목록 필터로 이동), 방금 올라온 글 4개
- **디자인**: 아이보리 · 세이지 그린 · 브라운 색, 동글동글한 버튼 · 카드, 제목은 주아체
- **빵빵이 (팀 이름에서 따온 식빵 캐릭터)**: 로고 · 탭 아이콘은 서비스 상징, 나머지는 상황을 알려주는 역할
  - 홈: 아직 해결 안 된 급한 부탁 개수를 알려주고, 누르면 그 글만 모아 봄
  - 상세: 글 상태 · 날짜 · 급해요에 맞춰 표정과 말이 바뀌며 다음에 할 일을 안내 (규칙: `src/utils/mascot.js`)
  - 빈 목록 · 검색 결과 없음 · 오류: 찡그린 얼굴로 안내

| 글 상황 (상세 화면) | 표정 | 빵빵이 말 |
|---|---|---|
| 반납 완료 | 웃음 | 반납까지 끝났어. 고마워! |
| 대여 중 | 걱정 | 다 쓰면 꼭 반납해 줘! 돌려받으면 [반납 완료 처리]를 눌러 줘. |
| 빌려주세요 + 필요한 날이 지남 | 찡그림 | 필요한 날이 지났어. 해결됐으면 글을 내려 줘. |
| 빌려주세요 + 오늘 · 내일 필요 | 걱정 | 오늘(내일) 필요해! 빌려줄 수 있으면 연락해 줘. |
| 빌려주세요 + 급해요 | 걱정 | 급한 부탁이야! 빌려줄 수 있으면 연락해 줘. |
| 빌려주세요 (날짜 여유) | 웃음 | 빌려줄 친구를 찾고 있어. |
| 빌려줄게요 · 나눔 | 웃음 | 필요하면 연락해 줘. 빌려줄게. / 필요한 친구가 연락하면 나눠 줄게. |
- **대여 상태 변경 (F3)**: 상세 화면에서 단계(모집 중 → 대여 중 → 반납 완료)를 보여주고 버튼으로 다음 단계로 변경
- **장소 검색 API (F2)**: 서버가 카카오 로컬 API를 대신 호출 (키는 서버 환경변수에만 저장), 결과 0개 · 키 오류 · 5초 시간 초과 · 연결 실패 처리
- 회원가입 · 로그인 (JWT), 글 내리기

| DB 값 (`type`) | 화면 표시 |
|---|---|
| `borrow` | 빌려주세요 |
| `lend` | 빌려줄게요 |
| `share` | 나눔 |

| DB 값 (`status`) | 화면 표시 |
|---|---|
| `available` | 모집 중 |
| `renting` | 대여 중 |
| `returned` | 반납 완료 |

---

## 실행 방법

### 1. 프론트엔드

```bash
cd lost-found-react
npm install
npm run dev
```

- 실행 후 http://localhost:5173 접속
- `/api` 요청은 `vite.config.js`의 proxy 설정으로 Railway 서버에 연결됩니다. (로컬에서 서버를 켜지 않아도 화면 확인 가능)
- 배포용 빌드: `npm run build`

### 2. 백엔드 (직접 서버를 실행할 때)

```bash
cd Backend
npm install
npm start
```

- 환경변수: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `KAKAO_REST_KEY` (`PORT`는 없으면 5000)
- `Backend/.env`는 원본 저장소에 들어 있던 로컬 예시 값입니다. 본인 MySQL 정보로 바꿔서 사용하세요.
- 실제 배포 서버의 값은 Railway Variables에만 저장하고 GitHub에는 올리지 않습니다.

### 3. DB 테이블 만들기

MySQL에서 [`Backend/schema.sql`](./Backend/schema.sql)을 실행하면 `users`, `lost_items`, `found_items` 테이블이 만들어집니다.
이미 테이블이 있으면 아래 명령으로 새로 생긴 칸만 추가합니다.

```sql
ALTER TABLE found_items ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'available';
ALTER TABLE found_items ADD COLUMN name VARCHAR(100), ADD COLUMN type VARCHAR(20) NOT NULL DEFAULT 'lend', ADD COLUMN category VARCHAR(20) NOT NULL DEFAULT 'etc', ADD COLUMN urgent BOOLEAN NOT NULL DEFAULT FALSE;
```

---

## API

| Method | 주소 | 설명 |
|---|---|---|
| GET | `/api/found-items` | 글 목록 (필터: `type`, `category`, `urgent=true`, `status`) |
| POST | `/api/found-items` | 글 등록 (유형 · 종류 · 급해요 포함, 입력값 검사) |
| GET | `/api/found-items/:id` | 글 상세 |
| PATCH | `/api/found-items/:id/claim` | 글 내리기 (원본 Claim 기능) |
| **PATCH** | **`/api/found-items/:id/status`** | **대여 상태 변경** |
| **GET** | **`/api/places?query=학생회관`** | **장소 검색 (카카오 로컬 API, 한동대 주변 20km)** |
| GET | `/api/search?q=충전기`, `/api/search/recent` | 키워드 검색, 최근 글 6개 |
| POST | `/api/auth/signup`, `/api/auth/login` | 회원가입, 로그인 |

원본의 분실물 API(`/api/lost-items`)와 `lost_items` 테이블은 기존 데이터 보존을 위해 서버에 남아 있지만 화면에서는 쓰지 않습니다.

대여 상태 변경 예시:

```bash
curl -X PATCH https://bilio-production.up.railway.app/api/found-items/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"renting"}'
```

- `available` / `renting` / `returned` 외의 값 → `400 Invalid status`
- 없는 글 번호 → `404 Item not found`
- 순서를 건너뛰는 변경 (예: 모집 중 → 반납 완료) → `400 Invalid status change`
- 목록 필터에 없는 값 (예: `?type=food`) → `400 Invalid type`
- 장소 검색: 결과 0개 → `200 []`, 카카오 키 오류 → `502`, 5초 넘게 응답 없음 → `504`

---

## 원본에서 바꾼 내용

| PR | 작성자 | 내용 | 이유 |
|---|---|---|---|
| #1 | 방하영 | `Backend/schema.sql` 추가 | 원본에 테이블 생성 SQL이 없어서 Railway DB를 만들 수 없었음. `claimed` 기본값이 없어 새 글이 목록에 안 보이는 문제도 해결 |
| #2 | 방서희 | `http://localhost:5000` 주소 제거, Vite proxy, `vercel.json` 추가 | 원본 주소가 9개 파일 14곳에 고정돼 있어 배포하면 서버에 연결되지 않았음 |
| #3 | 방하영 | 대여 상태 변경 API, `status` 컬럼 | 원본 Claim은 0/1 두 상태뿐이라 대여 → 반납 흐름을 표현할 수 없었음 |
| #4 | 방서희 | 상태 배지, 상태 변경 버튼, `constants/status.js` | 사용자가 화면에서 대여 상태를 보고 바꿀 수 있도록 |
| #5 | 방하영 | 이름 저장, 유형 · 종류 · 급해요 칸, 입력값 · 상태 순서 검사 | 이름이 저장되지 않던 문제와 10자리 전화번호 검사 수정, 빌리기 서비스에 필요한 정보 추가 |
| #6 | 방하영 | 카카오 장소 검색 API (`/api/places`) | Open API 활용, 키를 화면 코드에 넣지 않으려고 서버에서 호출 |
| #7 | 방하영 | BILIO 글쓰기 폼 | 유형 · 종류 · 급해요를 화면에서 입력하도록 |
| #8 | 방서희 | Bootstrap 반응형 UI (메뉴, 홈, 목록 카드) | 휴대폰 · 태블릿 · PC 모두에서 보기 좋게 |
| #9 | 방하영 | 화면 전체 한국어 통일, 글쓰기 · 목록 하나로 정리, 공통 카드 · 배지 컴포넌트, 검색을 BILIO 글만으로, 전체 디자인 정리 (색 · 글꼴 · 화면 배치) | 영어 · 한국어가 섞이고 분실물 화면이 남아 있어 서비스가 하나로 보이지 않았음, 화면마다 모양이 제각각이었음 |
| #10 | 방하영 | 목록 필터 (서버 조건 + 화면 버튼), 장소 검색 시간 제한 · 예외 정리 | 원하는 글만 빨리 찾도록 (F3-2), 카카오가 느리거나 실패해도 서버가 멈추지 않도록 |
| #11 | 방서희 | 상세 화면 카카오 지도 (`KakaoMap` 컴포넌트) | 글에 적힌 장소를 지도로 바로 확인하도록 (F2 화면) |
| #12 | 방하영 | 멘토링 피드백 반영: 귀엽고 대학생에게 맞는 디자인 (주아체 제목, 알약 모양 버튼 · 스티커 배지, 홈 종류별 바로 보기), 상황에 따라 표정 · 말이 바뀌는 캐릭터 빵빵이 | 멘토님이 "디자인을 귀엽게, 트렌디하게, 대학생 맞춤으로" 바꾸면 좋겠다고 피드백함. 캐릭터는 장식이 아니라 급한 부탁 · 반납 · 다음 할 일을 알려주는 안내 역할로 넣음 |

---

## 알려진 한계

- 대여 상태 변경과 글 내리기는 로그인이나 작성자 확인 없이 누구나 할 수 있음
- 상세 화면에 연락처가 그대로 보임

---

## 앞으로 계획

| 주차 | 목표 |
|---|---|
| 14주차 | 상세 화면 지도 표시 (F2 화면), 멘토링 피드백 반영 |
| 15주차 | 통합 테스트, 오류 수정, 최종 배포 |

카카오 REST API 키는 화면 코드에 넣지 않고 서버 환경변수(`KAKAO_REST_KEY`)로만 관리합니다.

---

## 👥 팀원

| 이름 | GitHub | 맡은 부분 |
|---|---|---|
| 방하영 | [@bang20060225-source](https://github.com/bang20060225-source) | 서버 · DB (Railway), API |
| 방서희 | [@bangseohui](https://github.com/bangseohui) | 화면 · 배포 (Vercel) |

---

## AI 도구 활용

일부 코드와 문서(README 포함) 초안 작성에 Claude를 활용했습니다. 실행, 테스트, 배포 설정, 커밋, PR, 리뷰는 팀원이 직접 진행했습니다. 자세한 내용은 설계 보고서에 기록했습니다.