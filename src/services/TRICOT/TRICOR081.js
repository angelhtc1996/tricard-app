import {request, sessionValidation} from 'services/httpClient';
import CONFIG from 'utils/config';

//TRICOR081
export const renegotiationsPayment = async (params, dispatch, getState) => {
  try {
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/renegotiations/payment';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const beginning = getState().renegotiation.beginning;

    const data = {
      initialAmount: params.initialAmount,
      quotas: params.quotas,
      quotaId: params.quotaId,
      processId: beginning.processId,
      paymentAmount: params.paymentAmount,
      discountAmount: params.discountAmount,
      planCode: params.planCode,
      termCode: params.termCode,
      branchCode: 711,
      deferralCode: params.deferralCode,
      fingerprintCode: '1234',
      email: params.email,
      phoneNumber: params.phoneNumber,
      operationType: params.operationType,
      customerName: params.customerName,
      debtAmount: params.debtAmount,
      refinancedAmount: params.refinancedAmount,
      rate: params.rate,
      quotaAmount: params.quotaAmount,
      firstPaymentDate: params.firstPaymentDate,
      eac: params.eac,
      totalCost: params.totalCost,
    };

    const response = await request('POST', url, data, token, access_token);
    return {
      response,
      ...data,
    };
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
