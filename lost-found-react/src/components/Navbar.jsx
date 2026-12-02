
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

  const isActive = (path) =>
    location.pathname === path ? "active" : "";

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
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/search"
                  className={`nav-link ${isActive("/search")}`}
                  onClick={closeMenu}
                >
                  Search
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/lost-items"
                  className={`nav-link ${isActive("/lost-items")}`}
                  onClick={closeMenu}
                >
                  Lost Item
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/found-items"
                  className={`nav-link ${isActive("/found-items")}`}
                  onClick={closeMenu}
                >
                  Found Item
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
                      Logout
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
                    Login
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
