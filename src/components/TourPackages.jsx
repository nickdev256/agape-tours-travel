import "./TourPackages.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaCalendarAlt,
  FaCrown,
  FaGlobeAfrica,
  FaLeaf,
  FaMountain,
  FaPaw,
  FaWater,
} from "react-icons/fa";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const icons = {
  paw: FaPaw,
  water: FaWater,
  mountain: FaMountain,
  globe: FaGlobeAfrica,
  crown: FaCrown,
};

const allowedAccents = new Set(["green", "blue", "gold"]);

function formatPrice(value) {
  const amount = Number(value);

  return Number.isFinite(amount)
    ? `UGX ${amount.toLocaleString("en-UG")}`
    : "Contact us for pricing";
}

export default function TourPackages() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadTours() {
      try {
        setError("");

        const response = await fetch(`${API_URL}/packages`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load tour packages.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(
            result.message || "Unable to load tour packages."
          );
        }

        const packages = Array.isArray(result.packages)
          ? result.packages
          : [];

        // Both pages use the same database records.
        // If featured is available, display featured packages here.
        // Until that field is added, display the first three.
        const hasFeaturedField = packages.some(
          (item) => typeof item.featured === "boolean"
        );

        const homepagePackages = hasFeaturedField
          ? packages.filter((item) => item.featured)
          : packages.slice(0, 3);

        if (!controller.signal.aborted) {
          setTours(homepagePackages);
        }
      } catch (err) {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          setError(err.message || "Unable to load tour packages.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadTours();

    return () => controller.abort();
  }, []);

  return (
    <section className="tour-packages">
      <div className="packages-leaf packages-leaf-left" />
      <div className="packages-dots" />

      <div className="packages-bottom-lines">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="packages-bottom-leaves" />

      <div className="packages-header">
        <div className="packages-script">
          Discover Uganda
        </div>

        <h2>
          TOUR <span>PACKAGES</span>
        </h2>

        <p>
          Carefully crafted experiences designed to showcase
          <br className="desktop-break" />
          the very best of Uganda
        </p>

        <div className="packages-divider">
          <span />
          <FaLeaf aria-hidden="true" />
          <span />
        </div>
      </div>

      {loading && (
        <p role="status" className="packages-loading">
          Loading tour packages...
        </p>
      )}

      {!loading && error && (
        <p role="alert" className="packages-error">
          {error}
        </p>
      )}

      {!loading && !error && tours.length === 0 && (
        <p className="packages-empty">
          No tour packages are available yet.
        </p>
      )}

      {!loading && !error && tours.length > 0 && (
        <div className="packages-grid">
          {tours.map((tour) => {
            const Icon = icons[tour.icon];
            const accent = allowedAccents.has(tour.accent)
              ? tour.accent
              : "green";

            return (
              <article
                className={`package-card ${accent}`}
                key={tour.id}
              >
                <div className="package-image">
                  {tour.image_url && (
                    <img
                      src={tour.image_url}
                      alt={tour.title}
                      loading="lazy"
                    />
                  )}

                  <div className="image-overlay" />

                  {tour.duration && (
                    <div className="days-badge">
                      <FaCalendarAlt aria-hidden="true" />
                      <span>{tour.duration}</span>
                    </div>
                  )}
                </div>

                <div className="package-body">
                  {Icon && (
                    <div className="package-icon">
                      <Icon aria-hidden="true" />
                    </div>
                  )}

                  <h3>{tour.title}</h3>
                  <div className="title-line" />

                  <p>{tour.description}</p>

                  <div className="card-divider" />

                  <div className="package-footer">
                    <div className="package-price">
                      <span>From</span>
                      <strong>
                        {formatPrice(tour.price_ugx)}
                      </strong>
                    </div>

                    <Link
                      to={
                        tour.slug
                          ? `/booking?package=${encodeURIComponent(
                              tour.slug
                            )}`
                          : "/booking"
                      }
                      className="book-now-btn"
                    >
                      <span>Book Now</span>
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="packages-cta">
        <Link
          to="/packages"
          className="view-packages-btn"
        >
          <FaLeaf aria-hidden="true" />
          <span>Explore All Packages</span>
          <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}