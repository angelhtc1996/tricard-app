import {request, sessionValidation} from 'services/httpClient';
import CONFIG from 'utils/config';

//TRICOR080
export const renegotiationsSimulation = async (params, dispatch, getState) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/renegotiations/simulation';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const beginning = getState().renegotiation.beginning;
    const data = {
      initialAmount: params.initialAmount,
      quotas: params.quotas,
      quotaId: params.quotaId,
      processId: beginning.processId,
      insuranceAccepted: params.insuranceAccepted,
    };

    const response = await request('POST', url, data, token, access_token);
    if (response) {
      return {response, ...data};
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
