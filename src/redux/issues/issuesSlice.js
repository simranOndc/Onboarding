import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  issueTypeId: "raised_against_me",
  issueTabId: "all",
  closeOpenIssue: false,
};

export const issueSlice = createSlice({
  name: "tabUpdate",
  initialState,
  reducers: {
    updateIssueType: (state, actions) => {
      state.issueTypeId = actions.payload;
    },
    updateIssueTab: (state, actions) => {
      state.issueTabId = actions.payload;
    },
    closeOpenIssueTab: (state, actions) => {
      state.closeOpenIssue = actions.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { updateIssueType, updateIssueTab, closeOpenIssueTab } =
  issueSlice.actions;

export default issueSlice.reducer;
