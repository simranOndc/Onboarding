import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isKyc: true,
};

export const kycSlice = createSlice({
  name: "kycVerification",
  initialState,
  reducers: {
    kycVerified: (state, actions) => {
      state.isKyc = actions.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { kycVerified } = kycSlice.actions;

export default kycSlice.reducer;
