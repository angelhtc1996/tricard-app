import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, GRAY_0, GRAY_11, GRAY_12, WHITE_2} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  content: {
    flex: 1,
    backgroundColor: WHITE,
    paddingHorizontal: normalize(10),
    paddingTop: normalize(15),
  },
  title: {
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    textAlign: 'center',
    marginBottom: normalize(15),
  },
  summary: {
    fontSize: normalize(16),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(10),
    textAlign: 'center',
  },
  emailContainer: {
    flexDirection: 'row',
    marginTop: normalize(20),
    marginBottom: normalize(40),
    alignSelf: 'center',
    alignItems: 'center',
  },
  emailText: {
    fontSize: normalize(14),
    color: GRAY_11,
    fontFamily: 'Gotham-Medium',
    marginStart: normalize(8),
  },
  label: {
    marginHorizontal: normalize(15),
    fontSize: normalize(14),
    color: GRAY_11,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(10),
  },
  icon: {
    width: normalize(30),
    height: normalize(30),
    resizeMode: 'contain',
  },
  codeContainer: {
    marginHorizontal: normalize(15),
    marginTop: normalize(10),
    borderColor: GRAY_12,
    borderWidth: normalize(3),
    backgroundColor: WHITE_2,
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
