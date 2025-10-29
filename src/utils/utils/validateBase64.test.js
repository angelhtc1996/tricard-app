import {isBase64} from './validateBase64';

test('valid base64', () => {
  const response = isBase64('bGlnaHQgd29yay4=');
  expect(response).toBe(true);
});

test('undefined base64', () => {
  const response = isBase64(undefined);
  expect(response).toBe(false);
});

test('invalid base64', () => {
  const response = isBase64('bGlnaHQgd29yay4=$%&');
  expect(response).toBe(false);
});
