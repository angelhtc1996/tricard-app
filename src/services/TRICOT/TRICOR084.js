import {request, sessionValidation} from 'services/httpClient';
import CONFIG from 'utils/config';

//TRICOR084
export const validateWithdrawalOTP = async (params, dispatch) => {
  try {
    const {token, access_token, processId, identificationNumber, code} = params;

    const endpoint = '/withdrawals/validationotp/attempt';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const data = {
      processId,
      otpCode: code,
      identificationNumber,
    };
    const response = await request('POST', url, data, token, access_token);
    return response;
  } catch (e) {
    sessionValidation(e, dispatch);

    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw new Error(e);
  }
};
