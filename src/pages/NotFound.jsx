import { Link } from "react-router-dom";

import "../assets/styles/notFound.css";
import "../assets/styles/animated-gradient.css";

function NotFound() {

    return (

        <div className="not-found-page gradient-bg">

            <div className="car-svg">

  {/* <img
    src="/images/race car.svg"
    alt="Sports Car"
    className="car-svg"
/> */}

</div>

            <h1>

                404

            </h1>

            <h2>

                Oops! This page left the garage.

            </h2>

            <p>

                The page you are looking for
                doesn't exist or may have
                been moved to another location.

            </p>

            <Link

                to="/"

                className="btn btn-warning px-4 py-2"

            >

                Back To Home

            </Link>

        </div>

    );

}

export default NotFound;