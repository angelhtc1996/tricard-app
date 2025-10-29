import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

const styles = StyleSheet.create({
  icon: {
    width: normalize(45),
    height: normalize(45),
    resizeMode: 'contain',
    marginBottom: normalize(0),
  },
});

export default styles;
