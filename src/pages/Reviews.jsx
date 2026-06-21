import { useState, useEffect } from "react";
import services from "../data/services";
import { toast } from "react-toastify";

import "../assets/styles/reviews.css";
import "../assets/styles/animated-gradient.css";

function Reviews() {

    const [reviews, setReviews] = useState([]);

    const [formData, setFormData] = useState({

        name: "",

        service: "",

        rating: "",

        comment: ""

    });

    useEffect(() => {

        const savedReviews =

            JSON.parse(

                localStorage.getItem("reviews")

            );

        if (savedReviews) {

            setReviews(savedReviews);

        } else {

            const defaultReviews = [

                {

                    id: 1,

                    name: "Rick",

                    service: "Car Wrap",

                    rating: 5,

                    comment:
                        "Amazing car wrap quality and professional service."

                },

                {

                    id: 2,

                    name: "Morty",

                    service: "Interior Customization",

                    rating: 4,

                    comment:
                        "Interior customization was very clean and premium."

                }

            ];

            setReviews(defaultReviews);

            localStorage.setItem(

                "reviews",

                JSON.stringify(defaultReviews)

            );

        }

    }, []);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (

            !formData.name ||

            !formData.service ||

            !formData.rating ||

            !formData.comment

        ) {

            toast.error(
                "Please fill all fields"
            );

            return;

        }

        const newReview = {

            id: Date.now(),

            ...formData

        };

        const updatedReviews = [

            newReview,

            ...reviews

        ];

        setReviews(updatedReviews);

        localStorage.setItem(

            "reviews",

            JSON.stringify(updatedReviews)

        );

        toast.success(
            "Review submitted successfully!"
        );

        setFormData({

            name: "",

            service: "",

            rating: "",

            comment: ""

        });

    };

    return (

        <div className="reviews-page gradient-bg">

            <div className="container">

                <h1 className="text-center review-heading">

                    Client Reviews

                </h1>

                <div className="review-form-card">

                    <h3 className="mb-4">

                        Write a Review

                    </h3>

                    <form

                        onSubmit={handleSubmit}

                        className="row g-3"

                    >

                        <div className="col-md-6">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Your Name"

                                name="name"

                                value={formData.name}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="col-md-6">

                            <select

                                className="form-control"

                                name="service"

                                value={formData.service}

                                onChange={handleChange}

                            >

                                <option value="">

                                    Select Service

                                </option>

                                {

                                    services.map(

                                        (service) => (

                                            <option

                                                key={service.id}

                                                value={service.name}

                                            >

                                                {service.name}

                                            </option>

                                        )

                                    )

                                }

                            </select>

                        </div>

                        <div className="col-md-6">

                            <select

                                className="form-control"

                                name="rating"

                                value={formData.rating}

                                onChange={handleChange}

                            >

                                <option value="">

                                    Select Rating

                                </option>

                                <option value="5">

                                    5 Stars

                                </option>

                                <option value="4">

                                    4 Stars

                                </option>

                                <option value="3">

                                    3 Stars

                                </option>

                                <option value="2">

                                    2 Stars

                                </option>

                                <option value="1">

                                    1 Star

                                </option>

                            </select>

                        </div>

                        <div className="col-12">

                            <textarea

                                className="form-control"

                                rows="4"

                                placeholder="Write your review..."

                                name="comment"

                                value={formData.comment}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="col-12 text-center">

                            <button

                                type="submit"

                                className="btn btn-warning px-5"

                            >

                                Submit Review

                            </button>

                        </div>

                    </form>

                </div>

                <div className="row mt-5">

                    {

                        reviews.map(

                            (review) => (

                                <div

                                    key={review.id}

                                    className="col-lg-4 col-md-6 mb-4"

                                >

                                    <div className="review-card">

                                        <div className="service-badge">

                                            {review.service}

                                        </div>

                                        <h4>

                                            {review.name}

                                        </h4>

                                        <div className="stars">

                                            {

                                                "⭐".repeat(

                                                    review.rating

                                                )

                                            }

                                        </div>

                                        <p>

                                            {review.comment}

                                        </p>

                                    </div>

                                </div>

                            )

                        )

                    }

                </div>

            </div>

        </div>

    );

}

export default Reviews;