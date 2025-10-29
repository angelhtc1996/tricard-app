import {request, sessionValidation} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR005
export const customerUpdatePassword = async (params, dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = `/authentications/${rut}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;
    const data = {
      channel: 'MOBILE',
      currentPassword: params.currentPassword,
      newPassword: params.newPassword,
      newPasswordConfirmation: params.newPassword,
    };

    const response = await request('PUT', url, data, token, access_token);
    if (response != null && response.code != null && response.code === 0) {
      return response;
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR005'],
    );
  } catch (e) {
    sessionValidation(e, dispatch);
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
