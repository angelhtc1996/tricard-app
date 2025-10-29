import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  content: {
    flex: 1,
    backgroundColor: WHITE,
    paddingHorizontal: normalize(10),
    paddingTop: normalize(15),
  },
  label: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(10),
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(10),
  },
  saveBtn: {
    marginTop: normalize(25),
    marginBottom: normalize(30),
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
  },
});

export default styles;
