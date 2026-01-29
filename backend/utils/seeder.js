const mongoose = require("mongoose");
const Theatre = require("../models/Theatre");
const Screen = require("../models/Screen");
const Movie = require("../models/Movie");
const Show = require("../models/Show");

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

const checkAndSeed = async () => {
    try {
        console.log("Seeding Check: Verifying shows...");

        const today = new Date();
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 3); // Check if we have shows for at least 3 days ahead

        const existingShows = await Show.countDocuments({
            date: { $gte: nextWeek }
        });

        if (existingShows > 50) {
            console.log("Seeding Check: Data looks fresh. Skipping seed.");
            return;
        }

        console.log("Seeding Check: Data stale or missing. Starting auto-seed...");

        // Clear existing data
        await Theatre.deleteMany({});
        await Screen.deleteMany({});
        await Show.deleteMany({});

        let movies = await Movie.find();
        if (movies.length === 0) {
            console.log("Seeding Check: No movies found. Cannot seed shows.");
            return;
        }

        // Create Theatres and Screens
        const theatreList = [];
        const screenList = [];

        for (let i = 0; i < 20; i++) {
            const theatre = new Theatre({
                name: `${theatreNames[i] || "Cinema " + i} - ${locations[i] || "City"}`,
                location: locations[i] || "City",
                movies: []
            });
            await theatre.save();
            theatreList.push(theatre);

            const screen = new Screen({
                name: "Screen 1",
                theatre: theatre._id,
                capacity: 60,
                type: "Standard"
            });
            await screen.save();
            screenList.push(screen);
        }

        // Create Shows for next 7 days
        console.log("Seeding Check: Generating shows for next 7 days...");
        const showTimes = ["10:00 AM", "01:00 PM", "04:00 PM", "07:00 PM", "10:00 PM"];

        for (let day = 0; day < 7; day++) {
            const showDate = new Date(today);
            showDate.setDate(today.getDate() + day);

            for (let i = 0; i < theatreList.length; i++) {
                const theatre = theatreList[i];
                const screen = screenList[i];
                const movie = movies[i % movies.length]; // Round robin movies

                // Create 2 shows per theatre per day
                for (let k = 0; k < 2; k++) {
                    const time = showTimes[(i + k) % showTimes.length];
                    
                    const show = new Show({
                        movie: movie._id,
                        theatre: theatre._id,
                        screen: screen._id,
                        date: showDate,
                        time: time,
                        language: movie.originalLanguage || "Hindi",
                        price: 15 + (i % 5),
                        totalSeats: 60,
                        bookedSeats: []
                    });
                    await show.save();
                }
            }
        }

        console.log("Seeding Check: Auto-seed completed successfully!");

    } catch (err) {
        console.error("Seeding Check Failed:", err);
    }
};

module.exports = { checkAndSeed };
