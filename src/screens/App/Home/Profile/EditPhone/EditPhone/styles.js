import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE_BACKGROUND, WHITE, BLACK, RED} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE_BACKGROUND,
  },
  scroll: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    backgroundColor: WHITE,
    paddingHorizontal: normalize(15),
    paddingTop: normalize(15),
  },
  title: {
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    textAlign: 'center',
    marginTop: normalize(5),
    marginBottom: normalize(20),
  },
  label: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(10),
  },
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
  },
  button: {
    marginHorizontal: normalize(15),
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? normalize(28) : normalize(25),
    left: 0,
    right: 0,
  },
});

export default styles;
