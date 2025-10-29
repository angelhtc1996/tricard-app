import {orderArrayByDate} from './orderArrayByDate';

test('order by date', () => {
  // Given
  const array = [
    {
      date: '2022-07-30',
      name: 'item1',
    },
    {
      date: '2022-01-30',
      name: 'item2',
    },
    {
      date: '2022-12-30',
      name: 'item3',
    },
  ];
  // When
  const response = orderArrayByDate(array, 'date');
  // Then
  expect(response).toStrictEqual([
    {
      date: '2022-12-30',
      name: 'item3',
    },
    {
      date: '2022-07-30',
      name: 'item1',
    },
    {
      date: '2022-01-30',
      name: 'item2',
    },
  ]);
});
