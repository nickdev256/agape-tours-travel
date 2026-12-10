const supabase = require("../config/supabase");

const generateBookingReference = () => {
  const year = new Date().getFullYear();

  const randomNumber = Math.floor(
    10000 + Math.random() * 90000
  );

  return `PTU-${year}-${randomNumber}`;
};

const createBooking = async (req, res) => {

  try {

    const {
      fullName,
      email,
      phone,
      destination,
      travelDate,
      travelers,
      specialRequests
    } = req.body;

    // Validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !destination ||
      !travelDate ||
      !travelers
    ) {

      return res.status(400).json({
        success: false,
        message: "Please complete all required booking fields."
      });

    }

    if (Number(travelers) < 1) {

      return res.status(400).json({
        success: false,
        message: "Number of travelers must be at least 1."
      });

    }

    // Validate travel date
    const selectedDate = new Date(
      `${travelDate}T00:00:00`
    );

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {

      return res.status(400).json({
        success: false,
        message: "Travel date must be in the future."
      });

    }

    // Generate booking reference
    const bookingReference =
      generateBookingReference();

    // Save booking
    const { data, error } = await supabase
      .from("bookings")
      .insert([
        {
          booking_reference: bookingReference,

          full_name: fullName.trim(),

          email: email.trim().toLowerCase(),

          phone: phone.trim(),

          destination: destination.trim(),

          travel_date: travelDate,

          travelers: Number(travelers),

          special_requests:
            specialRequests?.trim() || null,

          status: "PENDING"
        }
      ])
      .select()
      .single();

    if (error) {
      throw error;
    }

    return res.status(201).json({

      success: true,

      message:
        "Your booking request has been submitted successfully.",

      booking: {
        id: data.id,
        reference: data.booking_reference,
        status: data.status,
        travelDate: data.travel_date
      }

    });

  } catch (error) {

    console.error(
      "Create booking error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Unable to submit your booking at the moment. Please try again."

    });

  }

};

const getBookings = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", {
        ascending: false
      });

    if (error) {
      throw error;
    }

    return res.status(200).json({

      success: true,

      count: data.length,

      bookings: data

    });

  } catch (error) {

    console.error(
      "Get bookings error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Unable to retrieve bookings."

    });

  }

};

module.exports = {
  createBooking,
  getBookings
};