import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, GRAY_2, BLACK, RED, GRAY_0, GRAY_4, YELLOW} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    paddingTop: normalize(50),
  },
  content: {
    flex: 1,
    marginHorizontal: normalize(15),
  },
  infoContainer: {
    marginTop: normalize(20),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalize(10),
  },
  infoTitle: {
    fontSize: normalize(14),
    color: GRAY_0,
    fontFamily: 'Gotham-Book',
  },
  infoUserName: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginLeft: normalize(5),
    flexShrink: 1,
  },
  infoAmount: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  title: {
    fontSize: normalize(16),
    color: GRAY_2,
    fontFamily: 'Gotham-Book',
    marginTop: normalize(15),
    marginBottom: normalize(15),
    textAlign: 'center',
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(5),
  },
  subheading: {
    fontSize: normalize(13),
    color: GRAY_2,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(5),
  },
  totalAmount: {
    fontSize: normalize(16),
    color: RED,
    fontFamily: 'Gotham-Bold',
    marginBottom: normalize(5),
  },
  amount: {
    fontSize: normalize(16),
    color: BLACK,
    fontFamily: 'Gotham-Bold',
    marginBottom: normalize(5),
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
  rowBorder: {
    borderBottomColor: GRAY_4,
    borderBottomWidth: normalize(0.8),
  },
  rowCenter: {
    alignItems: 'center',
  },
  checkContainer: {
    flexDirection: 'row',
  },
  summaryContainer: {
    marginStart: normalize(20),
  },
  summaryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoButton: {
    padding: normalize(6),
    marginStart: normalize(8),
    marginBottom: normalize(5),
  },
  infoIcon: {
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain',
  },
  formContainer: {
    flex: 0.6,
  },
  button: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    marginHorizontal: normalize(15),
    marginBottom: normalize(10),
  },
  payment: {
    marginVertical: normalize(8),
  },
  linkContainer: {
    alignItems: 'center',
    alignContent: 'center',
    marginTop: normalize(5),
    marginBottom: normalize(25),
  },
  banner: {
    backgroundColor: YELLOW,
    paddingVertical: normalize(15),
    paddingHorizontal: normalize(15),
  },
  bannerText: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
    marginBottom: normalize(5),
  },
  rlinkBtn: {
    marginTop: normalize(3),
  },
  rlink: {
    fontSize: normalize(14),
    color: RED,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});

export default styles;
