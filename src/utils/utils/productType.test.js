import {isPrepaid, isCredit} from './productType';

test('is prepaid true', () => {
  const response = isPrepaid(3);
  expect(response).toBe(true);
});

test('is prepaid null', () => {
  const response = isPrepaid(null);
  expect(response).toBe(false);
});

test('is credit true', () => {
  const response = isCredit(1);
  expect(response).toBe(true);
});

test('is credit true', () => {
  const response = isCredit(2);
  expect(response).toBe(true);
});

test('is credit null', () => {
  const response = isCredit(null);
  expect(response).toBe(false);
});
