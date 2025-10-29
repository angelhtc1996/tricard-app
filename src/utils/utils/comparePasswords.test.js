import {validatePasswords} from './comparePasswords';

test('comparePasswords', () => {
  expect(validatePasswords('1234', '1234')).toBe(true);
  expect(validatePasswords('268910lop', '268910lop')).toBe(true);
  expect(validatePasswords('8971675', 'uioq')).toBe(false);
  expect(validatePasswords('ioqw', '1231233')).toBe(false);
});
