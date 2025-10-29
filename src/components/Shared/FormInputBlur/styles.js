import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {BLACK, INPUT_BACKGROUND_OPACITY_1} from 'utils/colors';

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputIos: {
    borderRadius: normalize(6),
  },
  imageInput: {
    backgroundColor: INPUT_BACKGROUND_OPACITY_1,
  },
  textInput: {
    flex: 1,
    paddingVertical: Platform.OS === 'ios' ? normalize(10) : normalize(5),
    paddingLeft: normalize(8),
    color: BLACK,
    fontSize: normalize(14),
    borderRadius: normalize(6),
    textAlign: 'left',
    fontFamily: 'Gotham-Book',
    backgroundColor: 'transparent',
  },
  iconPassword: {
    padding: normalize(10),
    marginRight: normalize(10),
  },
  iconEye: {
    width: normalize(20),
    height: normalize(20),
    resizeMode: 'contain',
  },
});

export default styles;
