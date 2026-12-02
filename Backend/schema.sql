-- BILIO DB schema
-- 원본 Lost-and-found 레포에는 테이블 생성 SQL이 없어서 추가함
-- 컬럼은 원본 controller의 INSERT/SELECT/UPDATE 쿼리를 기준으로 설계
-- claimed는 원본 INSERT에서 값을 넣지 않으므로 DEFAULT FALSE로 지정
--   (기본값이 없으면 목록 조회 WHERE claimed = FALSE에 새 글이 나오지 않음)

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE lost_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  phone VARCHAR(20),
  reporter_name VARCHAR(100),
  date_lost DATE,
  claimed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE found_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  date_found DATE,
  phone VARCHAR(20),
  name VARCHAR(100),
  type VARCHAR(20) NOT NULL DEFAULT 'lend',
  category VARCHAR(20) NOT NULL DEFAULT 'etc',
  urgent BOOLEAN NOT NULL DEFAULT FALSE,
  claimed BOOLEAN NOT NULL DEFAULT FALSE,
  status VARCHAR(20) NOT NULL DEFAULT 'available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- F3 대여 상태: 이미 테이블이 있는 DB에는 아래 명령으로 컬럼 추가
-- ALTER TABLE found_items ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'available';
-- status 값: available(모집 중) / renting(대여 중) / returned(반납 완료)

-- BILIO 글 정보 (14주차): 이미 테이블이 있는 DB에는 아래 명령으로 컬럼 추가
-- ALTER TABLE found_items ADD COLUMN name VARCHAR(100), ADD COLUMN type VARCHAR(20) NOT NULL DEFAULT 'lend', ADD COLUMN category VARCHAR(20) NOT NULL DEFAULT 'etc', ADD COLUMN urgent BOOLEAN NOT NULL DEFAULT FALSE;
-- type 값: borrow(빌려주세요) / lend(빌려줄게요) / share(나눔)
-- category 값: charger(충전기·전자기기) / medicine(상비약) / sports(체육용품) / study(문구·학습) / etc(기타)
