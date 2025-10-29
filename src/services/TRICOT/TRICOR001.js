import {request} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR001
export const signInWithCredentials = async (params, getState) => {
  try {
    const url = CONFIG.APIURL + CONFIG.APIVERSION + '/authentications';
    const access_token = getState().authentication.accessToken;
    const data = {
      identificationNumber: params.rut,
      password: params.password,
      recaptchaResponse: params.captchaToken,
      origin: params.origin,
    };
    const response = await request('POST', url, data, null, access_token);

    if (response != null && response.token != null) {
      return {
        token: response.token,
        rut: params.rut,
      };
    }
    throw new Error(resources.es.translation.tricard_core_errors.TRICOR001);
  } catch (e) {
    if (
      e &&
      e.error &&
      e.status &&
      e.message &&
      e.errorTitle &&
      e.errorMesage
    ) {
      const error = `${e.error} - ${e.message}`;
      throw new Error(error);
    }
    throw e;
  }
};
