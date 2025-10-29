import { requestHtml } from 'services/httpClient';

import { generatePaymentToken } from 'utils/utils/generatePaymentToken';
import { paymentDateFormat } from 'utils/utils/paymentDateFormat';
import {
  getIdentificationCode,
  getInvoiceNumber,
} from 'utils/utils/servipagPaymentToken';

export const getWebPaymentSite = async (
  url,
  rut,
  amount,
  method,
  customerData,
  token = null,
) => {
  try {
    if (!token) {
      token = generatePaymentToken(rut);
    }
    const endpoint = url + '/pivot';
    let data;
    if (method === 'webpay') {
      data = {
        identification_number: rut,
        total_amount: amount.toString(),
        customer_tx_id: token,
        channel: '3',
      };
    } else if (method === 'servipag') {
      data = {
        channel_code: 151,
        payment_date: paymentDateFormat(),
        total_amount: amount,
        customer_tx_id: token,
        identification_number: rut,
        email: customerData.email,
        name: customerData.name,
        sub_tx_id: 1,
        sub_identification_code: getIdentificationCode(rut),
        sub_invoice_number: getInvoiceNumber(rut),
        sub_amount: amount,
        sub_due_date: customerData.duedate,
        channel: '3',
      };
    }
    const response = await requestHtml('POST', endpoint, data);
    return response.data;
  } catch (e) {
    if (e.errorTitle && e.errorMesage) {
      const error = `${e.errorTitle}:${e.errorMesage}`;
      throw new Error(error);
    }
    throw e;
  }
};
