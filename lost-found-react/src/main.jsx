import React from "react";
import ReactDOM from "react-dom/client";
// CSS 순서: Bootstrap → 공통(index.css) → 각 화면 CSS(App 안에서 불러옴)
// App을 먼저 불러오면 Bootstrap이 화면 CSS를 덮어써서 로그인 버튼 색 등이 사라짐
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
