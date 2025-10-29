import {StyleSheet, Platform} from 'react-native';
import normalize from 'react-native-normalize';
import {BLACK, WHITE} from 'utils/colors';

const styles = StyleSheet.create({
  dotContainer: {
    flexDirection: 'row',
    paddingVertical: Platform.OS === 'ios' ? normalize(6) : normalize(8),
    marginEnd: normalize(6),
  },
  dot: {
    marginEnd: Platform.OS === 'ios' ? normalize(2) : normalize(5),
    height: normalize(9),
    width: normalize(9),
    borderRadius: Platform.OS === 'ios' ? normalize(5) : normalize(9),
    overflow: 'hidden',
  },
  white: {
    backgroundColor: WHITE,
  },
  black: {
    backgroundColor: BLACK,
  },
});

export default styles;
