import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {RED_2, GRAY_2, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: normalize(60),
    marginHorizontal: normalize(15),
    flexDirection: 'column',
  },
  title: {
    fontFamily: 'Gotham-Medium',
    textAlign: 'center',
    fontSize: normalize(25),
    color: BLACK,
  },
  subtitle: {
    fontFamily: 'Gotham-Book',
    color: GRAY_2,
    textAlign: 'justify',
    marginVertical: normalize(18),
    fontSize: normalize(14),
  },
  item: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(14),
    marginBottom: normalize(18),
    color: BLACK,
  },
  number: {
    color: GRAY_2,
  },
  messageContainer: {
    borderRadius: normalize(5),
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(20),
    marginTop: normalize(15),
  },
  message: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(16),
    textAlign: 'center',
    color: GRAY_2,
  },
  image: {
    width: normalize(34),
    height: normalize(34),
    resizeMode: 'contain',
    marginBottom: normalize(15),
    alignSelf: 'center',
  },
  errorContainer: {
    backgroundColor: RED_2,
  },
  button: {
    marginTop: normalize(25),
    marginBottom: normalize(30),
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
  },
});

export default styles;
