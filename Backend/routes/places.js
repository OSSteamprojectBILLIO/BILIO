const express = require("express");
const router = express.Router();

const { searchPlaces } = require("../controllers/placesController");

// F2: GET /api/places?query=학생회관
router.get("/", searchPlaces);

module.exports = router;
