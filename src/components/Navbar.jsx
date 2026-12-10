import "./Navbar.css";
import logo from "../assets/images/logo5.jpeg";

import {
  FaPhoneAlt,
  FaBars,
  FaTimes
} from "react-icons/fa";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <nav className="navbar">

      <div className="nav-container">

        {/* LOGO */}

        <div className="nav-logo">

          <Link to="/">

            <img
              src={logo}
              alt="AGAPE Tour & Travel"
            />

          </Link>

        </div>

        {/* NAVIGATION */}

        <ul
          className={
            menuOpen
              ? "nav-links active"
              : "nav-links"
          }
        >

          <li>

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

          </li>

          <li>

            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
            >
              About Us
            </Link>

          </li>

          <li>

            <Link
              to="/packages"
              onClick={() => setMenuOpen(false)}
            >
              Tours
            </Link>

          </li>

          <li>

            <Link
              to="/destinations"
              onClick={() => setMenuOpen(false)}
            >
              Destinations
            </Link>

          </li>

          <li>

            <Link
              to="/gallery"
              onClick={() => setMenuOpen(false)}
            >
              Gallery
            </Link>

          </li>

          <li>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>

          </li>

        </ul>

        {/* RIGHT SIDE */}

        <div className="nav-right">

          <div className="phone">

            <FaPhoneAlt />

            <span>
              +256 767 404 595
            </span>

          </div>

          <Link
            to="/booking"
            className="book-btn"
          >
            Book Now
          </Link>

          <div
            className="menu-icon"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >

            {menuOpen
              ? <FaTimes />
              : <FaBars />
            }

          </div>

        </div>

      </div>

    </nav>

  );

}