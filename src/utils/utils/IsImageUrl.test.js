import {isImageUrl} from './isImageUrl';

test('image url', () => {
  const response = isImageUrl('https://www.urldeimagen.com/imagen.png');
  expect(response).toBe(true);
});

test('image not url > string', () => {
  const response = isImageUrl('texto-cualquiera');
  expect(response).toBe(false);
});

test('image not url > number', () => {
  const response = isImageUrl(1234);
  expect(response).toBe(false);
});

test('image not url > boolean', () => {
  const response = isImageUrl(true);
  expect(response).toBe(false);
});
