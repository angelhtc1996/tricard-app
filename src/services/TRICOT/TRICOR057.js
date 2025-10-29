import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR057
export const updateInsurances = async (params, dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = `/customers/${rut}/insurancedata`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const data = {
      lifeInsuranceAccepted: params.life,
      creditLifeInsuranceAccepted: params.credit,
      unemploymentInsuranceAccepted: params.unemployment,
    };

    const response = await request('PUT', url, data, token, access_token);
    if (response != null) {
      return response;
    }
    return null;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
