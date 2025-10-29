import {orderArrayByField} from './orderArrayByField';

test('order by date', () => {
  // Given
  const array = [
    {
      height: 100,
      name: 'item1',
    },
    {
      height: 20,
      name: 'item2',
    },
    {
      height: 150,
      name: 'item3',
    },
  ];
  // When
  const response = orderArrayByField(array, 'height');
  // Then
  expect(response).toStrictEqual([
    {
      height: 150,
      name: 'item3',
    },
    {
      height: 100,
      name: 'item1',
    },
    {
      height: 20,
      name: 'item2',
    },
  ]);
});
