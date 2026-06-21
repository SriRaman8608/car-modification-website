import { useState } from "react";

import portfolio from "../data/portfolio";

import "../assets/styles/portfolio.css";


function Portfolio() {


  const [filter, setFilter] = useState("All");


  const [selectedIndex, setSelectedIndex] = useState(null);



  // filter images
  const filteredImages =
    filter === "All"
      ? portfolio
      : portfolio.filter(
          (item) => item.category === filter
        );



  // next image
  const nextImage = (e) => {

    e.stopPropagation();


    setSelectedIndex(
      (selectedIndex + 1)
      %
      filteredImages.length
    );

  };



  // previous image
  const prevImage = (e) => {

    e.stopPropagation();


    setSelectedIndex(

      selectedIndex === 0
        ? filteredImages.length - 1
        : selectedIndex - 1

    );

  };



  return (

    <div className="portfolio-page">


      <div className="container">


        {/* title */}
        <h1 className="text-center mb-4">

          Our Portfolio

        </h1>



        <p className="text-center portfolio-subtitle">

          Explore our latest customization projects

        </p>



        {/* filter buttons */}
        <div className="filter-buttons">


          {
            [
              "All",
              "Wrap",
              "Interior",
              "Alloy",
              "Performance"
            ].map((category) => (


              <button

                key={category}

                className={
                  filter === category
                    ? "active-filter"
                    : ""
                }

                onClick={() => {

                  setFilter(category);

                  setSelectedIndex(null);

                }}

              >

                {category}

              </button>


            ))
          }


        </div>




        {/* gallery */}
        <div className="row">


          {
            filteredImages.map(
              (item, index) => (


                <div

                  key={item.id}

                  className="col-lg-4 col-md-6 mb-4"

                >


                  <div

                    className="gallery-card portfolio-animate"

                    onClick={() =>
                      setSelectedIndex(index)
                    }

                  >


                    {/* image */}
                    <img

                      src={item.image}

                      alt={item.category}

                    />



                    {/* category overlay */}
                    <div className="gallery-overlay">


                      <span>

                        {item.category}

                      </span>


                    </div>


                  </div>


                </div>


              )
            )
          }


        </div>


      </div>





      {/* IMAGE MODAL */}

      {

        selectedIndex !== null && (


          <div

            className="image-modal"

            onClick={() =>
              setSelectedIndex(null)
            }

          >



            {/* close button */}
            <span className="close-modal">

              ×

            </span>




            {/* previous button */}
            <button

              className="modal-btn prev-btn"

              onClick={prevImage}

            >

              ‹

            </button>





            {/* modal image */}
            <img

              className="modal-image"

              src={
                filteredImages[selectedIndex]
                  .image
              }

              alt="portfolio"

              onClick={(e) =>
                e.stopPropagation()
              }

            />





            {/* next button */}
            <button

              className="modal-btn next-btn"

              onClick={nextImage}

            >

              ›

            </button>





            {/* image counter */}
            <div className="image-counter">


              {selectedIndex + 1}

              /

              {filteredImages.length}


            </div>



          </div>


        )

      }



    </div>

  );

}


export default Portfolio;