const express = require("express");
const router = express.Router();
const showController = require("../controllers/showController");
const authMiddleware = require("../middlewares/authMiddleware");

// Admin: Add Show
router.post("/add", authMiddleware(true), showController.addShow);

// Public: Get Shows (filters: movie, theatre, date)
router.get("/", showController.getShows);

// Public: Get Theatres by Movie (for TheatreSelection page)
// Note: This matches /api/shows/theatres/movie/:movieId if mounted at /api/shows
// Or /api/theatres/movie/:movieId if mounted at /api/theatres? 
// Let's decide mounting in server.js.
// Since it returns theatres, maybe it belongs in theatreRoutes? 
// But logic is in showController. Let's put it here and mount appropriately.
router.get("/by-movie/:movieId", showController.getTheatresByMovie);

// Public: Get Single Show (with details for seating)
router.get("/:id", showController.getShowById);

// Protected: Lock/Unlock Seats
router.post("/lock", authMiddleware(), showController.lockSeat);
router.post("/unlock", authMiddleware(), showController.unlockSeat);

module.exports = router;
