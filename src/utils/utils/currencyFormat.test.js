import {currencyFormat} from './currencyFormat';

test('currencyFormat', () => {
  expect(currencyFormat(null)).toBe('$0');
  expect(currencyFormat(undefined)).toBe('$0');
  expect(currencyFormat(123)).toBe('$123');
  expect(currencyFormat(12345)).toBe('$12.345');
  expect(currencyFormat(12345678)).toBe('$12.345.678');
});
