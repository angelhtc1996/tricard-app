import {request, sessionValidation} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR017
export const updateCustomerData = async (data, dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = `/customers/${rut}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('PUT', url, data, token, access_token);
    // console.log('updateCustomerData ' + JSON.stringify(response))
    if (response != null) {
      return response;
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR017'],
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
