// backend/controllers/theatreController.js
const Theatre = require("../models/Theatre");
const Movie = require("../models/Movie");

/**
 * Add a new theatre (ADMIN)
 * Body: { name: String, location: String }
 */
exports.addTheatre = async (req, res) => {
  try {
    const { name, location } = req.body;

    if (!name || !location) {
      return res.status(400).json({ message: "name and location are required" });
    }

    const theatre = new Theatre({ name, location, movies: [] });
    await theatre.save();

    res.json({ message: "Theatre created", theatre });
  } catch (err) {
    console.error("Add Theatre Error:", err);
    res.status(500).json({ message: "Failed to create theatre" });
  }
};

/**
 * Add a movie (with optional showtimes) to a theatre (ADMIN)
 * Body: { theatreId: String, movieId: String, showtimes?: [String] }
 */
exports.addMovieToTheatre = async (req, res) => {
  try {
    const { theatreId, movieId, showtimes = [] } = req.body;

    if (!theatreId || !movieId) {
      return res.status(400).json({ message: "theatreId and movieId are required" });
    }

    // validate theatre
    const theatre = await Theatre.findById(theatreId);
    if (!theatre) return res.status(404).json({ message: "Theatre not found" });

    // validate movie
    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    // check if movie already exists in theatre
    const existing = theatre.movies.find((m) => String(m.movieId) === String(movieId));
    if (existing) {
      return res.status(400).json({ message: "Movie already assigned to this theatre" });
    }

    theatre.movies.push({
      movieId,
      showtimes: Array.isArray(showtimes) ? showtimes : []
    });

    await theatre.save();

    res.json({ message: "Movie added to theatre", theatre });
  } catch (err) {
    console.error("Add Movie To Theatre Error:", err);
    res.status(500).json({ message: "Failed to add movie to theatre" });
  }
};

/**
 * Add or append showtimes for an existing movie in a theatre (ADMIN)
 * Body: { theatreId: String, movieId: String, showtimes: [String] }
 */
exports.addShowtimes = async (req, res) => {
  try {
    const { theatreId, movieId, showtimes } = req.body;

    if (!theatreId || !movieId || !Array.isArray(showtimes)) {
      return res.status(400).json({ message: "theatreId, movieId and showtimes[] are required" });
    }

    const theatre = await Theatre.findById(theatreId);
    if (!theatre) return res.status(404).json({ message: "Theatre not found" });

    const movieEntry = theatre.movies.find((m) => String(m.movieId) === String(movieId));
    if (!movieEntry) return res.status(404).json({ message: "Movie not assigned to this theatre" });

    // merge unique showtimes (avoid duplicates)
    const existing = new Set(movieEntry.showtimes);
    showtimes.forEach((t) => existing.add(t));
    movieEntry.showtimes = Array.from(existing);

    await theatre.save();

    res.json({ message: "Showtimes updated", theatre });
  } catch (err) {
    console.error("Add Showtimes Error:", err);
    res.status(500).json({ message: "Failed to add showtimes" });
  }
};

/**
 * Get all theatres that are showing a specific movie (PUBLIC)
 * GET /api/theatres/movie/:movieId
 */
exports.getTheatresByMovie = async (req, res) => {
  try {
    const { movieId } = req.params;

    // find theatres where movies.movieId matches
    const theatres = await Theatre.find({ "movies.movieId": movieId })
      .select("name location movies")
      .lean();

    // Filter each theatre's movies array to only include the matching movie entry
    const filtered = theatres.map((t) => {
      const movieEntry = t.movies.find((m) => String(m.movieId) === String(movieId));
      return {
        _id: t._id,
        name: t.name,
        location: t.location,
        showtimes: movieEntry ? movieEntry.showtimes : []
      };
    });

    res.json(filtered);
  } catch (err) {
    console.error("Get Theatres By Movie Error:", err);
    res.status(500).json({ message: "Failed to fetch theatres" });
  }
};

/**
 * Optional: get all theatres (PUBLIC)
 * GET /api/theatres
 */
exports.getAllTheatres = async (req, res) => {
  try {
    const theatres = await Theatre.find().sort({ name: 1 });
    res.json(theatres);
  } catch (err) {
    console.error("Get All Theatres Error:", err);
    res.status(500).json({ message: "Failed to fetch theatres" });
  }
};
