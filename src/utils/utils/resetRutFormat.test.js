import {resetRutFormat} from './resetRutFormat';

test('reset rut format', () => {
  const value = resetRutFormat('16241833-5');
  expect(value).toBe('162418335');
});

test('rut null', () => {
  const value = resetRutFormat(null);
  expect(value).toBe(null);
});
