const express = require("express");
const router = express.Router();
const showController = require("../controllers/showController");
const authMiddleware = require("../middlewares/authMiddleware");

// Admin: Add Show
router.post("/add", authMiddleware(true), showController.addShow);

// Public: Get Shows (filters: movie, theatre, date)
router.get("/", showController.getShows);

router.get("/by-movie/:movieId", showController.getTheatresByMovie);

router.get("/:id", showController.getShowById);

// Protected: Lock/Unlock Seats
router.post("/lock", authMiddleware(), showController.lockSeat);
router.post("/unlock", authMiddleware(), showController.unlockSeat);

module.exports = router;
