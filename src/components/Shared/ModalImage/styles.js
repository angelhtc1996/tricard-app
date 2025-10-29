import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {GRAY_2} from 'utils/colors';

const styles = StyleSheet.create({
  container: {},
  containerIcon: {
    alignSelf: 'flex-end',
    marginTop: normalize(10),
  },
  closeIcon: {
    width: normalize(28),
    height: normalize(28),
    resizeMode: 'contain',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    marginTop: normalize(22),
  },
  modalView: {
    margin: normalize(20),
    backgroundColor: 'white',
    borderRadius: normalize(20),
    padding: normalize(15),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  errorText: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(14),
    textAlign: 'center',
    color: GRAY_2,
    marginBottom: normalize(20),
  },
});

export default styles;
