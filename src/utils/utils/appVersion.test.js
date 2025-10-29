import DeviceInfo from 'react-native-device-info';

jest.mock('react-native-device-info', () => {
  return {
    getVersion: () => 1,
  };
});

test('device info', () => {
  const version = DeviceInfo.getVersion();
  expect(version).toBe(1);
});
