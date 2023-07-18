import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import "../../style/SweetAlert.css";
import "../../style/AddProduct.css";
import { useFormik } from "formik";
import axios from "axios";

const AddProductForm = () => {
  const { selectedBlog } = useSelector((state) => state.product);
  const [showAlert, setShowAlert] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const categoryData = useSelector((state) => state.product.category);

  const { values, handleChange, handleSubmit, setValues } = useFormik({
    initialValues: {
      name: "",
      price: "",
      quantity: "",
      category: "",
      image: "",
    },
    onSubmit: (values, action) => {
      const formData = new FormData();
      formData.append("Productname", values.name);
      formData.append("price", values.price);
      formData.append("quantity", values.quantity);
      formData.append("Category", values.category);
      formData.append("image", selectedFile);

      if (selectedBlog != null) {
        axios
          .post("https://localhost:5001/api/Product/UpdateProduct", formData)
          .then((response) => {
            console.log(response.data);
            action.resetForm();
            setSelectedFile(null);
            setShowAlert(true);
          })
          .catch((error) => {
            console.error(error);
            alert("Failed to update Product.");
          });
      } else {
        axios
          .post("https://localhost:5001/api/Product/addProduct", formData)
          .then((response) => {
            console.log(response.data);
            action.resetForm();
            setSelectedFile(null);
            setShowAlert(true);
          })
          .catch((error) => {
            console.error(error);
            alert("Failed to add Product.");
          });
      }
    },
  });

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  useEffect(() => {
    if (showAlert) {
      Swal.fire({
        position: "center",
        icon: "success",
        title: "Product has been added successfully!",
        showConfirmButton: false,
        timer: 1500,
      });
      setShowAlert(false);
    }
    if (selectedBlog) {
      setValues({
        Id: selectedBlog.id,
        name: selectedBlog.productname,
        price: selectedBlog.price,
        quantity: selectedBlog.quantity,
        category: selectedBlog.category,
      });
    }
  }, [showAlert, selectedBlog, setValues]);

  return (
    <div className="container-addProduct">
      <div className="d-flex justify-content-center align-items-center second-Div">
        <div className="Con">
          <h2 className="text-center m-3">Add Product</h2>
          <form onSubmit={handleSubmit} className="m-2">
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="price">Price:</label>
              <input
                type="number"
                className="form-control"
                id="price"
                name="price"
                value={values.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="quantity">Quantity:</label>
              <input
                type="number"
                className="form-control"
                id="quantity"
                name="quantity"
                value={values.quantity}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="Category">Category:</label>
              <select
                className="form-control"
                id="category"
                name="category"
                value={values.category}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select Category
                </option>
                {categoryData.map((each) => (
                  <option key={each} value={each}>
                    {each}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="image">Image:</label>
              <input
                type="file"
                className="form-control"
                id="image"
                name="img"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
            <button type="submit" className="btn btn-primary mt-2">
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProductForm;
