import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {GRAY_8, RED} from 'utils/colors';

const styles = StyleSheet.create({
  sliderContainer: {
    height: normalize(8),
    backgroundColor: GRAY_8,
    borderRadius: normalize(20),
  },
  progress: {
    height: normalize(8),
    backgroundColor: RED,
    borderRadius: normalize(20),
  },
});

export default styles;
