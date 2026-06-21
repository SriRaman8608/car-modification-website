import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function PortfolioPreview() {

  const portfolioItems = [

    {
      id: 1,
      title: "Custom Wrap",

      images: [
        "/images/wrapmodels1.jpg",
        "/images/wrapmodels2.jpg",
        "/images/wrapmodels3.jpg",
        "/images/wrapmodels4.jpg",
      ],
    },

    {
      id: 2,
      title: "Luxury Interior",

      images: [
        "/images/custominterior1.png",
        "/images/custominterior2.jpg",
        "/images/custominterior3.jpg",
        "/images/custominterior4.jpg",
      ],
    },

    {
      id: 3,
      title: "Custom Alloy Setup",

      images: [
        "/images/customalloy1.jpg",
        "/images/customalloy2.jpg",
        "/images/customalloy3.jpg",
        "/images/customalloy4.jpg",
      ],
    },

    {
      id: 4,
      title: "Performance Tuning",

      images: [
        "/images/performancetune1.jpg",
        "/images/performancetune2.jpg",
        "/images/performancetune3.jpg",
        "/images/performancetune4.jpg",
      ],
    },

  ];

  // current image indexes
  const [currentIndexes, setCurrentIndexes] = useState(
    portfolioItems.map(() => 0)
  );

  // slideshow effect
  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentIndexes((prevIndexes) =>

        prevIndexes.map((current, index) => {

          const totalImages =
            portfolioItems[index].images.length;

          return (current + 1) % totalImages;

        })

      );

    }, 2500);

    return () => clearInterval(interval);

  }, []);

  return (

    <section className="portfolio-preview">

      <div className="container">

        {/* heading */}
        <div className="section-heading text-center">

          <h2>
            Our Portfolio
          </h2>

          <p>
            Explore some of our premium customization projects
          </p>

        </div>

        {/* portfolio grid */}
        <div className="row">

          {portfolioItems.map((item, index) => (

            <div
              key={item.id}
              className="col-lg-6 mb-4"
            >

              <div className="portfolio-card">

                {/* slideshow image */}
                <img
                  src={item.images[currentIndexes[index]]}
                  alt={item.title}
                />

                {/* overlay */}
                <div className="portfolio-overlay">

                  <h4>
                    {item.title}
                  </h4>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* button */}
        <div className="text-center mt-4">

          <Link
            to="/portfolio"
            className="btn btn-warning px-5 py-2"
          >

            View Full Portfolio

          </Link>

        </div>

      </div>

    </section>
  );
}

export default PortfolioPreview;