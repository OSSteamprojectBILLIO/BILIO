import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./FoundItems.css";
import ItemCard from "../components/ItemCard";
import Mascot from "../components/Mascot";
import { TYPE_LABEL, CATEGORY_LABEL, CATEGORY_ICON } from "../constants/item";

// F3-2 필터: 주소(?type=borrow&urgent=true)에 조건을 저장해서
// 새로고침하거나 뒤로 가기를 해도 고른 조건이 그대로 남음
const FILTER_KEYS = ["type", "category", "urgent", "status"];

export default function FoundItems() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true); // 처음 불러올 때
  const [updating, setUpdating] = useState(false); // 필터를 바꿔서 다시 불러올 때
  const [error, setError] = useState("");

  const type = searchParams.get("type") || "";
  const category = searchParams.get("category") || "";
  const urgentOnly = searchParams.get("urgent") === "true";
  const availableOnly = searchParams.get("status") === "available";
  const hasFilter = FILTER_KEYS.some((key) => searchParams.get(key));

  // 조건이 바뀔 때마다 서버에 다시 요청 (서버가 조건에 맞는 글만 돌려줌)
  const query = searchParams.toString();
  useEffect(() => {
    let ignore = false; // 빨리 여러 번 누르면 늦게 온 예전 응답은 버림

    async function fetchItems() {
      setUpdating(true);
      try {
        const response = await fetch(`/api/found-items${query ? `?${query}` : ""}`);

        if (response.ok === false) {
          throw new Error("Failed to fetch items.");
        }

        const data = await response.json();
        if (ignore === false) {
          setItems(data);
          setError("");
        }
      } catch (err) {
        if (ignore === false) {
          setError("목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.");
        }
      } finally {
        if (ignore === false) {
          setLoading(false);
          setUpdating(false);
        }
      }
    }

    fetchItems();
    return () => {
      ignore = true;
    };
  }, [query]);

  // 필터 하나 바꾸기 (값이 비면 주소에서 뺌)
  function changeFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  function resetFilter() {
    setSearchParams({}, { replace: true });
  }

  return (
    <main className="page">
      <div className="container">
        <div className="list-head">
          <div>
            <h1 className="page-title">물건 목록</h1>
            <p className="page-desc">
              {loading
                ? "글을 불러오는 중이에요"
                : hasFilter
                ? `조건에 맞는 글 ${items.length}개`
                : `지금 올라온 글 ${items.length}개`}
              {hasFilter && (
                <button type="button" className="filter-reset" onClick={resetFilter}>
                  필터 초기화
                </button>
              )}
            </p>
          </div>

          {/* PC에서는 위쪽 메뉴에 글쓰기 버튼이 있어서 휴대폰에서만 보여줌 */}
          <Link className="btn btn-primary d-md-none" to="/report-found">
            글쓰기
          </Link>
        </div>

        {/* F3-2 필터 */}
        <div className="filter-bar">
          <div className="filter-types" role="group" aria-label="글 유형">
            <button
              type="button"
              className={`filter-chip ${type === "" ? "selected" : ""}`}
              aria-pressed={type === ""}
              onClick={() => changeFilter("type", "")}
            >
              전체
            </button>
            {Object.entries(TYPE_LABEL).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`filter-chip filter-chip-${value} ${type === value ? "selected" : ""}`}
                aria-pressed={type === value}
                onClick={() => changeFilter("type", value)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="filter-options">
            <select
              className="form-select filter-select"
              value={category}
              onChange={(e) => changeFilter("category", e.target.value)}
              aria-label="종류"
            >
              <option value="">종류 전체</option>
              {Object.entries(CATEGORY_LABEL).map(([value, label]) => (
                <option key={value} value={value}>
                  {CATEGORY_ICON[value]} {label}
                </option>
              ))}
            </select>

            <label className="filter-check">
              <input
                type="checkbox"
                className="form-check-input"
                checked={urgentOnly}
                onChange={(e) => changeFilter("urgent", e.target.checked ? "true" : "")}
              />
              급해요만
            </label>

            <label className="filter-check">
              <input
                type="checkbox"
                className="form-check-input"
                checked={availableOnly}
                onChange={(e) => changeFilter("status", e.target.checked ? "available" : "")}
              />
              모집 중만
            </label>
          </div>
        </div>

        {loading && (
          <div className="notice">
            <div className="spinner-border spinner-border-sm text-primary me-2" role="status" />
            불러오는 중...
          </div>
        )}

        {loading === false && error && (
          <div className="notice notice-error">
            <Mascot size={72} mood="oops" />
            <p className="mb-0">{error}</p>
          </div>
        )}

        {loading === false && error === "" && items.length === 0 && (
          <div className="notice">
            <Mascot size={72} mood="oops" />
            {hasFilter ? (
              <>
                <p className="mb-3">조건에 맞는 글이 없어요.</p>
                <button type="button" className="btn btn-outline-primary" onClick={resetFilter}>
                  필터 초기화
                </button>
              </>
            ) : (
              <>
                <p className="mb-3">아직 올라온 글이 없어요.</p>
                <Link className="btn btn-outline-primary" to="/report-found">
                  첫 글 올리기
                </Link>
              </>
            )}
          </div>
        )}

        {loading === false && error === "" && items.length > 0 && (
          <div className={`row g-3 ${updating ? "is-updating" : ""}`} aria-busy={updating}>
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
