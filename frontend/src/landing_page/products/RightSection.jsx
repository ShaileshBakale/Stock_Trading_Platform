import React from "react";

function RightSection({
  productName,
  productDescription,
  learnMore,
  imageURL,
}) {
  return (
    <div className="container mt-5 p-5">
      <div className="row mt-5 p-5">
        <div className="col-6 mt-5">
          <h1>{productName}</h1>
          <p className='text-muted'>{productDescription}</p>
          <a href={learnMore} className='text-decoration-none text-dark'>
            Learn More <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
        <div className="col-6">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
