import {request} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR002
export const getPasswordRecoverInfo = async (params, getState) => {
  try {
    const url = CONFIG.APIURL + CONFIG.APIVERSION + '/passwordrecoverinfo';
    const access_token = getState().authentication.accessToken;
    const data = {
      identificationNumber: params.rut,
      recaptchaResponse: params.captchaToken,
    };
    const response = await request('POST', url, data, null, access_token);
    if (response != null) {
      return {response, rut: params.rut};
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR002'],
    );
  } catch (e) {
    if (e.status === 404) {
      throw new Error(
        'services_errors.common_title_error:services_errors.customer_not_found',
      );
    }

    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
