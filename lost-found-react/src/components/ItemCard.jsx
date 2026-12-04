import { Link } from "react-router-dom";
import ItemBadges from "./ItemBadges";
import { STATUS_LABEL } from "../constants/status";
import { formatDate } from "../utils/format";

// 글 카드 하나 (물건 목록과 검색 결과에서 같이 사용)
export default function ItemCard({ item }) {
  const urgentClass = Boolean(item.urgent) ? "item-card-urgent" : "";

  return (
    <Link to={`/found/${item.id}`} className="text-decoration-none text-reset">
      <div className={`card h-100 shadow-sm text-start ${urgentClass}`}>
        <div className="card-body">
          <ItemBadges item={item} />

          <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
            <h5 className="card-title fw-bold mb-0">{item.title}</h5>
            <span className={`badge status-badge status-${item.status}`}>
              {STATUS_LABEL[item.status] || "모집 중"}
            </span>
          </div>

          <p className="card-text text-muted mb-3">{item.description}</p>

          <div className="border-top pt-3 small">
            <p className="mb-1">
              <strong>장소</strong> {item.location}
            </p>
            <p className="mb-1">
              <strong>작성자</strong> {item.name || "이름 없음"}
            </p>
            <p className="mb-0">
              <strong>날짜</strong> {formatDate(item.date_found)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
