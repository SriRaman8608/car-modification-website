import { Link } from "react-router-dom";

import services from "../../data/services";

function FeaturedServices() {
    const featured = services.slice(0, 3);

    return (
        <section className="featured-services">

            <div className="container">

                {/* heading */}
                <div className="section-heading text-center">

                    <h2>
                        Featured Services
                    </h2>

                    <p>
                        Premium customization solutions for your ride
                    </p>

                </div>

                {/* cards */}
                <div className="row">

                    {featured.map((service) => (

                        <div
                            key={service.id}
                            className="col-lg-4 col-md-6 mb-4"
                        >

                            <div className="featured-card">

                                {/* image */}
                                <img
                                    src={service.image}
                                    alt={service.name}
                                />

                                {/* content */}
                                <div className="featured-content">

                                    <h4>{service.name}</h4>

                                    <p>
                                        {service.description}
                                    </p>

                                    <span>
                                        ₹{service.price}
                                    </span>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

                {/* button */}
                <div className="text-center mt-4">

                    <Link
                        to="/services"
                        className="btn btn-warning px-5 py-2"
                    >

                        View All Services

                    </Link>

                </div>

            </div>

        </section>
    );
}

export default FeaturedServices;