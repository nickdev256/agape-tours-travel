import "./Services.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaHotel,
  FaPlaneArrival,
  FaUserTie,
  FaCarSide,
  FaLeaf,
} from "react-icons/fa";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const icons = {
  hotel: <FaHotel />,
  airport: <FaPlaneArrival />,
  guide: <FaUserTie />,
  car: <FaCarSide />,
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      try {
        const response = await fetch(`${API_URL}/services`, {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load services."
          );
        }

        setServices(
          Array.isArray(result.services) ? result.services : []
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load services.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => controller.abort();
  }, []);

  return (
    <section className="services">
      <div className="services-header">
        <span className="services-tag">Travel Solutions</span>

        <h2>
          OUR <span>SERVICES</span>
        </h2>

        <p>
          Everything you need for a seamless and unforgettable
          Uganda adventure.
        </p>

        <div className="services-divider">
          <span></span>
          <FaLeaf />
          <span></span>
        </div>
      </div>

      {loading && <p role="status">Loading services...</p>}

      {!loading && error && <p role="alert">{error}</p>}

      {!loading && !error && services.length === 0 && (
        <p>No services are available right now.</p>
      )}

      {!loading && !error && services.length > 0 && (
        <div className="services-grid">
          {services.map((service) => {
            const internalLink =
              typeof service.link_path === "string" &&
              /^\/(?!\/)/.test(service.link_path)
                ? service.link_path
                : null;

            return (
              <article className="service-card" key={service.id}>
                <div className="service-image">
                  <img
                    src={service.image_url}
                    alt={service.title}
                    loading="lazy"
                  />
                </div>

                {icons[service.icon] && (
                  <div className="service-icon">
                    {icons[service.icon]}
                  </div>
                )}

                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  {internalLink && (
                    <Link
                      to={internalLink}
                      className="service-btn"
                    >
                      Learn More
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}