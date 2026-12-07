import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import ItemBadges from "../components/ItemBadges";
import Mascot from "../components/Mascot";
import MascotBubble from "../components/MascotBubble";
import { CATEGORY_LABEL, CATEGORY_ICON } from "../constants/item";
import { formatDate } from "../utils/format";
import { getHomeMascot } from "../utils/mascot";

export default function Home() {
  const [recent, setRecent] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [urgentCount, setUrgentCount] = useState(0); // 아직 해결 안 된 급한 부탁 개수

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

  // 빵빵이 말풍선용: 급해요 + 모집 중인 글 개수 (목록 필터 API 그대로 사용)
  useEffect(() => {
    async function loadUrgent() {
      try {
        const res = await fetch("/api/found-items?urgent=true&status=available");
        if (res.ok === false) return; // 실패하면 기본 인사말 그대로
        const data = await res.json();
        setUrgentCount(Array.isArray(data) ? data.length : 0);
      } catch (err) {
        setUrgentCount(0);
      }
    }
    loadUrgent();
  }, []);

  const mascot = getHomeMascot(urgentCount);

  return (
    <main className="page home">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <section className="col-lg-7">
            {/* 빵빵이: 급한 부탁이 있으면 걱정하는 얼굴로 개수를 알려주고, 누르면 그 글만 모아 봄 */}
            <div className="home-hello">
              <MascotBubble
                mood={mascot.mood}
                message={mascot.message}
                to={urgentCount > 0 ? "/found-items?urgent=true&status=available" : undefined}
                size={84}
              />
            </div>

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

            {/* 종류별로 바로 보기 (물건 목록의 종류 필터로 이동) */}
            <div className="home-categories">
              <p>종류별로 둘러보기</p>
              <div className="home-category-list">
                {Object.entries(CATEGORY_LABEL).map(([value, label]) => (
                  <Link key={value} to={`/found-items?category=${value}`} className="home-category">
                    <span aria-hidden="true">{CATEGORY_ICON[value]}</span>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="col-lg-5">
            <div className="recent-box">
              <div className="recent-head">
                <h2>방금 올라온 글</h2>
                <Link to="/found-items">전체 보기</Link>
              </div>

              {loaded && recent.length === 0 && (
                <div className="recent-empty">
                  <Mascot size={64} mood="oops" />
                  <p>아직 올라온 글이 없어요. 첫 글을 올려 보세요.</p>
                </div>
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
