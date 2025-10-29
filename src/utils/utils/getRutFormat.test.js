import {getRutFormat, getHashRut} from './getRutFormat';

test('get rut format', () => {
  expect(getRutFormat('12345')).toBe('1234-5');
  expect(getRutFormat('123-45')).toBe('1234-5');
  expect(getRutFormat('158282917')).toBe('15828291-7');
  expect(getRutFormat(null)).toBe('');
  expect(getRutFormat('string')).toBe('');
  expect(getRutFormat('103446538K')).toBe('103446538-K');
  expect(getRutFormat('10346538R3R')).toBe('1034653-8');
});

test('get hash rut', async () => {
  const hash = await getHashRut('66271197');
  expect(typeof hash).toBe('string');
});
