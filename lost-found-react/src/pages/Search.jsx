import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Search.css";
import ItemCard from "../components/ItemCard";
import Mascot from "../components/Mascot";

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
    <main className="page">
      <div className="container">
        <h1 className="page-title">검색</h1>
        <p className="page-desc mb-4">물건 이름, 설명, 장소로 찾을 수 있어요.</p>

        <div className="search-box">
          <input
            type="search"
            className="form-control"
            placeholder="예: 충전기, 우산, 학생회관"
            value={searchText}
            onChange={(e) => handleSearch(e.target.value)}
            aria-label="검색어"
          />
        </div>

        <h2 className="search-result-title">
          {searchText === "" ? "최근 올라온 글" : `'${searchText}' 검색 결과 ${items.length}개`}
        </h2>

        {loading && <p className="notice">찾는 중...</p>}

        {loading === false && searchText !== "" && items.length === 0 && (
          <div className="notice">
            <Mascot size={72} mood="oops" />
            <p className="mb-3">찾는 물건이 아직 없어요. 직접 부탁하는 글을 올려 보세요.</p>
            <Link className="btn btn-outline-primary" to="/report-found?type=borrow">
              빌려주세요 글쓰기
            </Link>
          </div>
        )}

        <div className="row g-3">
          {list.map((item) => (
            <div className="col-12 col-md-6 col-lg-4" key={item.id}>
              <ItemCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
