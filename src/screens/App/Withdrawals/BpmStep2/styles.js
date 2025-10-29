import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {
  WHITE,
  BLACK,
  RED,
  GRAY_10,
  GRAY_0,
  GRAY_4,
  OPACITY_4,
} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    paddingTop: normalize(50),
  },
  stepperContainer: {
    marginTop: normalize(15),
    marginHorizontal: normalize(15),
  },
  content: {
    marginHorizontal: normalize(15),
  },
  tmb: {
    marginBottom: normalize(10),
  },
  mt: {
    marginTop: normalize(10),
  },
  ac: {
    textAlign: 'center',
    marginBottom: normalize(10),
  },
  subheading: {
    fontSize: normalize(13),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(5),
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(5),
  },
  values: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(5),
  },
  infoHeader: {
    marginTop: normalize(15),
  },
  textHeader: {
    fontSize: normalize(14),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(6),
    textAlign: 'center',
  },
  quotaHeader: {
    fontSize: normalize(18),
    color: RED,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(5),
    textAlign: 'center',
  },
  amounHeader: {
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(5),
    textAlign: 'center',
  },
  card: {
    marginTop: normalize(5),
    marginBottom: normalize(5),
    padding: normalize(10),
    backgroundColor: WHITE,
    borderColor: GRAY_4,
    borderWidth: Platform.OS === 'ios' ? normalize(1) : normalize(3),
    borderRadius: normalize(8),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 1,
    shadowRadius: 1.41,
    elevation: 2,
  },
  amountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: normalize(1),
    borderBottomColor: GRAY_10,
    marginBottom: normalize(10),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalize(5),
    padding: normalize(17),
  },
  border_bottom: {
    borderBottomColor: GRAY_10,
    borderBottomWidth: Platform.OS === 'ios' ? normalize(0.5) : normalize(3),
    paddingBottom: normalize(8),
  },
  insurances: {
    marginHorizontal: normalize(10),
    marginBottom: normalize(10),
  },
  insurancesList: {
    flexDirection: 'row',
    marginBottom: normalize(14),
  },
  icon: {
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconInfo: {
    width: normalize(14),
    height: normalize(14),
    resizeMode: 'contain',
    justifyContent: 'center',
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  prevContainer: {
    marginBottom: normalize(10),
  },
  button: {
    marginHorizontal: normalize(15),
    backgroundColor: WHITE,
  },
  description: {
    fontFamily: 'Gotham-Book',
    textAlign: 'justify',
    fontSize: normalize(14),
  },
});

export default styles;
