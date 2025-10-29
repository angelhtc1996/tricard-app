import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, BLACK_0, GRAY_0, GRAY_4, OPACITY_3} from 'utils/colors';

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalize(10),
    backgroundColor: WHITE,
    borderColor: GRAY_4,
    borderWidth: 0.9,
    marginHorizontal: normalize(10),
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(10),
    borderRadius: normalize(4),
    shadowColor: OPACITY_3,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.4,
    shadowRadius: 2,
  },
  infoContainer: {
    // backgroundColor: 'red',
    flex: 3,
  },
  name: {
    fontSize: normalize(13),
    color: BLACK_0,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(8),
  },
  date: {
    fontSize: normalize(13),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
    lineHeight: normalize(18),
    textAlignVertical: 'center',
  },
  amountContainer: {
    flex: 2,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  amount: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Bold',
    marginEnd: normalize(8),
    textAlignVertical: 'center',
    alignSelf: 'center',
  },
  icon: {
    width: normalize(12),
    height: normalize(12),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export default styles;
