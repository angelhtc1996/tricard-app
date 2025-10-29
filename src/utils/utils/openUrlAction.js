import {Linking, Platform} from 'react-native';

export const openUrlAction = async (action, data) => {
  let url = data;
  if (action === 'mail') {
    url = `mailto:${data}`;
  } else if (action === 'phone') {
    if (Platform.OS !== 'android') {
      url = `telprompt:${data}`;
    } else {
      url = `tel:${data}`;
    }
  }

  if (url) {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      return Linking.openURL(url);
    }
  }
  return null;
};
