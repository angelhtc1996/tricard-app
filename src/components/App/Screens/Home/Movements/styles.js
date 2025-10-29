import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, BLACK_0, RED} from 'utils/colors';

const styles = StyleSheet.create({
  section9: {
    marginTop: normalize(19),
  },
  lastTitle: {
    fontSize: normalize(16),
    fontFamily: 'Gotham-Medium',
    color: BLACK,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.11) : null,
    marginBottom: normalize(8),
  },
  movementsContainer: {
    marginTop: normalize(5),
  },
  movementItem: {
    flexDirection: 'row',
    paddingVertical: normalize(8),
  },
  amountContainer: {
    flex: 4,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  movementName: {
    flex: 6,
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: BLACK_0,
  },
  movementAmount: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Bold',
    color: BLACK,
    textAlignVertical: 'center',
    alignSelf: 'center',
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: normalize(12),
    height: normalize(12),
    resizeMode: 'contain',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnMore: {
    marginVertical: normalize(15),
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: RED,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.09) : null,
  },
});

export default styles;
