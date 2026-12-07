// BILIO 글 유형·종류: DB에는 영어 코드로 저장하고, 화면에서는 한국어로 보여줌
// (서버 Backend/controllers/foundcontroller.js의 ALLOWED_TYPES, ALLOWED_CATEGORIES와 같은 값)
export const TYPE_LABEL = {
  borrow: "빌려주세요",
  lend: "빌려줄게요",
  share: "나눔",
};

export const CATEGORY_LABEL = {
  charger: "충전기·전자기기",
  medicine: "상비약",
  sports: "체육용품",
  study: "문구·학습",
  etc: "기타",
};

// 종류 앞에 붙는 그림 (목록에서 종류를 빨리 알아볼 수 있게)
export const CATEGORY_ICON = {
  charger: "🔌",
  medicine: "💊",
  sports: "⚽",
  study: "✏️",
  etc: "📦",
};

// 글쓰기 화면에서 유형을 고를 때 보여주는 그림
export const TYPE_ICON = {
  borrow: "🙋",
  lend: "🤝",
  share: "🎁",
};

// 글쓰기 화면에서 유형을 고를 때 보여주는 설명
export const TYPE_DESC = {
  borrow: "필요한 물건을 잠깐 빌리고 싶어요",
  lend: "가진 물건을 잠깐 빌려줄 수 있어요",
  share: "안 쓰는 물건을 그냥 드려요",
};
