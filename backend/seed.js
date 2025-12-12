const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Theatre = require("./models/Theatre");
const Screen = require("./models/Screen");
const Movie = require("./models/Movie");
const Show = require("./models/Show");

dotenv.config();

const locations = [
  "Downtown", "Uptown", "West End", "East Side", "River Walk",
  "City Center", "Suburbs", "Tech Park", "Beach Front", "Hill Top",
  "Market Square", "Opera District", "University Ave", "Airport Rd", "Station Sq",
  "Grand Plaza", "Harbor View", "Sunset Blvd", "Broadway", "Times Square"
];

const theatreNames = [
  "Grand Cinema", "PVR Icon", "AMC Deluxe", "Regal Stars", "Cinepolis",
  "IMAX Gold", "Family Talkies", "Galaxy Screen", "Orion Plaza", "Star World",
  "Moonlight Cinema", "Silver Screen", "Dream Theatre", "Pixel Movies", "Royal Cinema",
  "Classic Talkies", "Metro Plex", "Vision 4K", "Prime Hub", "Elite Suites"
];

const seedTheatres = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB for seeding...");

    let movies = await Movie.find();
    if (movies.length === 0) {
      console.log("No movies found! Please import some movies via Admin dashboard first.");
    }

    // Patch original languages for diversity
    const languages = ["Hindi", "English", "Tamil", "Telugu", "Malayalam"];
    for (const movie of movies) {
        // If we just renamed the field in schema, old data might still have 'language' but no 'originalLanguage'
        // Let's ensure originalLanguage is set.
        if (!movie.originalLanguage || movie.originalLanguage === "Hindi") { 
            movie.originalLanguage = languages[Math.floor(Math.random() * languages.length)];
            // If the schema changed, 'language' field might be stripped on save if strict, but let's just save.
            await movie.save();
        }
    }
    
    // Refresh list
    movies = await Movie.find();

    console.log(`Found ${movies.length} movies.`);

    for (let i = 0; i < 20; i++) {
      // 1. Create Theatre
      const theatre = new Theatre({
        name: `${theatreNames[i] || "Cinema " + i} - ${locations[i] || "City"}`,
        location: locations[i] || "City",
        // legacy
        movies: []
      });
      await theatre.save();
      console.log(`Created Theatre: ${theatre.name}`);

      // 2. Create Screen
      const screen = new Screen({
        name: "Screen 1",
        theatre: theatre._id,
        capacity: 60,
        type: "Standard"
      });
      await screen.save();

      // 3. Create Shows (if movies exist)
      if (movies.length > 0) {
        // Create 2 shows for the first few movies
        const movie = movies[i % movies.length]; // Distribute movies across theatres
        
        const showTime1 = "10:00 AM";
        const showTime2 = "06:00 PM";

        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const show1 = new Show({
           movie: movie._id,
           theatre: theatre._id,
           screen: screen._id,
           date: tomorrow,
           time: showTime1,
           language: movie.originalLanguage, // Original language show
           price: 12 + (i % 5),
           totalSeats: 60,
           bookedSeats: []
        });
        await show1.save();

        const show2 = new Show({
           movie: movie._id,
           theatre: theatre._id,
           screen: screen._id,
           date: tomorrow,
           time: showTime2,
           language: "English", // Dubbed show (e.g.)
           price: 15 + (i % 5),
           totalSeats: 60,
           bookedSeats: []
        });
        await show2.save();

        // Also update legacy theatre.movies array just in case (though we use Show model now)
        theatre.movies.push({
            movieId: movie._id,
            showtimes: [showTime1, showTime2]
        });
        await theatre.save();
      }
    }

    console.log("Seeding completed successfully!");
    process.exit(0);

  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
};

seedTheatres();
