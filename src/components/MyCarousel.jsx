import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import img from "../assets/2.avif";

const MyCarousel = () => {
  return (
    <div>
      <Carousel>
        <div>
          <img src="1.avif" />
          <p className="legend">Legend 1</p>
        </div>
        <div>
          <img src={img} />
          <p className="legend">Legend 2</p>
        </div>
        <div>
          <img src="assets/3.jpeg" />
          <p className="legend">Legend 3</p>
        </div>
      </Carousel>
    </div>
  );
};

export default MyCarousel;
