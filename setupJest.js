import mockRNDeviceInfo from 'react-native-device-info/jest/react-native-device-info-mock';
import {NativeModules, NativeEventEmitter} from 'react-native';

NativeModules.ISReactModule = {
  trackAction: jest.fn(),
  setUser: jest.fn(),
  getUser: jest.fn(),
  setAttribute: jest.fn(),
  clearAttribute: jest.fn(),
};

NativeModules.MCReactModule = {
  setContactKey: jest.fn(),
  setAttribute: jest.fn(),
  getContactKey: jest.fn(),
  getUser: jest.fn(),
  clearAttribute: jest.fn(),
};

// NativeEventEmitter.addListener = () => {
//   return jest.fn();
// };
// DeviceEventEmitter.addListener = () => jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
      addListener: jest.fn(),
    }),
    useNavigationState: jest.fn(),
    useRoute: jest.fn(),
  };
});
jest.mock('react-native-keyboard-aware-scroll-view', () => {
  const KeyboardAwareScrollView = require('react-native').ScrollView;
  return {KeyboardAwareScrollView};
});
require('jest-fetch-mock').enableMocks();

jest.mock('react-native-video', () => 'Video');
jest.mock('react-native-share', () => {
  return {
    open: jest.fn(),
  };
});

// jest.mock('axios', () => {
//   return {...jest.requireActual('axios')};
// });

// global.fetch = require('jest-fetch-mock');
jest.mock('react-native-device-info', () => mockRNDeviceInfo);
