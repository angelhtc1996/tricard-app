import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, GRAY_0, INPUT_BACKGROUND_OPACITY} from 'utils/colors';

const styles = StyleSheet.create({
  input: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: WHITE,
    borderColor: GRAY_0,
    borderRadius: normalize(6),
    borderWidth: 0.5,
    marginBottom: normalize(10),
    paddingVertical: normalize(4),
  },
  primary: {
    backgroundColor: WHITE,
  },
  secondary: {
    backgroundColor: INPUT_BACKGROUND_OPACITY,
  },
  textInput: {
    flex: 1,
    paddingVertical: Platform.OS === 'ios' ? normalize(10) : normalize(5),
    paddingLeft: normalize(8),
    color: BLACK,
    fontSize: normalize(14),
    textAlign: 'left',
    fontFamily: 'Gotham-Book',
  },
  iconPassword: {
    padding: normalize(10),
    marginRight: normalize(10),
  },
  iconEye: {
    width: normalize(21),
    height: normalize(21),
    resizeMode: 'contain',
  },
});

export default styles;
