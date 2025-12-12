const express = require("express");
const router = express.Router();
const screenController = require("../controllers/screenController");
const authMiddleware = require("../middlewares/authMiddleware");

// Admin only: Add screen
router.post("/add", authMiddleware(true), screenController.addScreen);

// Public: Get screens for a theatre
router.get("/:theatreId", screenController.getScreens);

module.exports = router;
