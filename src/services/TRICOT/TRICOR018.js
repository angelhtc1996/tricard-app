import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR018
export const getCustomerInvoicedMovements = async (
  period,
  dispatch,
  getState,
) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const productSelected = getState().customer.productSelected;
    const endpoint = `/customers/${rut}/movements/${period}`;
    const url =
      CONFIG.APIURL +
      CONFIG.APIVERSION +
      endpoint +
      '?entityCode=' +
      productSelected.entityCode +
      '&productCode=' +
      productSelected.productCode;

    const response = await request('GET', url, null, token, access_token);
    // console.log('InvoicedMovements ' + JSON.stringify(response['movementDetailItems']))
    if (response != null && response['movementDetailItems'] != null) {
      const movements = response['movementDetailItems'];
      if (Array.isArray(movements) && movements.length > 0) {
        return movements;
      }
      return [];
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
