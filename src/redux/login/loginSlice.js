import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLogin: false,
};

export const loginSlice = createSlice({
  name: "loginLogout",
  initialState,
  reducers: {
    login: (state) => {
      state.isLogin = true;
    },
    logout: (state) => {
      state.isLogin = false;
      sessionStorage.clear(); //clearing session storage.
    },
  },
});

// Action creators are generated for each case reducer function
export const { login, logout } = loginSlice.actions;

export default loginSlice.reducer;
