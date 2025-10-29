import {request, sessionValidation} from 'services/httpClient';
import moment from 'moment';
import {resources} from 'i18n/i18n';
import CONFIG from 'utils/config';

//TRICOR063
export const withdrawalsConfirmation = async (dispatch, getState) => {
  try {
    const {rut} = getState().authentication.credentials;
    const token = getState().authentication.token;
    const access_token = getState().authentication.accessToken;
    const endpoint = '/withdrawals/confirmation';
    const url = CONFIG.APIURL + CONFIG.APIVERSION + endpoint;

    const withdrawalData = getState().withdrawal.data;
    const paymentMethods = getState().withdrawal.paymentMethods;
    const customer = getState().customer.data;
    const beginning = getState().withdrawal.beginning;
    const simulation = getState().withdrawal.simulation;

    let customerName = null;

    if (customer) {
      const name = customer.name ? customer.name : '';
      const firstLastname = customer.firstLastname
        ? customer.firstLastname
        : '';
      const secondLastname = customer.secondLastname
        ? customer.secondLastname
        : '';
      customerName = `${name} ${firstLastname} ${secondLastname}`;
    }

    if (
      withdrawalData == null ||
      withdrawalData.bankInformation == null ||
      withdrawalData.plan == null
    ) {
      throw new Error(
        resources.es.translation['tricard_core_errors']['TRICOR063'],
      );
    }

    const data = {
      identificationNumber: rut,
      recordId: withdrawalData.plan.id ? withdrawalData.plan.id : null,
      amount: parseFloat(simulation.amount),
      payeeName: customerName,
      paymentTypeId: paymentMethods[0].value,
      bankId: withdrawalData.bankInformation.bankId
        ? withdrawalData.bankInformation.bankId
        : null,
      accountTypeId: withdrawalData.bankInformation.accountTypeId
        ? withdrawalData.bankInformation.accountTypeId
        : null,
      accountNumber: withdrawalData.bankInformation.accountNumber
        ? withdrawalData.bankInformation.accountNumber
        : null,
      quotaAmount: withdrawalData.plan.quotaAmount
        ? withdrawalData.plan.quotaAmount
        : null,
      quotas: withdrawalData.plan.quotas
        ? parseInt(withdrawalData.plan.quotas)
        : null,
      email: withdrawalData.bankInformation.email,
      date: moment().format('YYYY-MM-DD'),
      firstPaymentDate: withdrawalData.plan.dueDate
        ? withdrawalData.plan.dueDate
        : null,
      totalCost: withdrawalData.plan.total
        ? parseFloat(withdrawalData.plan.total)
        : null,
      processId: beginning.processId ? beginning.processId : null,
    };

    const response = await request('POST', url, data, token, access_token);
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
