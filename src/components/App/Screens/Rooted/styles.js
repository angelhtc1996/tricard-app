import {StyleSheet} from 'react-native';
import normalize from 'react-native-normalize';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: normalize(20),
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(20),
    textAlign: 'center',
    marginVertical: normalize(10),
  },
  body: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(15),
    textAlign: 'center',
    lineHeight: normalize(20),
  },
  icon: {
    height: normalize(80),
    width: normalize(80),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export default styles;
