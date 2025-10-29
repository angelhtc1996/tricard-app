import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR011
export const getCustomerPayments = async (page, dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const productSelected = getState().customer.productSelected;

    const endpoint = `/customers/${rut}/payments?page=${page}&entityCode=${productSelected.entityCode}&productCode=${productSelected.productCode}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    return response['paymentItems'];
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
