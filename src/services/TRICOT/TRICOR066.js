import moment from 'moment';
import {request, sessionValidation} from 'services/httpClient';

import CONFIG from 'utils/config';

//TRICOR066
export const withdrawalRetry = async (
  params,
  dispatch,
  getState,
  rejectWithValue,
) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;

    const withdrawalData = getState().withdrawal.data;
    const paymentMethods = getState().withdrawal.paymentMethods;
    const simulation = getState().withdrawal.simulation;
    const customer = getState().customer.data;

    const endpoint = '/withdrawals/confirmation/retry';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const data = {
      identificationNumber: rut,
      processId: params.processId,
      bankId: params.bankId,
      accountType: params.accountType,
      accountNumber: params.accountNumber,
      dataRetry: {
        recordId: parseInt(withdrawalData.plan.id),
        amount: simulation.amount,
        payeeName: customer.name,
        paymentTypeId: paymentMethods[0].value,
        quotaAmount: withdrawalData.plan.quotaAmount,
        quotas: simulation.quota,
        email: customer.email,
        date: moment().format('YYYY-MM-DD'),
        firstPaymentDate: withdrawalData.plan.dueDate,
        totalCost: withdrawalData.plan.total,
      },
    };

    const response = await request('POST', url, data, token, access_token);
    return response;
  } catch (e) {
    sessionValidation(e, dispatch);
    if (e && e.error && e.status && e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      return rejectWithValue(error);
    }
    throw e;
  }
};
