import {request, sessionValidation} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR039
export const setNegativeRecords = async (params, dispatch) => {
  try {
    const endpoint = '/negativerecords';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;
    let actionCode = 'A';
    if (params.state) {
      actionCode = 'B';
    }
    const data = {
      identificationNumber: params.rut,
      actionCode,
      type: params.type,
      entityCode: params.entityCode,
      productCode: params.productCode,
    };
    console.log('data TRICOR038 ' + JSON.stringify(data));
    const response = await request(
      'POST',
      url,
      data,
      params.token,
      params.access_token,
    );

    if (response != null) {
      return response;
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR039'],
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
