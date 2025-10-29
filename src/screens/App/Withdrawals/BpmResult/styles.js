import {StyleSheet, Platform, Dimensions} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, GREEN_0, RED_2} from 'utils/colors';

const windowHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    paddingTop: normalize(40),
  },
  content: {
    marginHorizontal: normalize(15),
  },
  logo: {
    width: normalize(223),
    height: normalize(38),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  messageContainer: {
    marginTop: normalize(windowHeight / 4),
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(20),
    marginHorizontal: normalize(10),
  },
  image: {
    width: normalize(34),
    height: normalize(34),
    resizeMode: 'contain',
    marginBottom: normalize(15),
    alignSelf: 'center',
  },
  successContainer: {
    backgroundColor: GREEN_0,
  },
  errorContainer: {
    backgroundColor: RED_2,
  },
  title: {
    fontSize: normalize(16),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
  },
  button: {
    marginHorizontal: normalize(15),
    bottom: Platform.OS === 'ios' ? normalize(20) : normalize(10),
  },
});

export default styles;
