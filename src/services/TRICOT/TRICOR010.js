import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR010
export const getCustomerDocumentDetail = async (
  params,
  dispatch,
  getState,
  rejectWithValue,
) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = `/customers/${rut}/documents/${params.folio}?date=${params.date}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    if (
      response != null &&
      response['documentContent'] != null &&
      response['documentContent']['content'] != null
    ) {
      return response['documentContent']['content'];
    }
    return null;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      rejectWithValue(error);
    }
    throw e;
  }
};
