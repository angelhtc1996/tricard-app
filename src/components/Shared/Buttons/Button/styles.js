import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {RED, WHITE, GRAY_1, GRAY_2} from 'utils/colors';

const styles = StyleSheet.create({
  btn: {
    paddingVertical: normalize(15),
    paddingHorizontal: normalize(15),
    borderRadius: normalize(20),
    alignItems: 'center',
    // flex: 1,
    marginHorizontal: normalize(5),
  },
  textprimary: {
    fontSize: normalize(16),
    fontFamily: 'Gotham-Bold',
    backgroundColor: 'transparent',
    color: WHITE,
  },
  primary: {
    backgroundColor: RED,
    color: WHITE,
  },
  secondary: {
    backgroundColor: GRAY_1,
    color: GRAY_2,
  },
  textsecondary: {
    fontSize: normalize(16),
    fontFamily: 'Gotham-Bold',
    backgroundColor: 'transparent',
    color: GRAY_2,
  },
  enabled: {
    opacity: 1,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default styles;
