import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      let find = state.cart.findIndex((item) => item.id === action.payload.id);
      if (find >= 0) {
        state.cart[find].quantity += 1;
      } else {
        state.cart.push(action.payload);
      }
    },

    getCartTotal: (state) => {
      let { totalQuantity, totalPrice } = state.cart.reduce(
        (cartTotal, cartItem) => {
          console.log("carttotal", cartTotal);
          console.log("cartitem", cartItem);
          const { price, uquantity } = cartItem;
          console.log(price, uquantity);
          const itemTotal = price * uquantity;
          cartTotal.totalPrice += itemTotal;
          cartTotal.totalQuantity += uquantity;
          return cartTotal;
        },
        {
          totalPrice: 0,
          totalQuantity: 0,
        }
      );
      state.totalPrice = parseInt(totalPrice.toFixed(2));
      state.totalQuantity = totalQuantity;
    },

    removeItem: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    increaseItemQuantity: (state, action) => {
      const { id, uquantity } = action.payload;
      console.log(`${id} id`);
      state.cart = state.cart.map((item) => {
        if (item.id === id) {
          if (item.quantity > uquantity) {
            return { ...item, uquantity: item.uquantity + 1 };
          }
        }
        return item;
      });
    },

    decreaseItemQuantity: (state, action) => {
      const { id, uquantity } = action.payload;

      state.cart = state.cart.map((item) => {
        if (item.id === id) {
          if (uquantity > 1) {
            return { ...item, uquantity: item.uquantity - 1 };
          }
        }
        return item;
      });
    },
  },
});

export const {
  addToCart,
  getCartTotal,
  removeItem,
  increaseItemQuantity,
  decreaseItemQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
