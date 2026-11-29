const express = require("express");
const router = express.Router();

const {
  getFoundItems,
  addFoundItem,
  getFoundItemById,
  markFoundItemClaimed,
  updateFoundItemStatus
} = require("../controllers/foundcontroller");

// Routes
router.get("/", getFoundItems);
router.post("/", addFoundItem);
router.get("/:id", getFoundItemById);

// NEW: mark claimed
router.patch("/:id/claim", markFoundItemClaimed);

// F3: 대여 상태 변경
router.patch("/:id/status", updateFoundItemStatus);

module.exports = router;
