import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, WHITE, GRAY_2, RED} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  scroll: {
    flexGrow: 1,
  },
  content: {
    marginHorizontal: normalize(15),
    marginTop: normalize(75),
  },
  title: {
    fontSize: normalize(36),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    lineHeight: normalize(36),
  },
  summary: {
    fontSize: normalize(16),
    color: GRAY_2,
    fontFamily: 'Gotham-Book',
    marginTop: normalize(12),
    lineHeight: normalize(23),
  },
  formContent: {
    marginTop: normalize(41),
  },
  label: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(8),
  },
  button: {
    marginHorizontal: normalize(15),
    bottom: Platform.OS === 'ios' ? normalize(5) : normalize(15),
  },
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
  },
});

export default styles;
