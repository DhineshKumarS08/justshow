const Movie = require("../models/Movie");
const axios = require("axios");

// ==========================================================
// 1. GET LIMITED MOVIES → HOME PAGE (8 movies only)
// ==========================================================
exports.getLimitedMovies = async (req, res) => {
  try {
    const movies = await Movie.find()
      .sort({ createdAt: -1 })
      .limit(8);

    res.json(movies);
  } catch (err) {
    console.error("Limited Movies Error:", err);
    res.status(500).json({ message: "Failed to fetch limited movies" });
  }
};

// ==========================================================
// 2. GET PAGINATED MOVIES → /movies page
// ==========================================================
exports.getMoviesPaginated = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;
    page = Number(page);
    limit = Number(limit);

    const skip = (page - 1) * limit;

    const movies = await Movie.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalMovies = await Movie.countDocuments();

    res.json({
      movies,
      totalMovies,
      totalPages: Math.ceil(totalMovies / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error("Pagination Error:", err);
    res.status(500).json({ message: "Failed to fetch paginated movies" });
  }
};

// ==========================================================
// 3. GET ALL MOVIES (UNLIMITED) — not used by frontend but okay
// ==========================================================
exports.getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch movies" });
  }
};

// ==========================================================
// 4. GET MOVIE BY ID → Movie Details page
// ==========================================================
exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) return res.status(404).json({ message: "Movie not found" });

    res.json(movie);
  } catch (err) {
    console.error("Get Movie By ID Error:", err);
    res.status(500).json({ message: "Failed to fetch movie" });
  }
};

// ==========================================================
// 5. ADD MOVIE MANUALLY (ADMIN)
// ==========================================================
exports.addMovie = async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();

    res.json({ message: "Movie added", movie });
  } catch (err) {
    console.error("Add Movie Error:", err);
    res.status(500).json({ message: "Failed to add movie" });
  }
};

// ==========================================================
// 6. IMPORT MOVIE FROM TMDB (ADMIN ONLY)
// ==========================================================
exports.importMovie = async (req, res) => {
  try {
    const { tmdbId } = req.body;

    const tmdbRes = await axios.get(
      `https://api.themoviedb.org/3/movie/${tmdbId}?api_key=${process.env.TMDB_API_KEY}`
    );

    const tm = tmdbRes.data;

    const movie = new Movie({
      title: tm.title,
      description: tm.overview,
      poster: `https://image.tmdb.org/t/p/w500${tm.poster_path}`,
      genre: tm.genres?.[0]?.name || "Unknown",
      duration: tm.runtime || 120,
      releaseDate: tm.release_date,
    });

    await movie.save();

    res.json({ message: "Movie imported successfully", movie });
  } catch (err) {
    console.error("TMDB Import Error:", err);
    res.status(500).json({ message: "Failed to import movie" });
  }
};
