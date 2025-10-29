import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, RED} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    paddingTop: normalize(50),
  },
  stepperContainer: {
    marginTop: normalize(15),
    marginHorizontal: normalize(15),
  },
  content: {
    marginHorizontal: normalize(15),
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalize(30),
    marginBottom: normalize(25),
  },
  headingAmount: {
    fontSize: normalize(14),
    color: RED,
    fontFamily: 'Gotham-Medium',
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  alignRight: {
    textAlign: 'right',
  },
  textmb: {
    marginBottom: normalize(12),
  },
  termsContainer: {
    flexDirection: 'row',
  },
  termsText: {
    flex: 1,
    marginStart: normalize(10),
  },
  button: {
    marginBottom: normalize(30),
    marginHorizontal: normalize(15),
  },
  description: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(14),
    color: BLACK,
    marginBottom: normalize(10),
  },
  noOptionContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
  },
});

export default styles;
