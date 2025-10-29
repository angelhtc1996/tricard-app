import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {RED, WHITE} from 'utils/colors';

const styles = StyleSheet.create({
  btn: {
    padding: normalize(10),
    borderRadius: normalize(20),
    marginStart: normalize(5),
    marginEnd: normalize(5),
    alignItems: 'center',
    // flex: 1,
    // paddingVertical: normalize(15),
    backgroundColor: WHITE,
    paddingHorizontal: normalize(15),
    borderColor: RED,
    borderWidth: Platform.OS === 'ios' ? normalize(2) : normalize(3),
  },
  sm: {
    paddingVertical: normalize(9),
  },
  md: {
    paddingVertical: normalize(15),
  },
  primary: {
    color: RED,
    fontSize: normalize(14),
    fontFamily: 'Gotham-Medium',
  },
});

export default styles;
