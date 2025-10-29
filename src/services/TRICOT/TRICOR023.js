import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR023
export const getBanks = async (dispatch, getState) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/banks';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    if (response != null && response.banks != null) {
      const banks = response.banks;
      return banks
        .filter(item => item.active)
        .map(item => {
          return {value: item.id, label: item.name};
        });
    }
    return [];
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
