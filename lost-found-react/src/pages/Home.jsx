import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <main className="home-container">
      <section className="hero container">
        <div className="card home-card shadow-sm border-0">
          <div className="card-body p-4 p-md-5">
            <h1 className="home-title fw-bold">필요할 땐, BILIO</h1>

            <p className="home-description">
              충전기, 상비약, 체육용품처럼 잠깐 필요한 물건을
              <br />
              한동대 친구들과 빌리고, 빌려주고, 나눠요.
            </p>

            <div className="row g-3 justify-content-center mt-4">
              <div className="col-12 col-sm-6 col-md-5">
                <Link className="btn home-btn w-100" to="/report-found?type=borrow">
                  빌려주세요
                </Link>
              </div>

              <div className="col-12 col-sm-6 col-md-5">
                <Link className="btn home-btn w-100" to="/report-found?type=lend">
                  빌려줄게요 · 나눔
                </Link>
              </div>
            </div>

            {/* 물건 둘러보기 버튼 중앙 정렬 */}
            <div className="mt-4 text-center">
              <Link className="btn home-btn-secondary" to="/found-items">
                물건 둘러보기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
