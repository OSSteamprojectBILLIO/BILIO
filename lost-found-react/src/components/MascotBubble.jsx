import { Link } from "react-router-dom";
import Mascot from "./Mascot";
import "./MascotBubble.css";

// 빵빵이 + 말풍선 (홈, 상세 화면에서 사용)
// - mood가 바뀌면 표정과 말풍선 색이 같이 바뀜 (CSS class: is-happy / is-worried / is-oops)
// - to가 있으면 말풍선을 눌러서 그 주소로 이동
// - aria-live: 말이 바뀌면 화면 읽기 프로그램이 새 문장을 읽어 줌
export default function MascotBubble({ mood = "happy", message, to, size = 64 }) {
  return (
    <div className={`mascot-bubble is-${mood}`}>
      <Mascot size={size} mood={mood} />
      {to ? (
        <Link to={to} className="mascot-bubble-text" aria-live="polite">
          {message}
        </Link>
      ) : (
        <p className="mascot-bubble-text" aria-live="polite">
          {message}
        </p>
      )}
    </div>
  );
}
