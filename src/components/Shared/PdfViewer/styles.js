import {StyleSheet} from 'react-native';

import normalize from 'react-native-normalize';

import {WHITE, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  header: {
    width: '90%',
    height: normalize(30),
    flexDirection: 'row',
    justifyContent: 'flex-end',
    backgroundColor: WHITE,
    marginTop: normalize(40),
    marginHorizontal: normalize(15),
    marginBottom: normalize(5),
  },
  actionContainer: {
    padding: normalize(5),
  },
  actionIcon: {
    width: normalize(28),
    height: normalize(28),
    resizeMode: 'contain',
    marginStart: normalize(20),
    padding: normalize(12),
  },
  shareIcon: {
    width: normalize(16),
    height: normalize(16),
  },
  textAction: {
    fontFamily: 'Gotham-Book',
    fontSize: normalize(25),
    color: BLACK,
    textAlign: 'center',
    marginTop: normalize(30),
    marginHorizontal: normalize(20),
  },
});

export default styles;
