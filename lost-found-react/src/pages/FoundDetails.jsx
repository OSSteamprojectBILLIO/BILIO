import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./FoundDetails.css";
import ItemBadges from "../components/ItemBadges";
import { STATUS_LABEL, NEXT_STATUS, NEXT_BUTTON_TEXT } from "../constants/status";
import { formatDate, formatPhone } from "../utils/format";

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

  if (loading) return <p className="loading">불러오는 중...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="found-detail-page">
      <div className="found-detail-card">
        <ItemBadges item={item} />

        <h2>{item.title}</h2>

        <p className={`status-badge status-${item.status}`}>
          {STATUS_LABEL[item.status] || "모집 중"}
        </p>

        <p><strong>설명:</strong> {item.description || "설명이 없어요."}</p>
        <p><strong>장소:</strong> {item.location}</p>
        <p><strong>작성자:</strong> {item.name || "이름 없음"}</p>
        <p><strong>연락처:</strong> {formatPhone(item.phone)}</p>
        <p><strong>날짜:</strong> {formatDate(item.date_found)}</p>

        {item.photo && (
          <img
            src={`/uploads/${item.photo}`}
            alt={item.title}
            className="found-detail-image"
          />
        )}

        {NEXT_STATUS[item.status] && (
          <button
            className="status-btn"
            onClick={handleStatusChange}
            disabled={updating}
          >
            {updating ? "변경 중..." : NEXT_BUTTON_TEXT[item.status]}
          </button>
        )}

        <button className="claim-btn" onClick={handleHide} disabled={hiding}>
          {hiding ? "처리 중..." : "글 내리기"}
        </button>

        <Link to="/found-items" className="back-btn">
          ← 목록으로
        </Link>
      </div>
    </div>
  );
}
