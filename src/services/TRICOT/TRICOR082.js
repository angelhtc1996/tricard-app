import {request, sessionValidation} from 'services/httpClient';
import CONFIG from 'utils/config';

//TRICOR082
export const renegotiationsConfirmation = async (
  params,
  dispatch,
  getState,
  rejectWithValue,
) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/renegotiations/confirmation';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const beginning = getState().renegotiation.beginning;
    const data = {
      processId: beginning.processId,
      ...params,
    };

    const response = await request('POST', url, data, token, access_token);
    if (response) {
      return {
        response,
        ...data,
      };
    }
    return null;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      return rejectWithValue(error);
    }
    return rejectWithValue(e);
  }
};
