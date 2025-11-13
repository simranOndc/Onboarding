import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  actionCenterReduxData: [],
};

export const actionCenterSlice = createSlice({
  name: "actionCenter",
  initialState,
  reducers: {
    actionCenterReduxData: (state, actions) => {
      state.actionCenterReduxData = actions.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { actionCenterReduxData } = actionCenterSlice.actions;

export default actionCenterSlice.reducer;
