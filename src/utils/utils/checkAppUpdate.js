import {checkVersion} from 'react-native-check-version';

const checkAppUpdate = async () => {
  try {
    return await checkVersion();
  } catch (e) {
    throw e;
  }
};

export {checkAppUpdate};
