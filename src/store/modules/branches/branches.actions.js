import {createAsyncThunk} from '@reduxjs/toolkit';

import {getBranches} from 'services/WP/getBranches';
import {getRegions} from 'services/WP/getRegions';

import {GET_BRANCHES, GET_BRANCHES_REGION} from './branches.types';

export const setupBranches = createAsyncThunk(GET_BRANCHES, async perPage => {
  const response = getBranches(perPage);
  return response;
});

export const setupRegions = createAsyncThunk(GET_BRANCHES_REGION, async () => {
  const response = getRegions();
  return response;
});
