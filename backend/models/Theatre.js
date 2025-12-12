const mongoose = require("mongoose");

const theatreSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },

  movies: [
    {
      movieId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie",
        required: true
      },
      showtimes: [String]   
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Theatre", theatreSchema);
