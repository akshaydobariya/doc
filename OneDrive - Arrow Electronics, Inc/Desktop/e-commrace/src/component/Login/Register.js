import React from "react";
import "./Register.css";
import { useFormik } from "formik";
import { signUpSchemas } from "../../Schemas";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
const Register = () => {
  const navigate = useNavigate();
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useFormik({
      initialValues: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
      },
      validationSchema: signUpSchemas,
      onSubmit: (values, action) => {
        const url = "https://localhost:5001/api/Register/addUser";
        const data = values;

        axios
          .post(url, data)
          .then((response) => {
            console.log(response);
            if (response.data == true) {
              navigate("/login");
            } else {
              alert("User already exists");
            }
          })
          .catch((error) => {
            console.error("Error adding user:", error);
          });

        action.resetForm();
      },
    });

  return (
    <section className="background-radial-gradient overflow-hidden">
      <div className="container px-4 py-5 px-md-5 text-center text-lg-start my-5">
        <div className="row gx-lg-5 align-items-center mb-5">
          <div className="col-lg-6 mb-5 mb-lg-0" style={{ zIndex: 10 }}>
            <h1
              className="my-5 display-5 fw-bold ls-tight"
              style={{ color: "hsl(218, 81%, 95%)" }}
            >
              The best Plateform <br />
              <span style={{ color: "hsl(218, 81%, 75%)" }}>
                To Buy Product
              </span>
            </h1>
            <p
              className="mb-4 opacity-70"
              style={{ color: "hsl(218, 81%, 85%)" }}
            >
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Temporibus, expedita iusto veniam atque, magni tempora mollitia
              dolorum consequatur nulla, neque debitis eos reprehenderit quasi
              ab ipsum nisi dolorem modi. Quos?
            </p>
          </div>

          <div className="col-lg-6 mb-5 mb-lg-0 position-relative">
            <div
              id="radius-shape-1"
              className="position-absolute rounded-circle shadow-5-strong"
            ></div>
            <div
              id="radius-shape-2"
              className="position-absolute shadow-5-strong"
            ></div>

            <div className="card bg-glass">
              <div className="card-body px-4 py-5 px-md-5">
                <form onSubmit={handleSubmit}>
                  {/* 2 column grid layout with text inputs for the first and last names */}
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <div className="form-outline">
                        <label htmlFor="form3Example1">First name</label>
                        <input
                          type="text"
                          id="form3Example1"
                          className="form-control "
                          placeholder="First Name"
                          style={{ border: "1px solid black" }}
                          name="firstName"
                          value={values.firstName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        {errors.firstName && touched.firstName ? (
                          <p className="form-error text-danger">
                            {errors.firstName}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <div className="col-md-6 mb-4">
                      <div className="form-outline">
                        <label htmlFor="form3Example2">Last name</label>
                        <input
                          type="text"
                          id="form3Example2"
                          placeholder="Last Name"
                          className="form-control"
                          style={{ border: "1px solid black" }}
                          name="lastName"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values.lastName}
                        />
                        {errors.lastName && touched.lastName ? (
                          <p className="form-error text-danger">
                            {errors.lastName}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  {/* Email input */}
                  <div className="form-outline mb-4">
                    <label htmlFor="form3Example3">Email address</label>
                    <input
                      type="email"
                      id="form3Example3"
                      className="form-control"
                      placeholder="Email"
                      style={{ border: "1px solid black" }}
                      name="email"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.email}
                    />
                    {errors.email && touched.email ? (
                      <p className="form-error text-danger">{errors.email}</p>
                    ) : null}
                  </div>

                  {/* Password input */}
                  <div className="form-outline mb-4">
                    <label className="form-label" htmlFor="form3Example4">
                      Password
                    </label>
                    <input
                      type="password"
                      id="form3Example4"
                      className="form-control"
                      placeholder="Password"
                      style={{ border: "1px solid black" }}
                      name="password"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {errors.password && touched.password ? (
                      <p className="form-error text-danger">
                        {errors.password}
                      </p>
                    ) : null}
                  </div>

                  {/* Checkbox */}
                  <div className="form-check d-flex justify-content-center mb-4">
                    <input
                      className="form-check-input me-2"
                      type="checkbox"
                      value=""
                      id="form2Example33"
                      checked
                    />
                    <label
                      className="form-check-label"
                      htmlFor="form2Example33"
                    >
                      Subscribe to our newsletter
                    </label>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="btn btn-primary btn-block mb-4"
                  >
                    Sign up
                  </button>

                  {/* Register buttons */}
                  <div className="text-center">
                    <p>or sign up with:</p>
                    <Link
                      type="button"
                      className="btn btn-primary btn-block mb-4"
                      to="/"
                    >
                      Home
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
