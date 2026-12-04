import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© 2026 BILIO · 팀 빵빵이들</p>
        {/* 원본 오픈소스 출처 표기 (MIT License) */}
        <p className="footer-credit">
          원본 오픈소스: Lost &amp; Found Portal (Shivani &amp; Vanshika, MIT License)
        </p>
      </div>
    </footer>
  );
}
