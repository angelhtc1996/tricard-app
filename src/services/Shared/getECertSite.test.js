import {getECertSite} from './getECertSite';
import * as api from 'services/httpClient';

jest.mock('utils/config', () => {
  return {
    ECERTURL: 'url.com',
  };
});

api.requestHtml = jest.fn();

test('get ecert html', async () => {
  // Given
  const html = {
    data: `<html>
  <head></head>
  <body></body>
  </html>`,
  };
  api.requestHtml.mockResolvedValue(html);
  const params = {
    process_id: 1234,
    identificationNumber: 'identificationNumber',
    recordId: 'recordId',
    amount: 'amount',
    payeeName: 'payeeName',
    paymentTypeId: 'paymentTypeId',
    bankId: 'bankId',
    accountTypeId: 'accountTypeId',
    accountNumber: 'accountNumber',
    quotaAmount: 'quotaAmount',
    quotas: 'quotas',
    date: 'date',
    firstPaymentDate: 'firstPaymentDate',
    totalCost: 'totalCost',
    processId: 'processId',
  };
  // When
  const response = await getECertSite(params);
  //Then
  expect(response).toBe(`<html>
  <head></head>
  <body></body>
  </html>`);
  expect(api.requestHtml).toHaveBeenCalledTimes(1);
  expect(api.requestHtml).toHaveBeenCalledWith('POST', 'url.com', {
    process_id: 1234,
    secondaryData: {
      identificationNumber: 'identificationNumber',
      recordId: 'recordId',
      amount: 'amount',
      payeeName: 'payeeName',
      paymentTypeId: 'paymentTypeId',
      bankId: 'bankId',
      accountTypeId: 'accountTypeId',
      accountNumber: 'accountNumber',
      quotaAmount: 'quotaAmount',
      quotas: 'quotas',
      date: 'date',
      firstPaymentDate: 'firstPaymentDate',
      totalCost: 'totalCost',
      processId: 'processId',
    },
  });
});

test('error ecert', async () => {
  // Given
  api.requestHtml.mockRejectedValue(new Error('error message'));
  //When
  try {
    const params = {};
    await getECertSite(params);
  } catch (error) {
    expect(error.message).toBe('error message');
  }
});
