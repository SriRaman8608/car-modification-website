import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import services from "../data/services";

import "../assets/styles/booking.css";
import "../assets/styles/animated-gradient.css";

import { toast } from "react-toastify";

function Booking() {

  const location = useLocation();

  const navigate = useNavigate();

  const selectedService =
    location.state?.service;

  const [formData, setFormData] = useState({

    name: "",

    phone: "",

    location: "",

    carModel: "",

    date: "",

    services: selectedService
      ? [selectedService.name]
      : []

  });

  // Protect booking page
  useEffect(() => {

    const loggedIn =
      localStorage.getItem(
        "isLoggedIn"
      );

    if (!loggedIn) {

      toast.error(
        "Please login before booking"
      );

      navigate("/login");

    }

  }, [navigate]);



  // Input change
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };



  // Multiple service selection
  const handleServiceToggle =
    (serviceName) => {

      const alreadySelected =
        formData.services.includes(
          serviceName
        );

      if (alreadySelected) {

        setFormData({

          ...formData,

          services:
            formData.services.filter(

              (item) =>
                item !== serviceName

            )

        });

      } else {

        setFormData({

          ...formData,

          services: [

            ...formData.services,

            serviceName

          ]

        });

      }

    };



  // Submit booking
  const handleSubmit = (e) => {

    e.preventDefault();

    if (

      !formData.name ||

      !formData.phone ||

      !formData.location ||

      !formData.carModel ||

      !formData.date ||

      formData.services.length === 0

    ) {

      toast.error(
        "Please fill all fields"
      );

      return;

    }



    // Previous bookings
    const existingBookings =

      JSON.parse(

        localStorage.getItem(
          "bookings"
        )

      ) || [];



    // New booking
    const newBooking = {

      id: Date.now(),

      status: "Pending",

      ...formData

    };



    // Save booking
    localStorage.setItem(

      "bookings",

      JSON.stringify([

        ...existingBookings,

        newBooking

      ])

    );

    console.log(newBooking);

    toast.success(
      "Booking submitted successfully!"
    );



    // Reset form
    setFormData({

      name: "",

      phone: "",

      location: "",

      carModel: "",

      date: "",

      services: selectedService
        ? [selectedService.name]
        : []

    });

  };

  return (

    <div className="booking-page gradient-bg">

      <div className="container">

        <div className="booking-card mx-auto col-lg-8">

          <h1>

            Book Appointment

          </h1>

          <form

            onSubmit={handleSubmit}

            className="row g-4"

          >

            {/* Name */}

            <div className="col-md-6">

              <label className="form-label">

                Name

              </label>

              <input

                type="text"

                className="form-control"

                name="name"

                placeholder="Enter your name"

                value={formData.name}

                onChange={handleChange}

              />

            </div>



            {/* Phone */}

            <div className="col-md-6">

              <label className="form-label">

                Phone

              </label>

              <input

                type="text"

                className="form-control"

                name="phone"

                placeholder="Enter your phone number"

                value={formData.phone}

                onChange={handleChange}

              />

            </div>



            {/* Location */}

            <div className="col-md-6">

              <label className="form-label">

                Location

              </label>

              <input

                type="text"

                className="form-control"

                name="location"

                placeholder="Enter your city"

                value={formData.location}

                onChange={handleChange}

              />

            </div>



            {/* Car Model */}

            <div className="col-md-6">

              <label className="form-label">

                Car Model

              </label>

              <input

                type="text"

                className="form-control"

                name="carModel"

                placeholder="Example: BMW M4"

                value={formData.carModel}

                onChange={handleChange}

              />

            </div>

            {/* Services */}

            <div className="col-12">

              <label className="form-label mb-3">

                Select Services

              </label>

              <div className="service-options">

                {

                  services.map(

                    (service) => (

                      <div

                        key={service.id}

                        className={`service-option ${
                          formData.services.includes(
                            service.name
                          )
                            ? "active"
                            : ""
                        }`}

                        onClick={() =>
                          handleServiceToggle(
                            service.name
                          )
                        }

                      >

                        {service.name}

                      </div>

                    )

                  )

                }

              </div>

            </div>



            {/* Date */}

            <div className="col-md-6">

              <label className="form-label">

                Preferred Date

              </label>

              <input

                type="date"

                className="form-control"

                name="date"

                value={formData.date}

                onChange={handleChange}

              />

            </div>



            {/* Button */}

            <div className="col-12 text-center">

              <button

                type="submit"

                className="btn btn-warning px-5 py-2"

              >

                Confirm Booking

              </button>

            </div>

          </form>

        </div>

      </div>

    </div>

  );

}

export default Booking;