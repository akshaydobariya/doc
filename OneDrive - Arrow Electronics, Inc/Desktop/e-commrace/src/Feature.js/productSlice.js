// productSlice.js

import { createSlice } from "@reduxjs/toolkit";
import productData from "../productData";

const productSlice = createSlice({
  name: "product",
  initialState: {
    selectedBlog: null,
    items: productData,
    searchProduct: [],
    category: ["Mens wear", "Woman Wear", "Children Wear"],
  },
  reducers: {
    addProduct: (state, action) => {
      state.items.push(action.payload);
    },
    deleteProduct: (state, action) => {
      let find = state.items.findIndex((each) => each.id === action.payload.id);
      if (find !== -1) {
        state.items.splice(find, 1);
      }
    },
    serchProduct: (state, action) => {
      state.searchProduct = [];
      state.searchProduct = state.items.filter((each) =>
        each.name.includes(action.payload)
      );
      if (state.searchProduct.length === 0) {
        state.searchProduct = [];
      }
    },
    setSelectedBlog: (state, action) => {
      state.selectedBlog = action.payload;
    },
    clearSelectedBlog: (state) => {
      state.selectedBlog = null;
    },
  },
});

export const {
  addProduct,
  setSelectedBlog,
  clearSelectedBlog,
  deleteProduct,
  serchProduct,
  updateProduct,
} = productSlice.actions;

export default productSlice.reducer;
