import {validateRutv2} from './validateRut';

test('valid rut', () => {
  const response = validateRutv2('16241833-5');
  expect(response).toBe(true);
});

test('valid rut k lowercase', () => {
  const response = validateRutv2('39114561-k');
  expect(response).toBe(true);
});

test('valid rut K uppercase', () => {
  const response = validateRutv2('39114561-K');
  expect(response).toBe(true);
});

test('null rut', () => {
  const response = validateRutv2(null);
  expect(response).toBe(false);
});

test('invalid rut', () => {
  const response = validateRutv2('16241833-6');
  expect(response).toBe(false);
});

test('invalid rut text', () => {
  const response = validateRutv2('texto');
  expect(response).toBe(false);
});
