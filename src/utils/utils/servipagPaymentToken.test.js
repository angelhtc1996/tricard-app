import {getInvoiceNumber, getIdentificationCode} from './servipagPaymentToken';

jest.mock('moment', () => {
  return (...args) => {
    if (args.length > 0) {
      return jest.requireActual('moment')(...args);
    }
    return jest.requireActual('moment')(
      '2022-03-21 12:00:00',
      'YYYY-MM-DD HH:mm:ss',
    );
  };
});

test('get invoiced number', () => {
  const response = getInvoiceNumber('162418335');
  expect(response).toBe('16241833220321120000');
});

test('get identification code', () => {
  const response = getIdentificationCode('162418335');
  expect(response).toBe('162420220321120000');
});
