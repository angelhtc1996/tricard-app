import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR042
export const getFundorigins = async (dispatch, getState) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/fundorigins';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    // console.log('fund ' + JSON.stringify(response))
    if (response != null && response.origins != null) {
      const origins = response.origins;
      return origins.map(item => {
        return {value: item.code, label: item.name};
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
