import {StyleSheet} from 'react-native';
import normalize from 'react-native-normalize';

import {BLACK, RED} from 'utils/colors';

const styles = StyleSheet.create({
  row: {
    margin: normalize(20),
  },
  summary: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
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
});

export default styles;
