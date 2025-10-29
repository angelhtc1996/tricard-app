import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';
import DeviceInfo from 'react-native-device-info';

import {OPACITY_0, GRAY_2, BLACK, OPACITY_5} from 'utils/colors';

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    marginTop: normalize(15),
    backgroundColor: OPACITY_0,
  },
  modalBody: {
    width: '100%',
    height: '100%',
    backgroundColor: 'white',
  },
  content: {
    marginHorizontal: normalize(20),
    marginTop: DeviceInfo.hasNotch() ? normalize(30) : normalize(0),
    height: '80%',
  },
  title: {
    fontSize: normalize(19),
    fontFamily: 'Gotham-Medium',
    color: BLACK,
    marginTop: DeviceInfo.hasNotch() ? normalize(15) : normalize(5),
    marginBottom: normalize(7),
    textAlign: 'center',
  },
  summary: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: GRAY_2,
    textAlign: 'center',
    marginBottom: normalize(15),
  },
  item: {
    padding: normalize(8),
  },
  optText: {
    fontSize: normalize(14),
    fontFamily: 'Gotham-Book',
    color: BLACK,
    textAlign: 'center',
    marginBottom: normalize(10),
  },
  footer: {
    width: '100%',
    position: 'absolute',
    bottom: normalize(30),
    left: 0,
  },
  dividerGray: {
    width: '100%',
    height: Platform.OS === 'ios' ? normalize(1) : normalize(2.8),
    backgroundColor: OPACITY_5,
    marginTop: normalize(10),
    marginBottom: normalize(20),
  },
  btnContainer: {
    marginHorizontal: normalize(15),
  },
});

export default styles;
