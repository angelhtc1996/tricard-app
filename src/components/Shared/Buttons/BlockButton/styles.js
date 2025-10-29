import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {RED, WHITE} from 'utils/colors';

const styles = StyleSheet.create({
  btn: {
    alignItems: 'center',
    padding: normalize(10),
    borderRadius: normalize(8),
    justifyContent: 'center',
  },
  textprimary: {
    fontSize: normalize(13),
    fontFamily: 'Gotham-Bold',
    backgroundColor: 'transparent',
    color: WHITE,
  },
  primary: {
    backgroundColor: RED,
    color: WHITE,
  },
  secondary: {
    backgroundColor: WHITE,
    color: RED,
    borderColor: RED,
    borderWidth: Platform.OS === 'ios' ? normalize(0.9) : normalize(3),
  },
  textsecondary: {
    fontSize: normalize(12),
    fontFamily: 'Gotham-Bold',
    backgroundColor: 'transparent',
    color: RED,
  },
});

export default styles;
