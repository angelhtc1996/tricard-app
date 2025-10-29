import {isURL} from './validateUrl';

test('valid url https', () => {
  const response = isURL('https://www.google.com');
  expect(response).toBe(true);
});

test('valid url http', () => {
  const response = isURL('http://www.google.com');
  expect(response).toBe(true);
});

test('invalid url', () => {
  const response = isURL('www.google');
  expect(response).toBe(false);
});
