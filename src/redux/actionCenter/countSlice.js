import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  countReduxData: [],
};

export const countSlice = createSlice({
  name: "count",
  initialState,
  reducers: {
    countReduxData: (state, actions) => {
      state.countReduxData = actions.payload || [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { countReduxData } = countSlice.actions;

export default countSlice.reducer;
