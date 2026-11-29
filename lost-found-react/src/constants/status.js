
// F3: DB에는 영어 코드로 저장하고, 화면에서는 한국어로 보여줌
export const STATUS_LABEL = {
  available: "모집 중",
  renting: "대여 중",
  returned: "반납 완료",
};

// 버튼을 누르면 바뀔 다음 상태
export const NEXT_STATUS = {
  available: "renting",
  renting: "returned",
};

// 상태별 버튼 문구
export const NEXT_BUTTON_TEXT = {
  available: "대여 시작",
  renting: "반납 완료 처리",
};
