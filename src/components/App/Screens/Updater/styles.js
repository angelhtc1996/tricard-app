import {StyleSheet} from 'react-native';
import normalize from 'react-native-normalize';
import {WHITE} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: normalize(20),
    justifyContent: 'center',
    backgroundColor: WHITE,
  },
  title: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(20),
    textAlign: 'center',
    marginTop: normalize(15),
    marginBottom: normalize(20),
  },
  body: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(15),
    textAlign: 'center',
    lineHeight: normalize(20),
    paddingHorizontal: normalize(20),
    marginBottom: normalize(60),
  },
  icon: {
    height: normalize(80),
    width: normalize(80),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export default styles;
