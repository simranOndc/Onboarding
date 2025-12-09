import { createSlice } from "@reduxjs/toolkit";

let initialState = {};

export const filterSearchSlice = createSlice({
  name: "filterSearchPayload",
  initialState,
  reducers: {
    selectedFilterSearch: (state, actions) => {
      const { type, payload } = actions.payload || {};
      state[type] = payload;
      delete state["undefined"];
      delete state["filterSearchPayload/selectedFilterSearch"];
    },
  },
});

export const { selectedFilterSearch } = filterSearchSlice.actions;

export default filterSearchSlice.reducer;
