import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR022
export const getAccountTypes = async (dispatch, getState) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/accounttypes';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);

    if (response != null && response.accountTypes != null) {
      const accountTypes = response.accountTypes;
      return accountTypes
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
