import {request, sessionValidation} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR015
export const getCustomerAddress = async (dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = `/customers/${rut}/addresses`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    // console.log('address ' + JSON.stringify(response))
    if (response != null) {
      return response;
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR015'],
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
