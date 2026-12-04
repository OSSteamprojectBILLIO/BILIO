import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPass: ""
  });

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { name, email, password, confirmPass } = formData;

    // Basic validation
    if (!name || !email || !password || !confirmPass) {
      setError("모든 칸을 입력해 주세요.");
      return;
    }

    if (password.length < 6) {
      setError("비밀번호는 6자 이상이어야 해요.");
      return;
    }

    if (password !== confirmPass) {
      setError("비밀번호가 서로 달라요. 다시 확인해 주세요.");
      return;
    }

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        // 400: 이미 가입된 이메일, 그 외: 서버 문제
        setError(
          response.status === 400
            ? "이미 가입된 이메일이에요."
            : "회원가입하지 못했어요. 잠시 후 다시 시도해 주세요."
        );
        return;
      }

      // Show success popup
      setSuccess(true);

      // Clear fields
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPass: ""
      });

    } catch (err) {
      setError("문제가 생겼어요. 잠시 후 다시 시도해 주세요.");
    }
  };

  const handlePopupClose = () => {
    setSuccess(false);
    navigate("/login"); // redirect to login page after success
  };

  return (
    <main className="page auth">
      <div className="auth-inner">
        <h1 className="page-title">회원가입</h1>
        <p className="page-desc mb-4">이메일로 가입하고 바로 글을 올릴 수 있어요.</p>

        <form className="box" onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              이름
            </label>
            <input
              id="name"
              type="text"
              name="name"
              className="form-control"
              placeholder="이름 또는 닉네임"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              이메일
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className="form-control"
              placeholder="로그인할 때 쓸 이메일"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              비밀번호
            </label>
            <div className="password-wrapper">
              <input
                id="password"
                type={showPass ? "text" : "password"}
                name="password"
                className="form-control"
                placeholder="6자 이상"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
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

          <div>
            <label htmlFor="confirmPass" className="form-label">
              비밀번호 확인
            </label>
            <div className="password-wrapper">
              <input
                id="confirmPass"
                type={showConfirm ? "text" : "password"}
                name="confirmPass"
                className="form-control"
                placeholder="한 번 더 입력"
                value={formData.confirmPass}
                onChange={handleChange}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="toggle-pass"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? "숨기기" : "보기"}
              </button>
            </div>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-lg w-100 mt-4">
            가입하기
          </button>
        </form>

        <p className="auth-switch">
          이미 계정이 있나요? <Link to="/login">로그인</Link>
        </p>
      </div>

      {success && (
        <div className="popup">
          <div className="popup-box">
            <p>가입이 끝났어요</p>
            <button className="btn btn-primary w-100" onClick={handlePopupClose}>
              로그인하러 가기
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
