import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, GRAY_12, GRAY_13} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    borderWidth: Platform.OS === 'ios' ? normalize(0.6) : normalize(2.3),
    borderColor: GRAY_12,
    borderRadius: normalize(2),
    marginTop: normalize(5),
  },
  codeFieldRoot: {
    paddingVertical: normalize(10),
    paddingHorizontal: normalize(8),
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  cellRoot: {
    width: normalize(40),
    height: normalize(40),
    marginEnd: normalize(10),
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomColor: GRAY_13,
    borderBottomWidth: Platform.OS === 'ios' ? normalize(0.9) : normalize(2.4),
  },
  cellText: {
    color: BLACK,
    fontSize: normalize(24),
    lineHeight: normalize(38),
    textAlign: 'center',
    borderBottomColor: GRAY_13,
    borderBottomWidth: normalize(3),
    width: normalize(40),
    height: normalize(40),
  },
  focusCell: {
    // borderBottomWidth: 2,
  },
});

export default styles;
