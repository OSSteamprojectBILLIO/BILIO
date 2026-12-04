import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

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
    <div className="login-page">

      <h2 className="login-title">로그인</h2>

      <form className="login-form" onSubmit={handleSubmit}>

        <label>이메일</label>
        <input
          type="email"
          placeholder="가입한 이메일을 입력하세요"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>비밀번호</label>
        <div className="password-wrapper">
          <input
            type={showPass ? "text" : "password"}
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className="toggle-pass"
            onClick={() => setShowPass(!showPass)}
            role="button"
            aria-label={showPass ? "비밀번호 숨기기" : "비밀번호 보기"}
          >
            {showPass ? "🙈" : "👁️"}
          </span>
        </div>

        {error && <p className="error-text">{error}</p>}

        <button className="btn login-btn" type="submit">
          로그인
        </button>

        <p className="switch-link">
          아직 계정이 없나요? <Link to="/signup">회원가입</Link>
        </p>
      </form>

      {success && (
        <div className="popup">
          <div className="popup-box">
            <p>로그인됐어요 ✔</p>
            <button className="close-btn" onClick={handlePopupClose}>
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
