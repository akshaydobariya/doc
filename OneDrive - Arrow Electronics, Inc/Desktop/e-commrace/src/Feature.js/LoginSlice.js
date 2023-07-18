import { createSlice } from "@reduxjs/toolkit";

export const LoginSlice = createSlice({
  name: "LoginSlice",
  initialState: {
    login: null,
    adminlog: false,
    admin: [{ email: "admin@gmail.com", password: 1234567 }],
    register: [
      {
        firstName: "akshay",
        lastName: "dobariya",
        email: "akshay@gmail.com",
        password: 1234567,
      },
    ],
  },
  reducers: {
    addAdmin: (state, action) => {
      const find = state.admin.find(
        (each) => each.email != action.payload.email
      );
      if (find) {
        state.adminError = "Enter a Valid Admin";
      } else {
        state.admin.push(action.payload);
      }
    },
    addRegister: (state, action) => {
      state.register.push(action.payload);
    },
    loginCheck: (state, action) => {
      let find = state.register.find((each) => {
        return (
          each.email == action.payload.email &&
          each.password == action.payload.password
        );
      });
      if (find) {
        state.login = true;
      } else {
        state.login = false;
      }
    },
    addLogin: (state, action) => {
      state.login = action.payload;
    },
    logout: (state) => {
      state.login = null;
    },
  },
});
export const { addAdmin, addRegister, logout, loginCheck, addLogin } =
  LoginSlice.actions;
export default LoginSlice.reducer;
