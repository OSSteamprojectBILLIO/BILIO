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
