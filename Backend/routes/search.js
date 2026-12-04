const express = require("express");
const router = express.Router();
const pool = require("../db");

// BILIO 글(found_items)만 검색 / 최근 글 조회
// 목록 카드에 유형·종류·급해요·상태 배지를 똑같이 보여주기 위해 같은 칸을 돌려줌
// (원본 분실물 lost_items는 화면에서 쓰지 않아 검색에서 뺌)
const CARD_COLUMNS =
  "id, title, description, location, name, date_found, type, category, urgent, status";

// GET /api/search?q=충전기
router.get("/", async (req, res) => {
  const query = String(req.query.q || "").trim();

  if (query === "") {
    return res.json([]);
  }

  const keyword = `%${query}%`;

  try {
    const [rows] = await pool.query(
      `SELECT ${CARD_COLUMNS}
       FROM found_items
       WHERE claimed = FALSE
         AND (title LIKE ? OR description LIKE ? OR location LIKE ?)
       ORDER BY id DESC`,
      [keyword, keyword, keyword]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Search failed" });
  }
});

// GET /api/search/recent : 최근 올라온 글 6개
router.get("/recent", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT ${CARD_COLUMNS}
       FROM found_items
       WHERE claimed = FALSE
       ORDER BY id DESC
       LIMIT 6`
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch recent items" });
  }
});

module.exports = router;
