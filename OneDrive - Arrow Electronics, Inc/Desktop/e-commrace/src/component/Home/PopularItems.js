import React from "react";
import Popular1 from "../../images/popular1.png";
import popular2 from "../../images/popular2.png";
import popular3 from "../../images/popular3.png";
import Popular4 from "../../images/popular4.png";

const PopularItems = () => {
  return (
    <div className="popular-items">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="single-popular-items mb-50 text-center">
              <div className="popular-img">
                <img src={Popular1} alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="single-popular-items mb-50 text-center">
              <div className="popular-img">
                <img src={popular2} alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="single-popular-items mb-50 text-center">
              <div className="popular-img">
                <img src={popular3} alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="single-popular-items mb-50 text-center">
              <div className="popular-img">
                <img src={Popular4} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularItems;
