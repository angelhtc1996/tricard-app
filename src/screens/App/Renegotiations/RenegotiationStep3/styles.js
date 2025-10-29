import {StyleSheet, Dimensions} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, RED_2, GREEN_0} from 'utils/colors';

const windowHeight = Dimensions.get('screen').height;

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
  errorContainer: {
    backgroundColor: RED_2,
  },
  messageContainer: {
    marginTop: normalize(windowHeight / 4),
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(20),
    marginHorizontal: normalize(10),
  },
  title: {
    fontSize: normalize(16),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
  },
  successContainer: {
    backgroundColor: GREEN_0,
    marginHorizontal: normalize(15),
    paddingHorizontal: normalize(15),
    paddingVertical: normalize(15),
    alignItems: 'center',
    marginTop: normalize(20),
  },
  image: {
    width: normalize(40),
    height: normalize(40),
    resizeMode: 'contain',
    marginBottom: normalize(10),
    alignSelf: 'center',
  },
  successText: {
    fontSize: normalize(15),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
  },
  textmb: {
    marginBottom: normalize(10),
  },
  alignNumber: {
    textAlign: 'right',
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  dataContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalize(20),
  },
  info: {
    marginTop: normalize(20),
  },
  button: {
    marginBottom: normalize(10),
    marginHorizontal: normalize(15),
  },
});

export default styles;
