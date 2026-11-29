import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./FoundDetails.css";
import { STATUS_LABEL, NEXT_STATUS, NEXT_BUTTON_TEXT } from "../constants/status";

export default function FoundItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [claiming, setClaiming] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    async function fetchItem() {
      try {
        const response = await fetch(`/api/found-items/${id}`);
        if (!response.ok) throw new Error("Item not found");

        const data = await response.json();
        setItem(data);
      } catch (err) {
        setError("Failed to load item details.");
      } finally {
        setLoading(false);
      }
    }

    fetchItem();
  }, [id]);

  // ⭐ Claim the item
  async function handleClaim() {
    const confirmed = window.confirm("Mark this item as claimed?");
    if (!confirmed) return;

    setClaiming(true);

    try {
      const response = await fetch(`/api/found-items/${id}/claim`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" }
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to mark item as claimed.");
        setClaiming(false);
        return;
      }

      alert("Item marked as claimed ✔");
      navigate("/found-items");

    } catch (error) {
      alert("Something went wrong.");
    }
  }

  // F3: 대여 상태 변경 (모집 중 → 대여 중 → 반납 완료)
async function handleStatusChange() {
  const next = NEXT_STATUS[item.status];
  if (!next) return;

  setUpdating(true);
  try {
    const response = await fetch(`/api/found-items/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });

    if (!response.ok) throw new Error("Failed to update status");

    setItem({ ...item, status: next });
  } catch (err) {
    alert("상태를 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.");
  } finally {
    setUpdating(false);
  }
}

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="details-page">
      <div className="details-card">

        <h2>{item.title}</h2>

        <p className={`status-badge status-${item.status}`}>{STATUS_LABEL[item.status] || "모집 중"}</p>

        <p><strong>Description:</strong> {item.description}</p>
        <p><strong>Location:</strong> {item.location}</p>
        <p><strong>Finder Name:</strong> {item.name || "Not provided"}</p>
        <p><strong>Phone:</strong> {item.phone}</p>
        <p><strong>Date Found:</strong> {item.date_found}</p>

        {item.photo && (
          <img
            src={`/uploads/${item.photo}`}
            alt="Found item"
            className="details-image"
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
        
        <button 
          className="claim-btn"
          onClick={handleClaim}
          disabled={claiming}
        >
          {claiming ? "Processing..." : "Mark as Claimed"}
        </button>

        <Link to="/found-items" className="back-btn">
          ← Back to Found Items
        </Link>

      </div>
    </div>
  );
}
