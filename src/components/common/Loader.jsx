import React from 'react';
import "../../assets/styles/loader.css";
import "../../assets/styles/animated-gradient.css";

function Loader() {

  return (

    <div className="loader-container gradient-bg">

      <div className="loader"></div>

      <h3>
        Loading...
      </h3>

    </div>

  );

}

export default Loader;