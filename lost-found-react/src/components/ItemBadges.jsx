import { TYPE_LABEL, CATEGORY_LABEL, CATEGORY_ICON } from "../constants/item";
import "./ItemBadges.css";

// 글 유형 · 종류 · 급해요 표시 (목록 카드, 상세, 홈에서 같이 사용)
export default function ItemBadges({ item, showCategory = true }) {
  const type = TYPE_LABEL[item.type] ? item.type : "lend";
  const category = CATEGORY_LABEL[item.category] ? item.category : "etc";

  return (
    <div className="item-badges">
      <span className={`type-tag type-${type}`}>{TYPE_LABEL[type]}</span>
      {/* urgent가 0일 때 화면에 0이 찍히지 않도록 Boolean으로 바꿔서 검사 */}
      {Boolean(item.urgent) && <span className="type-tag urgent-tag">급해요</span>}
      {showCategory && (
        <span className="category-text">
          {CATEGORY_ICON[category]} {CATEGORY_LABEL[category]}
        </span>
      )}
    </div>
  );
}
