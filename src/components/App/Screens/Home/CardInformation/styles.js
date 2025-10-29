import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {
  WHITE,
  GRAY_0,
  GRAY_4,
  OPACITY_4,
  BLACK,
  BLACK_0,
  RED,
} from 'utils/colors';

const styles = StyleSheet.create({
  card: {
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
  scroll: {
    flexGrow: 1,
    paddingHorizontal: normalize(10),
  },
  subheader: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: GRAY_0,
    letterSpacing: Platform.OS === 'ios' ? normalize(0.08) : null,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusSwitch: {
    marginStart: normalize(8),
    transform: [{scaleX: 0.9}, {scaleY: 0.8}],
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
    flex: 1,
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
    marginTop: normalize(8),
  },
  section4: {
    flexDirection: 'row',
    marginTop: normalize(5),
  },
  section5: {
    marginVertical: normalize(15),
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
    // flex: 1,
    flexDirection: 'row',
    // marginEnd: normalize(20),
  },
  section7: {
    marginTop: normalize(19),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  availableContainer: {
    flexDirection: 'row',
  },
  infoButtonContainer: {
    // marginStart: normalize(15)
  },
  infoButton: {
    padding: normalize(10),
    // paddingHorizontal: normalize(5)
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
  mt: {
    marginTop: normalize(5),
  },
});

export default styles;
