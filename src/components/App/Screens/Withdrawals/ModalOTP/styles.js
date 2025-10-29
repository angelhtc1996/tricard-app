import {StyleSheet} from 'react-native';
import normalize from 'react-native-normalize';
import {BLACK, GRAY_11, OPACITY_9, RED, RED_0, WHITE_0} from 'utils/colors';

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: OPACITY_9,
  },
  modalView: {
    margin: normalize(20),
    backgroundColor: WHITE_0,
    borderRadius: normalize(20),
    padding: normalize(20),
    shadowColor: BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  textStyle: {
    fontFamily: 'Gotham-Medium',
    color: GRAY_11,
    textAlign: 'left',
  },
  title: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(18),
    marginBottom: normalize(15),
    textAlign: 'center',
  },
  modalText: {
    fontFamily: 'Gotham-Book',
    marginBottom: normalize(15),
    textAlign: 'center',
  },
  icon: {
    width: normalize(30),
    height: normalize(30),
    resizeMode: 'contain',
  },
  phoneContainer: {
    flexDirection: 'row',
    marginTop: normalize(20),
    marginBottom: normalize(40),
    alignSelf: 'center',
    alignItems: 'center',
  },
  phoneText: {
    fontFamily: 'Gotham-Medium',
    fontSize: normalize(14),
    color: GRAY_11,
    marginStart: normalize(8),
  },
  label: {
    marginHorizontal: normalize(15),
    fontSize: normalize(14),
    color: GRAY_11,
    fontFamily: 'Gotham-Medium',
    marginBottom: normalize(10),
  },
  verificationContainer: {
    marginBottom: normalize(10),
  },
  errorLabel: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(12),
    color: RED,
    marginBottom: normalize(15),
  },
  closeContainer: {
    padding: normalize(5),
  },
});

export default styles;
