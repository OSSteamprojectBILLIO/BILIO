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
    <main className="page">
      <div className="container">
        <div className="list-head">
          <div>
            <h1 className="page-title">물건 목록</h1>
            <p className="page-desc">
              {loading ? "글을 불러오는 중이에요" : `지금 올라온 글 ${items.length}개`}
            </p>
          </div>

          {/* PC에서는 위쪽 메뉴에 글쓰기 버튼이 있어서 휴대폰에서만 보여줌 */}
          <Link className="btn btn-primary d-md-none" to="/report-found">
            글쓰기
          </Link>
        </div>

        {loading && (
          <div className="notice">
            <div className="spinner-border spinner-border-sm text-primary me-2" role="status" />
            불러오는 중...
          </div>
        )}

        {loading === false && error && <p className="notice notice-error">{error}</p>}

        {loading === false && error === "" && items.length === 0 && (
          <div className="notice">
            <p className="mb-3">아직 올라온 글이 없어요.</p>
            <Link className="btn btn-outline-primary" to="/report-found">
              첫 글 올리기
            </Link>
          </div>
        )}

        {loading === false && error === "" && items.length > 0 && (
          <div className="row g-3">
            {items.map((item) => (
              <div className="col-12 col-md-6 col-lg-4" key={item.id}>
                <ItemCard item={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
