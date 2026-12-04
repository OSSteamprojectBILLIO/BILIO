import "./Footer.css";

export default function Footer() {
  return (
    <footer className="bilio-footer">
      <div className="container">
        <p>
          <strong>BILIO</strong> 한동대 학생끼리 물건을 빌리고 나누는 곳
        </p>
        <p>2026 오픈소스 스튜디오 팀 빵빵이들 (방서희, 방하영)</p>
        {/* 원본 오픈소스 출처 표기 (MIT License) */}
        <p>원본 오픈소스: Lost &amp; Found Portal (Shivani &amp; Vanshika, MIT License)</p>
      </div>
    </footer>
  );
}
