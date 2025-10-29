import {validateSecurityCode} from './validateSecurityCode';

test('validate security null code', async () => {
  const response = await validateSecurityCode(null);
  expect(response).toBe(2);
});

test('validate security undefined code', async () => {
  const response = await validateSecurityCode(undefined);
  expect(response).toBe(2);
});

test('validate security code 0 length', async () => {
  const response = await validateSecurityCode('');
  expect(response).toBe(2);
});

test('validate security code 1 length', async () => {
  const response = await validateSecurityCode('5');
  expect(response).toBe(0);
});

test('validate security code > 3 length', async () => {
  const response = await validateSecurityCode('2678');
  expect(response).toBe(1);
});
