import "./GalleryPage.css";

export default function GalleryPage() {

  const gallery = [
    { title: "Gorilla Trekking", size: "tall" },
    { title: "Wildlife Safari", size: "" },
    { title: "Jinja Adventure", size: "wide" },
    { title: "Lake Bunyonyi", size: "" },
    { title: "Sipi Falls", size: "tall" },
    { title: "Cultural Tours", size: "" },
    { title: "Mountain Escapes", size: "" },
    { title: "Luxury Safaris", size: "wide" }
  ];

  return (

    <section className="gallery-page">

      {/* HERO */}

      <div className="gallery-hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span>
            EXPLORE UGANDA
          </span>

          <h1>
            Travel Gallery
          </h1>

          <p>
            Capturing unforgettable moments, breathtaking landscapes and incredible adventures across Uganda.
          </p>

        </div>

      </div>

      {/* STATS */}

      <div className="gallery-stats">

        <div className="stat-card">
          <h2>500+</h2>
          <p>Travel Photos</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Destinations</p>
        </div>

        <div className="stat-card">
          <h2>1000+</h2>
          <p>Happy Travelers</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Adventure</p>
        </div>

      </div>

      {/* FILTERS */}

      <div className="gallery-filter">

        <button className="active">
          All
        </button>

        <button>
          Wildlife
        </button>

        <button>
          Nature
        </button>

        <button>
          Adventure
        </button>

        <button>
          Culture
        </button>

      </div>

      {/* MASONRY GALLERY */}

      <div className="masonry-gallery">

        {gallery.map((item,index)=>(

          <div
            key={index}
            className={`gallery-box ${item.size}`}
          >

            <div className="gallery-placeholder">

              <span>
                PHOTO
              </span>

            </div>

            <div className="gallery-overlay">

              <h3>
                {item.title}
              </h3>

              <button>
                View Gallery
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* FEATURED */}

      <div className="featured-banner">

        <div className="featured-content">

          <span>
            AGAPE TOURS AND TRAVEL 
          </span>

          <h2>
            Every Journey Has A Story Worth Remembering
          </h2>

          <p>
            Discover wildlife, waterfalls, culture, mountains and unforgettable safari experiences.
          </p>

          <button>
            Explore More
          </button>

        </div>

      </div>

    </section>

  );

}