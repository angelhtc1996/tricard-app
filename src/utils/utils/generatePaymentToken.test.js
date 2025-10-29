import {generatePaymentToken} from './generatePaymentToken';

jest.mock('moment', () => {
  // return () => {
  //   const moment = jest.requireActual('moment'); //('2022-03-21T20:26:37.000Z')
  //   moment.utc('2022-03-21T20:26:37.000Z');
  //   return moment;
  // };
  return (...args) => {
    if (args.length > 0) {
      return jest.requireActual('moment')(...args);
    }
    return jest.requireActual('moment')(
      '2022-03-21 20:26:37',
      'YYYY-MM-DD HH:mm:ss',
    );
  };
});

test('generate token rut less than 8 characters', () => {
  expect(generatePaymentToken('66271196')).toBe('TRI06627119620220321202637');
  expect(generatePaymentToken('6271196')).toBe('TRI00627119620220321202637');
  expect(generatePaymentToken('1196')).toBe('TRI00000119620220321202637');
});

test('generate token rut equal 9 characters', () => {
  expect(generatePaymentToken('166271196')).toBe('TRI16627119620220321202637');
  expect(generatePaymentToken('261428335')).toBe('TRI26142833520220321202637');
});

test('generate token rut more than 9 characters', () => {
  expect(generatePaymentToken('1662711968')).toBe(
    'TRI166271196820220321202637',
  );
  expect(generatePaymentToken('2614283358')).toBe(
    'TRI261428335820220321202637',
  );
});

test('generate token without rut', () => {
  expect(generatePaymentToken('')).toBe('TRI00000000020220321202637');
});
