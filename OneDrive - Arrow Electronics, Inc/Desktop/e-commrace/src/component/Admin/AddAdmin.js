import { useFormik } from "formik";
import { signUpSchemas } from "../../Schemas";
import { useDispatch } from "react-redux";
import { addAdmin } from "../../Feature.js/LoginSlice";

const AddAdmin = () => {
  const dispatch = useDispatch();
  const { values, errors, touched, handleBlur, handleSubmit, handleChange } =
    useFormik({
      initialValues: { email: "", password: "" },
      validationSchema: signUpSchemas,
      onSubmit: (values, action) => {
        console.log(values);
        dispatch(addAdmin(values));
        action.resetForm();
      },
    });

  return (
    <div className="container">
      <div className="d-flex justify-content-center align-items-center second-Div">
        <div className="Con">
          <h2 className="text-center m-4">Login Form</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter email"
                required
              />
              {errors.email && touched.email ? (
                <p className="form-error text-danger">{errors.email}</p>
              ) : null}
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter password"
                required
              />
              {errors.password && touched.password ? (
                <p className="form-error text-danger">{errors.password}</p>
              ) : null}
            </div>
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddAdmin;
