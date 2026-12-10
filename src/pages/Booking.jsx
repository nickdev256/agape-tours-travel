import "./Booking.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaUsers,
  FaShieldAlt,
  FaHeadset,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaArrowRight,
  FaCheckCircle
} from "react-icons/fa";

import heroImage from "../assets/images/booking-hero.jpg";
import destination1 from "../assets/images/murchison.jpg";
import destination2 from "../assets/images/bwindi.jpg";
import destination3 from "../assets/images/jinja.jpg";
import destination4 from "../assets/images/bunyonyi.jpg";
import destination5 from "../assets/images/sipi.jpg";

export default function Booking() {

  const navigate = useNavigate();

  // ==========================================
  // FORM STATE
  // ==========================================

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "",
    travelDate: "",
    travelers: "",
    requests: ""
  });

  // ==========================================
  // SUBMISSION STATE
  // ==========================================

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] = useState("");

  // ==========================================
  // HANDLE INPUT CHANGES
  // ==========================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

  };

  // ==========================================
  // HANDLE BOOKING SUBMISSION
  // ==========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setMessageType("");

    // ------------------------------------------
    // Check travel date
    // ------------------------------------------

    if (!formData.travelDate) {

      setMessage(
        "Please select your travel date."
      );

      setMessageType("error");

      return;
    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(
      `${formData.travelDate}T00:00:00`
    );

    if (selectedDate < today) {

      setMessage(
        "Please choose a future travel date."
      );

      setMessageType("error");

      return;
    }

    // ------------------------------------------
    // Check number of travelers
    // ------------------------------------------

    if (Number(formData.travelers) < 1) {

      setMessage(
        "Number of travelers must be at least 1."
      );

      setMessageType("error");

      return;
    }

    // ------------------------------------------
    // Start loading
    // ------------------------------------------

    setLoading(true);

    try {

      // ----------------------------------------
      // Send booking to Express backend
      // ----------------------------------------

      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            fullName:
              formData.fullName.trim(),

            email:
              formData.email.trim(),

            phone:
              formData.phone.trim(),

            destination:
              formData.destination,

            travelDate:
              formData.travelDate,

            travelers:
              Number(formData.travelers),

            specialRequests:
              formData.requests.trim()

          })
        }
      );

      const data = await response.json();

      // ----------------------------------------
      // Backend returned an error
      // ----------------------------------------

      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to submit booking."
        );

      }

      // ----------------------------------------
      // Success
      // ----------------------------------------

      setMessage(
        data.message ||
        "Your booking request has been submitted successfully."
      );

      setMessageType("success");

      // ----------------------------------------
      // Reset form
      // ----------------------------------------

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        destination: "",
        travelDate: "",
        travelers: "",
        requests: ""
      });

      // ----------------------------------------
      // Show booking reference if returned
      // ----------------------------------------

      if (data.booking?.reference) {

        setMessage(
          `Booking submitted successfully! Your booking reference is ${data.booking.reference}.`
        );

      }

    } catch (error) {

      console.error(
        "Booking submission error:",
        error
      );

      setMessage(
        error.message ||
        "Something went wrong. Please try again."
      );

      setMessageType("error");

    } finally {

      setLoading(false);

    }

  };

  // ==========================================
  // TODAY'S DATE FOR DATE INPUT
  // ==========================================

  const todayDate = new Date()
    .toISOString()
    .split("T")[0];

  return (

    <section className="booking-page">

      {/* ======================================
          HERO
      ====================================== */}

      <div
        className="booking-hero"
        style={{
          backgroundImage: `url(${heroImage})`
        }}
      >

        <div className="booking-overlay"></div>

        <div className="booking-hero-content">

          <span className="hero-tag">
            BOOK YOUR SAFARI
          </span>

          <h1>
            Book Your
            <br />
            Adventure
          </h1>

          <p>
            Explore • Experience • Remember
          </p>

          <div className="hero-actions">

            <Link
              to="/destinations"
              className="hero-explore-btn"
            >
              Explore Destinations
            </Link>

            <Link
              to="/contact"
              className="hero-contact-btn"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </div>

      {/* ======================================
          BOOKING SECTION
      ====================================== */}

      <div className="booking-section">

        {/* ====================================
            LEFT SIDE
        ==================================== */}

        <div className="booking-info">

          <span className="section-mini-title">
            START YOUR JOURNEY
          </span>

          <h2>
            Your Journey
            <br />
            Starts Here
          </h2>

          <p>
            Discover Uganda’s breathtaking wildlife,
            gorilla trekking adventures, waterfalls,
            cultural experiences and unforgettable
            safari destinations.
          </p>

          <ul>

            <li>
              <FaCheckCircle />
              Comfortable Travel
            </li>

            <li>
              <FaCheckCircle />
              Professional Guides
            </li>

            <li>
              <FaCheckCircle />
              Secure Booking
            </li>

            <li>
              <FaCheckCircle />
              Flexible Packages
            </li>

          </ul>

          {/* ==================================
              HELP CARD
          ================================== */}

          <div className="help-card">

            <h3>
              Need Help?
            </h3>

            <p>
              Our travel consultants are ready to
              help you choose the perfect safari.
            </p>

            {/* Phone */}

            <a href="tel:+256776135485">

              <FaPhoneAlt />

              <span>
                +256 776 135 485
              </span>

            </a>

            {/* WhatsApp */}

            <a
              href="https://wa.me/256776135485"
              target="_blank"
              rel="noopener noreferrer"
            >

              <FaWhatsapp />

              <span>
                +256 776 135 485
              </span>

            </a>

            {/* Email */}

            <a
              href="mailto:info.agapetoursandtravel@gmail.com"
            >

              <FaEnvelope />

              <span>
                info.agapetoursandtravel@gmail.com
              </span>

            </a>

          </div>

        </div>

        {/* ====================================
            BOOKING FORM
        ==================================== */}

        <div className="booking-form-card">

          <div className="form-top">

            <span className="form-tag">
              AGAPE TOURS &amp; TRAVEL
            </span>

            <h2>
              Book Your Trip
            </h2>

            <p>
              Fill in the details below and our team
              will contact you shortly.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="booking-form"
          >

            {/* ==================================
                NAME + EMAIL
            ================================== */}

            <div className="double">

              <div className="form-group">

                <label htmlFor="fullName">
                  Full Name
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Full Name"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />

              </div>

              <div className="form-group">

                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />

              </div>

            </div>

            {/* ==================================
                PHONE
            ================================== */}

            <div className="form-group">

              <label htmlFor="phone">
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone Number"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={loading}
              />

            </div>

            {/* ==================================
                DESTINATION
            ================================== */}

            <div className="form-group">

              <label htmlFor="destination">
                Destination
              </label>

              <select
                id="destination"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
                disabled={loading}
              >

                <option value="">
                  Choose Destination
                </option>

                <option value="Murchison Falls">
                  Murchison Falls
                </option>

                <option value="Bwindi Forest">
                  Bwindi Forest
                </option>

                <option value="Jinja">
                  Jinja
                </option>

                <option value="Lake Bunyonyi">
                  Lake Bunyonyi
                </option>

                <option value="Sipi Falls">
                  Sipi Falls
                </option>

              </select>

            </div>

            {/* ==================================
                DATE + TRAVELERS
            ================================== */}

            <div className="double">

              <div className="form-group">

                <label htmlFor="travelDate">
                  Travel Date
                </label>

                <input
                  id="travelDate"
                  name="travelDate"
                  type="date"
                  min={todayDate}
                  value={formData.travelDate}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />

              </div>

              <div className="form-group">

                <label htmlFor="travelers">
                  Number of Travelers
                </label>

                <input
                  id="travelers"
                  name="travelers"
                  type="number"
                  min="1"
                  max="100"
                  placeholder="Travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />

              </div>

            </div>

            {/* ==================================
                SPECIAL REQUESTS
            ================================== */}

            <div className="form-group">

              <label htmlFor="requests">
                Special Requests
              </label>

              <textarea
                id="requests"
                name="requests"
                rows="6"
                placeholder="Special Requests"
                value={formData.requests}
                onChange={handleChange}
                disabled={loading}
              ></textarea>

            </div>

            {/* ==================================
                RESPONSE MESSAGE
            ================================== */}

            {message && (

              <div
                className={`booking-message ${messageType}`}
                role="alert"
              >

                {message}

              </div>

            )}

            {/* ==================================
                SUBMIT
            ================================== */}

            <button
              type="submit"
              disabled={loading}
            >

              {loading
                ? "SUBMITTING..."
                : "CONFIRM BOOKING"
              }

              {!loading && (
                <FaArrowRight />
              )}

            </button>

          </form>

        </div>

      </div>

      {/* ======================================
          WHY BOOK WITH US
      ====================================== */}

      <div className="section-heading">
        WHY BOOK WITH US
      </div>

      <div className="why-book-grid">

        <div
          className="why-book-card"
          onClick={() => navigate("/about")}
          role="button"
          tabIndex="0"
        >

          <FaUsers />

          <h3>
            Expert Guides
          </h3>

          <p>
            Experienced local safari professionals.
          </p>

        </div>

        <div
          className="why-book-card"
          onClick={() => navigate("/about")}
          role="button"
          tabIndex="0"
        >

          <FaShieldAlt />

          <h3>
            Safe Travel
          </h3>

          <p>
            Your safety is our top priority.
          </p>

        </div>

        <div
          className="why-book-card"
          onClick={() => navigate("/about")}
          role="button"
          tabIndex="0"
        >

          <FaHeadset />

          <h3>
            24/7 Support
          </h3>

          <p>
            Always available whenever you need us.
          </p>

        </div>

        <div
          className="why-book-card"
          onClick={() => navigate("/about")}
          role="button"
          tabIndex="0"
        >

          <FaMapMarkerAlt />

          <h3>
            Top Destinations
          </h3>

          <p>
            Explore Uganda's finest attractions.
          </p>

        </div>

      </div>

      {/* ======================================
          POPULAR DESTINATIONS
      ====================================== */}

      <div className="section-heading">
        POPULAR DESTINATIONS
      </div>

      <div className="destinations-grid">

        {/* Murchison Falls */}

        <div
          className="destination-card"
          onClick={() => navigate("/destinations")}
        >

          <img
            src={destination1}
            alt="Murchison Falls"
          />

          <div className="destination-content">

            <h3>
              <Link to="/destinations">
                Murchison Falls
              </Link>
            </h3>

            <p>
              Uganda National Park
            </p>

            <div className="stars">
              ★★★★★
            </div>

          </div>

        </div>

        {/* Bwindi */}

        <div
          className="destination-card"
          onClick={() => navigate("/destinations")}
        >

          <img
            src={destination2}
            alt="Bwindi Forest"
          />

          <div className="destination-content">

            <h3>
              <Link to="/destinations">
                Bwindi Forest
              </Link>
            </h3>

            <p>
              Gorilla Trekking
            </p>

            <div className="stars">
              ★★★★★
            </div>

          </div>

        </div>

        {/* Jinja */}

        <div
          className="destination-card"
          onClick={() => navigate("/destinations")}
        >

          <img
            src={destination3}
            alt="Jinja"
          />

          <div className="destination-content">

            <h3>
              <Link to="/destinations">
                Jinja
              </Link>
            </h3>

            <p>
              Adventure Capital
            </p>

            <div className="stars">
              ★★★★★
            </div>

          </div>

        </div>

        {/* Lake Bunyonyi */}

        <div
          className="destination-card"
          onClick={() => navigate("/destinations")}
        >

          <img
            src={destination4}
            alt="Lake Bunyonyi"
          />

          <div className="destination-content">

            <h3>
              <Link to="/destinations">
                Lake Bunyonyi
              </Link>
            </h3>

            <p>
              Island Escape
            </p>

            <div className="stars">
              ★★★★★
            </div>

          </div>

        </div>

        {/* Sipi Falls */}

        <div
          className="destination-card"
          onClick={() => navigate("/destinations")}
        >

          <img
            src={destination5}
            alt="Sipi Falls"
          />

          <div className="destination-content">

            <h3>
              <Link to="/destinations">
                Sipi Falls
              </Link>
            </h3>

            <p>
              Mountain Adventure
            </p>

            <div className="stars">
              ★★★★★
            </div>

          </div>

        </div>

      </div>

      {/* ======================================
          FINAL CTA
      ====================================== */}

      <div className="booking-cta">

        <div className="cta-content">

          <h2>
            Ready For Your
            Adventure?
          </h2>

          <p>
            Let us create memories that last a lifetime.
          </p>

        </div>

        <Link
          to="/contact"
          className="cta-btn"
        >

          BOOK NOW

          <FaArrowRight />

        </Link>

      </div>

    </section>

  );

}