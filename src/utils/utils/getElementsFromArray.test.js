import {getElementsFormArray} from './getElementsFormArray';

test('get Elements from array', () => {
  const array = [5, 6, 7];
  const elements = getElementsFormArray(array, 1, 3);
  expect(elements).toStrictEqual([6, 7]);
});

test('get Elements from empty array', () => {
  const array = [];
  const elements = getElementsFormArray(array, 1, 3);
  expect(elements).toStrictEqual([]);
});
