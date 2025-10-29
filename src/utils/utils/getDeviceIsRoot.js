import DeviceInfo from 'react-native-device-info';
import JailMonkey from 'jail-monkey';

export const getDeviceIsRoot = async () => {
  try {
    const isEmulator = await DeviceInfo.isEmulator();
    const isDebugged = await JailMonkey.isDebuggedMode();
    const isDeviceRoot = JailMonkey.isJailBroken();
    return {
      isEmulator,
      isDebugged,
      isDeviceRoot,
    };
  } catch (e) {
    throw e;
  }
};
