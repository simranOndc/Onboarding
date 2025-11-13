import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isCheckNow: true,
};

export const checkNowSlice = createSlice({
  name: "checkNow",
  initialState,
  reducers: {
    checkNow: (state = initialState, actions) => {
      state.isCheckNow = actions.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { checkNow } = checkNowSlice.actions;

export default checkNowSlice.reducer;
