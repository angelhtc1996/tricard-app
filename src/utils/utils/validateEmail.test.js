import {validateEmail} from './validateEmail';

test('valid email', () => {
  const response = validateEmail('esteban@ionix.cl');
  expect(response).toBe(true);
});

test('null email', () => {
  const response = validateEmail(null);
  expect(response).toBe(false);
});

test('empty email', () => {
  const response = validateEmail('');
  expect(response).toBe(false);
});

test('invalid format email', () => {
  const response = validateEmail('esteban@ionix');
  expect(response).toBe(false);
});
