import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {RED, WHITE} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    backgroundColor: RED,
    paddingVertical: normalize(15),
    paddingHorizontal: normalize(15),
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  text: {
    fontFamily: 'Gotham-Medium',
    color: WHITE,
    textAlign: 'right',
    fontSize: normalize(15),
    marginBottom: normalize(15),
  },
  btn: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: normalize(8),
  },
  icon: {
    width: normalize(16),
    height: normalize(16),
    resizeMode: 'contain',
  },
});

export default styles;
