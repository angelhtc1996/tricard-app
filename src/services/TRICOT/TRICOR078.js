import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR078
export const getCreditCardData = async (params, dispatch) => {
  try {
    const {access_token, token, rut, entityCode, productCode} = params;
    const endpoint = '/creditcards/physical';
    const url =
      CONFIG.APIURL +
      CONFIG.APIVERSION +
      endpoint +
      `?identificationNumber=${rut}&entityCode=${entityCode}&productCode=${productCode}`;

    const response = await request('GET', url, null, token, access_token);

    return response;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
