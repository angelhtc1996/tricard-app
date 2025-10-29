import {request, sessionValidation} from 'services/httpClient';
import CONFIG from 'utils/config';

//TRICOR067
export const signOut = async (params, dispatch) => {
  try {
    const endpoint = `/authentications/${params.rut}`;
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;
    const token = params.token; //'112dddb9-20aa-4db8-889f-7af2b17cab5b';
    const access_token = params.access_token; //'5P83oQAPRYu0GuU4LsHufcT6mk2brV5Z';
    const response = await request('PATCH', url, null, token, access_token);
    console.log('TRICOR067 response', JSON.stringify(response));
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
