import {truncate} from './truncate';

test('truncate text', () => {
  const response = truncate(null, 10);
  expect(response).toBe('');
});

test('truncate text', () => {
  const response = truncate(undefined, 10);
  expect(response).toBe('');
});

test('truncate text', () => {
  const response = truncate('texto', 3);
  expect(response).toBe('tex...');
});

test('truncate text', () => {
  const response = truncate('este es un texto muy largo', 10);
  expect(response).toBe('este es un...');
});

test('truncate text', () => {
  const response = truncate('este es un texto muy largo', 100);
  expect(response).toBe('este es un texto muy largo');
});
