import { useLocation } from "react-router-dom";

import services from "../data/services";
import portfolio from "../data/portfolio";

import "../assets/styles/search.css";
import "../assets/styles/animated-gradient.css";

function SearchResults() {

  const location = useLocation();

  const query =
    new URLSearchParams(
      location.search
    ).get("q");



  const serviceResults =
    services.filter(

      (service) =>

        service.name
          .toLowerCase()
          .includes(
            query?.toLowerCase()
          )

    );



  const portfolioResults =
    portfolio.filter(

      (item) =>

        item.category
          .toLowerCase()
          .includes(
            query?.toLowerCase()
          )

    );



  return (

    <div className="search-page gradient-bg">

      <div className="container">

        <h1>

          Search Results

        </h1>

        <p>

          Results for:
          <strong>
            {" "}
            {query}
          </strong>

        </p>



        {/* Services */}

        <h2>

          Services

        </h2>

        <div className="row">

          {

            serviceResults.length > 0

              ?

              serviceResults.map(

                (service) => (

                  <div
                    key={service.id}
                    className="col-md-4 mb-4"
                  >

                    <div className="search-card">

                      <img
                        src={service.image}
                        alt={service.name}
                      />

                      <h4>

                        {service.name}

                      </h4>

                    </div>

                  </div>

                )

              )

              :

              <p>

                No services found

              </p>

          }

        </div>



        {/* Portfolio */}

        <h2 className="mt-5">

          Portfolio

        </h2>

        <div className="row">

          {

            portfolioResults.length > 0

              ?

              portfolioResults.map(

                (item) => (

                  <div
                    key={item.id}
                    className="col-md-3 mb-4"
                  >

                    <div className="search-card">

                      <img
                        src={item.image}
                        alt={item.category}
                      />

                      <h4>

                        {item.category}

                      </h4>

                    </div>

                  </div>

                )

              )

              :

              <p>

                No portfolio results found

              </p>

          }

        </div>

      </div>

    </div>

  );

}

export default SearchResults;