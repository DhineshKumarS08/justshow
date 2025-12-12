const Booking = require("../models/Booking");
const Show = require("../models/Show");

const Razorpay = require("razorpay");
const crypto = require("crypto");

// Create Razorpay Order
exports.createOrder = async (req, res) => {
  try {
    const { showId, seats } = req.body;
    const show = await Show.findById(showId);
    
    if (!show) return res.status(404).json({ message: "Show not found" });

    // Check availability
    const alreadyBooked = show.bookedSeats.some(seat => seats.includes(seat));
    if (alreadyBooked) {
      return res.status(400).json({ message: "Some selected seats are already booked" });
    }

    // Calculate Amount
    const amount = seats.reduce((total, seat) => {
        const isFirstRow = seat.startsWith("A");
        return total + (isFirstRow ? 60 : 190);
    }, 0);

    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder",
      key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholder_secret",
    });

    const options = {
      amount: amount * 100, // amount in paisa
      currency: "INR",
      receipt: "receipt_order_" + Date.now(),
    };

    const order = await instance.orders.create(options);

    res.json({
        orderId: order.id,
        amount: amount,
        currency: "INR",
        keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder"
    });

  } catch (err) {
    console.error("Razorpay Order Error:", err);
    res.status(500).json({ message: "Failed to create order" });
  }
};

// Verify Payment & Confirm Booking
exports.verifyPayment = async (req, res) => {
  try {
    const { 
        razorpay_order_id, 
        razorpay_payment_id, 
        razorpay_signature,
        showId,
        seats,
        userId // passed from frontend or req.user logic if authenticated
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "placeholder_secret")
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
        // Payment Valid -> Create Booking
        const show = await Show.findById(showId);
        
        // Final Check availability (race condition check)
        const alreadyBooked = show.bookedSeats.some(seat => seats.includes(seat));
        if (alreadyBooked) {
             // Edge case: Refund logic would go here ideally
             return res.status(400).json({ message: "Payment successful but seats already taken. Please contact support." });
        }

        const amount = seats.reduce((total, seat) => {
            const isFirstRow = seat.startsWith("A");
            return total + (isFirstRow ? 60 : 190);
        }, 0);

        const booking = new Booking({
            user: req.user._id, 
            show: showId,
            seats,
            totalPrice: amount,
            bookingId: "BKG-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
            status: "Confirmed",
            paymentId: razorpay_payment_id
        });
        await booking.save();

        show.bookedSeats.push(...seats);
        await show.save();

        res.json({ message: "Booking confirmed", booking });

    } else {
        res.status(400).json({ message: "Invalid signature" });
    }

  } catch (err) {
    console.error("Payment Verification Error:", err);
    res.status(500).json({ message: "Payment verification failed" });
  }
};

// Legacy createBooking (kept for reference or manual admin use)
exports.createBooking = async (req, res) => {
  // ... existing implementation ...
  try {
    
     return res.status(400).json({ message: "Please use the payment flow to book tickets." });
  } catch (err) {
    //...
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    // req.user is populated by authMiddleware
    const userId = req.user._id;

    if (!userId) {
       return res.status(401).json({ message: "User not authenticated" });
    }

    const bookings = await Booking.find({ user: userId })
      .populate({
        path: "show",
        populate: { path: "movie theatre screen" }
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};
