import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR008
export const getCustomerPeriods = async (dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const productSelected = getState().customer.productSelected;

    const {entityCode, productCode} = productSelected;

    const endpoint = `/customers/${rut}/periods`;
    const url =
      CONFIG.APIURL +
      CONFIG.APIVERSION +
      endpoint +
      '?entityCode=' +
      entityCode +
      '&productCode=' +
      productCode;

    console.log('url', url);

    const response = await request('GET', url, null, token, access_token);
    // console.log(JSON.stringify(response))
    if (response != null && response['periodItems'] != null) {
      return response['periodItems'];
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
