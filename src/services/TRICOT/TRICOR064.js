import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR064
export const getFeasibility = async (params, dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;

    const endpoint = '/withdrawals/feasibility';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;
    const data = {
      origin: params.origin,
      identificationNumber: rut,
    };
    const response = await request('POST', url, data, token, access_token);

    if (response != null) {
      return response['feasibility'];
    }
    return false;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
