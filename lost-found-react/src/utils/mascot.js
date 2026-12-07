// 빵빵이가 어떤 표정으로 무슨 말을 할지 정하는 규칙
// - 새 데이터를 만들지 않고, 글에 이미 있는 값(유형, 대여 상태, 급해요, 날짜)만 사용
// - 표정(mood)은 Mascot 컴포넌트의 그림, 말(message)은 말풍선 글자가 됨

// 오늘부터 날짜까지 며칠 남았는지 (오늘 0, 내일 1, 어제 -1)
// 시간은 빼고 날짜만 비교함 (formatDate와 같은 방식으로 날짜를 읽음)
export function daysUntil(value) {
  if (value == null || value === "") return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  const now = new Date();
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / (24 * 60 * 60 * 1000));
}

// 상세 화면: 글 상태에 맞춰 다음에 할 일을 알려줌 (위에서부터 먼저 맞는 규칙 하나만 사용)
export function getItemMascot(item) {
  const status = item.status || "available";

  if (status === "returned") {
    return { mood: "happy", message: "반납까지 끝났어. 고마워!" };
  }

  if (status === "renting") {
    return { mood: "worried", message: "다 쓰면 꼭 반납해 줘! 돌려받으면 [반납 완료 처리]를 눌러 줘." };
  }

  // 여기부터는 모집 중인 글
  if (item.type === "borrow") {
    // 빌려주세요 글의 날짜 = 물건이 필요한 날
    const days = daysUntil(item.date_found);

    if (days !== null && days < 0) {
      return { mood: "oops", message: "필요한 날이 지났어. 해결됐으면 글을 내려 줘." };
    }
    if (days === 0) {
      return { mood: "worried", message: "오늘 필요해! 빌려줄 수 있으면 연락해 줘." };
    }
    if (days === 1) {
      return { mood: "worried", message: "내일 필요해! 빌려줄 수 있으면 연락해 줘." };
    }
    if (Boolean(item.urgent)) {
      return { mood: "worried", message: "급한 부탁이야! 빌려줄 수 있으면 연락해 줘." };
    }
    return { mood: "happy", message: "빌려줄 친구를 찾고 있어." };
  }

  if (item.type === "share") {
    return { mood: "happy", message: "필요한 친구가 연락하면 나눠 줄게." };
  }

  return { mood: "happy", message: "필요하면 연락해 줘. 빌려줄게." };
}

// 홈: 아직 해결되지 않은 급한 부탁(급해요 + 모집 중)이 몇 개인지 알려줌
export function getHomeMascot(urgentCount) {
  if (urgentCount > 0) {
    return { mood: "worried", message: `급한 부탁이 ${urgentCount}개 있어! 눌러서 볼래?` };
  }
  return { mood: "happy", message: "필요한 거 있으면 말해!" };
}
