import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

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
    <div className="signup-page">

      <h2 className="signup-title">회원가입</h2>

      <form className="signup-form" onSubmit={handleSubmit}>
        
        <label>이름</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="이름을 입력하세요"
          onChange={handleChange}
        />

        <label>이메일</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          placeholder="로그인할 때 쓸 이메일"
          onChange={handleChange}
        />

        <label>비밀번호</label>
        <div className="password-wrapper">
          <input
            type={showPass ? "text" : "password"}
            name="password"
            value={formData.password}
            placeholder="6자 이상"
            onChange={handleChange}
          />
          <span className="toggle-pass" onClick={() => setShowPass(!showPass)}>
            {showPass ? "🙈" : "👁️"}
          </span>
        </div>

        <label>비밀번호 확인</label>
        <div className="password-wrapper">
          <input
            type={showConfirm ? "text" : "password"}
            name="confirmPass"
            value={formData.confirmPass}
            placeholder="한 번 더 입력"
            onChange={handleChange}
          />
          <span className="toggle-pass" onClick={() => setShowConfirm(!showConfirm)}>
            {showConfirm ? "🙈" : "👁️"}
          </span>
        </div>

        {/* Error message */}
        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="btn signup-btn">가입하기</button>

        <p className="switch-link">
          이미 계정이 있나요? <Link to="/login">로그인</Link>
        </p>
      </form>

      {/* Success Popup */}
      {success && (
        <div className="popup">
          <div className="popup-box">
            <p>회원가입이 완료됐어요 ✔</p>
            <button className="close-btn" onClick={handlePopupClose}>
              확인
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
