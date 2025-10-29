import {checkAppUpdate} from './checkAppUpdate';
jest.mock('react-native-check-version', () => {
  return {
    checkVersion: () => {
      return {
        needsUpdate: true,
        url: 'https://appstore.com/tricard',
      };
    },
  };
});
test('check app update data', async () => {
  //Given

  //When
  const response = await checkAppUpdate();
  //Then
  expect(response.needsUpdate).toBe(true);
  expect(response.url).toBe('https://appstore.com/tricard');
});
