import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { TYPE_LABEL, TYPE_DESC, TYPE_ICON, CATEGORY_LABEL, CATEGORY_ICON } from "../constants/item";
import "./ReportFound.css";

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

// 글 유형에 따라 바뀌는 안내 문구
const DATE_LABEL = {
  borrow: "필요한 날",
  lend: "빌려줄 수 있는 날",
  share: "나눔 날짜",
};

const DESC_PLACEHOLDER = {
  borrow: "언제까지, 어떤 물건이 필요한지 적어 주세요",
  lend: "물건 상태, 빌려줄 수 있는 기간 등을 적어 주세요",
  share: "물건 상태, 받아 가는 방법 등을 적어 주세요",
};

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
      setError("글을 올리지 못했어요. 잠시 후 다시 시도해 주세요.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page">
      <div className="container write">
        <h1 className="page-title">글쓰기</h1>
        <p className="page-desc mb-4">필요한 물건을 부탁하거나, 빌려줄 물건을 올려 주세요.</p>

        <form className="box" onSubmit={handleSubmit} noValidate>
          {/* 1. 글 유형: 카드처럼 생긴 라디오 버튼 */}
          <fieldset className="mb-4">
            <legend className="form-label">어떤 글인가요?</legend>
            <div className="type-options">
              {Object.entries(TYPE_LABEL).map(([value, label]) => (
                <label
                  key={value}
                  className={`type-option type-option-${value} ${
                    formData.type === value ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="type"
                    value={value}
                    checked={formData.type === value}
                    onChange={handleChange}
                  />
                  <span className="type-option-icon" aria-hidden="true">
                    {TYPE_ICON[value]}
                  </span>
                  <strong>{label}</strong>
                  <span>{TYPE_DESC[value]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* 2. 물건 정보 */}
          <div className="row g-3">
            <div className="col-md-7">
              <label htmlFor="item" className="form-label">
                물건 이름
              </label>
              <input
                id="item"
                type="text"
                name="item"
                className="form-control"
                value={formData.item}
                onChange={handleChange}
                placeholder="예: C타입 충전기"
              />
            </div>

            <div className="col-md-5">
              <label htmlFor="category" className="form-label">
                종류
              </label>
              <select
                id="category"
                name="category"
                className="form-select"
                value={formData.category}
                onChange={handleChange}
              >
                {Object.entries(CATEGORY_LABEL).map(([value, label]) => (
                  <option key={value} value={value}>
                    {CATEGORY_ICON[value]} {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label htmlFor="description" className="form-label">
                설명 <span className="optional">(선택)</span>
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                className="form-control"
                value={formData.description}
                onChange={handleChange}
                placeholder={DESC_PLACEHOLDER[formData.type]}
              ></textarea>
            </div>

            <div className="col-md-7">
              <label htmlFor="location" className="form-label">
                장소
              </label>
              <input
                id="location"
                type="text"
                name="location"
                className="form-control"
                value={formData.location}
                onChange={handleChange}
                placeholder="예: 한동대학교 학생회관"
              />
            </div>

            <div className="col-md-5">
              <label htmlFor="date" className="form-label">
                {DATE_LABEL[formData.type]}
              </label>
              <input
                id="date"
                type="date"
                name="date"
                className="form-control"
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-7">
              <label htmlFor="phone" className="form-label">
                연락처
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                className="form-control"
                value={formData.phone}
                onChange={handleChange}
                placeholder="010-1234-5678"
              />
            </div>
            <div className="col-md-5">
              <label htmlFor="name" className="form-label">
                이름
              </label>
              <input
                id="name"
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                placeholder="이름 또는 닉네임"
              />
            </div>

          </div>

          {/* 3. 급해요 */}
          <label className="urgent-row">
            <input
              type="checkbox"
              name="urgent"
              className="form-check-input"
              checked={formData.urgent}
              onChange={handleChange}
            />
            <span>
              <strong>급해요</strong>
              목록에서 빨간 표시로 눈에 띄게 보여요
            </span>
          </label>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="write-submit">
            <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
              {submitting ? "올리는 중..." : "글 올리기"}
            </button>
          </div>
        </form>
      </div>

      {success && (
        <div className="popup">
          <div className="popup-box">
            <p>글을 올렸어요</p>
            <button
              className="btn btn-primary w-100"
              onClick={() => {
                setSuccess(false);
                navigate("/found-items");
              }}
            >
              목록에서 보기
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
