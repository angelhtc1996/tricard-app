import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, GRAY_0, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    backgroundColor: WHITE,
    borderColor: GRAY_0,
    borderRadius: normalize(6),
    borderWidth: 0.5,
    marginBottom: normalize(10),
    paddingVertical: normalize(4),
  },
  buttonRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    flex: 1,
    paddingVertical: Platform.OS === 'ios' ? normalize(10) : normalize(5),
    paddingLeft: normalize(5),
    paddingRight: normalize(40),
    // paddingLeft: normalize(8),
    color: BLACK,
    fontSize: normalize(14),
    textAlign: 'left',
    fontFamily: 'Gotham-Book',
  },
  icon: {
    width: normalize(18),
    height: normalize(18),
    resizeMode: 'contain',
  },
  iconRight: {
    position: 'absolute',
    right: 0,
    marginEnd: normalize(12),
  },
});

export default styles;
