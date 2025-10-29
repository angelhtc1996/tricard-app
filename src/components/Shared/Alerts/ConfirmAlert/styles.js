import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, OPACITY_2, GRAY_2, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: OPACITY_2,
    justifyContent: 'center',
  },
  modalBody: {
    borderRadius: normalize(20),
    height: 'auto',
    backgroundColor: WHITE,
    width: '90%',
    alignSelf: 'center',
  },
  content: {
    marginHorizontal: normalize(20),
  },
  title: {
    fontSize: normalize(22),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginTop: normalize(20),
    marginBottom: normalize(10),
    textAlign: 'center',
  },
  summary: {
    fontSize: normalize(14),
    color: GRAY_2,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
    marginBottom: normalize(15),
  },
  btnConfirmContainer: {
    marginTop: normalize(15),
    marginHorizontal: normalize(10),
  },
  btnCancelContainer: {
    marginTop: normalize(15),
    marginBottom: normalize(30),
    marginHorizontal: normalize(10),
  },
});

export default styles;
