import {percentFormat} from './percentFormat';

test('get percent format', () => {
  const percent = percentFormat(50.5);
  expect(percent).toBe('50,5%');
});

test('get percent format invalid number', () => {
  const percent = percentFormat(null);
  expect(percent).toBe('%');
});
