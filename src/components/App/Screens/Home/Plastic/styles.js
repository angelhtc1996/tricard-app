import {StyleSheet} from 'react-native';
import normalize from 'react-native-normalize';

import {WHITE, BLACK} from 'utils/colors';

const styles = StyleSheet.create({
  dataCard: {
    marginTop: normalize(15),
  },
  numberContainer: {
    marginTop: normalize(15),
  },
  dateCVVContainer: {
    flexDirection: 'row',
    marginTop: normalize(15),
    alignContent: 'space-between',
  },
  holderContainer: {
    marginTop: normalize(18),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  card: {
    marginVertical: normalize(15),
  },
  gradient: {
    borderRadius: normalize(15),
    padding: normalize(15),
  },
  label: {
    fontSize: normalize(15),
    fontFamily: 'Gotham-Book',
  },
  white: {
    color: WHITE,
  },
  black: {
    color: BLACK,
  },
  value: {
    fontSize: normalize(16),
    fontFamily: 'Gotham-Bold',
    color: WHITE,
  },
  nameContainer: {
    flex: 4,
  },
  iconHolderContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  iconContainer: {
    flexDirection: 'row',
  },
  icon: {
    width: normalize(70),
    height: normalize(30),
    resizeMode: 'contain',
  },
  iconTop: {
    flex: 1,
  },
  btnOutline: {
    marginBottom: normalize(15),
  },
  mt: {
    marginTop: normalize(45),
  },
});

export default styles;
