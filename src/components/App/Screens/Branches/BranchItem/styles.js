import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, WHITE, GRAY_4, GRAY_0, OPACITY_4} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    marginBottom: normalize(10),
    marginHorizontal: normalize(10),
  },
  name: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(20),
    color: BLACK,
  },
  summary: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(12),
    color: GRAY_0,
    marginTop: normalize(6),
  },
  link: {
    textDecorationLine: 'underline',
  },
  mapLink: {
    flexDirection: 'row',
    paddingVertical: normalize(7),
    paddingHorizontal: normalize(2),
    marginTop: normalize(8),
  },
  pin: {
    width: normalize(15),
    height: normalize(15),
    resizeMode: 'contain',
    marginStart: normalize(3),
    marginTop: normalize(4),
  },
  card: {
    flexDirection: 'column',
    marginTop: normalize(8),
    marginBottom: normalize(15),
    paddingHorizontal: normalize(15),
    paddingVertical: normalize(10),
    justifyContent: 'space-between',
    backgroundColor: WHITE,
    borderColor: GRAY_4,
    borderWidth: 1,
    borderRadius: normalize(8),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.8,
    shadowRadius: 1.41,
    elevation: 2,
  },
  section: {
    flex: 1,
    marginBottom: normalize(10),
  },
  sectionDate: {
    alignItems: 'flex-end',
  },
  textTime: {
    textAlign: 'right',
    marginBottom: normalize(2),
  },
});

export default styles;
