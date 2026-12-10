import "./SearchBox.css";

import { Link } from "react-router-dom";

import {
FaMapMarkerAlt,
FaCalendarAlt,
FaUsers,
FaSearch,
FaShieldAlt,
FaHeadset,
FaLeaf,
FaCheckCircle
} from "react-icons/fa";

export default function SearchBox() {

return (

<section className="search-section">

  <div className="search-overlay"></div>

  <div className="search-header">

    <span className="search-tag">
      Plan Your Journey
    </span>

    <h2>
      FIND YOUR <span>DREAM TRIP</span>
    </h2>

    <p>
      Search and discover amazing destinations
      and experiences across Uganda.
    </p>

    <div className="search-divider">

      <span></span>

      <FaLeaf />

      <span></span>

    </div>

  </div>

  <div className="search-card">

    <div className="search-input">

      <div className="search-icon">
        <FaMapMarkerAlt />
      </div>

      <div>

        <label>
          Destination
        </label>

        <input
          type="text"
          placeholder="Choose Destination"
        />

      </div>

    </div>

    <div className="search-input">

      <div className="search-icon">
        <FaCalendarAlt />
      </div>

      <div>

        <label>
          Check-In Date
        </label>

        <input type="date" />

      </div>

    </div>

    <div className="search-input">

      <div className="search-icon">
        <FaUsers />
      </div>

      <div>

        <label>
          Travelers
        </label>

        <select>

          <option>
            Travelers
          </option>

          <option>
            1 Person
          </option>

          <option>
            2 People
          </option>

          <option>
            Family
          </option>

          <option>
            Group Tour
          </option>

        </select>

      </div>

    </div>

    <Link
      to="/booking"
      className="search-btn"
    >

      <FaSearch />

      Search Tours

    </Link>

  </div>

  <div className="search-features">

    <div className="feature">

      <div className="feature-icon">
        <FaCheckCircle />
      </div>

      <div>

        <h4>
          Best Price Guarantee
        </h4>

        <p>
          Get the best prices and amazing
          travel deals.
        </p>

      </div>

    </div>

    <div className="feature">

      <div className="feature-icon">
        <FaShieldAlt />
      </div>

      <div>

        <h4>
          Trusted & Safe
        </h4>

        <p>
          Your safety and comfort are
          our top priority.
        </p>

      </div>

    </div>

    <div className="feature">

      <div className="feature-icon">
        <FaHeadset />
      </div>

      <div>

        <h4>
          24/7 Support
        </h4>

        <p>
          We are here to help anytime,
          anywhere.
        </p>

      </div>

    </div>

    <div className="feature">

      <div className="feature-icon">
        <FaLeaf />
      </div>

      <div>

        <h4>
          Local Expertise
        </h4>

        <p>
          Experience Uganda with local
          travel experts.
        </p>

      </div>

    </div>

  </div>

  <div className="bottom-wave"></div>

</section>


);

}
