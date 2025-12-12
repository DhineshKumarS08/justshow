// backend/routes/theatreRoutes.js
const express = require("express");
const router = express.Router();

const {
  addTheatre,
  addMovieToTheatre,
  addShowtimes,
  getTheatresByMovie,
  getAllTheatres
} = require("../controllers/theatreController");

const authMiddleware = require("../middlewares/authMiddleware");

// PUBLIC: list all theatres
router.get("/", getAllTheatres);

// PUBLIC: get theatres showing a movie
router.get("/movie/:movieId", getTheatresByMovie);

// ADMIN: create theatre
router.post("/add", authMiddleware(true), addTheatre);

// ADMIN: add a movie to a theatre
router.post("/add-movie", authMiddleware(true), addMovieToTheatre);

// ADMIN: add showtimes to an existing movie entry in a theatre
router.post("/add-showtimes", authMiddleware(true), addShowtimes);

module.exports = router;
