import {StyleSheet, Platform} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK, RED, GRAY} from 'utils/colors';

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
  heading: {
    fontSize: normalize(14),
    color: RED,
    fontFamily: 'Gotham-Book',
    marginVertical: normalize(10),
  },
  textRow: {
    marginBottom: normalize(5),
    textAlign: 'center',
  },
  row: {
    marginVertical: normalize(20),
  },
  prevContainer: {
    marginBottom: normalize(10),
  },
  button: {
    position: 'absolute',
    marginHorizontal: normalize(15),
    bottom: Platform.OS === 'ios' ? normalize(20) : normalize(10),
    left: 0,
    right: 0,
  },
  checkBoxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(20),
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    flex: 1,
  },
  checkBoxTextContainer: {
    borderBottomWidth: Platform.OS === 'ios' ? normalize(1) : normalize(3),
    borderColor: GRAY,
    paddingBottom: normalize(3),
    flex: 1,
  },
  ml: {
    marginLeft: normalize(8),
    marginRight: normalize(20),
  },
});

export default styles;
