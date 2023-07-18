import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, setSelectedBlog } from "../../Feature.js/productSlice";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "../../style/SweetAlert.css";
import "../../style/DeleteProduct.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const DeleteProduct = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [items, setItems] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://localhost:5001/api/Product/Product")
      .then((response) => setItems(response.data))
      .catch((error) => console.log(error));
  }, []);

  const deleteHandler = (item) => {
    setShowAlert(true);
    if (showAlert) {
      Swal.fire({
        title: "Are You Sure Delete Product?",
        showDenyButton: true,
        confirmButtonText: "Delete",
        denyButtonText: `Don't Delete`,
      }).then((result) => {
        if (result.isConfirmed) {
          axios
            .delete("https://localhost:5001/api/Product/DeleteProduct", {
              data: JSON.stringify(item),
              headers: {
                "Content-Type": "application/json",
              },
            })
            .then((response) => {
              if (response.data === true) {
                Swal.fire("Deleted!", "", "success");
              }
              // Update the items state after successful deletion
              setItems((prevItems) =>
                prevItems.filter((prevItem) => prevItem.id !== item.id)
              );
            })
            .catch((error) => console.log(error));
          Swal.fire("Deleted!", "", "success");
        } else if (result.isDenied) {
          Swal.fire("Changes are not saved", "", "info");
        }
      });
    }
  };

  const editHandler = (item) => {
    dispatch(setSelectedBlog(item));
    navigate("/admin/addproduct");
  };

  return (
    <div className="container">
      <div className="m-3 p-2">
        <div className="row">
          <h1 className="text-center">Top Product</h1>
          {items.map((item) => (
            <div key={item.id} className="col-md-4 mb-3">
              <div className="card m-4">
                <img
                  src={`https://localhost:5001/images/${item.imagePath}`}
                  className="card-img-top"
                  alt="..."
                  style={{ height: "200px" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">Price: {item.price}</p>
                  <div className="button-container d-flex align-items-center justify-content-center">
                    <button
                      className="btn btn-danger mx-2"
                      onClick={() => deleteHandler(item)}
                    >
                      Delete
                    </button>
                    <button
                      className="btn btn-primary"
                      onClick={() => editHandler(item)}
                    >
                      Edit
                    </button>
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

export default DeleteProduct;
