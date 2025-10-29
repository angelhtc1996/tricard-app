import {movementDateForm} from './movementDateForm';

test('movementDateForm', () => {
  expect(movementDateForm('2021-02-12 22:28:56')).toBe('12-02-2021 22:28:56');
  expect(movementDateForm('2021-03-26 21:37:13')).toBe('26-03-2021 21:37:13');
  expect(movementDateForm('2021-03-23 22:53:53')).toBe('23-03-2021 22:53:53');
  expect(movementDateForm(null)).toBe('');
});
