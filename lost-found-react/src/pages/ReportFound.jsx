import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { TYPE_LABEL, CATEGORY_LABEL } from "../constants/item";
import "./ReportFound.css";
import "./BilioForm.css"; // BILIO 글쓰기 폼 추가 스타일

// 처음 폼 값 (등록 후에도 이 값으로 비움)
const EMPTY_FORM = {
  type: "lend",
  item: "",
  category: "etc",
  description: "",
  location: "",
  urgent: false,
  phone: "",
  name: "",
  date: "",
};

// 전화번호: 하이픈을 빼고 0으로 시작하는 9~11자리 (서버와 같은 규칙)
const PHONE_RULE = /^0\d{8,10}$/;

export default function ReportFound() {
  const navigate = useNavigate();

  // 주소에 ?type=borrow 처럼 글 유형이 있으면 그 유형을 미리 선택 (홈의 [빌려주세요] 버튼)
  const [searchParams] = useSearchParams();
  const typeFromUrl = searchParams.get("type");
  const startType = Object.keys(TYPE_LABEL).includes(typeFromUrl) ? typeFromUrl : "lend";

  // 로그인한 사람 이름은 미리 채워 둠 (바꿔서 써도 됨)
  const [formData, setFormData] = useState({
    ...EMPTY_FORM,
    type: startType,
    name: localStorage.getItem("username") || "",
  });
  const [error, setError] = useState(""); // 화면에 보여줄 오류 문구
  const [submitting, setSubmitting] = useState(false); // 등록 중에는 버튼을 막음
  const [success, setSuccess] = useState(false);

  // 로그인하지 않았으면 로그인 페이지로 이동 (원본 동작 유지)
  useEffect(() => {
    if (localStorage.getItem("token") === null) {
      navigate("/login");
    }
  }, [navigate]);

  // 메뉴의 [글쓰기]와 홈의 [빌려주세요]처럼 주소만 바뀌어도 선택이 따라가도록
  useEffect(() => {
    setFormData((prev) => ({ ...prev, type: startType }));
  }, [startType]);

  // 체크박스는 checked, 나머지는 value를 저장
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // 필수값 검사
    const required = [formData.item, formData.location, formData.phone, formData.name, formData.date];
    if (required.some((v) => v.trim() === "")) {
      setError("물건 이름, 장소, 연락처, 이름, 날짜는 꼭 입력해 주세요.");
      return;
    }

    // 전화번호 검사
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (PHONE_RULE.test(phoneDigits) === false) {
      setError("연락처를 다시 확인해 주세요. (예: 010-1234-5678)");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/found-items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify({
          title: formData.item,
          description: formData.description,
          location: formData.location,
          phone: phoneDigits,
          name: formData.name,
          date_found: formData.date,
          type: formData.type,
          category: formData.category,
          urgent: formData.urgent,
        }),
      });

      if (response.ok === false) {
        throw new Error("Failed to submit");
      }

      // 성공 팝업 → 폼 비우기 → 1.5초 뒤 목록으로
      setSuccess(true);
      setFormData(EMPTY_FORM);
      setTimeout(() => {
        setSuccess(false);
        navigate("/found-items");
      }, 1500);
    } catch (err) {
      setError("등록하지 못했어요. 잠시 후 다시 시도해 주세요.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="found-form-page">
      <h2 className="form-title">BILIO 글쓰기</h2>

      <form className="found-form" onSubmit={handleSubmit} noValidate>
        <label>글 유형</label>
        <div className="type-group">
          {Object.entries(TYPE_LABEL).map(([value, label]) => (
            <label
              key={value}
              className={formData.type === value ? "type-option selected" : "type-option"}
            >
              <input
                type="radio"
                name="type"
                value={value}
                checked={formData.type === value}
                onChange={handleChange}
              />
              {label}
            </label>
          ))}
        </div>

        <label htmlFor="item">물건 이름</label>
        <input
          id="item"
          type="text"
          name="item"
          value={formData.item}
          onChange={handleChange}
          placeholder="예: C타입 충전기"
        />

        <label htmlFor="category">종류</label>
        <select
          id="category"
          name="category"
          className="form-select"
          value={formData.category}
          onChange={handleChange}
        >
          {Object.entries(CATEGORY_LABEL).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <label htmlFor="description">설명</label>
        <textarea
          id="description"
          name="description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
          placeholder="물건 상태, 빌려줄 수 있는 기간 등을 적어 주세요"
        ></textarea>

        <label htmlFor="location">장소</label>
        <input
          id="location"
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="예: 한동대학교 학생회관"
        />

        <label className="check-row">
          <input
            type="checkbox"
            name="urgent"
            checked={formData.urgent}
            onChange={handleChange}
          />
          급해요 (목록에서 눈에 띄게 표시돼요)
        </label>

        <label htmlFor="phone">연락처</label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="010-1234-5678"
        />

        <label htmlFor="name">이름</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="이름 또는 닉네임"
        />

        <label htmlFor="date">날짜</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn submit-btn" disabled={submitting}>
          {submitting ? "등록 중..." : "등록하기"}
        </button>
      </form>

      {success && (
        <div className="popup">
          <div className="popup-box">
            <p>글이 등록됐어요 ✔</p>
            <button
              className="close-btn"
              onClick={() => {
                setSuccess(false);
                navigate("/found-items");
              }}
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
