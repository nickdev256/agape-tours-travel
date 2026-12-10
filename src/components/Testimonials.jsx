import "./Testimonials.css";

import {
FaStar,
FaQuoteLeft,
FaLeaf,
FaShieldAlt,
FaHeart,
FaHeadset,
FaAward,
FaMapMarkerAlt,
FaPlane
} from "react-icons/fa";

const testimonials = [
{
name: "Sarah Johnson",
country: "United Kingdom",
icon: <FaAward />,
review:
"Our safari experience exceeded every expectation. The guides were exceptional and the accommodation was amazing."
},

{
name: "Michael Brown",
country: "Canada",
icon: <FaPlane />,
review:
"From airport pickup to gorilla trekking, everything was perfectly organized. The team made our trip stress-free."
},

{
name: "Grace Nankya",
country: "Uganda",
icon: <FaMapMarkerAlt />,
review:
"Professional service, beautiful destinations and unforgettable memories. We loved every moment of our trip."
}
];

export default function Testimonials() {
return ( <section className="testimonials">

```
  <div className="testimonials-header">

    <span className="testimonials-tag">
      Happy Travelers
    </span>

    <h2>
      TRAVELER <span>STORIES</span>
    </h2>

    <p>
      Real stories from amazing travelers who explored Uganda with us.
    </p>

    <div className="divider">
      <span></span>
      <FaLeaf />
      <span></span>
    </div>

  </div>

  <div className="testimonial-grid">

    {testimonials.map((item,index)=>(

      <div
        className="testimonial-card"
        key={index}
      >

        <div className="quote-circle">
          <FaQuoteLeft />
        </div>

        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>

        <p className="review">
          {item.review}
        </p>

        <div className="card-divider">
          <span></span>
          <FaLeaf />
          <span></span>
        </div>

        <div className="client">

          <div className="client-icon">
            {item.icon}
          </div>

          <div>

            <h4>{item.name}</h4>

            <span>
              <FaMapMarkerAlt />
              {item.country}
            </span>

          </div>

        </div>

      </div>

    ))}

  </div>

  <div className="trust-bar">

    <div className="trust-item">
      <FaShieldAlt />
      <span>Trusted by Thousands</span>
    </div>

    <div className="trust-item">
      <FaAward />
      <span>Top Rated Experiences</span>
    </div>

    <div className="trust-item">
      <FaHeart />
      <span>Memories That Last</span>
    </div>

    <div className="trust-item">
      <FaHeadset />
      <span>24/7 Customer Support</span>
    </div>

  </div>

</section>


);
}
