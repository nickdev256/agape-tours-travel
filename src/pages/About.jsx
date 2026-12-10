import "./About.css";

import { Link } from "react-router-dom";

import {
  FaBullseye,
  FaEye,
  FaCompass,
  FaShieldAlt,
  FaLeaf,
  FaAward,
  FaCar,
  FaGlobeAfrica,
  FaUsers,
  FaSuitcaseRolling,
  FaMapMarkerAlt,
  FaHeadset,
  FaFacebookF,
  FaLinkedinIn
} from "react-icons/fa";

import heroImage from "../assets/images/about-hero.jpg";
import safariImage from "../assets/images/about-safari.jpg";

import team1 from "../assets/images/team1.jpg";
import team2 from "../assets/images/team2.jpg";
import team3 from "../assets/images/team3.jpg";
import team4 from "../assets/images/team4.jpg";

export default function About() {

  return (

    <section className="about-page">

      {/* HERO */}

      <div
        className="about-hero"
        style={{
          backgroundImage: `url(${heroImage})`
        }}
      >

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-tag">
            ABOUT US
          </span>

          <h1>
            Agape
            <br />
            Tour & Travel
          </h1>

          <h3>
            Travel With Love • Explore With Purpose
          </h3>

          <p>
            We create unforgettable journeys across Uganda
            and East Africa with passion, professionalism
            and a heart for adventure.
          </p>

          <Link
            to="/booking"
            className="hero-btn"
          >
            BOOK YOUR ADVENTURE
          </Link>

        </div>

      </div>

      {/* WHO WE ARE */}

      <div className="about-intro">

        <div className="intro-image">

          <img
            src={safariImage}
            alt="Safari Adventure"
          />

        </div>

        <div className="intro-content">

          <span>
            WHO WE ARE
          </span>

          <h2>
            Discover Uganda
            Through Experts
          </h2>

          <p>
            Agape Tour & Travel is a premier Ugandan
            tour company specializing in safaris,
            gorilla trekking, cultural tours,
            luxury holidays and adventure experiences.
          </p>

          <p>
            We are passionate about showcasing the
            beauty of Uganda while delivering safe,
            comfortable and memorable travel experiences.
          </p>

          <div className="intro-features">

            <div>
              <FaUsers />
              Professional Guides
            </div>

            <div>
              <FaShieldAlt />
              Safe Travel
            </div>

            <div>
              <FaGlobeAfrica />
              Local Expertise
            </div>

          </div>

        </div>

      </div>

      {/* MISSION & VISION */}

      <div className="mission-vision">

        <div className="mission-card">

          <div className="mission-icon">
            <FaBullseye />
          </div>

          <div>

            <h4>
              OUR MISSION
            </h4>

            <p>
              To deliver unforgettable travel
              experiences through professionalism,
              safety, quality service and a deep
              commitment to sustainable tourism.
            </p>

          </div>

        </div>

        <div className="mission-card">

          <div className="vision-icon">
            <FaEye />
          </div>

          <div>

            <h4>
              OUR VISION
            </h4>

            <p>
              To become East Africa's most trusted
              and preferred tourism company known
              for excellence and authenticity.
            </p>

          </div>

        </div>

      </div>

      {/* STATS */}

      <div className="about-stats">

        <div className="stat">

          <FaUsers />

          <div>

            <h3>
              1000+
            </h3>

            <p>
              Happy Travelers
            </p>

          </div>

        </div>

        <div className="stat">

          <FaSuitcaseRolling />

          <div>

            <h3>
              50+
            </h3>

            <p>
              Tour Packages
            </p>

          </div>

        </div>

        <div className="stat">

          <FaMapMarkerAlt />

          <div>

            <h3>
              10+
            </h3>

            <p>
              Destinations
            </p>

          </div>

        </div>

        <div className="stat">

          <FaHeadset />

          <div>

            <h3>
              24/7
            </h3>

            <p>
              Customer Support
            </p>

          </div>

        </div>

      </div>

      {/* WHY CHOOSE US */}

     <div className="section-title">
  <span>WHY CHOOSE US</span>


        <div className="why-grid">

          <div className="why-card">
            <FaCompass />
            <h4>Expert Guides</h4>
          </div>

          <div className="why-card">
            <FaShieldAlt />
            <h4>Safe & Secure</h4>
          </div>

          <div className="why-card">
            <FaLeaf />
            <h4>Eco Tourism</h4>
          </div>

          <div className="why-card">
            <FaAward />
            <h4>Quality Service</h4>
          </div>

          <div className="why-card">
            <FaCar />
            <h4>Comfortable Transport</h4>
          </div>

          <div className="why-card">
            <FaGlobeAfrica />
            <h4>Local Experts</h4>
          </div>

        </div>

      </div>

      {/* TEAM */}

      <div className="section-title">
  <span>MEET OUR TEAM</span>


        <div className="team-grid">

          <div className="team-card">

            <img src={team1} alt="" />

            <h3>
              ACHOM PHIONA
            </h3>

            <p>
              Managing Director
            </p>

            <div className="team-socials">
              <FaFacebookF />
              <FaLinkedinIn />
            </div>

          </div>

          <div className="team-card">

            <img src={team2} alt="" />

            <h3>
              Sarah Nalubega
            </h3>

            <p>
              Tour Consultant
            </p>

            <div className="team-socials">
              <FaFacebookF />
              <FaLinkedinIn />
            </div>

          </div>

          <div className="team-card">

            <img src={team3} alt="" />

            <h3>
              David Kato
            </h3>

            <p>
              Safari Guide
            </p>

            <div className="team-socials">
              <FaFacebookF />
              <FaLinkedinIn />
            </div>

          </div>

          <div className="team-card">

            <img src={team4} alt="" />

            <h3>
              NICHOLAS SSENTONGO 
            </h3>

            <p>
              Operations Manager
            </p>

            <div className="team-socials">
              <FaFacebookF />
              <FaLinkedinIn />
            </div>

          </div>

        </div>

      </div>

      {/* TESTIMONIALS */}

      <div className="section-title">
  <span>WHAT OUR TRAVELERS SAY</span>

        <div className="testimonial-grid">

          <div className="testimonial-card">

            <h4>
              ★★★★★
            </h4>

            <p>
              Our safari with Agape Tour & Travel
              was absolutely amazing. The guides
              were knowledgeable and friendly.
            </p>

            <span>
              — Emily R.
            </span>

          </div>

          <div className="testimonial-card">

            <h4>
              ★★★★★
            </h4>

            <p>
              Everything was perfectly organized
              and exceeded our expectations.
            </p>

            <span>
              — Mark T.
            </span>

          </div>

          <div className="testimonial-card">

            <h4>
              ★★★★★
            </h4>

            <p>
              Gorilla trekking was a dream come
              true. An unforgettable experience.
            </p>

            <span>
              — Sophie L.
            </span>

          </div>

        </div>

      </div>

      {/* CTA */}

      <div className="about-cta">

        <div className="cta-content">

          <h2>
            READY FOR YOUR NEXT ADVENTURE?
          </h2>

          <p>
            Let us create memories that last a lifetime.
          </p>

        </div>

        <Link
          to="/booking"
          className="cta-btn"
        >
          BOOK YOUR ADVENTURE
        </Link>

      </div>

    </section>

  );

}