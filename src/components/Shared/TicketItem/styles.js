import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, GRAY_4, BLACK, OPACITY_4, GRAY_0} from 'utils/colors';

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: normalize(10),
  },
  card: {
    backgroundColor: WHITE,
    borderColor: GRAY_4,
    borderWidth: Platform.OS === 'ios' ? normalize(0.9) : normalize(2.3),
    borderRadius: normalize(2),
    marginBottom: normalize(12),
    paddingHorizontal: normalize(15),
    paddingVertical: normalize(15),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.8,
    shadowRadius: 0,
    elevation: 1,
  },
  folioContainer: {},
  title: {
    flex: 1,
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
  },
  subheading: {
    flex: 1,
    fontSize: normalize(13),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
  },
  iconContainer: {
    padding: normalize(10),
  },
  pdfIcon: {
    width: normalize(25),
    height: normalize(25),
    resizeMode: 'contain',
  },
});

export default styles;
