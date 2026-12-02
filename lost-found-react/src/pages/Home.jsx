
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <main className="home-container">
      <section className="hero container">
        <div className="card home-card shadow-sm border-0">
          <div className="card-body p-4 p-md-5">
            <h1 className="home-title fw-bold">
              Welcome to BILIO
            </h1>

            <p className="home-description">
              Find lost items and share what you no longer need.
              <br />
              Connect, share, and help each other on campus!
            </p>

            <div className="row g-3 justify-content-center mt-4">
              <div className="col-12 col-sm-6 col-md-5">
                <Link
                  className="btn home-btn w-100"
                  to="/report-lost"
                >
                  Report Lost
                </Link>
              </div>

              <div className="col-12 col-sm-6 col-md-5">
                <Link
                  className="btn home-btn w-100"
                  to="/report-found"
                >
                  Report Found
                </Link>
              </div>
            </div>

            {/* Browse Items 버튼 중앙 정렬 */}
            <div className="mt-4 text-center">
              <Link
                className="btn home-btn-secondary"
                to="/search"
              >
                Browse Items
              </Link>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
