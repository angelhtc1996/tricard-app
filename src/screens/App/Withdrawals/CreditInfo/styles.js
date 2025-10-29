import {StyleSheet} from 'react-native';
import normalize from 'react-native-normalize';

const styles = StyleSheet.create({
  container: {
    marginHorizontal: normalize(10),
  },
  title: {
    fontSize: normalize(12),
    fontFamily: 'Gotham-Medium',
  },
  description: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(12),
    marginVertical: normalize(8),
    textAlign: 'justify',
  },
  grantCondition: {
    fontFamily: 'Gotham-Book',
    fontStyle: 'italic',
    textAlign: 'justify',
    fontSize: normalize(11),
    marginBottom: normalize(8),
  },
});

export default styles;
