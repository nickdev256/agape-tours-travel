import "./Hero.css";

import { Link } from "react-router-dom";

import heroBg from "../assets/images/h.png";
import gorilla from "../assets/images/gorilla.jpg";
import safari from "../assets/images/safari.jpg";
import waterfall from "../assets/images/waterfall.jpg";

import {
FaCompass,
FaShieldAlt,
FaLeaf,
FaSuitcaseRolling
} from "react-icons/fa";

export default function Hero() {

return (

<section className="hero">

  <div className="hero-container">

    <div className="hero-left">

      <span className="hero-tag">
        Discover
      </span>

      <h1>

        <span className="uganda">
          UGANDA'S
        </span>

        <span className="wonders">
          HIDDEN WONDERS
        </span>

      </h1>

      <h3>
        Travel with Love, Explore with Purpose
      </h3>

      <p>
        From mountain gorillas and breathtaking waterfalls
        to unforgettable safaris and cultural adventures,
        AGAPE Tour & Travel creates authentic journeys
        across the Pearl of Africa.
      </p>

      <div className="hero-buttons">

        <Link
          to="/packages"
          className="btn-primary"
        >
          Explore Tours
        </Link>

        <Link
          to="/booking"
          className="btn-secondary"
        >
          Plan My Trip
        </Link>

      </div>

    </div>

    <div className="hero-center">

      <img
        src={heroBg}
        alt="Uganda Adventure"
      />

    </div>

    <div className="hero-right">

      <div className="photo-card gorilla-card">

        <img
          src={gorilla}
          alt="Gorilla Trekking"
        />

        <span>
          Gorilla Trekking
        </span>

      </div>

      <div className="photo-card safari-card">

        <img
          src={safari}
          alt="Wildlife Safari"
        />

        <span>
          Wildlife Safaris
        </span>

      </div>

      <div className="photo-card waterfall-card">

        <img
          src={waterfall}
          alt="Waterfall Tours"
        />

        <span>
          Waterfall Tours
        </span>

      </div>

    </div>

  </div>

  <div className="hero-features">

    <div className="feature-box">
      <FaCompass />
      <div>
        <h4>Expert Local Guides</h4>
        <p>Knowledgeable local experts.</p>
      </div>
    </div>

    <div className="feature-box">
      <FaSuitcaseRolling />
      <div>
        <h4>Custom Packages</h4>
        <p>Tailor-made travel experiences.</p>
      </div>
    </div>

    <div className="feature-box">
      <FaShieldAlt />
      <div>
        <h4>Safe & Reliable</h4>
        <p>Comfort and safety guaranteed.</p>
      </div>
    </div>

    <div className="feature-box">
      <FaLeaf />
      <div>
        <h4>Eco Friendly</h4>
        <p>Sustainable tourism practices.</p>
      </div>
    </div>

  </div>

  <div className="hero-footer">

    <div className="footer-left">
      Proudly Local. Passionately Ugandan.
    </div>

    <div className="footer-right">
      Creating Memories That Last A Lifetime ❤️
    </div>

  </div>

</section>


);

}
