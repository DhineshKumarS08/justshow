const Show = require("../models/Show");

// Create a show (Admin)
exports.addShow = async (req, res) => {
  try {
    const show = new Show(req.body);
    await show.save();
    res.json({ message: "Show added successfully", show });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add show" });
  }
};

// Get shows by valid filters (Movie, Theatre, Date)
exports.getShows = async (req, res) => {
  try {
    const { movieId, theatreId, date } = req.query;
    const filter = {};
    if (movieId) filter.movie = movieId;
    if (theatreId) filter.theatre = theatreId;
    if (date) filter.date = date; // Careful with date matching, usually range

    const shows = await Show.find(filter)
      .populate("movie", "title")
      .populate("theatre", "name location")
      .populate("screen", "name type");
    
    res.json(shows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch shows" });
  }
};

// Get single show details (for seat selection)
// Get single show details (for seat selection)
// Get single show details (for seat selection)
exports.getShowById = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id)
      .populate("movie")
      .populate("theatre")
      .populate("screen");

    if (!show) return res.status(404).json({ message: "Show not found" });

    // Cleanup expired locks
    const now = new Date();
    show.lockedSeats = show.lockedSeats || [];
    show.lockedSeats = show.lockedSeats.filter(lock => lock.expiresAt > now);
    await show.save();

    res.json(show);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch show" });
  }
};

// Lock a Seat
exports.lockSeat = async (req, res) => {
  try {
    const { showId, seat } = req.body;
    const userId = req.user._id;

    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ message: "Show not found" });

    // Cleanup expired locks first
    const now = new Date();
    show.lockedSeats = show.lockedSeats || [];
    show.lockedSeats = show.lockedSeats.filter(lock => lock.expiresAt > now);

    // Check if seat is booked
    if (show.bookedSeats.includes(seat)) {
      return res.status(400).json({ message: "Seat already booked" });
    }

    // Check if seat is locked by SOMEONE ELSE
    const encryptionLock = show.lockedSeats.find(lock => lock.seat === seat);
    if (encryptionLock && encryptionLock.user.toString() !== userId.toString()) {
       return res.status(400).json({ message: "Seat is temporarily locked by another user" });
    }

    // If I already locked it, update expiration
    if (encryptionLock && encryptionLock.user.toString() === userId.toString()) {
        encryptionLock.expiresAt = new Date(Date.now() + 10 * 60 * 1000); // extend 10 mins
    } else {
        // Create new lock
        show.lockedSeats.push({
            seat,
            user: userId,
            expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 mins
        });
    }

    await show.save();
    res.json({ message: "Seat locked", lockedSeats: show.lockedSeats });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to lock seat" });
  }
};

// Unlock a Seat
exports.unlockSeat = async (req, res) => {
  try {
    const { showId, seat } = req.body;
    const userId = req.user._id;

    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ message: "Show not found" });

    // Remove lock if it belongs to user
    show.lockedSeats = show.lockedSeats || [];
    show.lockedSeats = show.lockedSeats.filter(
        lock => !(lock.seat === seat && lock.user.toString() === userId.toString())
    );

    await show.save();
    res.json({ message: "Seat unlocked", lockedSeats: show.lockedSeats });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to unlock seat" });
  }
};

// Get Theatres playing a specific movie (Aggregation for TheatreSelection page)
exports.getTheatresByMovie = async (req, res) => {
  try {
    const { movieId } = req.params;
    // Find all shows for this movie
    // We want to return a list of theatres, each with a list of showtimes (and show IDs!)
    // Filter for future shows (from today start of day)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const shows = await Show.find({ 
      movie: movieId,
      date: { $gte: today } 
    })
      .populate("theatre", "name location")
      .populate("screen", "name type");

    // Group by theatre
    const theatreMap = {};

    shows.forEach(show => {
      const tid = show.theatre._id.toString();
      if (!theatreMap[tid]) {
        theatreMap[tid] = {
          _id: show.theatre._id,
          name: show.theatre.name,
          location: show.theatre.location,
          shows: [] 
        };
      }
      theatreMap[tid].shows.push({
        showId: show._id,
        time: show.time,
        screen: show.screen.name,
        type: show.screen.type
      });
    });

    res.json(Object.values(theatreMap));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch theatres for movie" });
  }
};
