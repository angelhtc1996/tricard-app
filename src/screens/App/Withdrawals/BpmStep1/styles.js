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
  noOptionContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  content: {
    marginHorizontal: normalize(15),
    flex: 1,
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
    marginVertical: normalize(10),
  },
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
  },
  formContent: {
    flex: 1,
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
    backgroundColor: WHITE,
  },
});

export default styles;
