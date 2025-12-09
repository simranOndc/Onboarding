import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isSelectOrg: false,
  selectedOrgName: "",
};

export const selectOrganisationSlice = createSlice({
  name: "selectOrganisation",
  initialState,
  reducers: {
    selectOrg: (state, actions) => {
      state.isSelectOrg = actions.payload;
    },
    selectedOrgName: (state, actions) => {
      state.selectedOrgName = actions.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { selectOrg, selectedOrgName } = selectOrganisationSlice.actions;

export default selectOrganisationSlice.reducer;
