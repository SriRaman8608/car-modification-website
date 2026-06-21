import { Link } from "react-router-dom";
import "../assets/styles/footer.css";

import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope
} from "react-icons/fa";


function Footer() {

  return (

    <footer className="footer">

      <div className="container">

        <div className="row">

          {/* Brand */}
          <div className="col-lg-4 mb-4">

            <h3 className="footer-logo">
              CarMods
            </h3>

            <p>
              Premium car customization and modification
              solutions designed to transform your ride.
            </p>

          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-4 mb-4">

            <h5>Quick Links</h5>

            <ul>

              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/services">Services</Link>
              </li>

              <li>
                <Link to="/portfolio">Portfolio</Link>
              </li>

              <li>
                <Link to="/reviews">Reviews</Link>
              </li>

            </ul>

          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-4 mb-4">

            <h5>Services</h5>

            <ul>

              <li>Car Wrap</li>

              <li>Interior Customization</li>

              <li>Alloy Wheels</li>

              <li>Performance Tuning</li>

            </ul>

          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-4 mb-4">

            <h5>Contact</h5>

            <p>
              <FaPhoneAlt /> +91 98765 43210
            </p>

            <p>
              <FaEnvelope /> info@carmods.com
            </p>

            <p>
              <FaMapMarkerAlt /> Tenkasi, Tamil Nadu
            </p>

            <div className="social-icons">

              <a href="#">
                <FaFacebook />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaWhatsapp />
              </a>

            </div>

          </div>

        </div>

        <hr />

        <div className="footer-bottom">

          <p>
            © 2026 CarMods. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;