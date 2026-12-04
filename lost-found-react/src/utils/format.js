// 화면 표시용 형식 맞추기 (목록·상세·검색에서 같이 사용)

// 서버 날짜(2026-12-02T00:00:00.000Z 등) → 2026년 12월 2일
// short가 true이고 올해 날짜면 연도를 빼고 12월 2일 (카드처럼 좁은 곳)
export function formatDate(value, short = false) {
  if (value == null || value === "") return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  const monthDay = `${date.getMonth() + 1}월 ${date.getDate()}일`;
  if (short && date.getFullYear() === new Date().getFullYear()) return monthDay;
  return `${date.getFullYear()}년 ${monthDay}`;
}

// 숫자만 저장된 연락처(01012345678) → 010-1234-5678
export function formatPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 11) return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  if (digits.length === 10 && digits.startsWith("02")) return `02-${digits.slice(2, 6)}-${digits.slice(6)}`;
  if (digits.length === 10) return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  if (digits.length === 9) return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
  return String(value || "");
}
