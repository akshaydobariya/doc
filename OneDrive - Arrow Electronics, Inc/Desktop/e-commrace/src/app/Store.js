import { configureStore } from "@reduxjs/toolkit";
import CartSlice from "../Feature.js/CartSlice";
import LoginSlice from "../Feature.js/LoginSlice";
import productSlice from "../Feature.js/productSlice";

export const store = configureStore({
  reducer: {
    allCart: CartSlice,
    Login: LoginSlice,
    product: productSlice,
  },
});
