import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  scrollContent: {
    flex: 1,
  },
  content: {
    marginTop: normalize(20),
    marginHorizontal: normalize(15),
  },
  p: {
    fontSize: normalize(14),
    color: BLACK,
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(15),
  },
  text: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(14),
    textAlign: 'justify',
    lineHeight: normalize(18),
  },
});

export default styles;
