import DeviceInfo from 'react-native-device-info';

export const getAppVersion = async () => {
  try {
    return DeviceInfo.getVersion();
  } catch (e) {
    throw e;
  }
};
