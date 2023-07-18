import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../Feature.js/CartSlice";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import "../../style/ProductDemo.css";
import axios from "axios";

export default function Product() {
  const [items, setItems] = useState();
  const { searchProduct } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  useEffect(() => {
    axios
      .get("https://localhost:5001/api/Product/Product")
      .then((response) => setItems(response.data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="d-flex justify-content-between align-items-center flex-wrap-reverse">
        <div className="container">
          <div className="row">
            {searchProduct.length === 0 &&
              items?.map((item) => (
                <div className="col-md-4" key={item.id}>
                  <div className="page-wrapper">
                    <div className="page-inner">
                      <div className="el-wrapper">
                        <div className="box-up">
                          <img
                            className="img"
                            src={`https://localhost:5001/images/${item.imagePath}`}
                            alt="..."
                          />
                          <div className="img-info">
                            <div className="info-inner">
                              <span className="p-name">{item.productname}</span>
                              <span className="p-company">{item.category}</span>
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
                          <a className="cart">
                            <span className="price">&#x20B9;{item.price}</span>
                            <span className="add-to-cart">
                              <span
                                className="txt"
                                onClick={() => dispatch(addToCart(item))}
                              >
                                Add to cart
                              </span>
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            {searchProduct.length !== 0 &&
              searchProduct.map((item) => (
                <div className="col-md-4" key={item.id}>
                  <div className="page-wrapper">
                    <div className="page-inner">
                      <div className="el-wrapper">
                        <div className="box-up">
                          <img className="img" src={item.image} alt="..." />
                          <div className="img-info">
                            <div className="info-inner">
                              <span className="p-name">{item.name}</span>
                              <span className="p-company">{item.category}</span>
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
                          <a className="cart">
                            <span className="price">&#x20B9;{item.price}</span>
                            <span className="add-to-cart">
                              <span
                                className="txt"
                                onClick={() => dispatch(addToCart(item))}
                              >
                                Add to cart
                              </span>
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
      <Footer />
    </>
  );
}
