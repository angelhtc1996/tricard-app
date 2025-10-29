import {request, sessionValidation} from 'services/httpClient';
import CONFIG from 'utils/config';

//TRICOR079
export const renegotiationsBeginning = async (
  dispatch,
  getState,
  rejectWithValue,
) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/renegotiations/beginning';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const data = {
      identificationNumber: rut,
      executiveCode: 123,
      branchCode: 711,
      channel: 'APP',
    };
    const response = await request('POST', url, data, token, access_token);
    return response;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      return rejectWithValue(error);
    } else {
      return rejectWithValue(e.message);
    }
  }
};
