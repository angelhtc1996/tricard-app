import {StyleSheet} from 'react-native';
import {RED_0, WHITE} from 'utils/colors';
import normalize from 'react-native-normalize';

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(16),
    textAlign: 'center',
    lineHeight: normalize(20),
  },
  textBtn: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(16),
    textAlign: 'center',
    color: WHITE,
  },
  reloadIcon: {
    marginRight: normalize(15),
    width: normalize(20),
    height: normalize(20),
  },
  reloadContainer: {
    textAlign: 'center',
    height: normalize(50),
    flexDirection: 'row',
    backgroundColor: RED_0,
    paddingVertical: normalize(12),
    borderRadius: normalize(24),
    justifyContent: 'center',
    paddingHorizontal: normalize(20),
    marginTop: normalize(20),
    alignItems: 'center',
  },
});

export default styles;
