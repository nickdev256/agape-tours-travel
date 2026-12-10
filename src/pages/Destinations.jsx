import "./Destinations.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaMapMarkerAlt,
  FaArrowRight,
  FaPaw,
  FaWater,
  FaMountain,
  FaSpinner
} from "react-icons/fa";

import heroImage from "../assets/images/destinations-hero.jpg";


// ======================================================
// BACKEND API
// ======================================================

const API_URL = "http://localhost:5000/api";


// ======================================================
// DESTINATION ICONS
// ======================================================

const getDestinationIcon = (icon) => {

  switch (icon) {

    case "water":
      return <FaWater />;

    case "mountain":
      return <FaMountain />;

    case "paw":
    default:
      return <FaPaw />;

  }

};


// ======================================================
// DESTINATIONS COMPONENT
// ======================================================

export default function Destinations() {

  // ====================================================
  // STATE
  // ====================================================

  const [destinations, setDestinations] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // ====================================================
  // FETCH DESTINATIONS
  // ====================================================

  useEffect(() => {

    const fetchDestinations = async () => {

      try {

        setLoading(true);

        setError("");

        const response = await fetch(
          `${API_URL}/destinations`
        );

        if (!response.ok) {

          throw new Error(
            "Failed to load destinations."
          );

        }

        const data = await response.json();

        if (!data.success) {

          throw new Error(
            data.message ||
            "Unable to load destinations."
          );

        }

        setDestinations(
          data.destinations || []
        );

      } catch (err) {

        console.error(
          "Destinations Error:",
          err
        );

        setError(
          err.message ||
          "Unable to load destinations."
        );

      } finally {

        setLoading(false);

      }

    };

    fetchDestinations();

  }, []);


  // ====================================================
  // RETRY
  // ====================================================

  const handleRetry = () => {

    window.location.reload();

  };


  // ====================================================
  // PAGE
  // ====================================================

  return (

    <section className="destinations-page">


      {/* =================================================
          HERO
      ================================================= */}

      <div
        className="destinations-hero"
        style={{
          backgroundImage:
            `url(${heroImage})`
        }}
      >

        <div className="hero-overlay"></div>


        <div className="hero-content">

          <span>
            EXPLORE UGANDA
          </span>


          <h1>
            Discover
            <br />
            Uganda
          </h1>


          <p>
            Explore • Experience • Remember
          </p>


          <Link
            to="/booking"
            className="hero-btn"
          >
            BOOK YOUR ADVENTURE
          </Link>

        </div>

      </div>



      {/* =================================================
          SECTION TITLE
      ================================================= */}

      <div className="destinations-heading">

        <div className="heading-line"></div>


        <h2>
          OUR DESTINATIONS
        </h2>


        <div className="heading-line"></div>

      </div>



      {/* =================================================
          LOADING STATE
      ================================================= */}

      {loading && (

        <div className="destinations-loading">

          <FaSpinner
            className="loading-spinner"
          />

          <p>
            Loading destinations...
          </p>

        </div>

      )}



      {/* =================================================
          ERROR STATE
      ================================================= */}

      {!loading && error && (

        <div className="destinations-error">

          <h3>
            Unable to Load Destinations
          </h3>


          <p>
            {error}
          </p>


          <button
            type="button"
            onClick={handleRetry}
          >
            TRY AGAIN
          </button>

        </div>

      )}



      {/* =================================================
          EMPTY STATE
      ================================================= */}

      {!loading &&
        !error &&
        destinations.length === 0 && (

          <div className="destinations-empty">

            <h3>
              No Destinations Available
            </h3>


            <p>
              Our travel destinations are
              currently being updated.
            </p>

          </div>

      )}



      {/* =================================================
          DESTINATIONS GRID
      ================================================= */}

      {!loading &&
        !error &&
        destinations.length > 0 && (

          <div className="destinations-grid">

            {destinations.map(
              (destination) => (

                <article
                  key={destination.id}
                  className="destination-card"
                >


                  {/* =====================================
                      IMAGE
                  ===================================== */}

                  <div className="card-image">

                    {destination.image_url ? (

                      <img
                        src={destination.image_url}
                        alt={destination.name}
                        loading="lazy"
                      />

                    ) : (

                      <div className="image-placeholder">

                        <FaMapMarkerAlt />

                      </div>

                    )}

                  </div>



                  {/* =====================================
                      CARD CONTENT
                  ===================================== */}

                  <div className="card-content">


                    {/* ICON */}

                    <div className="destination-icon">

                      {getDestinationIcon(
                        destination.icon
                      )}

                    </div>



                    {/* NAME */}

                    <h3>
                      {destination.name}
                    </h3>



                    {/* LOCATION */}

                    {destination.location && (

                      <div className="location">

                        <FaMapMarkerAlt />

                        <span>
                          {destination.location}
                        </span>

                      </div>

                    )}



                    {/* DESCRIPTION */}

                    <p>

                      {destination.short_description ||
                        destination.description ||
                        "Discover this amazing destination with Agape Tours & Travel."
                      }

                    </p>



                    {/* CATEGORY */}

                    {destination.category && (

                      <div className="destination-category">

                        {destination.category}

                      </div>

                    )}



                    {/* VIEW TOUR */}

                    <Link
                      to={`/destinations/${destination.slug}`}
                      className="tour-btn"
                    >

                      VIEW TOUR

                      <FaArrowRight />

                    </Link>

                  </div>

                </article>

              )
            )}

          </div>

      )}



      {/* =================================================
          BOTTOM CTA
      ================================================= */}

      <div className="destinations-cta">

        <div className="cta-content">

          <span>
            AGAPE TOURS &amp; TRAVEL
          </span>


          <h2>
            Ready to Explore Uganda?
          </h2>


          <p>
            Let us create an unforgettable
            travel experience for you.
          </p>

        </div>


        <Link
          to="/booking"
          className="cta-btn"
        >

          BOOK YOUR ADVENTURE

          <FaArrowRight />

        </Link>

      </div>


    </section>

  );

}