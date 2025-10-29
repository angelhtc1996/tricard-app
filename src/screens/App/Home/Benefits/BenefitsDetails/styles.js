import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, RED, GRAY_2, GRAY_0} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  scrollContent: {
    flex: 1,
  },
  content: {
    marginHorizontal: normalize(15),
    marginBottom: normalize(25),
  },
  mt: {
    marginTop: normalize(15),
  },
  image: {
    width: '100%',
    height: normalize(150),
    resizeMode: 'cover',
    alignSelf: 'flex-start',
    marginBottom: normalize(20),
    borderBottomLeftRadius: normalize(10),
    borderBottomRightRadius: normalize(10),
    borderTopRightRadius: normalize(10),
    borderTopLeftRadius: normalize(10),
    overflow: 'hidden',
  },
  title: {
    fontSize: normalize(20),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(8),
    textAlign: 'center',
  },
  summary: {
    fontSize: normalize(24),
    color: RED,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(15),
  },
  subheading: {
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(8),
    marginTop: normalize(6),
  },
  p: {
    fontSize: normalize(12),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(8),
  },
  selectorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: normalize(8),
    paddingHorizontal: normalize(10),
    borderColor: GRAY_0,
    borderRadius: normalize(5),
    borderWidth: normalize(0.5),
    marginVertical: normalize(8),
  },
  selectorText: {
    fontSize: normalize(14),
    color: GRAY_2,
    fontFamily: 'Gotham-Book',
  },
  selectorIcon: {
    width: normalize(16),
    height: normalize(16),
    resizeMode: 'contain',
  },
  description: {
    fontSize: normalize(14),
    color: GRAY_2,
    fontFamily: 'Gotham-Book',
    textAlign: 'justify',
    lineHeight: normalize(18),
  },
  socialContainer: {
    flexDirection: 'row',
    marginTop: normalize(25),
  },
  socialImg: {
    width: normalize(50),
    height: normalize(50),
    resizeMode: 'contain',
  },
  socialImgM: {
    marginStart: normalize(20),
  },
  btnContainer: {
    marginTop: normalize(20),
  },
});

export default styles;
