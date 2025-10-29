import {getWebPaymentSite} from './getWebPaymentSite';
import * as api from 'services/httpClient';

api.requestHtml = jest.fn();

jest.mock('utils/utils/paymentDateFormat', () => {
  return {
    paymentDateFormat: () => 'paymentDateFormat',
  };
});

jest.mock('utils/utils/servipagPaymentToken', () => {
  return {
    getIdentificationCode: () => 'getIdentificationCode',
    getInvoiceNumber: () => 'getInvoiceNumber',
  };
});

test('get webpay payment site html', async () => {
  // Given
  const html = {
    data: `<html>
  <head></head>
  <body></body>
  </html>`,
  };
  api.requestHtml.mockResolvedValue(html);

  const url = 'url.com';
  const rut = '66271196';
  const amount = 100000;
  const method = 'webpay';
  const customerData = {};
  const token = 'token123456';
  // When
  const response = await getWebPaymentSite(
    url,
    rut,
    amount,
    method,
    customerData,
    token,
  );
  //Then
  expect(response).toBe(`<html>
  <head></head>
  <body></body>
  </html>`);
  expect(api.requestHtml).toHaveBeenCalledTimes(1);
  expect(api.requestHtml).toHaveBeenCalledWith('POST', 'url.com/pivot', {
    identification_number: '66271196',
    total_amount: '100000',
    customer_tx_id: 'token123456',
    channel: '3',
  });
});

test('get servipag site html', async () => {
  // Given
  const html = {
    data: `<html>
  <head></head>
  <body></body>
  </html>`,
  };
  api.requestHtml.mockResolvedValue(html);

  const url = 'url.com';
  const rut = '66271196';
  const amount = 100000;
  const method = 'servipag';
  const customerData = {
    email: 'email@example.com',
    name: 'Gonzalo',
    duedate: '2022-07-25',
  };
  const token = 'token123456';
  // When
  const response = await getWebPaymentSite(
    url,
    rut,
    amount,
    method,
    customerData,
    token,
  );
  //Then
  expect(response).toBe(`<html>
  <head></head>
  <body></body>
  </html>`);
  expect(api.requestHtml).toHaveBeenCalled();
  expect(api.requestHtml).toHaveBeenCalledWith('POST', 'url.com/pivot', {
    channel_code: 151,
    payment_date: 'paymentDateFormat',
    total_amount: 100000,
    customer_tx_id: 'token123456',
    identification_number: '66271196',
    email: 'email@example.com',
    name: 'Gonzalo',
    sub_tx_id: 1,
    sub_identification_code: 'getIdentificationCode',
    sub_invoice_number: 'getInvoiceNumber',
    sub_amount: 100000,
    sub_due_date: '2022-07-25',
    channel: '3',
  });
});

test('error ecert', async () => {
  // Given
  api.requestHtml.mockRejectedValue(new Error('error message'));
  //When
  try {
    const params = {};
    await getWebPaymentSite(params);
  } catch (error) {
    expect(error.message).toBe('error message');
  }
});
