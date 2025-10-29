import {request, sessionValidation} from 'services/httpClient';
import CONFIG from 'utils/config';
import {resources} from 'i18n/i18n';

//TRICOR062
export const withdrawalsSimulation = async (params, dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/withdrawals/simulation';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const beginning = getState().withdrawal.beginning;

    if (beginning == null) {
      throw new Error(
        resources.es.translation['tricard_core_errors']['TRICOR062'],
      );
    }

    const data = {
      identificationNumber: rut,
      payeeIdentificationNumber: rut,
      processId: beginning.processId,
      amount: params.amount,
    };

    const response = await request('POST', url, data, token, access_token);
    if (response != null && response['paymentPlans'] != null) {
      return {
        paymentPlans: response['paymentPlans'],
        amount: params.amount,
        quota: params.quota,
        deferral: params.deferral,
      };
    }
    return null;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
