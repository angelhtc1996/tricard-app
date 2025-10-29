import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, GRAY_2, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    paddingTop: normalize(50),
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
  },
  cardActive: {
    opacity: 1,
  },
  cardDisable: {
    opacity: 0.5,
  },
  cardNumber: {
    fontSize: normalize(17),
    fontFamily: 'Gotham-Medium',
    color: BLACK,
    lineHeight: normalize(24),
    letterSpacing: normalize(2),
    position: 'absolute',
    left: 0,
    bottom: normalize(27),
    marginStart: normalize(16),
  },
  cardImage: {
    width: '100%',
    height: normalize(135),
    resizeMode: 'contain',
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: normalize(13),
  },
  summary: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: GRAY_2,
  },
  subheader: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Medium',
    color: BLACK,
  },
  title: {
    fontSize: normalize(18),
    fontFamily: 'Gotham-Medium',
    color: BLACK,
    marginTop: normalize(30),
    marginBottom: normalize(26),
    lineHeight: normalize(20),
  },
  stateText: {
    flex: 1,
    lineHeight: normalize(20),
  },
  lastContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: normalize(19),
  },
});

export default styles;
