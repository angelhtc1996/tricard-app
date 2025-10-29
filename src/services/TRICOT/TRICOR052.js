import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR052
export const createOTP = async (params, dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;

    let phone, email;
    if (params.channel === 'EMAIL') {
      phone = params.phone;
      email = getState().customer.data.email;
    } else if (params.channel === 'SMS') {
      email = params.email;
      const {mobilePhoneNumber} = getState().customer.data;
      phone = mobilePhoneNumber;
    }

    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/validations';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const data = {
      identificationNumber: rut,
      channel: params.channel,
      origin: 'ORIGINATION',
      phone,
      email,
    };
    const response = await request('POST', url, data, token, access_token);
    return {response, channel: params.channel, param: params.param};
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
