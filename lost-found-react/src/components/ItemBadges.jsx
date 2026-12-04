import { TYPE_LABEL, CATEGORY_LABEL } from "../constants/item";
import "./ItemBadges.css";

// 글 유형 · 종류 · 급해요 배지 (목록 카드, 상세, 검색에서 같이 사용)
export default function ItemBadges({ item }) {
  const type = TYPE_LABEL[item.type] ? item.type : "lend";
  const category = CATEGORY_LABEL[item.category] ? item.category : "etc";

  return (
    <div className="item-badges">
      <span className={`item-badge item-type-${type}`}>{TYPE_LABEL[type]}</span>
      <span className="item-badge item-category">{CATEGORY_LABEL[category]}</span>
      {/* urgent가 0일 때 화면에 0이 찍히지 않도록 Boolean으로 바꿔서 검사 */}
      {Boolean(item.urgent) && <span className="item-badge item-urgent">급해요</span>}
    </div>
  );
}
