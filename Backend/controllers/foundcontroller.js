const pool = require("../db");

// GET all found items
exports.getFoundItems = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM found_items WHERE claimed = FALSE ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch found items" });
  }
};

// GET found item by ID
exports.getFoundItemById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM found_items WHERE id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch item" });
  }
};

// BILIO 글 유형·종류 (DB에는 영어 코드, 화면에는 한국어로 표시)
const ALLOWED_TYPES = ["borrow", "lend", "share"]; // 빌려주세요 / 빌려줄게요 / 나눔
const ALLOWED_CATEGORIES = ["charger", "medicine", "sports", "study", "etc"]; // 충전기·전자기기 / 상비약 / 체육용품 / 문구·학습 / 기타

// ADD found item (BILIO: 이름 저장 + 글 유형·종류·급해요 + 입력 검사)
exports.addFoundItem = async (req, res) => {
  const {
    title,
    description,
    location,
    date_found,
    phone,
    name,
    type = "lend",
    category = "etc",
    urgent = false
  } = req.body || {};

  // 필수값 검사: 하나라도 비어 있으면 400
  const required = [title, location, date_found, phone, name];
  if (required.some((v) => v == null || String(v).trim() === "")) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // 전화번호: 하이픈을 빼고 0으로 시작하는 9~11자리 (휴대폰 11자리, 054 같은 지역번호 포함)
  const phoneDigits = String(phone).replace(/\D/g, "");
  if (/^0\d{8,10}$/.test(phoneDigits) === false) {
    return res.status(400).json({ error: "Invalid phone number" });
  }

  if (ALLOWED_TYPES.includes(type) === false) {
    return res.status(400).json({ error: "Invalid type" });
  }
  if (ALLOWED_CATEGORIES.includes(category) === false) {
    return res.status(400).json({ error: "Invalid category" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO found_items (title, description, location, date_found, phone, name, type, category, urgent) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [title, description, location, date_found, phoneDigits, name, type, category, Boolean(urgent)]
    );

    res.status(201).json({ message: "Found item added successfully", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: "Failed to add found item" });
  }
};

// ✔ NEW: MARK FOUND ITEM AS CLAIMED
exports.markFoundItemClaimed = async (req, res) => {
  try {
    await pool.query(
      "UPDATE found_items SET claimed = 1 WHERE id = ?",
      [req.params.id]
    );

    res.json({ message: "Item marked as claimed" });
  } catch (err) {
    res.status(500).json({ error: "Failed to update item" });
  }
};

// F3: 대여 상태 변경 (available → renting → returned 순서만 허용)
const ALLOWED_STATUS = ["available", "renting", "returned"];
const NEXT_STATUS = { available: "renting", renting: "returned" };

exports.updateFoundItemStatus = async (req, res) => {
  const { status } = req.body || {}; // 본문이 없어도 500이 아니라 400이 나오도록

  // 정해진 세 가지 값이 아니면 400
  if (ALLOWED_STATUS.includes(status) === false) {
    return res.status(400).json({ error: "Invalid status" });
  }

  try {
    const [rows] = await pool.query(
      "SELECT status FROM found_items WHERE id = ?",
      [req.params.id]
    );

    // 해당 id의 글이 없으면 404
    if (rows.length === 0) {
      return res.status(404).json({ error: "Item not found" });
    }

    // 순서가 맞지 않으면 400 (예: 반납 완료 → 대여 중)
    const current = rows[0].status;
    if (NEXT_STATUS[current] !== status) {
      return res.status(400).json({ error: "Invalid status change", current });
    }

    await pool.query(
      "UPDATE found_items SET status = ? WHERE id = ? AND status = ?",
      [status, req.params.id, current]
    );

    res.json({ message: "Status updated", status });
  } catch (err) {
    res.status(500).json({ error: "Failed to update status" });
  }
};
