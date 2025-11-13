import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  refreshHeader: false,
};

export const refreshHeaderSlice = createSlice({
  name: "refreshHeader",
  initialState,
  reducers: {
    refresh: (state, action) => {
      state.refreshHeader = !action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { refresh } = refreshHeaderSlice.actions;

export default refreshHeaderSlice.reducer;
