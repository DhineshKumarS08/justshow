const mongoose = require("mongoose");
const Show = require("./models/Show");
require("dotenv").config();

async function debugShows() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB...");

    // Check Shows
    const shows = await Show.find({}, "date");
    console.log(`\nFound ${shows.length} shows.`);

    if (shows.length > 0) {
        const dates = shows.map(s => new Date(s.date).getTime());
        const minDate = new Date(Math.min(...dates));
        const maxDate = new Date(Math.max(...dates));
        console.log(`Date Range: ${minDate.toISOString()} to ${maxDate.toISOString()}`);
    } else {
        console.log("No shows found.");
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

debugShows();
