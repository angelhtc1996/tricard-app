import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR061
export const withdrawalBeginning = async (
  dispatch,
  getState,
  rejectWithValue,
) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const superMode = getState().withdrawal.superMode;
    const endpoint = '/withdrawals/beginning';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const origin = superMode ? 'SUPERWITHDRAWAL' : 'WITHDRAWAL';

    const data = {
      identificationNumber: rut,
      executiveCode: 123,
      branchCode: 711,
      origin,
    };

    // console.log('withdrawal beginning data ' + JSON.stringify(data))

    const response = await request('POST', url, data, token, access_token);
    if (response != null) {
      return {
        ...data,
        ...response,
      };
    }
    return null;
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
