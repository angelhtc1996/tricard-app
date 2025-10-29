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
    flex: 1,
  },
  mt: {
    marginTop: normalize(25),
    marginBottom: normalize(10),
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
  },
  identifierNumber: {
    fontSize: normalize(15),
    fontFamily: 'Gotham-Book',
    marginLeft: normalize(10),
    color: BLACK,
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
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
  },
  formContent: {
    flex: 1,
    flexDirection: 'column',
  },
  prevContainer: {
    marginBottom: normalize(10),
  },
  button: {
    // flex: 1,
    // position: 'absolute',
    // left: 0,
    // right: 0,
    // bottom: 0,
    backgroundColor: WHITE,
  },
});

export default styles;
