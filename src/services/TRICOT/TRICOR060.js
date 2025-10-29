import {request, sessionValidation} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR060
export const sendFolioDocument = async (params, dispatch, getState) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;

    const endpoint = '/documents/emailing';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('POST', url, params, token, access_token);
    // console.log( 'send email response ' + JSON.stringify(response))
    if (response != null) {
      return response;
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR060'],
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
