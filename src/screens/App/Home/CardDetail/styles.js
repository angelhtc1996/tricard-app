import {StyleSheet, Platform} from 'react-native';
import normalize from 'react-native-normalize';
import {WHITE, OPACITY_4, GRAY_4, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: normalize(15),
  },
  title: {
    fontFamily: 'Gotham-Bold',
    fontSize: normalize(20),
    marginVertical: normalize(15),
    paddingHorizontal: normalize(5),
    color: BLACK,
  },
  containerLink: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  ml: {
    marginLeft: normalize(5),
  },
  mr: {
    marginRight: normalize(5),
  },
  btnContainer: {
    flex: 1,
    flexDirection: 'row',
    padding: normalize(15),
    backgroundColor: WHITE,
    borderColor: GRAY_4,
    borderWidth: Platform.OS === 'ios' ? normalize(0.5) : normalize(2),
    borderRadius: normalize(8),
    shadowColor: OPACITY_4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.8,
    shadowRadius: 1.41,
    elevation: 2,
  },
  textLink: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(15),
    textAlign: 'center',
    textAlignVertical: 'center',
    alignSelf: 'center',
    marginStart: normalize(10),
    color: BLACK,
  },
});

export default styles;
