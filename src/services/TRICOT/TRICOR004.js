import {request} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR004
export const generateCustomerPassword = async (params, getState) => {
  try {
    const rut = getState().authentication.rut;
    const token = getState().authentication.recoverInfo.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = `/authentications/${rut}/${params.code}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;
    const data = {
      channel: 'MOBILE',
      newPassword: params.password,
      newPasswordConfirmation: params.password,
    };

    const response = await request('PUT', url, data, token, access_token);
    if (response != null) {
      return response;
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR004'],
    );
  } catch (e) {
    if (e.status === 409) {
      throw new Error(e.message);
    }

    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
