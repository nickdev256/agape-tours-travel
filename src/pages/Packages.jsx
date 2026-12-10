import "./Packages.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaCalendarAlt,
  FaCar,
  FaUserTie,
  FaBed,
  FaCamera,
  FaPaw,
  FaWater,
  FaMountain,
  FaGlobeAfrica,
} from "react-icons/fa";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const icons = {
  paw: <FaPaw />,
  water: <FaWater />,
  mountain: <FaMountain />,
  globe: <FaGlobeAfrica />,
};

const formatPrice = (price) =>
  `UGX ${Number(price).toLocaleString("en-UG")}`;

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPackages() {
      try {
        const response = await fetch(`${API_URL}/packages`, {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load tour packages."
          );
        }

        setPackages(
          Array.isArray(result.packages) ? result.packages : []
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            err.message || "Unable to load tour packages."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPackages();

    return () => controller.abort();
  }, []);

  const heroImageUrl = packages[0]?.image_url;

  return (
    <section className="packages-page">
      <div
        className="packages-hero"
        style={
          heroImageUrl
            ? { backgroundImage: `url("${heroImageUrl}")` }
            : undefined
        }
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span>EXPLORE UGANDA</span>
          <h1>
            Tour
            <br />
            Packages
          </h1>
          <p>Choose your next unforgettable adventure</p>
        </div>
      </div>

      <div className="packages-heading">
        <div className="heading-line"></div>
        <h2>POPULAR PACKAGES</h2>
        <div className="heading-line"></div>
      </div>

      {loading && (
        <p role="status">Loading tour packages...</p>
      )}

      {!loading && error && (
        <p role="alert">{error}</p>
      )}

      {!loading && !error && packages.length === 0 && (
        <p>No tour packages are available right now.</p>
      )}

      {!loading && !error && packages.length > 0 && (
        <div className="packages-grid">
          {packages.map((item) => (
            <article className="package-card" key={item.id}>
              <div className="package-image">
                {item.image_url && (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    loading="lazy"
                  />
                )}
              </div>

              <div className="package-content">
                {icons[item.icon] && (
                  <div className="package-icon">
                    {icons[item.icon]}
                  </div>
                )}

                <h3>{item.title}</h3>

                <div className="duration">
                  <FaCalendarAlt />
                  {item.duration}
                </div>

                <div className="price">
                  {formatPrice(item.price_ugx)}
                </div>

                <div className="package-features">
                  {item.transport_included && (
                    <div>
                      <FaCar /> Transport Included
                    </div>
                  )}

                  {item.tour_guide && (
                    <div>
                      <FaUserTie /> Tour Guide
                    </div>
                  )}

                  {item.accommodation && (
                    <div>
                      <FaBed /> Accommodation
                    </div>
                  )}

                  {item.photography_stops && (
                    <div>
                      <FaCamera /> Photography Stops
                    </div>
                  )}
                </div>

                <Link
                  to={`/booking?package=${encodeURIComponent(
                    item.slug
                  )}`}
                  className="book-btn"
                >
                  BOOK PACKAGE <FaArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="packages-cta">
        <h2>Ready For Your Next Adventure?</h2>

        <p>
          Let us help you create unforgettable memories
          across Uganda.
        </p>

        <Link to="/booking" className="cta-btn">
          BOOK NOW <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}