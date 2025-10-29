import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {OPACITY_2, BLACK, GRAY_1, GRAY_2} from 'utils/colors';

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: OPACITY_2,
    justifyContent: 'center',
  },
  modalBody: {
    borderRadius: normalize(20),
    height: 'auto',
    backgroundColor: 'white',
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
    lineHeight: normalize(18),
  },
  btnContainer: {
    flexDirection: 'row',
    marginTop: normalize(10),
    marginBottom: normalize(20),
    marginHorizontal: normalize(20),
  },
  btnConfirm: {
    backgroundColor: GRAY_1,
    width: '100%',
    paddingVertical: normalize(12),
    borderRadius: normalize(20),
    alignItems: 'center',
  },
  btnConfirmText: {
    fontSize: normalize(15),
    color: GRAY_2,
    fontFamily: 'Gotham-Medium',
  },
});

export default styles;
