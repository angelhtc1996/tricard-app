import { dateFormat } from './dateFormat'

test('dateFormat', () => {
  expect(dateFormat('Tue Dec 19 1989 05:00:00 GMT+0000')).toBe('19/12/1989')  
})