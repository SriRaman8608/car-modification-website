import { useParams, useNavigate } from "react-router-dom";

import services from "../data/services";
import beforeAfter from "../data/beforeAfter";
import faqs from "../data/faqs";
import "../assets/styles/serviceDetails.css";
import "../assets/styles/animated-gradient.css";

function ServiceDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const service = services.find(
        item => item.id === Number(id)
    );

    if (!service) {
        return <h1>Service Not Found</h1>;
    }

    const gallery = beforeAfter.find(
        item => item.serviceId === service.id
    );

    const serviceFaqs = faqs.find(
        item => item.serviceId === service.id
    );

    const relatedServices = services
        .filter(item => item.id !== service.id)
        .slice(0, 3);

    return (

        <div className="service-detail-page gradient-bg">

            <div className="container">

                {/* MAIN CARD */}

                <div className="service-detail-card row">

                    <div className="col-lg-6">

                        <img
                            src={service.image}
                            alt={service.name}
                            className="detail-image"
                        />

                    </div>

                    <div className="col-lg-6 detail-content">

                        <h1>
                            {service.name}
                        </h1>

                        <p>
                            {service.description}
                        </p>

                        <h4>
                            Why Choose This?
                        </h4>

                        <ul>

                            {service.benefits.map((item, index) => (

                                <li key={index}>

                                    ✓ {item}

                                </li>

                            ))}

                        </ul>

                        <h2>

                            ₹{service.price}

                        </h2>

                        <button

                            className="btn btn-warning px-5"

                            onClick={() =>
                                navigate(
                                    "/booking",
                                    {
                                        state: {
                                            service
                                        }
                                    }
                                )
                            }

                        >

                            Book This Service

                        </button>

                    </div>

                </div>

                {/* BEFORE & AFTER */}

                {gallery && (

                    <div className="before-after-section">

                        <h2 className="text-center">

                            Before & After Transformation

                        </h2>

                        <div className="row mt-5">

                            <div className="col-md-6 mb-4">

                                <div className="before-after-card">

                                    <h4>

                                        Before

                                    </h4>

                                    <img
                                        src={gallery.before}
                                        alt="Before"
                                    />

                                </div>

                            </div>

                            <div className="col-md-6 mb-4">

                                <div className="before-after-card">

                                    <h4>

                                        After

                                    </h4>

                                    <img
                                        src={gallery.after}
                                        alt="After"
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                )}

                {/* FAQ SECTION */}

                {serviceFaqs && (

                    <div className="faq-section">

                        <h2 className="text-center">

                            Frequently Asked Questions

                        </h2>

                        <div
                            className="accordion custom-accordion"
                            id="faqAccordion"
                        >

                            {

                                serviceFaqs.questions.map(

                                    (faq, index) => (

                                        <div
                                            className="accordion-item"
                                            key={index}
                                        >

                                            <h2
                                                className="accordion-header"
                                            >

                                                <button

                                                    className="accordion-button collapsed"

                                                    type="button"

                                                    data-bs-toggle="collapse"

                                                    data-bs-target={`#faq${index}`}

                                                >

                                                    {faq.question}

                                                </button>

                                            </h2>

                                            <div

                                                id={`faq${index}`}

                                                className="accordion-collapse collapse"

                                                data-bs-parent="#faqAccordion"

                                            >

                                                <div className="accordion-body">

                                                    {faq.answer}

                                                </div>

                                            </div>

                                        </div>

                                    )

                                )

                            }

                        </div>

                    </div>

                )}

                {/* MORE CUSTOMIZATIONS */}

                <div className="related-services">

                    <h2 className="text-center">

                        More Customizations

                    </h2>

                    <div className="row mt-5">

                        {relatedServices.map((item) => (

                            <div
                                key={item.id}
                                className="col-lg-4 col-md-6 mb-4"
                            >

                                <div

                                    className="related-card"

                                    onClick={() =>
                                        navigate(
                                            `/services/${item.id}`
                                        )
                                    }

                                >

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />

                                    <div className="related-content">

                                        <h4>

                                            {item.name}

                                        </h4>

                                        <span>

                                            ₹{item.price}

                                        </span>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ServiceDetails;