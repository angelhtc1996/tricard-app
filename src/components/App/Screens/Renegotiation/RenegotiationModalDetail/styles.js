import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {RED, BLACK, OPACITY_9} from 'utils/colors';

const styles = StyleSheet.create({
  container: {},
  modalContainer: {
    flex: 1,
    backgroundColor: OPACITY_9,
    justifyContent: 'center',
  },
  modalBody: {
    borderRadius: normalize(8),
    height: 'auto',
    backgroundColor: 'white',
    width: '90%',
    alignSelf: 'center',
  },
  content: {
    marginHorizontal: normalize(10),
  },
  closeContainer: {
    padding: normalize(5),
  },
  closeIcon: {
    width: normalize(20),
    height: normalize(20),
    alignSelf: 'flex-end',
    resizeMode: 'contain',
    marginTop: normalize(5),
  },
  title: {
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    textAlign: 'center',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: normalize(15),
  },
  textmb: {
    marginBottom: normalize(8),
  },
  alignNumber: {
    textAlign: 'right',
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
  },
  headingAmount: {
    fontSize: normalize(14),
    color: RED,
    fontFamily: 'Gotham-Medium',
  },
  termsContainer: {
    flexDirection: 'row',
    marginTop: normalize(20),
  },
  termsText: {
    flex: 1,
    marginStart: normalize(10),
  },
  insuranceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalize(10),
  },
  insuranceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    marginVertical: normalize(20),
  },
  description: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(14),
    color: BLACK,
    marginBottom: normalize(10),
  },
});

export default styles;
