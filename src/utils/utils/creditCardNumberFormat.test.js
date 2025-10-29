import {getCrediCardNumberFormat} from './creditCardNumberFormat';

test('getCrediCardNumberFormat', () => {
  expect(getCrediCardNumberFormat('111111111111')).toBe('1111  1111  1111');
  expect(getCrediCardNumberFormat('1111111111')).toBe('1111  1111  11');
  expect(getCrediCardNumberFormat('0000000000000000')).toBe(
    '0000  0000  0000  0000',
  );
  expect(getCrediCardNumberFormat(null)).toBe('');
  expect(getCrediCardNumberFormat(undefined)).toBe('');
});
