const express = require("express");
const router = express.Router();

const {
  addMovie,
  getMovies,
  importMovie,
  getMoviesPaginated,
  getMovieById,
  getLimitedMovies
} = require("../controllers/movieController");

const authMiddleware = require("../middlewares/authMiddleware");

router.get("/paginated", getMoviesPaginated);
router.get("/limited", getLimitedMovies);
router.get("/", getMovies);


router.get("/:id", getMovieById);

// Admin routes
router.post("/add", authMiddleware(true), addMovie);
router.post("/import", authMiddleware(true), importMovie);

module.exports = router;
