import React from "react";
import service1 from "../../images/services1.svg";
import service2 from "../../images/services2.svg";
import service3 from "../../images/services3.svg";
import service4 from "../../images/services4.svg";

const CategoriesArea = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <div className="categories-area section-padding40 gray-bg">
        <div style={{ margin: "30px" }}>
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-cat mb-50">
                  <div className="cat-icon">
                    <img src={service1} alt="" />
                  </div>
                  <div className="cat-cap">
                    <h5>Fast &amp; Free Delivery</h5>
                    <p>Free delivery on all orders</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-cat mb-50">
                  <div className="cat-icon">
                    <img src={service2} alt="" />
                  </div>
                  <div className="cat-cap">
                    <h5>Fast &amp; Free Delivery</h5>
                    <p>Free delivery on all orders</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-cat mb-30">
                  <div className="cat-icon">
                    <img src={service3} alt="" />
                  </div>
                  <div className="cat-cap">
                    <h5>Fast &amp; Free Delivery</h5>
                    <p>Free delivery on all orders</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="single-cat">
                  <div className="cat-icon">
                    <img src={service4} alt="" />
                  </div>
                  <div className="cat-cap">
                    <h5>Fast &amp; Free Delivery</h5>
                    <p>Free delivery on all orders</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesArea;
