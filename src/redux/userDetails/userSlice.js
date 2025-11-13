import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {},
};

export const userSlice = createSlice({
  name: "userDetails",
  initialState,
  reducers: {
    user: (state, actions) => {
      state.user = actions.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { user } = userSlice.actions;

export default userSlice.reducer;
