import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, GRAY_2, BLACK, GRAY_0} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    paddingTop: normalize(50),
  },
  content: {
    flex: 1,
    marginHorizontal: normalize(15),
    marginBottom: normalize(40),
  },
  title: {
    fontSize: normalize(16),
    color: GRAY_2,
    textAlign: 'center',
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(10),
    marginTop: normalize(20),
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(5),
  },
  subheading: {
    fontSize: normalize(14),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(5),
  },
  infoContainer: {
    marginTop: normalize(10),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalize(10),
  },
  optionsRow: {
    marginBottom: normalize(15),
  },
  checkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imagepay: {
    width: normalize(120),
    height: normalize(120),
    resizeMode: 'contain',
    marginStart: normalize(20),
  },
  button: {
    marginHorizontal: normalize(15),
    bottom: normalize(25),
  },
});

export default styles;
