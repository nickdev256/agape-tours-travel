import React from "react";
import "./Destinations.css";

import bwindi from "../assets/images/bwindi.jpg";
import jinja from "../assets/images/jinja.jpg";
import murchison from "../assets/images/murchison.jpg";
import queen from "../assets/images/queen.jpg";
import bunyonyi from "../assets/images/bunyonyi.jpg";
import sipi from "../assets/images/sipi.jpg";

import {
  FaMapMarkerAlt,
  FaUsers,
  FaArrowRight,
  FaLeaf,
  FaPaw,
  FaWater,
  FaMountain,
} from "react-icons/fa";

const destinations = [
  {
    id: 1,
    name: "Bwindi Impenetrable Forest",
    image: bwindi,
    icon: <FaPaw />,
    description:
      "Meet endangered mountain gorillas deep within Uganda's ancient rainforest.",
    visitors: "5,000+ Visitors",
  },
  {
    id: 2,
    name: "Jinja",
    image: jinja,
    icon: <FaWater />,
    description:
      "Adventure capital of East Africa and home to the Source of the Nile.",
    visitors: "3,000+ Visitors",
  },
  {
    id: 3,
    name: "Murchison Falls",
    image: murchison,
    icon: <FaMountain />,
    description:
      "Witness the world's most powerful waterfall and incredible wildlife.",
    visitors: "7,000+ Visitors",
  },
  {
    id: 4,
    name: "Queen Elizabeth National Park",
    image: queen,
    icon: <FaPaw />,
    description:
      "Discover tree-climbing lions and unforgettable safari experiences.",
    visitors: "6,000+ Visitors",
  },
  {
    id: 5,
    name: "Lake Bunyonyi",
    image: bunyonyi,
    icon: <FaWater />,
    description:
      "Relax around one of Africa's most beautiful island lakes.",
    visitors: "2,500+ Visitors",
  },
  {
    id: 6,
    name: "Sipi Falls",
    image: sipi,
    icon: <FaMountain />,
    description:
      "Explore breathtaking waterfalls, coffee tours and hiking trails.",
    visitors: "3,500+ Visitors",
  },
];

function Destinations() {
  return (
    <section className="uganda-destinations-section" id="destinations">

      <div className="uganda-section-header">

        <span className="uganda-sub-title">
          — Explore Uganda —
        </span>

        <h2 className="uganda-main-title">
          POPULAR <span>DESTINATIONS</span>
        </h2>

        <p className="uganda-header-text">
          Discover Uganda's most unforgettable places and experiences
        </p>

        <div className="uganda-divider">
          ♡
        </div>

      </div>

      <div className="uganda-destinations-grid">

        {destinations.map((destination) => (

          <div
            className="uganda-destination-card"
            key={destination.id}
          >

            <img
              src={destination.image}
              alt={destination.name}
              className="uganda-destination-image"
            />

            <div className="uganda-overlay"></div>

            <div className="uganda-location-badge">
              <FaMapMarkerAlt />
              <span>Uganda</span>
            </div>

            <div className="uganda-destination-icon">
              {destination.icon}
            </div>

            <div className="uganda-destination-content">

              <h3>{destination.name}</h3>

              <p>{destination.description}</p>

              <div className="uganda-destination-footer">

                <span className="uganda-visitors">
                  <FaUsers />
                  {destination.visitors}
                </span>

                <button className="uganda-explore-btn">

                  Explore Destination

                  <span className="uganda-arrow-circle">
                    <FaArrowRight />
                  </span>

                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="uganda-banner">

        <div className="uganda-banner-left">

          <div className="uganda-leaf-icon">
            <FaLeaf />
          </div>

          <div className="uganda-banner-text">

            <h3>
              Uganda – The Pearl of Africa
            </h3>

            <p>
              From breathtaking landscapes to rich wildlife and vibrant
              cultures, create memories that last a lifetime.
            </p>

          </div>

        </div>

        <button className="uganda-banner-btn">

          Plan Your Adventure

          <span className="uganda-arrow-circle">
            <FaArrowRight />
          </span>

        </button>

      </div>

    </section>
  );
}

export default Destinations;