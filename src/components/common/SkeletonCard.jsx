import React from 'react';
import "../../assets/styles/loader.css";

function SkeletonCard() {

  return (

    <div className="skeleton-card">

      <div className="skeleton-image"></div>

      <div className="skeleton-title"></div>

      <div className="skeleton-text"></div>

      <div className="skeleton-text short"></div>

    </div>

  );

}

export default SkeletonCard;