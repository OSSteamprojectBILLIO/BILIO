// BILIO 캐릭터 "빵빵이" (팀 이름 빵빵이들에서 따온 식빵)
// mood: "happy"(웃음) / "worried"(걱정) / "oops"(찡그림)
// 어떤 상황에 어떤 표정을 쓰는지는 utils/mascot.js에 모아 둠
// 장식용 그림이라 화면 읽기 프로그램에서는 건너뜀 (aria-hidden), 내용은 말풍선 글자로 전달
const FACE_COLOR = "#4A3B2F";

export default function Mascot({ size = 48, mood = "happy", className = "" }) {
  return (
    <svg
      className={`mascot ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      {/* 빵 껍질 */}
      <path
        d="M15 31C9 30 6.5 25 8 19.5 9.8 12.8 17 9.6 23 11.4 26.5 7 37.5 7 41 11.4 47 9.6 54.2 12.8 56 19.5 57.5 25 55 30 49 31V53.5C49 56.5 46.8 58.5 44 58.5H20C17.2 58.5 15 56.5 15 53.5Z"
        fill="#E2A35E"
        stroke="#9A6534"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* 빵 속살 */}
      <path
        d="M19 33.5C14.5 32.8 12.5 29.2 13.5 25.2 14.8 20.4 20 18.2 24.4 19.4 27.2 15.8 36.8 15.8 39.6 19.4 44 18.2 49.2 20.4 50.5 25.2 51.5 29.2 49.5 32.8 45 33.5V52C45 53.4 44 54.4 42.6 54.4H21.4C20 54.4 19 53.4 19 52Z"
        fill="#FFEBC2"
      />
      {/* 볼 */}
      <ellipse cx="22.5" cy="43" rx="3.2" ry="2.1" fill="#F4A6A0" />
      <ellipse cx="41.5" cy="43" rx="3.2" ry="2.1" fill="#F4A6A0" />

      {/* 웃음: 동그란 눈 + 웃는 입 */}
      {mood === "happy" && (
        <>
          <circle cx="26.5" cy="38.5" r="2.5" fill={FACE_COLOR} />
          <circle cx="37.5" cy="38.5" r="2.5" fill={FACE_COLOR} />
          <path
            d="M29 43.5c1.8 2 4.2 2 6 0"
            fill="none"
            stroke={FACE_COLOR}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      )}

      {/* 걱정: 올라간 눈썹 + 내려간 입 + 땀방울 */}
      {mood === "worried" && (
        <>
          <circle cx="26.5" cy="39" r="2.3" fill={FACE_COLOR} />
          <circle cx="37.5" cy="39" r="2.3" fill={FACE_COLOR} />
          <g fill="none" stroke={FACE_COLOR} strokeWidth="2" strokeLinecap="round">
            <path d="M23.5 34.5l5-2" />
            <path d="M40.5 34.5l-5-2" />
            <path d="M29.5 45.5c1.6-1.6 3.4-1.6 5 0" />
          </g>
          <path d="M48 22c2 3 3 4.6 3 6a3 3 0 0 1-6 0c0-1.4 1-3 3-6Z" fill="#8EC5E8" />
        </>
      )}

      {/* 찡그림: > < 눈 + 삐뚤한 입 */}
      {mood === "oops" && (
        <g fill="none" stroke={FACE_COLOR} strokeWidth="2.2" strokeLinecap="round">
          <path d="M24.5 36.5l3.5 2-3.5 2" />
          <path d="M39.5 36.5l-3.5 2 3.5 2" />
          <path d="M28.5 46.5c1.2-1.4 2.4-1.4 3.5 0s2.3 1.4 3.5 0" />
        </g>
      )}
    </svg>
  );
}
