import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR024
export const getPaymentMethods = async (dispatch, getState) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/paymentmethods';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    if (response != null && response['paymentMethods'] != null) {
      const paymentMethods = response.paymentMethods;
      return paymentMethods
        .filter(item => item.active)
        .map(item => {
          return {value: item.id, label: item.name};
        });
    }
    return [];
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
