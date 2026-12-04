// F2: 카카오 로컬 "키워드로 장소 검색"을 서버가 대신 호출
// REST API 키를 화면(브라우저) 코드에 넣지 않으려고 서버를 거친다 (키는 Railway 변수 KAKAO_REST_KEY)
// 카카오 이용 조건: 검색 결과는 DB에 저장하지 않고 요청할 때마다 그대로 전달만 한다
const KAKAO_URL = "https://dapi.kakao.com/v2/local/search/keyword.json";

// 한동대학교 좌표 (카카오 검색 결과 기준) - 학교 근처(반경 20km) 결과만 받는다
const HANDONG = { x: "129.3888679", y: "36.1035947" };

// 카카오가 5초 안에 답하지 않으면 기다리지 않고 실패로 처리
const TIMEOUT_MS = 5000;

// 예외 상황 정리 (화면에서는 결과가 0개이거나 오류면 "위치를 찾지 못했어요"를 띄움)
// - 검색어 없음 / 너무 김     → 400
// - 서버에 키가 없음          → 500
// - 카카오 오류 (키 틀림 401 등) → 502
// - 카카오 응답이 5초 넘게 없음  → 504
// - 인터넷 연결 실패          → 502
// - 검색 결과 0개             → 200 + 빈 목록 []

exports.searchPlaces = async (req, res) => {
  const query = String(req.query.query || "").trim();

  // 검색어가 없으면 카카오도 400을 주므로 미리 막는다
  if (query === "") {
    return res.status(400).json({ error: "query is required" });
  }

  if (query.length > 100) {
    return res.status(400).json({ error: "query is too long" });
  }

  const key = process.env.KAKAO_REST_KEY;
  if (key === undefined || key === "") {
    return res.status(500).json({ error: "Kakao key is not set" });
  }

  const params = new URLSearchParams({
    query,
    x: HANDONG.x,
    y: HANDONG.y,
    radius: "20000",
    size: "5"
  });

  try {
    const response = await fetch(`${KAKAO_URL}?${params}`, {
      headers: { Authorization: `KakaoAK ${key}` },
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });

    // 키가 틀렸거나(401) 카카오 쪽 문제면 502로 알려준다
    if (response.ok === false) {
      console.error("Kakao API error:", response.status); // 키 값은 로그에 남기지 않음
      return res.status(502).json({ error: "Kakao API error", status: response.status });
    }

    const data = await response.json();

    // 화면에 필요한 값만 골라서 보낸다 (x: 경도, y: 위도 → 숫자로 변환)
    const places = (data.documents || []).map((d) => ({
      name: d.place_name,
      address: d.road_address_name || d.address_name,
      x: Number(d.x),
      y: Number(d.y),
      url: d.place_url
    }));

    res.json(places);
  } catch (err) {
    if (err.name === "TimeoutError") {
      return res.status(504).json({ error: "Kakao API timeout" });
    }
    console.error("Failed to reach Kakao API:", err.message);
    res.status(502).json({ error: "Failed to reach Kakao API" });
  }
};
