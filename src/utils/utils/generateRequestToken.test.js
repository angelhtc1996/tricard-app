import {generateRequestToken} from './generateRequestToken';

jest.mock('moment', () => {
  return (...args) => {
    if (args.length > 0) {
      return jest.requireActual('moment')(...args);
    }
    return jest.requireActual('moment')(
      '2022-03-21 12:00:00',
      'YYYY-MM-DD HH:mm:ss',
    );
  };
});

test('get request token', () => {
  const token = generateRequestToken('PREF');
  expect(token).toBe('PREF20220321120000000');
});
