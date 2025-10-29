import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR059
export const getFolioDocument = async (folio, dispatch, getState) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;

    const endpoint = `/documents/${folio}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    if (response != null && response['document'] != null) {
      return response['document'];
    }
    return null;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
