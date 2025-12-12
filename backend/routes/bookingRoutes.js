const express = require("express");
const router = express.Router();
const { createOrder, verifyPayment, getUserBookings } = require("../controllers/bookingController");
const authMiddleware = require("../middlewares/authMiddleware");

// Payment Flow
router.post("/order", authMiddleware(), createOrder);
router.post("/verify", authMiddleware(), verifyPayment);

// Protected: Get User Bookings
router.get("/my-bookings", authMiddleware(), getUserBookings);

module.exports = router;
