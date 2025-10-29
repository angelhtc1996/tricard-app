import {request, sessionValidation} from 'services/httpClient';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR055
export const updatePersonalData = async (params, dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = `/customers/${rut}/personaldata`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const data = {
      maritalStatusCode: params.maritalStatusCode,
      countryCode: params.countryCode,
      address: {
        regionCode: params.regionCode,
        communeCode: params.communeCode,
        street: params.street,
        number: params.number,
        apartment: params.apartment,
        reference: params.reference,
      },
    };

    const response = await request('PUT', url, data, token, access_token);
    if (response != null) {
      return response;
    }
    throw new Error(
      resources.es.translation['tricard_core_errors']['TRICOR055'],
    );
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
