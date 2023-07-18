import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductCard = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios
      .get("https://localhost:5001/api/Product/Product")
      .then((response) => {
        const products = response.data;
        const randomItems = [];

        while (randomItems.length < 3) {
          const randomIndex = Math.floor(Math.random() * products.length);
          const randomProduct = products[randomIndex];

          if (!randomItems.some((item) => item.id === randomProduct.id)) {
            randomItems.push(randomProduct);
          }
        }

        setItems(randomItems);
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
      });
  }, []);

  return (
    <section style={{ backgroundColor: "#eee" }} key="section">
      <div className="container py-5">
        <div className="row">
          {items.map((item) => (
            <div className="col-12 col-md-6 col-lg-4 mb-4" key={item.id}>
              <div className="card">
                <div className="d-flex justify-content-between p-3">
                  <p className="lead mb-0">Today's Combo Offer</p>
                  <div
                    className="bg-info rounded-circle d-flex align-items-center justify-content-center shadow-1-strong"
                    style={{ width: "35px", height: "35px" }}
                  >
                    <p className="text-white mb-0 small">x4</p>
                  </div>
                </div>
                <img
                  src={`https://localhost:5001/images/${item.imagePath}`}
                  className="card-img-top"
                  alt="Laptop"
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "contain",
                  }}
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <p className="small">
                      <a href="#!" className="text-muted">
                        Laptops
                      </a>
                    </p>
                    <p className="small text-danger">
                      <s></s>
                    </p>
                  </div>

                  <div className="d-flex justify-content-between mb-3">
                    <h5 className="mb-0">{item.productname}</h5>
                    <h5 className="text-dark mb-0">{item.price}</h5>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <p className="text-muted mb-0">
                      Available:{" "}
                      <span className="fw-bold">{item.quantity}</span>
                    </p>
                    <div className="ms-auto text-warning">
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCard;
