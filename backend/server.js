const express = require("express");
const cors = require("cors");



require("dotenv").config();
const connectDB = require("./config/db");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// Import route files
const authRoutes = require("./routes/authRoutes");
const movieRoutes = require("./routes/movieRoutes");
const theatreRoutes = require("./routes/theatreRoutes"); 

// Use/mount routes
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/theatres", theatreRoutes); 
app.use("/api/screens", require("./routes/screenRoutes"));
app.use("/api/shows", require("./routes/showRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes")); 

 

// test route
app.get("/", (req, res) => {
  res.send("JustShow backend is running");
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// connect database
// connect database
connectDB().then(() => {
  // Check and seed data if needed
  const { checkAndSeed } = require("./utils/seeder");
  checkAndSeed();
});
