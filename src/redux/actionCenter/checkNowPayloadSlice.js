import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  priority: 1,
};

export const checkNowPayloadSlice = createSlice({
  name: "checkNowPayload",
  initialState,
  reducers: {
    checkNowPayload: (state = initialState, actions) => {
      state.priority = actions.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { checkNowPayload } = checkNowPayloadSlice.actions;

export default checkNowPayloadSlice.reducer;
