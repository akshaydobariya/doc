import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Feature.js/LoginSlice";
import { getCartTotal } from "../../Feature.js/CartSlice";
import { serchProduct } from "../../Feature.js/productSlice";

const Navbar = () => {
  const [search, setSerch] = useState("");
  const [isSticky, setIsSticky] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const login = useSelector((state) => state.Login.login);
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.allCart);
  const nevigate = useNavigate();

  useEffect(() => {
    dispatch(getCartTotal());
  }, [cart]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const closeNav = () => {
    setIsNavOpen(false);
  };
  const inputHandler = (e) => {
    setSerch(e.target.value);
    nevigate("/product");
  };
  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(serchProduct(search));
    nevigate("/product");
  };

  return (
    <nav className={`navbar navbar-expand-lg ${isSticky ? " sticky" : ""}`}>
      <div className="container navbar-">
        <Link className="navbar-brand" to="/">
          E-commerce
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleNav}
          aria-expanded={isNavOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isNavOpen ? "show" : ""}`}>
          <div>
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to={"/"} onClick={closeNav}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/product" onClick={closeNav}>
                  Product
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about" onClick={closeNav}>
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contect" onClick={closeNav}>
                  Contact
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/cart" onClick={closeNav}>
                  Cart({cart.length})
                </Link>
              </li>
              <li className="nav-item align-items-center m-1">
                <form class="form-outline d-flex justify-content-between align-items-center ">
                  <input
                    type="search"
                    id="form1"
                    className="form-control bg-light"
                    placeholder="Search..."
                    onChange={inputHandler}
                  />

                  <button
                    type="submit"
                    class="btn btn-primary"
                    onClick={submitHandler}
                  >
                    <i class="fas fa-search"></i>
                  </button>
                </form>
              </li>
            </ul>
          </div>
          <div className="navbar-collapse justify-content-end">
            <ul className="navbar-nav ml-auto">
              {(login == null || login == false) && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login" onClick={closeNav}>
                      Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link"
                      to="/register"
                      onClick={closeNav}
                    >
                      Register
                    </Link>
                  </li>
                </>
              )}
              {login != null && (
                <li className="nav-item">
                  <a
                    className="nav-link"
                    href="/register"
                    onClick={() => dispatch(logout())}
                  >
                    Logout
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
