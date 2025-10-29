import {StyleSheet, Platform, Dimensions} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, RED, WHITE_BACKGROUND} from 'utils/colors';

const windowHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE_BACKGROUND,
    paddingTop: normalize(50),
  },
  stepperContainer: {
    marginTop: normalize(15),
    marginHorizontal: normalize(15),
  },
  content: {
    marginHorizontal: normalize(15),
  },
  header: {
    marginTop: normalize(20),
    flexDirection: 'row',
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  limitContainer: {
    marginTop: normalize(20),
    marginBottom: normalize(10),
  },
  heading: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginVertical: normalize(10),
  },
  headingAmount: {
    fontSize: normalize(14),
    color: RED,
    fontFamily: 'Gotham-Medium',
  },
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
  },
  formContent: {
    flex: 1,
    height: windowHeight - normalize(210),
    flexDirection: 'column',
  },
  insuranceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalize(10),
  },
  insuranceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ml: {
    marginLeft: normalize(5),
  },
  button: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? normalize(20) : normalize(10),
    left: 0,
    right: 0,
  },
});

export default styles;
