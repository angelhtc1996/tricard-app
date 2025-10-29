import {requestHtml} from 'services/httpClient';

import CONFIG from 'utils/config';

export const getECertSite = async params => {
  try {
    const endpoint = CONFIG.ECERTURL;
    const data = {
      process_id: params.process_id,
      secondaryData: {
        identificationNumber: params.identificationNumber,
        recordId: params.recordId,
        amount: params.amount,
        payeeName: params.payeeName,
        paymentTypeId: params.paymentTypeId,
        bankId: params.bankId,
        accountTypeId: params.accountTypeId,
        accountNumber: params.accountNumber,
        quotaAmount: params.quotaAmount,
        quotas: params.quotas,
        date: params.date,
        firstPaymentDate: params.firstPaymentDate,
        totalCost: params.totalCost,
        processId: params.processId,
      },
    };

    const response = await requestHtml('POST', endpoint, data);
    return response.data;
  } catch (e) {
    throw e;
  }
};
