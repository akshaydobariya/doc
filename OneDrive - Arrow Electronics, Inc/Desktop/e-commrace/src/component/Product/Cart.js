import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  decreaseItemQuantity,
  getCartTotal,
  increaseItemQuantity,
  removeItem,
} from "../../Feature.js/CartSlice";
import Navbar from "../Home/Navbar";
import "../../style/Cart.css";
import Footer from "../Home/Footer";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, totalQuantity, totalPrice } = useSelector(
    (state) => state.allCart
  );
  console.log(cart, totalQuantity, totalPrice);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCartTotal());
  }, [cart]);
  return (
    <div>
      <Navbar />
      <div className="card-body ">
        <div className="row m-4 bg-white">
          <div className="col-md-8">
            <div className="title">
              <div className="row">
                <div className="col m-2">
                  <h4>
                    <b>Shopping Cart</b>
                  </h4>
                </div>
                <div className="col align-self-center text-right text-muted">
                  Cart - {cart.length}
                </div>
              </div>
            </div>
            {cart?.map((each) => (
              <div className="row border-top border-bottom">
                <div className="row main align-items-center">
                  <div className="col-2 p-4">
                    <img
                      className="img-fluid "
                      src={`https://localhost:5001/images/${each.imagePath}`}
                      alt="Shirt"
                    />
                  </div>
                  <div className="col">
                    <div className="row text-muted align-items-center">
                      <div className="col">{each.name}</div>
                    </div>
                  </div>

                  <div className="col d-flex justify-content-center align-items-center">
                    <button
                      className="btn btn-primary px-3 me-2"
                      onClick={() => {
                        const datass = {
                          id: each.id,
                          uquantity: each.uquantity,
                        };
                        dispatch(decreaseItemQuantity(datass));
                      }}
                    >
                      <i className="fas fa-minus"></i>
                    </button>
                    <div className="form-outline">
                      <input
                        id="form1"
                        min="0"
                        name="quantity"
                        value={each.uquantity}
                        type="number"
                        className="form-control"
                        onChange={() => null}
                      />
                    </div>
                    <button
                      className="btn btn-primary px-3 ms-2"
                      onClick={() => {
                        const datass = {
                          id: each.id,
                          uquantity: each.uquantity,
                        };
                        dispatch(increaseItemQuantity(datass));
                      }}
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                  <div className="col d-flex align-items-center m-2">
                    <div className="d-flex align-items-center m-2">
                      <span>&#x20B9;</span>
                      <span className="">{each.price}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm me-1 mb-2"
                      data-mdb-toggle="tooltip"
                      title="Remove item"
                      onClick={() => dispatch(removeItem(each.id))}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="col-md-4">
            <div className="card mb-4">
              <div className="card-header py-3">
                <h5 className="mb-0">Summary</h5>
              </div>
              <div className="card-body">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pb-0">
                    Total Quantity
                    <span>{totalQuantity}</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                    <div>
                      <strong>Total amount</strong>
                    </div>
                    <span>
                      <strong>{totalPrice}</strong>
                    </span>
                  </li>
                </ul>
                <Link
                  to={"/shoppingCart"}
                  type="button"
                  className="btn btn-primary btn-lg btn-block"
                >
                  Go to checkout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
