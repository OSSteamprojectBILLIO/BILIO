
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const username = localStorage.getItem("username");
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    localStorage.removeItem("userId");

    setIsOpen(false);
    navigate("/login");
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // 지금 보고 있는 메뉴 표시 (글 상세 /found/3 에서는 "물건 목록"이 표시됨)
  const isActive = (path, prefix) =>
    location.pathname === path || (prefix && location.pathname.startsWith(prefix))
      ? "active"
      : "";

  return (
    <header className="bilio-navbar-wrapper">
      <nav className="navbar navbar-expand-md bilio-navbar">
        <div className="container">
          <Link className="navbar-brand bilio-logo" to="/" onClick={closeMenu}>
            BILIO
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-controls="bilioNavbar"
            aria-expanded={isOpen}
            aria-label="메뉴 열기"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse ${
              isOpen ? "show" : ""
            }`}
            id="bilioNavbar"
          >
            <ul className="navbar-nav ms-auto align-items-md-center">
              <li className="nav-item">
                <Link
                  to="/"
                  className={`nav-link ${isActive("/")}`}
                  onClick={closeMenu}
                >
                  홈
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/found-items"
                  className={`nav-link ${isActive("/found-items", "/found/")}`}
                  onClick={closeMenu}
                >
                  물건 목록
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/search"
                  className={`nav-link ${isActive("/search")}`}
                  onClick={closeMenu}
                >
                  검색
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/report-found"
                  className={`nav-link ${isActive("/report-found")}`}
                  onClick={closeMenu}
                >
                  글쓰기
                </Link>
              </li>

              {token ? (
                <>
                  <li className="nav-item">
                    <span className="nav-link bilio-username">
                      👤 {username}
                    </span>
                  </li>

                  <li className="nav-item">
                    <button
                      className="btn bilio-logout-btn"
                      onClick={handleLogout}
                    >
                      로그아웃
                    </button>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <Link
                    to="/login"
                    className={`nav-link ${isActive("/login")}`}
                    onClick={closeMenu}
                  >
                    로그인
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
