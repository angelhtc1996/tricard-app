import {StyleSheet} from 'react-native';
import normalize from 'react-native-normalize';

import {GRAY} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  text: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(14),
    color: GRAY,
    marginBottom: normalize(10),
  },
});

export default styles;
