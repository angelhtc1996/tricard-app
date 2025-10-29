import {generateBpmToken} from './generateBpmToken';

jest.mock('moment', () => {
  return () => jest.requireActual('moment')('2022-07-25T12:00:00.000Z');
});

test('get bpm token', () => {
  const response = generateBpmToken();
  expect(response).toContain('AVANEFEAPP');
  expect(response).toContain('20222507');
});
