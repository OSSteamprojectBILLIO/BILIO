import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import ItemBadges from "../components/ItemBadges";
import { formatDate } from "../utils/format";

export default function Home() {
  const [recent, setRecent] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // 홈 오른쪽에 보여줄 최근 글
  useEffect(() => {
    async function loadRecent() {
      try {
        const res = await fetch("/api/search/recent");
        const data = await res.json();
        setRecent(Array.isArray(data) ? data.slice(0, 4) : []);
      } catch (err) {
        setRecent([]);
      } finally {
        setLoaded(true);
      }
    }
    loadRecent();
  }, []);

  return (
    <main className="page home">
      <div className="container">
        <div className="row g-5 align-items-center">
          <section className="col-lg-6">
            <h1 className="home-title">필요할 땐, BILIO</h1>
            <p className="home-desc">
              충전기가 갑자기 꺼졌을 때, 시험 날 계산기를 두고 왔을 때.{" "}
              <br className="d-none d-md-inline" />
              한동대 친구들에게 잠깐 빌리고, 안 쓰는 물건은 나눠요.
            </p>

            <div className="home-actions">
              <Link className="btn btn-primary btn-lg" to="/report-found?type=borrow">
                빌려주세요 글쓰기
              </Link>
              <Link className="btn btn-outline-primary btn-lg" to="/report-found?type=lend">
                빌려줄게요·나눔 글쓰기
              </Link>
            </div>

            <p className="home-sub">
              먼저 둘러보고 싶다면 <Link to="/found-items">물건 목록</Link>에서 올라온 글을 볼 수 있어요.
            </p>
          </section>

          <section className="col-lg-6">
            <div className="recent-box">
              <div className="recent-head">
                <h2>방금 올라온 글</h2>
                <Link to="/found-items">전체 보기</Link>
              </div>

              {loaded && recent.length === 0 && (
                <p className="recent-empty">아직 올라온 글이 없어요. 첫 글을 올려 보세요.</p>
              )}

              <ul className="recent-list">
                {recent.map((item) => (
                  <li key={item.id}>
                    <Link to={`/found/${item.id}`} className="recent-item">
                      <ItemBadges item={item} showCategory={false} />
                      <strong>{item.title}</strong>
                      <span className="recent-meta">
                        {item.location}
                        <span className="recent-date">{formatDate(item.date_found, true)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
