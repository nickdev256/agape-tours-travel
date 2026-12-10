const express = require("express");

const {
  createBooking,
  getBookings
} = require("../controllers/bookingController");

const router = express.Router();

// Customer submits booking
router.post("/", createBooking);

// Admin retrieves bookings
router.get("/", getBookings);

module.exports = router;