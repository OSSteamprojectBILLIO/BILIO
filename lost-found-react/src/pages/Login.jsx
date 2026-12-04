import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("이메일과 비밀번호를 모두 입력해 주세요.");
      return;
    }

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        // 400: 이메일·비밀번호가 틀림, 그 외: 서버 문제
        setError(
          response.status === 400
            ? "이메일 또는 비밀번호가 맞지 않아요."
            : "로그인하지 못했어요. 잠시 후 다시 시도해 주세요."
        );
        return;
      }

      // ⭐ Save token
      localStorage.setItem("token", data.token);

      // ⭐ Save full user data
      localStorage.setItem("user", JSON.stringify(data.user));

      // ⭐ Save USERNAME separately (for navbar)
      localStorage.setItem("username", data.user.name);

      // ⭐ Save User ID if needed later
      localStorage.setItem("userId", data.user.id);

      setSuccess(true);

    } catch (err) {
      setError("문제가 생겼어요. 잠시 후 다시 시도해 주세요.");
    }
  };

  const handlePopupClose = () => {
    setSuccess(false);
    navigate("/"); // redirect to homepage
  };

  return (
    <main className="page auth">
      <div className="auth-inner">
        <h1 className="page-title">로그인</h1>
        <p className="page-desc mb-4">글을 올리려면 로그인이 필요해요.</p>

        <form className="box" onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              이메일
            </label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="가입한 이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div>
            <label htmlFor="password" className="form-label">
              비밀번호
            </label>
            <div className="password-wrapper">
              <input
                id="password"
                type={showPass ? "text" : "password"}
                className="form-control"
                placeholder="비밀번호"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="toggle-pass"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "숨기기" : "보기"}
              </button>
            </div>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button className="btn btn-primary btn-lg w-100 mt-4" type="submit">
            로그인
          </button>
        </form>

        <p className="auth-switch">
          아직 계정이 없나요? <Link to="/signup">회원가입</Link>
        </p>
      </div>

      {success && (
        <div className="popup">
          <div className="popup-box">
            <p>로그인했어요</p>
            <button className="btn btn-primary w-100" onClick={handlePopupClose}>
              확인
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
