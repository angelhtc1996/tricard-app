import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR065
export const getWithdrawalState = async (
  processId,
  dispatch,
  getState,
  rejectWithValue,
) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;

    const endpoint = `/withdrawals/${rut}/processes/${processId}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    return response;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      return rejectWithValue(error);
    }
    throw e;
  }
};
