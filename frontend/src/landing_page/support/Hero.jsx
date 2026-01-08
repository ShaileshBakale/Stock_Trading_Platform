import React from "react";

function Hero() {
  return (
    <section className="container-fluid py-5" id="supportHero">
      {/* TOP BAR */}
      <div className="d-flex justify-content-between align-items-center px-5 mb-5">
        <h5 className="mb-0">Support Portal</h5>
        <a href="" className="text-decoration-none text-white">
          Track Tickets
        </a>
      </div>

      {/* MAIN CONTENT */}
      <div className="container">
        <div className="row align-items-start">
          {/* LEFT */}
          <div className="col-md-6">
            <h1 className="fs-3 mb-4">
              Search for an answer or browse help topics to create a ticket
            </h1>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected.."
            />

            <div className="d-flex flex-wrap gap-3">
              <a href="">Track account opening</a>
              <a href="">Track segment activation</a>
              <a href="">Intraday margins</a>
              <a href="">Kite user manual</a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-md-6">
            <h1 className="fs-3 mb-3">Featured</h1>
            <ol className="ps-3">
              <li>
                <a href="">Current Takeovers and Delisting – January 2024</a>
              </li>
              <li>
                <a href="">Latest Intraday leverages – MIS & CO</a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
