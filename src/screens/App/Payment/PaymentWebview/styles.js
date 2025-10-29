import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    paddingTop: normalize(50),
  },
  webview: {
    // flex: 1,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: normalize(15),
    flexDirection: 'row',
    position: 'absolute',
    bottom: normalize(25),
    left: 0,
    right: 0,
  },
});

export default styles;
