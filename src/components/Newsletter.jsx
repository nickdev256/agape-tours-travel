import "./Newsletter.css";

import {
  FaEnvelopeOpenText,
  FaPaperPlane,
  FaTag,
  FaMapMarkedAlt,
  FaGift
} from "react-icons/fa";

import { useState } from "react";

import newsletterBg from "../assets/images/newsletter-bg.jpg";

export default function Newsletter() {

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!email.trim()) {
      setStatus("Please enter your email address.");
      return;
    }

    setLoading(true);
    setStatus("");

    try {

      const response = await fetch(
        "http://localhost:5000/api/newsletter/subscribe",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email: email.trim()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Subscription failed."
        );
      }

      setStatus(
        data.message || "You have successfully subscribed!"
      );

      setEmail("");

    } catch (error) {

      console.error("Newsletter subscription error:", error);

      setStatus(
        error.message ||
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <section
      className="newsletter"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0,0,0,.45),
            rgba(0,0,0,.55)
          ),
          url(${newsletterBg})
        `
      }}
    >

      <div className="newsletter-overlay"></div>

      <div className="newsletter-card">

        <div className="newsletter-icon">
          <FaEnvelopeOpenText />
        </div>

        <span className="newsletter-tag">
          STAY CONNECTED
        </span>

        <h2>
          Get Travel Updates
          <br />
          &amp; Special Offers
        </h2>

        <div className="divider"></div>

        <p>
          Subscribe to receive exclusive safari deals,
          gorilla trekking offers, travel inspiration
          and updates from across Uganda.
        </p>

        <form
          className="newsletter-form"
          onSubmit={handleSubmit}
        >

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading}
          >

            {loading ? "SUBSCRIBING..." : "SUBSCRIBE NOW"}

            {!loading && <FaPaperPlane />}

          </button>

        </form>

        {status && (
          <p
            className={
              status.toLowerCase().includes("success") ||
              status.toLowerCase().includes("subscribed")
                ? "newsletter-status success"
                : "newsletter-status error"
            }
          >
            {status}
          </p>
        )}

        <div className="newsletter-features">

          <div className="feature">

            <FaTag />

            <span>
              Exclusive Safari Deals
            </span>

          </div>

          <div className="feature">

            <FaMapMarkedAlt />

            <span>
              Travel Tips &amp; Inspiration
            </span>

          </div>

          <div className="feature">

            <FaGift />

            <span>
              New Packages &amp; Offers
            </span>

          </div>

        </div>

      </div>

    </section>

  );

}