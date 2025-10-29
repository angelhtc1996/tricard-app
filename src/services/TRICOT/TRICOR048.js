import {request, sessionValidation} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR048
export const setCreditCardStatus = async (params, dispatch) => {
  try {
    const endpoint = '/creditcards/status';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;
    let action = 'lock';
    if (params.state) {
      action = 'unlock';
    }

    const data = {
      action,
      identificationNumber: params.rut,
      entityCode: params.entityCode,
      productCode: params.productCode,
    };

    const response = await request(
      'PUT',
      url,
      data,
      params.token,
      params.access_token,
    );
    if (response != null) {
      return response;
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR048'],
    );
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
