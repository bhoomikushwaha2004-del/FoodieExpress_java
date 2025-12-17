import React from "react";

function Carousel() {
  return (
    <div id="mainCarousel" className="carousel slide" data-bs-ride="carousel">

      {/* INDICATORS */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="2"></button>
      </div>

      {/* SLIDES */}
      <div className="carousel-inner">

        <div className="carousel-item active" data-bs-interval="3000">
          <img src="https://i.pinimg.com/1200x/9d/26/61/9d2661cfc7e9da117926658d2a9d61c3.jpg" className="d-block w-100" style={{ height: "350px", objectFit: "cover" }} />
        </div>

        <div className="carousel-item" data-bs-interval="3000">
          <img src="https://i.pinimg.com/1200x/82/0f/15/820f159c04ed5608f43e4a360ce3c92a.jpg" className="d-block w-100" style={{ height: "350px", objectFit: "cover" }} />
        </div>

        <div className="carousel-item" data-bs-interval="3000">
          <img src="https://i.pinimg.com/1200x/de/28/d6/de28d68e39112673e042c1dd65e219e6.jpg" className="d-block w-100" style={{ height: "350px", objectFit: "cover" }} />
        </div>

      </div>

      {/* PREV/NEXT BUTTONS */}
      <button className="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  );
}

export default Carousel;
