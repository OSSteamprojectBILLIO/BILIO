import { Link } from "react-router-dom";
import ItemBadges from "./ItemBadges";
import { STATUS_LABEL } from "../constants/status";
import { formatDate } from "../utils/format";
import "./ItemCard.css";

// 글 카드 하나 (물건 목록과 검색 결과에서 같이 사용)
export default function ItemCard({ item }) {
  const status = STATUS_LABEL[item.status] ? item.status : "available";

  // 급해요 글은 왼쪽 빨간 줄, 반납 완료된 글은 흐리게
  const extraClass = [
    Boolean(item.urgent) ? "is-urgent" : "",
    status === "returned" ? "is-done" : "",
  ].join(" ");

  return (
    <Link to={`/found/${item.id}`} className={`item-card ${extraClass}`}>
      <div className="item-card-top">
        <ItemBadges item={item} />
        <span className={`status status-${status}`}>{STATUS_LABEL[status]}</span>
      </div>

      <h3 className="item-card-title">{item.title}</h3>

      {item.description && <p className="item-card-desc">{item.description}</p>}

      <div className="item-card-bottom">
        <span className="item-card-place">{item.location}</span>
        <span>{formatDate(item.date_found, true)}</span>
      </div>
    </Link>
  );
}
