import {request} from 'services/httpClient';

import CONFIG from 'utils/config';
import {encrypt} from 'utils/utils/encrypt';
import {resources} from 'i18n/i18n';

//OAUTH2
export const getAccessToken = async params => {
  try {
    const url =
      CONFIG.APIURL + CONFIG.APIVERSION + '/authentications/oauth2/token';
    const data = {
      grant_type: CONFIG.OAUTH2GRANTTYPE,
      client_id: CONFIG.OAUTH2CLIENTID,
      client_secret: CONFIG.OAUTH2CLIENTSECRET,
      scope: CONFIG.OAUTH2SCOPE,
    };

    const response = await request('POST', url, data, null);
    if (response !== null && response['access_token'] !== null) {
      if (params && params.password) {
        const encryptPassword = await encrypt(
          params.password,
          response['access_token'],
        );

        return {
          access_token: response['access_token'],
          password: encryptPassword,
        };
      } else {
        return {
          access_token: response['access_token'],
        };
      }
    }
    throw new Error(resources.es.translation['tricard_core_errors']['OAUTH2']);
  } catch (e) {
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
