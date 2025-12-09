import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoader: false,
  error: false,
  onBoardingStatus: "",
  isFormDirty: false,
};

export const miscSlice = createSlice({
  name: "misc",
  initialState,
  reducers: {
    startLoader: (state) => {
      state.isLoader = true;
    },
    stopLoader: (state) => {
      state.isLoader = false;
    },
    onBoardingStatus: (state, actions) => {
      state.onBoardingStatus = actions.payload;
    },
    setErrorState: (state, action) => {
      state.error = action.payload;
    },
    setIsFormDirtyAction: (state, action) => {
      state.isFormDirty = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  startLoader,
  stopLoader,
  setErrorState,
  onBoardingStatus,
  setIsFormDirtyAction,
} = miscSlice.actions;

export default miscSlice.reducer;
