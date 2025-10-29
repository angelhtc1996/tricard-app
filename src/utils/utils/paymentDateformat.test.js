import {paymentDateFormat} from './paymentDateFormat';

jest.mock('moment', () => {
  return () => jest.requireActual('moment')('2022-07-25T12:00:00.000Z');
});

test('get payment date format', () => {
  const response = paymentDateFormat();
  expect(response).toBe('2022-07-25');
});
