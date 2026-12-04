
import { useEffect, useRef, useState } from "react";
import "./KakaoMap.css";

let kakaoSdkPromise;

function loadKakaoMap() {
  if (window.kakao?.maps) {
    return Promise.resolve(window.kakao);
  }

  if (kakaoSdkPromise) {
    return kakaoSdkPromise;
  }

  const appKey = import.meta.env.VITE_KAKAO_JS_KEY;

  if (!appKey) {
    return Promise.reject(new Error("카카오 JavaScript 키가 설정되지 않았어요."));
  }

  kakaoSdkPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = "kakao-map-sdk";
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${appKey}&autoload=false`;

    script.onload = () => {
      window.kakao.maps.load(() => resolve(window.kakao));
    };

    script.onerror = () => {
      kakaoSdkPromise = null;
      reject(new Error("카카오 지도 SDK를 불러오지 못했어요."));
    };

    document.head.appendChild(script);
  });

  return kakaoSdkPromise;
}

export default function KakaoMap({ location }) {
  const mapRef = useRef(null);
  const [places, setPlaces] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function searchPlaces() {
      if (!location?.trim()) {
        setPlaces([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/places?query=${encodeURIComponent(location)}`
        );

        if (!response.ok) {
          throw new Error("장소 검색에 실패했어요.");
        }

        const data = await response.json();

        if (!cancelled) {
          setPlaces(data.slice(0, 1));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    searchPlaces();

    return () => {
      cancelled = true;
    };
  }, [location]);

  useEffect(() => {
    let cancelled = false;

    async function displayMap() {
      if (places.length === 0 || !mapRef.current) return;

      try {
        const kakao = await loadKakaoMap();

        if (cancelled || !mapRef.current) return;

        const firstPlace = places[0];

        const map = new kakao.maps.Map(mapRef.current, {
          center: new kakao.maps.LatLng(firstPlace.y, firstPlace.x),
          level: 4,
        });

        places.forEach((place) => {
          const position = new kakao.maps.LatLng(place.y, place.x);

          const marker = new kakao.maps.Marker({
            map,
            position,
            title: place.name,
          });

          const infoContent = document.createElement("div");
          infoContent.style.padding = "8px";
          infoContent.style.fontSize = "13px";
          infoContent.textContent = place.name;

          const infoWindow = new kakao.maps.InfoWindow({
            content: infoContent,
          });

          kakao.maps.event.addListener(marker, "click", () => {
            infoWindow.open(map, marker);
          });
        });
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      }
    }

    displayMap();

    return () => {
      cancelled = true;
    };
  }, [places]);

  if (loading) {
    return <p className="kakao-map-message">장소를 검색하고 있어요...</p>;
  }

  if (error) {
    return <p className="kakao-map-message kakao-map-error">{error}</p>;
  }

  if (places.length === 0) {
    return <p className="kakao-map-message">위치를 찾지 못했어요.</p>;
  }

  return (
    <section className="kakao-map-section">
      <h2>장소 위치</h2>
      <div ref={mapRef} className="kakao-map-container" />
      <ul className="kakao-map-place-list">
        {places.map((place, index) => (
          <li key={`${place.name}-${index}`}>
            <strong>{place.name}</strong>
            <span>{place.address}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
