import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./FoundItems.css";
import ItemCard from "../components/ItemCard";

export default function FoundItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 서버에서 글 목록 가져오기
  useEffect(() => {
    async function fetchItems() {
      try {
        const response = await fetch("/api/found-items");

        if (response.ok === false) {
          throw new Error("Failed to fetch items.");
        }

        const data = await response.json();
        setItems(data);
      } catch (err) {
        setError("목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.");
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, []);

  return (
    <main className="found-page container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h2 className="found-title fw-bold mb-0">물건 목록</h2>

        <Link className="btn found-write-btn" to="/report-found">
          글쓰기
        </Link>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">불러오는 중...</span>
          </div>
          <p className="text-muted mt-3">목록을 불러오는 중...</p>
        </div>
      )}

      {loading === false && error && (
        <div className="alert alert-danger text-center">{error}</div>
      )}

      {loading === false && error === "" && items.length === 0 && (
        <div className="alert alert-light text-center py-5">
          아직 등록된 글이 없어요. 첫 글을 써 보세요.
        </div>
      )}

      {loading === false && error === "" && items.length > 0 && (
        <div className="row g-4">
          {items.map((item) => (
            <div className="col-12 col-md-6 col-lg-4" key={item.id}>
              <ItemCard item={item} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
