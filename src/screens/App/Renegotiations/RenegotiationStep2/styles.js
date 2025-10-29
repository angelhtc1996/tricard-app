import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {
  WHITE,
  BLACK,
  WHITE_BACKGROUND,
  GRAY_4,
  OPACITY_4,
  RED,
} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE_BACKGROUND,
    paddingTop: normalize(50),
  },
  stepperContainer: {
    marginTop: normalize(15),
    marginHorizontal: normalize(15),
  },
  content: {
    marginHorizontal: normalize(15),
  },
  infoHeader: {
    marginTop: normalize(20),
  },
  headerName: {
    flexDirection: 'row',
    marginTop: normalize(20),
  },
  header: {
    flexDirection: 'row',
  },
  userInfo: {
    flex: 1,
  },
  textmb: {
    marginBottom: normalize(8),
  },
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
  },
  heading: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginVertical: normalize(10),
  },
  title: {
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  optionsContainer: {
    marginTop: normalize(15),
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalize(15),
    paddingBottom: normalize(20),
  },
  rowCenter: {
    alignItems: 'center',
  },
  checkContainer: {
    flexDirection: 'row',
  },
  headingAmount: {
    fontSize: normalize(14),
    color: RED,
    fontFamily: 'Gotham-Medium',
  },
  summaryContainer: {
    marginStart: normalize(20),
  },
  paymentOptions: {
    marginTop: normalize(10),
  },
  paymentTitle: {
    marginBottom: normalize(10),
  },
  paymentContainer: {
    backgroundColor: WHITE,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(15),
    alignItems: 'center',
    marginBottom: normalize(10),
    borderRadius: normalize(8),
    borderColor: GRAY_4,
    borderWidth: Platform.OS === 'ios' ? normalize(1.5) : normalize(3),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 1,
    shadowRadius: 1.41,
    elevation: 2,
  },
  imagepay: {
    width: normalize(160),
    height: normalize(60),
    resizeMode: 'cover',
    marginStart: normalize(20),
  },
  button: {
    marginBottom: normalize(10),
  },
  creditCardContainer: {
    borderColor: GRAY_4,
    color: BLACK,
    borderWidth: Platform.OS === 'ios' ? normalize(1) : normalize(3),
    borderRadius: normalize(8),
    fontFamily: 'Gotham-Book',
    fontSize: normalize(14),
    marginHorizontal: normalize(15),
    padding: normalize(10),
    marginVertical: normalize(10),
  },
});

export default styles;
