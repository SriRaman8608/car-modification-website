import services from "../data/services";
import "../assets/styles/services.css";
import { useNavigate } from "react-router-dom";
import "../assets/styles/animated-gradient.css";
import { toast } from "react-toastify";
import Loader from "../components/common/Loader";
import { useState, useEffect } from "react";


function Services() {


  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    setTimeout (()=> {
      setLoading(false);
    }, 2000)
  },[]);

  if(loading){
    return <Loader/>;
  }

  const handleBooking = (service) => {

    navigate("/booking", {

      state: { service }

    });

  };



  return (

    <div className="services-page gradient-bg">


      <div className="container">


        {/* heading */}

        <div className="services-heading text-center">


          <h1>

            Our Services

          </h1>


          <p>

            Premium upgrades designed to transform your vehicle

          </p>


        </div>




        {/* service cards */}

        <div className="row">


          {

            services.map((service) => (


              <div

                key={service.id}

                className="col-lg-4 col-md-6 mb-4"

              >


                <div className="service-card">


                  {/* image */}

                  <div className="service-image">


                    <img

                      src={service.image}

                      alt={service.name}

                    />


                  </div>




                  {/* content */}

                  <div className="service-content">


                    <h3>

                      {service.name}

                    </h3>


                    <p>

                      {service.description}

                    </p>


                    <div className="service-footer">


                      <span>

                        ₹{service.price}

                      </span>
                      <button className="btn btn-outline-warning"
                        onClick={()=> navigate(`/service/${service.id}`)}
                      >
                        View Details
                      </button>


                      <button

                        className="btn btn-warning"

                        onClick={() =>
                          handleBooking(service)
                        }

                      >

                        Book Now

                      </button>


                    </div>


                  </div>



                </div>


              </div>


            ))

          }


        </div>


      </div>


    </div>

  );

}


export default Services;