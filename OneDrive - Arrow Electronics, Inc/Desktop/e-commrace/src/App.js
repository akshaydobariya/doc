import { Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import "./App.css";
import AdminLogin from "./component/Admin/AdminLogin";
const Cart = lazy(() => import("./component/Product/Cart"));
const DeleteProduct = lazy(() => import("./component/Admin/DeleteProduct"));
const ShoppingCart = lazy(() => import("./component/Product/ShoppingCart"));
const AddAdmin = lazy(() => import("./component/Admin/AddAdmin"));
const AddProductForm = lazy(() => import("./component/Admin/AddProduct"));
const Admin = lazy(() => import("./component/Admin/Admin"));
const Login = lazy(() => import("./component/Login/Login"));
const Register = lazy(() => import("./component/Login/Register"));
const ContactUs = lazy(() => import("./component/Home/ContectUs"));
const AboutUs = lazy(() => import("./component/Home/AboutUs"));
const Home = lazy(() => import("./component/Home/Home"));
const Product = lazy(() => import("./component/Product/Product"));
const EditProduct = lazy(() => import("./component/Admin/EditProduct"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contect" element={<ContactUs />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="Adminlogin" element={<AdminLogin />} />
        <Route path="/admin" element={<Admin />}>
          <Route path="/admin/addproduct" element={<AddProductForm />} />
          <Route path="/admin/addadmin" element={<AddAdmin />} />
          <Route path="/admin/deleteProduct" element={<DeleteProduct />} />
          <Route path="/admin/editproduct/:id" element={<EditProduct />} />
        </Route>

        <Route path="/cart" element={<Cart />} />
        <Route path="/shoppingCart" element={<ShoppingCart />} />
        <Route path="*" element={<div>Page Not Found 404</div>} />
      </Routes>
    </Suspense>
  );
}

export default App;
