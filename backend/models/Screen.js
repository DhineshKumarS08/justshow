const mongoose = require("mongoose");

const screenSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    theatre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Theatre",
      required: true
    },
    capacity: {
      type: Number,
      required: true
    },
    type: {
      type: String,
      default: "Standard" // IMAX, 4DX, Standard
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Screen", screenSchema);
