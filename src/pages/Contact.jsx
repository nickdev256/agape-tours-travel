
import "./Contact.css";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaTiktok
} from "react-icons/fa";

import contactHero from "../assets/images/contact-hero.jpg";

export default function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Thank you for contacting Agape Tour & Travel. We shall get back to you shortly."
    );

    e.target.reset();
  };

  return (

    <section className="contact-page">

      {/* HERO SECTION */}

      <div
        className="contact-hero"
        style={{
          backgroundImage: `url(${contactHero})`
        }}
      >

        <div className="contact-overlay"></div>

        <div className="contact-hero-content">

          <span className="hero-tag">
            GET IN TOUCH
          </span>

          <h1>
            Contact Us
          </h1>

          <p>
            Let us help you plan your next unforgettable
            journey across Uganda.
          </p>

        </div>

      </div>

      {/* CONTACT CONTENT */}

      <div className="contact-container">

        {/* CONTACT INFO */}

        <div className="contact-info">

          <span className="section-mini-title">
            CONTACT INFORMATION
          </span>

          <h2>
            Agape Tour & Travel
          </h2>

          <p>
            We are ready to help you discover Uganda's
            breathtaking destinations, wildlife safaris,
            gorilla trekking adventures and cultural
            experiences.
          </p>

          <div className="info-card">

            <FaMapMarkerAlt className="info-icon" />

            <div>

              <h4>Location</h4>

              <p>
                Kampala, Uganda
              </p>

            </div>

          </div>

          <div className="info-card">

            <FaPhoneAlt className="info-icon" />

            <div>

              <h4>Phone</h4>

              <a href="tel:+256776135485">
                +256 776 135 485
              </a>

            </div>

          </div>

          <div className="info-card">

            <FaWhatsapp className="info-icon" />

            <div>

              <h4>WhatsApp</h4>

              <a
                href="https://wa.me/256776135485"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat With Us
              </a>

            </div>

          </div>

          <div className="info-card">

            <FaEnvelope className="info-icon" />

            <div>

              <h4>Email</h4>

              <a href="mailto:info@agapetourtravel.com">
                info@agapetourtravel.com
              </a>

            </div>

          </div>

          <div className="info-card">

            <FaClock className="info-icon" />

            <div>

              <h4>Working Hours</h4>

              <p>
                Monday - Saturday
                <br />
                8:00 AM - 6:00 PM
              </p>

            </div>

          </div>

          {/* SOCIALS */}

          <div className="contact-socials">

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <FaTiktok />
            </a>

          </div>

        </div>

        {/* CONTACT FORM */}

        <div className="contact-form-card">

          <div className="form-header">

            <span className="form-tag">
              SEND MESSAGE
            </span>

            <h2>
              Let's Plan Your Trip
            </h2>

            <p>
              Fill in the form below and our team
              will contact you shortly.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="contact-form"
          >

            <label htmlFor="name">
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your Name"
              autoComplete="name"
              required
            />

            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Your Email"
              autoComplete="email"
              required
            />

            <label htmlFor="subject">
              Subject
            </label>

            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Subject"
              required
            />

            <label htmlFor="message">
              Message
            </label>

            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Your Message"
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

      {/* GOOGLE MAP */}

      <div className="contact-map">

        <iframe
          title="Agape Tour & Travel Location"
          src="https://maps.google.com/maps?q=Kampala%20Uganda&t=&z=13&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          allowFullScreen
        ></iframe>

      </div>

    </section>

  );

}

