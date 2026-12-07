import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./FoundDetails.css";
import ItemBadges from "../components/ItemBadges";
import { STATUS_LABEL, NEXT_STATUS, NEXT_BUTTON_TEXT } from "../constants/status";
import { formatDate, formatPhone } from "../utils/format";
import KakaoMap from "../components/KakaoMap";
import Mascot from "../components/Mascot";
import MascotBubble from "../components/MascotBubble";
import { getItemMascot } from "../utils/mascot";

// 대여 상태 순서 (상세 화면 단계 표시용)
const STATUS_ORDER = ["available", "renting", "returned"];

export default function FoundItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hiding, setHiding] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    async function fetchItem() {
      try {
        const response = await fetch(`/api/found-items/${id}`);
        if (response.ok === false) throw new Error("Item not found");

        const data = await response.json();
        setItem(data);
      } catch (err) {
        setError("글을 불러오지 못했어요.");
      } finally {
        setLoading(false);
      }
    }

    fetchItem();
  }, [id]);

  // 글 내리기 (원본의 Claim 기능: 목록에서 더 이상 보이지 않게 함)
  async function handleHide() {
    const confirmed = window.confirm("이 글을 목록에서 내릴까요? 내린 글은 다시 목록에 나오지 않아요.");
    if (confirmed === false) return;

    setHiding(true);
    try {
      const response = await fetch(`/api/found-items/${id}/claim`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok === false) throw new Error("Failed to hide item");

      alert("글을 목록에서 내렸어요.");
      navigate("/found-items");
    } catch (err) {
      alert("글을 내리지 못했어요. 잠시 후 다시 시도해 주세요.");
      setHiding(false);
    }
  }

  // F3: 대여 상태 변경 (모집 중 → 대여 중 → 반납 완료)
  async function handleStatusChange() {
    const next = NEXT_STATUS[item.status];
    if (next === undefined) return;

    setUpdating(true);
    try {
      const response = await fetch(`/api/found-items/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });

      if (response.ok === false) throw new Error("Failed to update status");

      setItem({ ...item, status: next });
    } catch (err) {
      alert("상태를 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setUpdating(false);
    }
  }

  if (loading) return <p className="page notice">불러오는 중...</p>;
  if (error)
    return (
      <main className="page notice notice-error">
        <Mascot size={72} mood="oops" />
        <p className="mb-3">{error}</p>
        <Link to="/found-items" className="btn btn-outline-primary">
          목록으로
        </Link>
      </main>
    );

  const status = STATUS_LABEL[item.status] ? item.status : "available";
  const mascot = getItemMascot({ ...item, status }); // 상태·날짜·급해요에 맞는 표정과 말

  return (
    <main className="page">
      <div className="container detail">
        <Link to="/found-items" className="detail-back">
          ← 목록으로
        </Link>

        <div className="row g-4">
          {/* 왼쪽: 글 내용 */}
          <article className="col-lg-8">
            <div className="box">
              <ItemBadges item={item} />
              <h1 className="detail-title">{item.title}</h1>

              <p className="detail-desc">{item.description || "설명이 없어요."}</p>

              {item.photo && (
                <img
                  src={`/uploads/${item.photo}`}
                  alt={item.title}
                  className="detail-image"
                />
              )}

              <dl className="detail-info">
                <dt>장소</dt>
                <dd>{item.location}</dd>
                <dt>날짜</dt>
                <dd>{formatDate(item.date_found)}</dd>
                <dt>작성자</dt>
                <dd>{item.name || "이름 없음"}</dd>
                <dt>연락처</dt>
                <dd>
                  <a href={`tel:${String(item.phone || "").replace(/\D/g, "")}`}>
                    {formatPhone(item.phone)}
                  </a>
                </dd>
              </dl>
              <KakaoMap location={item.location} />
            </div>
          </article>

          {/* 오른쪽: 대여 상태와 버튼 */}
          <aside className="col-lg-4">
            <div className="box detail-side">
              <p className="detail-side-label">대여 상태</p>

              {/* F3: 모집 중 → 대여 중 → 반납 완료 중 어디까지 왔는지 */}
              <ol className="status-steps">
                {STATUS_ORDER.map((key, index) => (
                  <li
                    key={key}
                    className={
                      index < STATUS_ORDER.indexOf(status)
                        ? "done"
                        : key === status
                        ? "current"
                        : ""
                    }
                  >
                    {STATUS_LABEL[key]}
                  </li>
                ))}
              </ol>

              {/* 빵빵이가 지금 상태에서 할 일을 알려줌 (규칙은 utils/mascot.js) */}
              <div className="detail-mascot">
                <MascotBubble mood={mascot.mood} message={mascot.message} size={56} />
              </div>

              {NEXT_STATUS[status] && (
                <button
                  className="btn btn-primary w-100"
                  onClick={handleStatusChange}
                  disabled={updating}
                >
                  {updating ? "바꾸는 중..." : NEXT_BUTTON_TEXT[status]}
                </button>
              )}

              {status === "available" && (
                <p className="detail-side-help">
                  물건을 주고받은 뒤에 눌러서 대여 중으로 바꿔 주세요.
                </p>
              )}

              <hr />

              <button className="btn-hide" onClick={handleHide} disabled={hiding}>
                {hiding ? "내리는 중..." : "이 글 내리기"}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
