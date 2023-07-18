import React from "react";
import "../../style/ProductDemo.css";
import { useSelector } from "react-redux";

const ProductDemo = () => {
  const { items } = useSelector((state) => state.product);
  return (
    <div className="d-flex justify-content-between align-items-center flex-wrap-reverse">
      <div className="container">
        <div className="row">
          {items.map((item) => (
            <div className="col-md-4" key={item.id}>
              <div className="page-wrapper">
                <div className="page-inner">
                  <div className="el-wrapper">
                    <div className="box-up">
                      <img className="img" src={item.image} alt="..." />
                      <div className="img-info">
                        <div className="info-inner">
                          <span className="p-name">{item.name}</span>
                          <span className="p-company">Yeezy</span>
                        </div>
                        <div className="a-size">
                          Available sizes:{" "}
                          <span className="size">S, M, L, XL</span>
                        </div>
                      </div>
                    </div>

                    <div className="box-down">
                      <div className="h-bg">
                        <div className="h-bg-inner"></div>
                      </div>

                      <a className="cart" href="#">
                        <span className="price">$120</span>
                        <span className="add-to-cart">
                          <span className="txt">Add to cart</span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDemo;
