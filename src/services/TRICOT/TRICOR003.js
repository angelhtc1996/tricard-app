import {request} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR003
export const generateSecurityCode = async (params, getState) => {
  try {
    const rut = getState().authentication.rut;
    const token = getState().authentication.recoverInfo.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = `/securitycodes/${rut}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const data = {
      type: 'SMS',
      recaptchaResponse: params.captchaToken,
    };

    const response = await request('POST', url, data, token, access_token);
    if (response != null) {
      return response;
    }
  } catch (e) {
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
