/* eslint-disable eqeqeq */
import axios from 'axios';

import {clearToken, clearCredentials} from 'store/modules/auth';
import {setAppIsLoading} from 'store/modules/app';
import {resetCustomerState} from 'store/modules/customer';

import {NativeModules} from 'react-native';
import MCReactModule from 'react-native-marketingcloudsdk';
const {ISReactModule} = NativeModules;

import qs from 'qs';

import CONFIG from 'utils/config';

export const request = async (method, url, data, token, access_token) => {
  try {
    let headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    if (access_token != null) {
      headers.Authorization = `Bearer ${access_token}`;
    }

    if (token !== null) {
      headers['customer-key'] = token;
    }

    console.log('url', url);
    const options = {method, headers, data, url, timeout: CONFIG.AXIOSTIMEOUT};
    if (method === 'GET') {
      delete options.data;
    }
    const response = await axios(options);
    return response.data;
  } catch (e) {
    return handleError(url, e);
  }
};

export const requestHtml = async (method, url, params) => {
  try {
    console.log(url);
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
    };
    const data = qs.stringify(params);
    const options = {method, headers, data, url, timeout: CONFIG.AXIOSTIMEOUT};
    if (method === 'GET') {
      delete options.data;
    }
    return await axios(options);
  } catch (e) {
    return handleError(url, e);
  }
};

export const requestblob = async (method, url, data) => {
  try {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    const options = {
      method,
      headers,
      data,
      url, //: url + '&timestamp=' + moment().unix(),
      responseType: 'blob',
      timeout: CONFIG.AXIOSTIMEOUT,
    };
    if (method === 'GET') {
      delete options.data;
    }
    return await axios(options);
  } catch (e) {
    if (e.response) {
      console.error(`(requestblob) response error ${url} ,  ${e}`);
    } else if (e.request) {
      console.error('requestblob error ' + e);
    }
  }
};

export const sessionValidation = async (response, dispatch) => {
  if (
    response.status === 401 &&
    (response.message.includes('Session does not exists for current key') ||
      response.message.includes('The access token is missing') ||
      response.message.includes('The access token is invalid or has expired'))
  ) {
    MCReactModule.setContactKey('0');
    MCReactModule.clearAttribute('rut');
    ISReactModule.setUser('');
    ISReactModule.clearAttribute('rut');
    dispatch(setAppIsLoading());
    dispatch(resetCustomerState());
    dispatch(clearCredentials());
    dispatch(clearToken());
  }
};

const handleError = (url, e) => {
  if (e.response) {
    // client received an error response (5xx, 4xx)
    console.error(`response error ${url} ,  ${e}`);
    let status = '';
    let message = '';
    let errorTitle = '';
    let errorMesage = '';

    if (e.response.data && e.response.data.status) {
      status = e.response.data.status;
    } else if (e.response.status) {
      status = e.response.status;
    }

    if (
      e.response.data &&
      e.response.data.error &&
      e.response.data.error.message
    ) {
      // console.error(
      //   'response error message ' + e.response['data'].error.message,
      // );
      message = e.response.data.error.message;
    } else if (e.response.data && e.response.data.error_description) {
      message = e.response.data.error_description;
    }

    if (status == 400) {
      errorTitle = 'api.400_error_title';
      errorMesage = 'api.400_error_message';
    } else if (status == 401) {
      errorTitle = 'api.401_error_title';
      errorMesage = 'api.401_error_message';
    } else if (status == 403) {
      errorTitle = 'api.403_error_title';
      errorMesage = 'api.403_error_message';
    } else if (status == 500) {
      errorTitle = 'api.500_error_title';
      errorMesage = 'api.500_error_message';
    } else if (status == 404) {
      errorTitle = 'api.404_error_title';
      errorMesage = 'api.404_error_message';
    } else {
      errorTitle = 'api.common_error_title';
      errorMesage = message;
    }

    const error = {
      error: e,
      status,
      message,
      errorTitle,
      errorMesage,
    };
    return Promise.reject(error);
  } else {
    // client never received a response, or request never left
    return Promise.reject({
      error: e,
      status: 999,
      errorTitle: 'api.common_error_title',
      errorMesage: 'api.common_error_message',
    });
  }
};
