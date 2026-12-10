import "./Footer.css";

import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHeadset,
  FaUsers,
  FaCamera,
  FaSuitcaseRolling,
  FaArrowRight,
  FaLeaf,
} from "react-icons/fa";

import logo from "../assets/images/logo5.jpeg";
import footerBg from "../assets/images/footer-bg.jpg";

export default function Footer() {
  const navigate = useNavigate();
  const logoClicks = useRef(0);
  const lastLogoClick = useRef(0);

  function handleLogoClick() {
    const now = Date.now();

    if (now - lastLogoClick.current > 2000) {
      logoClicks.current = 0;
    }

    logoClicks.current += 1;
    lastLogoClick.current = now;

    if (logoClicks.current >= 3) {
      logoClicks.current = 0;
      navigate("/admin/login");
    }
  }

  return (
    <footer
      className="footer"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(3,15,8,.88),
            rgba(3,15,8,.95)
          ),
          url(${footerBg})
        `,
      }}
    >
      <div className="footer-cta">
        <div className="cta-left">
          <div className="cta-icon">
            <FaSuitcaseRolling />
          </div>

          <div>
            <h2>Ready for Your Next Adventure?</h2>
            <p>Let us create memories that will last a lifetime.</p>
          </div>
        </div>

        <Link to="/booking" className="footer-main-btn">
          PLAN YOUR ADVENTURE <FaArrowRight />
        </Link>
      </div>

      <div className="footer-container">
        <div className="footer-brand">
          <button
            type="button"
            className="footer-logo-button"
            onClick={handleLogoClick}
            aria-label="Agape Tours and Travels logo"
            title="Agape Tours & Travels"
          >
            <img
              src={logo}
              alt=""
              className="footer-logo"
            />
          </button>

          <h4 className="footer-tagline">
            Discover The Pearl Of Africa
          </h4>

          <p>
            Discover Uganda&apos;s breathtaking beauty, rich
            culture, wildlife and unforgettable adventures
            with Agape Tours &amp; Travels.
          </p>

          <Link to="/booking" className="footer-main-btn">
            START YOUR ADVENTURE <FaArrowRight />
          </Link>
        </div>

        <div className="footer-links">
          <h3>ABOUT US</h3>

          <Link to="/about"><FaLeaf /> Our Story</Link>
          <Link to="/about"><FaLeaf /> Our Team</Link>
          <Link to="/about"><FaLeaf /> Why Choose Us</Link>
          <Link to="/about"><FaLeaf /> Sustainable Travel</Link>
        </div>

        <div className="footer-links">
          <h3>POPULAR TOURS</h3>

          <Link to="/packages"><FaLeaf /> Explore Packages</Link>
          <Link to="/destinations"><FaLeaf /> Destinations</Link>
          <Link to="/gallery"><FaLeaf /> Travel Gallery</Link>
        </div>

        <div className="footer-contact">
          <h3>GET IN TOUCH</h3>

          <div className="contact-item">
            <FaPhoneAlt />
            <a href="tel:+256776135485">
              +256 776 135 485
            </a>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />
            <a href="tel:+256767404598">
              +256 767 404 598
            </a>
          </div>

          <div className="contact-item">
            <FaWhatsapp />
            <a
              href="https://wa.me/256776135485"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </div>

          <div className="contact-item">
            <FaEnvelope />
            <a href="mailto:info.agapetoursandtravel@gmail.com">
              info.agapetoursandtravel@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>Kampala, Uganda</span>
          </div>

          <div className="contact-item">
            <FaHeadset />
            <span>Available 24/7</span>
          </div>
        </div>
      </div>

      <div className="footer-stats">
        <div className="stat">
          <FaUsers />
          <div>
            <h3>500+</h3>
            <p>Happy Travelers</p>
          </div>
        </div>

        <div className="stat">
          <FaMapMarkerAlt />
          <div>
            <h3>100+</h3>
            <p>Tour Packages</p>
          </div>
        </div>

        <div className="stat">
          <FaCamera />
          <div>
            <h3>15+</h3>
            <p>Destinations</p>
          </div>
        </div>

        <div className="stat">
          <FaHeadset />
          <div>
            <h3>24/7</h3>
            <p>Support</p>
          </div>
        </div>
      </div>

      <div className="footer-socials">
        <a href="https://facebook.com" aria-label="Facebook">
          <FaFacebookF />
        </a>
        <a href="https://instagram.com" aria-label="Instagram">
          <FaInstagram />
        </a>
        <a
          href="https://www.tiktok.com/@agapetourstravel"
          aria-label="TikTok"
        >
          <FaTiktok />
        </a>
        <a
          href="https://www.youtube.com/@AgapeToursTravel"
          aria-label="YouTube"
        >
          <FaYoutube />
        </a>
        <a
          href="https://wa.me/256776135485"
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
        </a>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Agape Tours &amp; Travels.
          All Rights Reserved.
        </p>
        <span>Explore Uganda • Experience Africa</span>
      </div>
    </footer>
  );
}