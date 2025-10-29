import {request, sessionValidation} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR038
export const getNegativeRecords = async (params, dispatch) => {
  try {
    const endpoint =
      '/negativerecords' +
      '?identificationNumber=' +
      params.rut +
      '&entityCode=' +
      params.entityCode +
      '&productCode=' +
      params.productCode;

    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request(
      'GET',
      url,
      null,
      params.token,
      params.access_token,
    );
    console.log('GET negativeRecords response >>> ', response);
    if (response != null && response['negativeRecords'] != null) {
      return response['negativeRecords'];
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR038'],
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
