import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, RED} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  scroll: {
    flexGrow: 1,
  },
  content: {
    marginHorizontal: normalize(15),
    marginTop: normalize(75),
  },
  titleContainer: {
    flexDirection: 'row',
  },
  title: {
    fontSize: normalize(18),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
  },
  infoButton: {
    marginStart: normalize(10),
  },
  formContent: {
    marginTop: normalize(30),
    marginBottom: normalize(20),
  },
  textError: {
    fontSize: normalize(12),
    color: RED,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(10),
  },
  label: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(8),
  },
  button: {
    marginHorizontal: normalize(15),
    bottom: Platform.OS === 'ios' ? normalize(28) : normalize(25),
  },
});

export default styles;
