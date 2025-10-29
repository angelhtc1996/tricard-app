import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {GRAY_0, BLACK, BLACK_0, RED} from 'utils/colors';

const styles = StyleSheet.create({
  section1: {
    flexDirection: 'row',
    marginTop: normalize(8),
  },
  cardContainer: {
    flex: 1,
  },
  statusContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'flex-end',
  },
  cardTitle: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Medium',
    color: GRAY_0,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.09) : null,
    marginBottom: normalize(4),
  },
  cardNumber: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: BLACK,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.09) : null,
  },
  subheader: {
    flex: 3,
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: GRAY_0,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.08) : null,
    textAlign: 'right',
  },
  statusSwitch: {
    marginStart: normalize(3),
    transform: [{scaleX: 0.9}, {scaleY: 0.8}],
    textAlign: 'right',
  },
  amount: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: BLACK,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.11) : null,
    marginTop: normalize(5),
  },
  redAmount: {
    color: RED,
  },
  rightAlign: {
    textAlign: 'right',
  },
  totalContainer: {
    marginEnd: normalize(12),
  },
  total: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: BLACK,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.11) : null,
    marginTop: normalize(5),
  },
  section2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalize(9),
  },
  section3: {
    marginTop: normalize(10),
  },
  title: {
    fontSize: normalize(16),
    fontFamily: 'Gotham-Medium',
    color: BLACK_0,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.01) : null,
  },
  movementTitle: {
    fontSize: normalize(16),
    fontFamily: 'Gotham-Medium',
    color: BLACK,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.01) : null,
  },
  section6: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginEnd: normalize(20),
  },
  section7: {
    marginTop: normalize(19),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  usedContainer: {
    flex: 1,
  },
  availableContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    alignContent: 'flex-end',
  },
  infoButtonContainer: {},
  infoButton: {
    paddingLeft: normalize(10),
    paddingBottom: normalize(10),
  },
  infoIcon: {
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain',
  },
  due: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: BLACK_0,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.01) : null,
    marginTop: normalize(5),
  },
  mt: {
    marginTop: normalize(5),
  },
  amountContainer: {
    flexDirection: 'row',
  },
  btnMoreContainer: {
    paddingVertical: normalize(10),
  },
  balanceContainer: {
    flex: 1,
    flexDirection: 'row',
    marginVertical: normalize(8),
  },
  balanceTitle: {
    fontSize: normalize(16),
    fontFamily: 'Gotham-Medium',
    color: BLACK,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.08) : null,
  },
  balanceAmount: {
    fontSize: normalize(16),
    fontFamily: 'Gotham-Medium',
    color: BLACK,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.08) : null,
    marginTop: normalize(5),
    textAlign: 'right',
  },
  balanceDate: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(12),
    color: GRAY_0,
  },
});

export default styles;
