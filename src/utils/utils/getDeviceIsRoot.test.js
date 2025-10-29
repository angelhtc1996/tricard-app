import {getDeviceIsRoot} from './getDeviceIsRoot';

jest.mock('react-native-device-info', () => {
  return {
    isEmulator: () => false,
  };
});

jest.mock('jail-monkey', () => {
  return {
    isDebuggedMode: () => false,
    isJailBroken: () => false,
  };
});

test('get device information', async () => {
  const response = await getDeviceIsRoot();
  expect(response.isEmulator).toBe(false);
  expect(response.isDebugged).toBe(false);
  expect(response.isDeviceRoot).toBe(false);
});
