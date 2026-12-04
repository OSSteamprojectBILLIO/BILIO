import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Search.css";
import ItemCard from "../components/ItemCard";

export default function Search() {
  const [searchText, setSearchText] = useState("");
  const [items, setItems] = useState([]); // 검색 결과
  const [recent, setRecent] = useState([]); // 최근 올라온 글
  const [loading, setLoading] = useState(false);

  // 처음 들어오면 최근 글 불러오기
  useEffect(() => {
    async function loadRecent() {
      try {
        const res = await fetch("/api/search/recent");
        const data = await res.json();
        setRecent(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load recent items");
      }
    }
    loadRecent();
  }, []);

  // 입력할 때마다 검색 (한글·특수문자도 주소에 안전하게 넣음)
  const handleSearch = async (text) => {
    setSearchText(text);

    if (text.trim() === "") {
      setItems([]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(text.trim())}`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Search failed");
    }
    setLoading(false);
  };

  const list = searchText === "" ? recent : items;

  return (
    <main className="search-page container py-5">
      <h2 className="search-title">검색</h2>

      <input
        type="text"
        className="search-bar"
        placeholder="물건 이름, 설명, 장소로 검색해 보세요"
        value={searchText}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <h3 className="recent-title">
        {searchText === "" ? "최근 올라온 글" : `'${searchText}' 검색 결과`}
      </h3>

      {loading && <p className="text-center text-muted">검색 중...</p>}

      {loading === false && searchText !== "" && items.length === 0 && (
        <p className="text-center text-muted">검색 결과가 없어요.</p>
      )}

      <div className="row g-4">
        {list.map((item) => (
          <div className="col-12 col-md-6 col-lg-4" key={item.id}>
            <ItemCard item={item} />
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <Link className="btn search-write-btn" to="/report-found">
          찾는 물건이 없나요? 글쓰기
        </Link>
      </div>
    </main>
  );
}
