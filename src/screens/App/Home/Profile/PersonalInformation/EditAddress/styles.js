import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE_BACKGROUND, WHITE, BLACK, RED} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE_BACKGROUND,
  },
  content: {
    flex: 1,
    backgroundColor: WHITE,
    paddingHorizontal: normalize(10),
    paddingTop: normalize(15),
  },
  label: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(10),
  },
  saveBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    marginTop: normalize(25),
    marginBottom: normalize(30),
  },
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(5),
  },
});

export default styles;
