import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

import "../assets/styles/contact.css";
import "../assets/styles/animated-gradient.css";
import { useState } from "react";

function Contact() {
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        phone:"",
        message:""
    });

    const handleChange = (e)=> {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = (e)=> {
        e.preventDefault();

        if(
            !formData.name ||
            !formData.email ||
            !formData.phone ||
            !formData.message
        ) {
            toast.error("Please fill all fields");
            return;
        }
        toast.success("Message sent successfully");
        setFormData({
            name:"",
            email:"",
            phone:"",
            message:""
        });
    };
    return (

        <div className="contact-page gradient-bg">

            <div className="container">

                <div className="contact-header text-center">

                    <h1>

                        Contact Us

                    </h1>

                    <p>

                        Have questions about your next car
                        customization project? We're here to help.

                    </p>

                </div>


                <div className="row mt-5">

                    {/* Contact Info */}

                    <div className="col-lg-5 mb-4">

                        <div className="contact-info-card">

                            <h3>

                                Get In Touch

                            </h3>

                            <div className="contact-item">

                                <FaPhoneAlt />

                                <span>

                                    +91 98765 43210

                                </span>

                            </div>

                            <div className="contact-item">

                                <FaEnvelope />

                                <span>

                                    info@carmods.com

                                </span>

                            </div>

                            <div className="contact-item">

                                <FaMapMarkerAlt />

                                <span>

                                    Tenkasi, Tamil Nadu

                                </span>

                            </div>

                        </div>

                    </div>


                    {/* Form */}

                    <div className="col-lg-7">

                        <div className="contact-form-card">

                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="name"
                                            placeholder="Your Name"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <input
                                            type="email"
                                            className="form-control"
                                            name="email"
                                            placeholder="Your Email"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>

                                <div className="mb-3">

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="phone"
                                        placeholder="Phone Number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="mb-3">

                                    <textarea
                                        rows="5"
                                        className="form-control"
                                        name="message"
                                        placeholder="Your Message"
                                        value={formData.message}
                                        onChange={handleChange}
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-warning px-5"
                                >

                                    Send Message

                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Contact;