import {validatePassword} from './validatePassword';

test('send valid password', async () => {
  const response = await validatePassword('1234');
  expect(response).toBe(1);
});

test('send invalid password', async () => {
  const response = await validatePassword('123');
  expect(response).toBe(3);
});

test('send invalid password', async () => {
  const response = await validatePassword('123456456');
  expect(response).toBe(0);
});

test('send undefined password', async () => {
  const response = await validatePassword(undefined);
  expect(response).toBe(2);
});
