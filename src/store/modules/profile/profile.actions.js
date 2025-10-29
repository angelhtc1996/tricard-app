import {createAsyncThunk} from '@reduxjs/toolkit';

import {
  GET_COMMUNES,
  GET_MARITAL_STATUSES,
  GET_COMMERCIAL_STATUSES,
  GET_FUNDORIGINS,
  GET_OCCUPATIONS,
  GET_PROFESSIONS,
  GET_ACTIVITIES,
  GET_REGIONS,
  GET_COUNTRIES,
  SEND_OTP,
  UPDATE_CONTACTABILITYDATA,
  UPDATE_COMMERCIALDATA,
  UPDATE_PERSONALDATA,
} from './profile.types';

import {getCommunes} from 'services/TRICOT/TRICOR006';
import {getMaritalStatuses} from 'services/TRICOT/TRICOR040';
import {getCommercialStatuses} from 'services/TRICOT/TRICOR041';
import {getFundorigins} from 'services/TRICOT/TRICOR042';
import {getOccupations} from 'services/TRICOT/TRICOR043';
import {getProfessions} from 'services/TRICOT/TRICOR044';
import {getActivities} from 'services/TRICOT/TRICOR045';
import {getRegions} from 'services/TRICOT/TRICOR046';
import {getCountries} from 'services/TRICOT/TRICOR050';
import {createOTP} from 'services/TRICOT/TRICOR052';
import {updateContactabilityData} from 'services/TRICOT/TRICOR053';
import {updateCommercialData} from 'services/TRICOT/TRICOR054';
import {updatePersonalData} from 'services/TRICOT/TRICOR055';

export const setupCommunes = createAsyncThunk(
  GET_COMMUNES,
  async (provinceCode, {getState, dispatch}) => {
    return getCommunes(provinceCode, dispatch, getState);
  },
);

export const setupMaritalStatuses = createAsyncThunk(
  GET_MARITAL_STATUSES,
  async (_, {getState, dispatch}) => {
    return getMaritalStatuses(dispatch, getState);
  },
);

export const setupCommercialStatuses = createAsyncThunk(
  GET_COMMERCIAL_STATUSES,
  async (_, {getState, dispatch}) => {
    return getCommercialStatuses(dispatch, getState);
  },
);

export const setupFundorigins = createAsyncThunk(
  GET_FUNDORIGINS,
  async (_, {getState, dispatch}) => {
    return getFundorigins(dispatch, getState);
  },
);

export const setupOccupations = createAsyncThunk(
  GET_OCCUPATIONS,
  async (_, {getState, dispatch}) => {
    return getOccupations(dispatch, getState);
  },
);

export const setupProfessions = createAsyncThunk(
  GET_PROFESSIONS,
  async (_, {getState, dispatch}) => {
    return getProfessions(dispatch, getState);
  },
);

export const setupActivities = createAsyncThunk(
  GET_ACTIVITIES,
  async (_, {getState, dispatch}) => {
    return getActivities(dispatch, getState);
  },
);

export const setupRegions = createAsyncThunk(
  GET_REGIONS,
  async (_, {getState, dispatch}) => {
    return getRegions(dispatch, getState);
  },
);

export const setupCountries = createAsyncThunk(
  GET_COUNTRIES,
  async (_, {getState, dispatch}) => {
    return getCountries(dispatch, getState);
  },
);

export const setupOTP = createAsyncThunk(
  SEND_OTP,
  async (params, {getState, dispatch}) => {
    return createOTP(params, dispatch, getState);
  },
);

export const setupUpdateContactabilityData = createAsyncThunk(
  UPDATE_CONTACTABILITYDATA,
  async (code, {getState, dispatch}) => {
    return updateContactabilityData(code, dispatch, getState);
  },
);

export const setupUpdateCommercialData = createAsyncThunk(
  UPDATE_COMMERCIALDATA,
  async (params, {getState, dispatch}) => {
    return updateCommercialData(params, dispatch, getState);
  },
);

export const setupUpdatePersonalData = createAsyncThunk(
  UPDATE_PERSONALDATA,
  async (params, {getState, dispatch}) => {
    return updatePersonalData(params, dispatch, getState);
  },
);
