const mongoose = require("mongoose");

const showSchema = new mongoose.Schema(
  {
    movie: {
      type: mongoose.Schema.Types.ObjectId, // Fixed: was referencing 'Movie' via schema types but let's be consistent
      ref: "Movie",
      required: true
    },
    theatre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Theatre",
      required: true
    },
    screen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Screen",
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    time: {
      type: String,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    totalSeats: {
      type: Number,
      required: true
    },
    bookedSeats: [
      {
        type: String // e.g., "A-1", "B-5"
      }
    ],
    lockedSeats: [
      {
        seat: { type: String, required: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        expiresAt: { type: Date, required: true }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Show", showSchema);
