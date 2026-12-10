import "./Gallery.css";
import { Link } from "react-router-dom";

import {
  FaLeaf,
  FaPlus,
  FaMapMarkerAlt,
  FaArrowRight,
  FaCamera
} from "react-icons/fa";

import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";
import gallery4 from "../assets/images/gallery4.jpg";
import gallery5 from "../assets/images/gallery5.jpg";
import gallery6 from "../assets/images/gallery6.jpg";

export default function Gallery() {

  const galleryItems = [
    {
      image: gallery1,
      location: "Murchison Falls",
      title: "Nature's Majesty"
    },

    {
      image: gallery2,
      location: "Bwindi Impenetrable",
      title: "Gorilla Trekking"
    },

    {
      image: gallery3,
      location: "Queen Elizabeth NP",
      title: "Wildlife Safari"
    },

    {
      image: gallery4,
      location: "Lake Bunyonyi",
      title: "Serenity & Calm"
    },

    {
      image: gallery5,
      location: "Sipi Falls",
      title: "Adventure Awaits"
    },

    {
      image: gallery6,
      location: "Cultural Experiences",
      title: "Our Rich Heritage"
    }
  ];

  return (
    <section className="gallery">

      <div className="gallery-header">

        <span className="gallery-tag">
          Explore Uganda
        </span>

        <h2>
          TRAVEL <span>GALLERY</span>
        </h2>

        <p>
          A glimpse into the breathtaking moments and beautiful destinations.
        </p>

        <div className="gallery-divider">
          <span></span>
          <FaLeaf />
          <span></span>
        </div>

      </div>

      <div className="gallery-grid">

        {galleryItems.map((item,index)=>(

          <div
            className={`gallery-card card-${index+1}`}
            key={index}
          >

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="gallery-overlay">

              <div className="gallery-plus">
                <FaPlus />
              </div>

              <div className="gallery-content">

                <span>
                  <FaMapMarkerAlt />
                  {item.location}
                </span>

                <h3>
                  {item.title}
                </h3>

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="gallery-banner">

        <div className="banner-left">

          <div className="camera-icon">
            <FaCamera />
          </div>

          <div>

            <h3>
              Discover More Hidden Wonders
            </h3>

            <p>
              Explore our full gallery and get inspired for your next adventure.
            </p>

          </div>

        </div>

        <Link
          to="/gallery"
          className="gallery-btn"
        >

          VIEW FULL GALLERY



        </Link>

      </div>

    </section>
  );
}