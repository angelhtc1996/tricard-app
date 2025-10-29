import {request, sessionValidation} from 'services/httpClient';
import {validateArray} from 'utils/utils/validateArray';
import CONFIG from 'utils/config';

//TRICOR019
export const getCustomerNonInvoicedMovements = async (
  _params,
  dispatch,
  getState,
) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const productSelected = getState().customer.productSelected;
    const endpoint = `/customers/${rut}/noninvoicedmovements`;
    const url =
      CONFIG.APIURL +
      CONFIG.APIVERSION +
      endpoint +
      '?entityCode=' +
      productSelected.entityCode +
      '&productCode=' +
      productSelected.productCode;

    const response = await request('GET', url, null, token, access_token);
    if (response != null && response['nonInvoicedMovementItems'] != null) {
      const movements = response['nonInvoicedMovementItems'];
      if (validateArray(movements)) {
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
