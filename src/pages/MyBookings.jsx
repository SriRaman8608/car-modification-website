import { useEffect, useState } from "react";

import "../assets/styles/myBookings.css";
import "../assets/styles/animated-gradient.css";


function MyBookings() {


  const [bookings, setBookings] =
    useState([]);




  useEffect(() => {


    const savedBookings =

      JSON.parse(
        localStorage.getItem("bookings")
      )

      ||

      [];


    setBookings(savedBookings);


  }, []);






  // cancel booking

  const cancelBooking = (id) => {


    const updatedBookings =


      bookings.map((booking) =>


        booking.id === id

          ?

          {
            ...booking,

            status: "Cancelled"
          }


          :

          booking


      );




    setBookings(
      updatedBookings
    );



    localStorage.setItem(

      "bookings",

      JSON.stringify(
        updatedBookings
      )

    );


  };







  return (


    <div className="my-bookings-page gradient-bg">


      <div className="container">


        <h1 className="text-center">

          My Bookings

        </h1>



        <p className="text-center subtitle">

          Manage your appointments

        </p>






        {

          bookings.length === 0

          ?

          (

            <div className="empty-booking">

              No bookings found

            </div>

          )


          :

          (


            <div className="row">


              {

                bookings.map((booking) => (



                  <div

                    key={booking.id}

                    className="col-lg-4 col-md-6 mb-4"

                  >


                    <div className="booking-history-card">



                      <div className="booking-header">


                        <h4>

                          {booking.carModel}

                        </h4>



                        <span

                          className={

                            `status ${

                              booking.status

                            }`

                          }

                        >


                          {booking.status}


                        </span>



                      </div>







                      <p>

                        📍 {booking.location}

                      </p>




                      <p>

                        📞 {booking.phone}

                      </p>




                      <p>

                        📅 {booking.date}

                      </p>








                      <div className="booking-services">


                        {

                          booking.services.map(

                            (service,index)=>(


                              <span key={index}>


                                {service}


                              </span>


                            )

                          )

                        }



                      </div>







                      {

                        booking.status !== "Cancelled"

                        &&


                        <button

                          className="cancel-btn"

                          onClick={() =>

                            cancelBooking(
                              booking.id
                            )

                          }

                        >


                          Cancel Booking


                        </button>


                      }




                    </div>


                  </div>



                ))

              }



            </div>


          )

        }




      </div>


    </div>


  );

}


export default MyBookings;