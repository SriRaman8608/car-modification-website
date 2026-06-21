import { Link } from "react-router-dom";

function CTASection() {

  return (

    <section className="cta-section">

      <div className="container">

        <div className="cta-box">

          {/* heading */}
          <h2>
            Ready To Transform Your Car?
          </h2>

          {/* text */}
          <p>
            Book your customization appointment today
            and bring your dream build to life.
          </p>

          {/* button */}
          <Link
            to="/booking"
            className="btn btn-warning px-5 py-3"
          >

            Book Appointment

          </Link>

        </div>

      </div>

    </section>
  );
}

export default CTASection;