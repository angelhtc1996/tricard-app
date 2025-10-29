import {removeCurrencyFormat} from './removeCurrencyFormat';

test('remove currency format', () => {
  const value = removeCurrencyFormat('$134.898');
  expect(value).toBe('134898');
});

test('remove currency format > null value', () => {
  const value = removeCurrencyFormat(null);
  expect(value).toBe('');
});
