import {periodDateFormat} from './periodDateFormat';

test('get period date format', () => {
  const format = periodDateFormat('2022-07-25');
  expect(format).toBe('2022-07');

  const format2 = periodDateFormat(null);
  expect(format2).toBe('');
});
