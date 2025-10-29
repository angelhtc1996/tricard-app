import {request, sessionValidation} from 'services/httpClient';
import CONFIG from 'utils/config';

//TRICOR068
export const getCustomerProducts = async (dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token; //'112dddb9-20aa-4db8-889f-7af2b17cab5b';
    const access_token = getState().authentication.accessToken; //'5P83oQAPRYu0GuU4LsHufcT6mk2brV5Z';

    const endpoint = `/customers/${rut}/products`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const response = await request('GET', url, null, token, access_token);
    if (response.products) {
      return response.products;
    }
    return response;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
