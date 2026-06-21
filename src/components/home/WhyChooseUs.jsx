import {
  FaTools,
  FaCarSide,
  FaBolt,
  FaShieldAlt
} from "react-icons/fa";

function WhyChooseUs() {

  const features = [

    {
      id: 1,
      icon: <FaCarSide />,
      title: "Premium Materials",
      description:
        "We use high-quality wraps, alloys, lighting, and interior materials for a luxury finish.",
    },

    {
      id: 2,
      icon: <FaTools />,
      title: "Expert Technicians",
      description:
        "Our experienced team delivers precision customization with attention to every detail.",
    },

    {
      id: 3,
      icon: <FaBolt />,
      title: "Performance Upgrades",
      description:
        "From ECU tuning to exhaust systems, we enhance both performance and driving experience.",
    },

    {
      id: 4,
      icon: <FaShieldAlt />,
      title: "Trusted Service",
      description:
        "Customer satisfaction and vehicle safety are always our highest priorities.",
    },

  ];

  return (

    <section className="why-choose-us">

      <div className="container">

        {/* heading */}
        <div className="section-heading text-center">

          <h2>
            Why Choose Us
          </h2>

          <p>
            Premium customization experience built for automotive enthusiasts
          </p>

        </div>

        {/* cards */}
        <div className="row">

          {features.map((item) => (

            <div
              key={item.id}
              className="col-lg-3 col-md-6 mb-4"
            >

              <div className="choose-card">

                {/* icon */}
                <div className="choose-icon">

                  {item.icon}

                </div>

                {/* title */}
                <h4>
                  {item.title}
                </h4>

                {/* desc */}
                <p>
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;