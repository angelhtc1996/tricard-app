import {createAsyncThunk} from '@reduxjs/toolkit';

import {
  CUSTOMER_GET_PERIODS,
  CUSTOMER_DOCUMENTS,
  CUSTOMER_DOCUMENT_DETAIL,
  CUSTOMER_GET_PAYMENTS,
  CUSTOMER_GET_BALANCE,
  CUSTOMER_GET_PHONES,
  CUSTOMER_GET_ADDRESS,
  CUSTOMER_DATA,
  CUSTOMER_GET_INVOICED_MOVEMENTS,
  CUSTOMER_GET_NON_INVOICED_MOVEMENTS,
  USER_DOCUMENTS,
  FOLIO_DOCUMENTS,
  EMAIL_DOCUMENT,
  CUSTOMER_PRODUCTS,
} from './customer.types';

import {getCustomerPeriods} from 'services/TRICOT/TRICOR008';
import {getCustomerDocuments} from 'services/TRICOT/TRICOR009';
import {getCustomerDocumentDetail} from 'services/TRICOT/TRICOR010';
import {getCustomerPayments} from 'services/TRICOT/TRICOR011';
import {getCustomerBalance} from 'services/TRICOT/TRICOR012';
import {getCustomerPhones} from 'services/TRICOT/TRICOR014';
import {getCustomerAddress} from 'services/TRICOT/TRICOR015';
import {getCurrentCustomer} from 'services/TRICOT/TRICOR016';
import {getCustomerInvoicedMovements} from 'services/TRICOT/TRICOR018';
import {getCustomerNonInvoicedMovements} from 'services/TRICOT/TRICOR019';
import {getDocuments} from 'services/TRICOT/TRICOR058';
import {getFolioDocument} from 'services/TRICOT/TRICOR059';
import {sendFolioDocument} from 'services/TRICOT/TRICOR060';
import {getCustomerProducts} from 'services/TRICOT/TRICOR068';

export const setupPeriods = createAsyncThunk(
  CUSTOMER_GET_PERIODS,
  async (_, {getState, dispatch}) => {
    return getCustomerPeriods(dispatch, getState);
  },
);

export const setupDocuments = createAsyncThunk(
  CUSTOMER_DOCUMENTS,
  async (_, {getState, dispatch}) => {
    return getCustomerDocuments(dispatch, getState);
  },
);

export const setupDocumentDetail = createAsyncThunk(
  CUSTOMER_DOCUMENT_DETAIL,
  async (params, {getState, dispatch, rejectWithValue}) => {
    return getCustomerDocumentDetail(
      params,
      dispatch,
      getState,
      rejectWithValue,
    );
  },
);

export const setupPayments = createAsyncThunk(
  CUSTOMER_GET_PAYMENTS,
  async (page, {getState, dispatch}) => {
    return getCustomerPayments(page, dispatch, getState);
  },
);

export const setupBalance = createAsyncThunk(
  CUSTOMER_GET_BALANCE,
  async (_, {getState, dispatch}) => {
    return getCustomerBalance(dispatch, getState);
  },
);

export const setupPhones = createAsyncThunk(
  CUSTOMER_GET_PHONES,
  async (_, {getState, dispatch}) => {
    return getCustomerPhones(dispatch, getState);
  },
);

export const setupAddress = createAsyncThunk(
  CUSTOMER_GET_ADDRESS,
  async (_, {getState, dispatch}) => {
    return getCustomerAddress(dispatch, getState);
  },
);

export const setupCustomer = createAsyncThunk(
  CUSTOMER_DATA,
  async (params, {getState, dispatch}) => {
    return getCurrentCustomer(params, dispatch, getState);
  },
);

export const setupProducts = createAsyncThunk(
  CUSTOMER_PRODUCTS,
  async (_, {getState, dispatch}) => {
    return getCustomerProducts(dispatch, getState);
  },
);

export const setupInvoicedMovements = createAsyncThunk(
  CUSTOMER_GET_INVOICED_MOVEMENTS,
  async (period, {getState, dispatch}) => {
    return getCustomerInvoicedMovements(period, dispatch, getState);
  },
);

export const setupNonInvoicedMovements = createAsyncThunk(
  CUSTOMER_GET_NON_INVOICED_MOVEMENTS,
  async (params, {getState, dispatch}) => {
    return getCustomerNonInvoicedMovements(params, dispatch, getState);
  },
);

export const setupUserDocuments = createAsyncThunk(
  USER_DOCUMENTS,
  async (_, {getState, dispatch}) => {
    return getDocuments(dispatch, getState);
  },
);

export const setupDocumentFolio = createAsyncThunk(
  FOLIO_DOCUMENTS,
  async (folio, {getState, dispatch}) => {
    return getFolioDocument(folio, dispatch, getState);
  },
);

export const sendEmailDocument = createAsyncThunk(
  EMAIL_DOCUMENT,
  async (params, {getState, dispatch}) => {
    return sendFolioDocument(params, dispatch, getState);
  },
);
