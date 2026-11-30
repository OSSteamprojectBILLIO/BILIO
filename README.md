# BILIO (빌리오) 🤝

> 한동대 학생끼리 필요한 물건을 **빌리고 빌려주는** 웹 서비스
> 오픈소스 스튜디오 팀 프로젝트 · 팀 **빵빵이들**

시험 기간에 충전기·두통약이 급하게 필요하거나, 팀 모임에 쓸 체육 용품을 빌릴 곳이 없을 때
학생들끼리 바로 빌리고 빌려줄 수 있도록 오픈소스 분실물 찾기 서비스(Lost & Found)를 개조하고 있습니다.

---

## 🔗 배포 주소

| 구분 | 주소 |
|---|---|
| 서비스 (프론트엔드, Vercel) | https://bilio-ruddy.vercel.app |
| 서버 (백엔드, Railway) | https://bilio-production.up.railway.app |

`main` 브랜치에 PR이 Merge되면 Vercel(프론트)과 Railway(서버)가 자동으로 다시 배포됩니다.

---

## 📦 원본 오픈소스

- 원본 저장소: [Shivani-pandey04/Lost-and-found](https://github.com/Shivani-pandey04/Lost-and-found)
- 라이선스: MIT License (원본 [LICENSE](./LICENSE) 파일 유지)
- 이 저장소는 원본을 Fork해서 수정하고 있습니다.

| 원본 기능 | BILIO에서 바꿀 방향 |
|---|---|
| Report Lost (분실물 등록) | 빌려주세요 글 |
| Report Found (습득물 등록) | 빌려줄게요 / 나눔 글 |
| Mark as Claimed (찾음 처리) | 대여 상태 관리 (모집 중 → 대여 중 → 반납 완료) |

---

## 🛠 기술 스택

| 구분 | 사용 기술 |
|---|---|
| 프론트엔드 | React 19, Vite 7, React Router |
| 백엔드 | Node.js, Express 5, mysql2, JWT, bcryptjs |
| DB | MySQL (Railway) |
| 배포 | Vercel (프론트), Railway (서버 + DB) |

---

## ✨ 현재 기능

- 물건 글 등록 · 목록 · 상세 보기
- 키워드 검색, 회원가입 · 로그인 (JWT)
- **대여 상태 표시와 변경 (F3, 새로 추가)**
  - 목록 카드와 상세 화면에 상태 배지 표시
  - 상세 화면 버튼: `대여 시작` → `반납 완료 처리`
  - 반납 완료가 되면 버튼이 사라짐

| DB 값 (`status`) | 화면 표시 |
|---|---|
| `available` | 모집 중 |
| `renting` | 대여 중 |
| `returned` | 반납 완료 |

---

## ▶️ 실행 방법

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

- 환경변수: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET` (`PORT`는 없으면 5000)
- `Backend/.env`는 원본 저장소에 들어 있던 로컬 예시 값입니다. 본인 MySQL 정보로 바꿔서 사용하세요.
- 실제 배포 서버의 값은 Railway Variables에만 저장하고 GitHub에는 올리지 않습니다.

### 3. DB 테이블 만들기

MySQL에서 [`Backend/schema.sql`](./Backend/schema.sql)을 실행하면 `users`, `lost_items`, `found_items` 테이블이 만들어집니다.
이미 테이블이 있으면 아래 명령으로 대여 상태 칸만 추가합니다.

```sql
ALTER TABLE found_items ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'available';
```

---

## 🔌 API

| Method | 주소 | 설명 |
|---|---|---|
| GET | `/api/found-items` | 글 목록 |
| POST | `/api/found-items` | 글 등록 |
| GET | `/api/found-items/:id` | 글 상세 |
| PATCH | `/api/found-items/:id/claim` | Claim 처리 (원본 기능) |
| **PATCH** | **`/api/found-items/:id/status`** | **대여 상태 변경 (새로 추가)** |
| GET / POST | `/api/lost-items` | 분실물 목록 / 등록 (등록은 로그인 필요) |
| POST | `/api/auth/signup`, `/api/auth/login` | 회원가입, 로그인 |
| GET | `/api/search` | 키워드 검색 |

대여 상태 변경 예시:

```bash
curl -X PATCH https://bilio-production.up.railway.app/api/found-items/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"renting"}'
```

- `available` / `renting` / `returned` 외의 값 → `400 Invalid status`
- 없는 글 번호 → `404 Item not found`

---

## 📝 원본에서 바꾼 내용

| PR | 작성자 | 내용 | 이유 |
|---|---|---|---|
| #1 | 방하영 | `Backend/schema.sql` 추가 | 원본에 테이블 생성 SQL이 없어서 Railway DB를 만들 수 없었음. `claimed` 기본값이 없어 새 글이 목록에 안 보이는 문제도 해결 |
| #2 | 방서희 | `http://localhost:5000` 주소 제거, Vite proxy, `vercel.json` 추가 | 원본 주소가 9개 파일 14곳에 고정돼 있어 배포하면 서버에 연결되지 않았음 |
| #3 | 방하영 | 대여 상태 변경 API, `status` 컬럼 | 원본 Claim은 0/1 두 상태뿐이라 대여 → 반납 흐름을 표현할 수 없었음 |
| #4 | 방서희 | 상태 배지, 상태 변경 버튼, `constants/status.js` | 사용자가 화면에서 대여 상태를 보고 바꿀 수 있도록 |

---

## ⚠️ 알려진 한계 (원본 코드에서 확인)

- 등록할 때 이름을 입력해도 저장되지 않아 상세 화면에 `Not provided`로 표시됨
- 날짜가 `2026-11-29T00:00:00.000Z` 형식 그대로 표시됨
- 전화번호를 10자리로 검사함 (한국 휴대폰 번호는 11자리)

---

## 🗓 앞으로 계획

| 주차 | 목표 |
|---|---|
| 14주차 | 카카오맵 장소 검색 API로 위치 표시 (F2), 급해요 표시 · 종류/위치 필터 (F3 확장), 빌리기 서비스에 맞게 글쓰기 화면 개선 |
| 15주차 | 통합 테스트, 오류 수정, 최종 배포 |

카카오 REST API 키는 화면 코드에 넣지 않고 서버 환경변수로만 관리할 예정입니다.

---

## 👥 팀원

| 이름 | GitHub | 맡은 부분 |
|---|---|---|
| 방하영 | [@bang20060225-source](https://github.com/bang20060225-source) | 서버 · DB (Railway), API |
| 방서희 | [@bangseohui](https://github.com/bangseohui) | 화면 · 배포 (Vercel) |

---

## 🤖 AI 도구 활용

일부 코드와 문서(README 포함) 초안 작성에 Claude를 활용했습니다. 실행, 테스트, 배포 설정, 커밋, PR, 리뷰는 팀원이 직접 진행했습니다. 자세한 내용은 설계 보고서에 기록했습니다.