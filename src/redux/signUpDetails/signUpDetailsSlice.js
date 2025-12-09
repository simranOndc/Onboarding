import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  step: 0,
  isRoleScreen: false,
  domain_data: {
    selectedDomainModal: null,
    selectedCategory: null,
  },
  selected_role_id: null, // Added to track selected role ID
  organisation_details: {},
};

export const signUpDetailsSlice = createSlice({
  name: "signUpDetails",
  initialState,
  reducers: {
    currentStep: (state, actions) => {
      state.step = actions.payload;
    },
    setIsRoleScreen: (state, action) => {
      state.isRoleScreen = action.payload;
    },
    setDomainData: (state, action) => {
      state.domain_data = {
        selectedDomainModal: action.payload.selectedDomainModal,
        selectedCategory: action.payload.selectedCategory,
      };
    },
    setRoleID: (state, action) => {
      state.selected_role_id = action.payload; // Update the selected role ID
    },
    setOrganisationDetails: (state, action) => {
      state.organisation_details = action.payload; // Update the organisation details
    },
    resetSignUpDetails: (state) => {
      state.step = 0;
      state.isRoleScreen = false;
      state.domain_data = {
        selectedDomainModal: null,
        selectedCategory: null,
      };
      state.selected_role_id = null; // Reset the selected role ID
      state.organisation_details = {}; // Reset the organisation details
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  currentStep,
  setDomainData,
  setRoleID,
  setOrganisationDetails,
  resetSignUpDetails,
} = signUpDetailsSlice.actions;

export default signUpDetailsSlice.reducer;
