import {openUrlAction} from './openUrlAction';
import * as rn from 'react-native';
rn.Linking.openURL = jest.fn();
// const mockOpenUrl = jest.fn();
jest.mock('react-native', () => {
  return {
    Linking: {
      canOpenURL: () => {
        return Promise.resolve(true);
      },
    },
    Platform: {
      OS: 'android',
    },
  };
});

afterEach(() => {
  jest.clearAllMocks();
});

test('call mail linking', async () => {
  // Given

  //When
  await openUrlAction('mail', 'esteban@gmail.com');
  //Then
  expect(rn.Linking.openURL).toHaveBeenCalledTimes(1);
  expect(rn.Linking.openURL).toHaveBeenCalledWith('mailto:esteban@gmail.com');
});

test('call phone linking', async () => {
  // Given

  //When
  await openUrlAction('phone', '951751878');
  //Then
  expect(rn.Linking.openURL).toHaveBeenCalledTimes(1);
  expect(rn.Linking.openURL).toHaveBeenCalledWith('tel:951751878');
});
