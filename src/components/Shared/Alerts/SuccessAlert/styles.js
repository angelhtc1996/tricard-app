import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {OPACITY_2, BLACK, GRAY_2} from 'utils/colors';

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: OPACITY_2,
    justifyContent: 'flex-end',
  },
  modalBody: {
    height: 'auto',
    backgroundColor: 'white',
    width: '100%',
    alignSelf: 'center',
    borderTopStartRadius: normalize(20),
    borderTopEndRadius: normalize(20),
  },
  content: {
    marginHorizontal: normalize(30),
    marginBottom: normalize(40),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  iconContainer: {
    flex: 0.1,
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
    marginStart: normalize(10),
  },
  closeContainer: {
    flex: 0.09,
    alignItems: 'center',
  },
  title: {
    fontSize: normalize(22),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginTop: normalize(20),
    marginBottom: normalize(10),
    marginStart: normalize(10),
  },
  summary: {
    fontSize: normalize(14),
    color: GRAY_2,
    fontFamily: 'Gotham-Book',
    textAlign: 'justify',
    marginBottom: normalize(15),
    marginStart: normalize(10),
  },
  check: {
    width: normalize(30),
    height: normalize(30),
    resizeMode: 'contain',
    marginTop: normalize(20),
  },
  btnContainer: {
    flexDirection: 'row',
    marginTop: normalize(10),
    marginBottom: normalize(20),
    marginHorizontal: normalize(20),
  },
  btnClose: {},
  btnCloseImage: {
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain',
    marginTop: normalize(10),
  },
});

export default styles;
