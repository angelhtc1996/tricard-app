import {createSlice} from '@reduxjs/toolkit';

import {setupBranches, setupRegions} from './branches.actions';

export const initialState = {
  branches: [],
  regions: [],
};

const branchesSlice = createSlice({
  name: 'branches',
  initialState,
  reducers: {
    resetBranchesState: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(setupBranches.fulfilled, (state, action) => {
        state.branches = action.payload;
      })
      .addCase(setupRegions.fulfilled, (state, action) => {
        state.regions = action.payload;
      })
      .addCase(setupRegions.rejected, (state, _action) => {
        state.regions = [];
      });
  },
});

export const {resetBranchesState} = branchesSlice.actions;
export default branchesSlice.reducer;
