import { Link } from "react-router-dom";
import "../assets/styles/home.css";
import FeaturedServices from "../components/home/FeaturedServices";
import WhyChooseUs from "../components/home/WhyChooseUs";
import PortfolioPreview from "../components/home/PortfolioPreview";
import ReviewsPreview from "../components/home/ReviewsPreview";
import CTASection from "../components/home/CTASection";

function Home() {
  return (
    <>
    <div className="home-page">
    <section className="hero">

      <div className="overlay">

        <div className="content text-center">
          <h1>Transform Your Ride</h1>

          <p>
            Premium car modification experience
          </p>

          <Link
            to="/services"
            className="btn btn-warning mt-3"
          >
            Explore Services
          </Link>
        </div>

      </div>

    </section>
    <FeaturedServices />
    <WhyChooseUs />
    <PortfolioPreview/>
    <ReviewsPreview />
    <CTASection />
    </div>
    </>
  );
}

export default Home;